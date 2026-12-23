package com.hanyakl.resaletkhair

import android.Manifest
import android.app.Activity
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.webkit.WebViewCompat
import androidx.webkit.WebViewFeature
import org.json.JSONObject

class MainActivity : Activity() {
    private lateinit var webView: WebView
    private val home = "https://hany-akl-platform.hany73akl.workers.dev"
    private val trustedHost = "hany-akl-platform.hany73akl.workers.dev"

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = android.graphics.Color.rgb(10, 10, 8)
        window.navigationBarColor = android.graphics.Color.rgb(10, 10, 8)
        webView = WebView(this)
        webView.setBackgroundColor(android.graphics.Color.rgb(8, 8, 7))
        webView.settings.javaScriptEnabled = true
        webView.settings.domStorageEnabled = true
        webView.settings.loadsImagesAutomatically = true
        webView.settings.mediaPlaybackRequiresUserGesture = false
        webView.settings.mixedContentMode = android.webkit.WebSettings.MIXED_CONTENT_NEVER_ALLOW
        webView.webChromeClient = WebChromeClient()
        webView.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                val url = request.url
                return !(url.scheme == "https" && url.host == trustedHost)
            }
        }

        if (WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER)) {
            WebViewCompat.addWebMessageListener(
                webView,
                "AndroidRadio",
                setOf("https://$trustedHost")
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
                    }
                } catch (_: Exception) {
                    Toast.makeText(this, "تعذر التحكم في مشغل الإذاعة.", Toast.LENGTH_SHORT).show()
                }
                replyProxy.postMessage(RadioPlaybackService.stateJson())
            }
        } else {
            Toast.makeText(this, "حدّث Android System WebView لتفعيل تشغيل الراديو بالخلفية.", Toast.LENGTH_LONG).show()
        }

        setContentView(webView)
        if (savedInstanceState == null) webView.loadUrl(home) else webView.restoreState(savedInstanceState)
    }

    private fun requestNotificationPermissionIfNeeded() {
        if (Build.VERSION.SDK_INT < 33 || checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED) return
        val preferences = getSharedPreferences("radio_permissions", MODE_PRIVATE)
        if (preferences.getBoolean("notification_requested", false)) return
        preferences.edit().putBoolean("notification_requested", true).apply()
        requestPermissions(arrayOf(Manifest.permission.POST_NOTIFICATIONS), REQUEST_NOTIFICATIONS)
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
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        if (::webView.isInitialized && webView.canGoBack()) webView.goBack() else super.onBackPressed()
    }

    override fun onDestroy() {
        if (::webView.isInitialized) webView.destroy()
        super.onDestroy()
    }

    companion object {
        private const val REQUEST_NOTIFICATIONS = 1007
    }
}
