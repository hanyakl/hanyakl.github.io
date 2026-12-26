package com.hanyakl.resaletkhair

import android.Manifest
import android.app.Activity
import android.app.AlarmManager
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.util.Base64
import android.speech.tts.TextToSpeech
import android.webkit.CookieManager
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.webkit.WebViewCompat
import androidx.webkit.WebViewFeature
import org.json.JSONObject
import java.util.Locale

class MainActivity : Activity() {
    private lateinit var webView: WebView
    private val home = BuildConfig.WEB_APP_URL
    private val trustedOrigin = Uri.parse(home).let { "${it.scheme}://${it.host}" }
    private val trustedHost = Uri.parse(home).host.orEmpty()
    private var textToSpeech: TextToSpeech? = null
    private var textToSpeechReady = false
    private var pendingImageBytes: ByteArray? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = android.graphics.Color.rgb(10, 10, 8)
        window.navigationBarColor = android.graphics.Color.rgb(10, 10, 8)
        textToSpeech = TextToSpeech(this) { result ->
            if (result == TextToSpeech.SUCCESS) {
                val languageResult = textToSpeech?.setLanguage(Locale("ar"))
                textToSpeechReady = languageResult != TextToSpeech.LANG_MISSING_DATA &&
                    languageResult != TextToSpeech.LANG_NOT_SUPPORTED
            }
        }
        webView = WebView(this)
        webView.setBackgroundColor(android.graphics.Color.rgb(8, 8, 7))
        webView.settings.javaScriptEnabled = true
        webView.settings.domStorageEnabled = true
        webView.settings.loadsImagesAutomatically = true
        webView.settings.mediaPlaybackRequiresUserGesture = false
        webView.settings.javaScriptCanOpenWindowsAutomatically = true
        webView.settings.setSupportMultipleWindows(true)
        CookieManager.getInstance().setAcceptCookie(true)
        CookieManager.getInstance().setAcceptThirdPartyCookies(webView, true)
        webView.settings.mixedContentMode = android.webkit.WebSettings.MIXED_CONTENT_NEVER_ALLOW
        webView.webChromeClient = WebChromeClient()
        webView.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                val url = request.url
                if (url.scheme == "https" && url.host == trustedHost) return false

                // Open trusted external destinations (radio stations, official channels)
                // in the user's browser instead of silently blocking them inside WebView.
                if (url.scheme == "https" || url.scheme == "http") {
                    return try {
                        startActivity(Intent(Intent.ACTION_VIEW, url))
                        true
                    } catch (_: Exception) {
                        Toast.makeText(this@MainActivity, "تعذر فتح الرابط الخارجي.", Toast.LENGTH_SHORT).show()
                        true
                    }
                }
                return true
            }
        }

        if (WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER)) {
            WebViewCompat.addWebMessageListener(
                webView,
                "AndroidRadio",
                setOf(trustedOrigin)
            ) { _, message, sourceOrigin, isMainFrame, replyProxy ->
                if (!isMainFrame || sourceOrigin.scheme != "https" || sourceOrigin.host != trustedHost) return@addWebMessageListener
                try {
                    val data = JSONObject(message.data ?: "{}")
                    when (data.optString("action")) {
                        "play" -> {
                            requestNotificationPermissionIfNeeded()
                            RadioPlaybackService.play(this, data.optString("url"), data.optString("title"))
                        }
                        "pause" -> RadioPlaybackService.command(this, RadioPlaybackService.ACTION_PAUSE)
                        "stop" -> RadioPlaybackService.command(this, RadioPlaybackService.ACTION_STOP)
                        "state" -> Unit
                        "speakWelcome" -> speakWelcome()
                    }
                } catch (_: Exception) {
                    Toast.makeText(this, "تعذر التحكم في مشغل الإذاعة.", Toast.LENGTH_SHORT).show()
                }
                replyProxy.postMessage(RadioPlaybackService.stateJson())
            }

            WebViewCompat.addWebMessageListener(
                webView,
                "AndroidPrayerAlarm",
                setOf(trustedOrigin)
            ) { _, message, sourceOrigin, isMainFrame, replyProxy ->
                if (!isMainFrame || sourceOrigin.scheme != "https" || sourceOrigin.host != trustedHost) return@addWebMessageListener
                try {
                    val data = JSONObject(message.data ?: "{}")
                    PrayerAlarmScheduler.saveAndSchedule(this, data.optJSONObject("times") ?: JSONObject(), data.optJSONObject("enabled") ?: JSONObject())
                    requestNotificationPermissionIfNeeded()
                    requestPrayerAlarmPermissionIfNeeded()
                    replyProxy.postMessage("""{"ok":true}""")
                } catch (_: Exception) {
                    replyProxy.postMessage("""{"ok":false}""")
                }
            }

            WebViewCompat.addWebMessageListener(
                webView,
                "AndroidDownloads",
                setOf(trustedOrigin)
            ) { _, message, sourceOrigin, isMainFrame, replyProxy ->
                if (!isMainFrame || sourceOrigin.scheme != "https" || sourceOrigin.host != trustedHost) return@addWebMessageListener
                try {
                    val data = JSONObject(message.data ?: "{}")
                    if (data.optString("action") != "saveImage") return@addWebMessageListener
                    val mimeType = data.optString("mimeType")
                    if (mimeType != "image/png" && mimeType != "image/jpeg") {
                        throw IllegalArgumentException("نوع ملف صورة غير مدعوم.")
                    }
                    val encoded = data.optString("base64")
                    if (encoded.isEmpty() || encoded.length > 16_000_000) {
                        throw IllegalArgumentException("حجم الصورة غير صالح أو كبير جدًا.")
                    }
                    val bytes = Base64.decode(encoded, Base64.DEFAULT)
                    if (bytes.isEmpty() || bytes.size > 12_000_000) {
                        throw IllegalArgumentException("حجم الصورة غير صالح أو كبير جدًا.")
                    }
                    val requestedName = data.optString("filename", "resalet-khair-post.png")
                    val fileName = requestedName.substringAfterLast('/').substringAfterLast('\\')
                        .filter { it.isLetterOrDigit() || it in ".-_ " }
                        .take(120)
                        .ifEmpty { if (mimeType == "image/png") "resalet-khair-post.png" else "resalet-khair-image.jpg" }
                    pendingImageBytes = bytes
                    val intent = Intent(Intent.ACTION_CREATE_DOCUMENT).apply {
                        addCategory(Intent.CATEGORY_OPENABLE)
                        type = mimeType
                        putExtra(Intent.EXTRA_TITLE, fileName)
                    }
                    startActivityForResult(intent, REQUEST_SAVE_IMAGE)
                    replyProxy.postMessage("{\"ok\":true}")
                } catch (error: Exception) {
                    clearPendingImage()
                    Toast.makeText(this, error.message ?: "تعذر فتح نافذة حفظ الصورة.", Toast.LENGTH_LONG).show()
                    replyProxy.postMessage("{\"ok\":false}")
                }
            }
        } else {
            Toast.makeText(this, "حدّث Android System WebView لتفعيل تشغيل الراديو بالخلفية.", Toast.LENGTH_LONG).show()
        }

        setContentView(webView)
        if (savedInstanceState == null) webView.loadUrl(home) else webView.restoreState(savedInstanceState)
    }

    @Deprecated("Deprecated in Java")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (requestCode != REQUEST_SAVE_IMAGE) return

        val bytes = pendingImageBytes
        clearPendingImage()
        val destination = data?.data
        if (resultCode != RESULT_OK || destination == null || bytes == null) {
            Toast.makeText(this, "لم يتم حفظ الصورة.", Toast.LENGTH_SHORT).show()
            return
        }
        try {
            val output = contentResolver.openOutputStream(destination, "w")
                ?: throw IllegalStateException("تعذر فتح الملف للحفظ.")
            output.use { it.write(bytes) }
            Toast.makeText(this, "تم حفظ الصورة بنجاح.", Toast.LENGTH_LONG).show()
        } catch (_: Exception) {
            Toast.makeText(this, "تعذر حفظ الصورة في الموقع المحدد.", Toast.LENGTH_LONG).show()
        }
    }

    private fun clearPendingImage() {
        pendingImageBytes = null
    }

    private fun requestNotificationPermissionIfNeeded() {
        if (Build.VERSION.SDK_INT < 33 || checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED) return
        val preferences = getSharedPreferences("radio_permissions", MODE_PRIVATE)
        if (preferences.getBoolean("notification_requested", false)) return
        preferences.edit().putBoolean("notification_requested", true).apply()
        requestPermissions(arrayOf(Manifest.permission.POST_NOTIFICATIONS), REQUEST_NOTIFICATIONS)
    }

    private fun requestPrayerAlarmPermissionIfNeeded() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            val manager = getSystemService(AlarmManager::class.java)
            if (!manager.canScheduleExactAlarms()) {
                try { startActivity(Intent(android.provider.Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM, Uri.parse("package:$packageName"))) } catch (_: Exception) { }
            }
        }
    }

    private fun speakWelcome() {
        if (!textToSpeechReady) {
            Toast.makeText(this, "الصوت العربي غير جاهز. تحقق من تثبيت بيانات تحويل النص إلى كلام للعربية.", Toast.LENGTH_LONG).show()
            return
        }
        textToSpeech?.speak(
            "صلّوا على رسول الله. اللهم صلِّ وسلم وبارك على نبينا محمد.",
            TextToSpeech.QUEUE_FLUSH,
            null,
            "risala-welcome-salawat"
        )
    }

    override fun onSaveInstanceState(outState: Bundle) {
        webView.saveState(outState)
        super.onSaveInstanceState(outState)
    }

    override fun onPause() {
        if (::webView.isInitialized) webView.onPause()
        super.onPause()
    }

    override fun onResume() {
        super.onResume()
        if (::webView.isInitialized) webView.onResume()
        PrayerAlarmScheduler.scheduleNext(this)
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        if (::webView.isInitialized && webView.canGoBack()) webView.goBack() else super.onBackPressed()
    }

    override fun onDestroy() {
        textToSpeech?.stop()
        textToSpeech?.shutdown()
        if (::webView.isInitialized) webView.destroy()
        super.onDestroy()
    }

    companion object {
        private const val REQUEST_NOTIFICATIONS = 1007
        private const val REQUEST_SAVE_IMAGE = 1008
    }
}
