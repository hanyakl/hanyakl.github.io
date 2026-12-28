package com.resaletkhair.player

import android.content.ComponentName
import android.graphics.Color
import android.net.Uri
import android.os.Bundle
import android.view.Gravity
import android.widget.Button
import android.widget.EditText
import android.widget.LinearLayout
import android.widget.TextView
import androidx.activity.ComponentActivity
import androidx.media3.common.MediaItem
import androidx.media3.common.PlaybackException
import androidx.media3.common.Player
import androidx.media3.session.MediaController
import androidx.media3.session.SessionToken
import androidx.media3.ui.AspectRatioFrameLayout
import androidx.media3.ui.PlayerView
import com.google.common.util.concurrent.ListenableFuture

class MainActivity : ComponentActivity() {
    private var controller: MediaController? = null
    private var controllerFuture: ListenableFuture<MediaController>? = null
    private lateinit var playerView: PlayerView
    private lateinit var status: TextView
    private lateinit var urlInput: EditText

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = Color.rgb(8, 8, 7)
        window.navigationBarColor = Color.BLACK

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(Color.rgb(8, 8, 7))
            layoutParams = LinearLayout.LayoutParams(-1, -1)
        }
        val heading = TextView(this).apply {
            text = "✦  رسالة خير  ✦"
            setTextColor(Color.rgb(232, 202, 136))
            textSize = 23f
            gravity = Gravity.CENTER
            setPadding(16, 22, 16, 18)
        }
        urlInput = EditText(this).apply {
            hint = "ألصق رابط MP4 أو بث M3U8 هنا"
            setHintTextColor(Color.rgb(150, 140, 120))
            setTextColor(Color.rgb(245, 237, 221))
            textSize = 14f
            setSingleLine(true)
            setPadding(16, 10, 16, 10)
            inputType = android.text.InputType.TYPE_CLASS_TEXT or android.text.InputType.TYPE_TEXT_VARIATION_URI
            setBackgroundColor(Color.rgb(28, 25, 19))
            layoutParams = LinearLayout.LayoutParams(-1, -2).apply { setMargins(16, 8, 16, 4) }
        }
        val playButton = Button(this).apply {
            text = "تشغيل الرابط"
            setTextColor(Color.rgb(20, 16, 8))
            setBackgroundColor(Color.rgb(212, 175, 98))
            layoutParams = LinearLayout.LayoutParams(-1, -2).apply { setMargins(16, 4, 16, 10) }
            setOnClickListener {
                val source = urlInput.text.toString().trim()
                if (source.isNotEmpty()) playUrl(source)
                else status.text = "أدخل رابط الفيديو أو البث أولًا."
            }
        }
        playerView = PlayerView(this).apply {
            useController = true
            resizeMode = AspectRatioFrameLayout.RESIZE_MODE_FIT
            setShowBuffering(PlayerView.SHOW_BUFFERING_WHEN_PLAYING)
            setBackgroundColor(Color.BLACK)
            layoutParams = LinearLayout.LayoutParams(-1, 0, 1f)
        }
        status = TextView(this).apply {
            text = "جارٍ الاتصال بالمشغل…"
            setTextColor(Color.rgb(212, 175, 98))
            textSize = 13f
            gravity = Gravity.CENTER
            setPadding(14, 14, 14, 18)
        }
        root.addView(heading)
        root.addView(urlInput)
        root.addView(playButton)
        root.addView(playerView)
        root.addView(status)
        setContentView(root)

        connectController()
    }

    private fun connectController() {
        if (controllerFuture != null) return
        val token = SessionToken(this, ComponentName(this, PlaybackService::class.java))
        controllerFuture = MediaController.Builder(this, token).buildAsync()
        controllerFuture?.addListener({
            try {
                controller = controllerFuture?.get()
                playerView.player = controller
                controller?.addListener(object : Player.Listener {
                    override fun onPlayerError(error: PlaybackException) {
                        status.text = "تعذر تشغيل المحتوى: تحقق من الرابط أو توفر البث."
                    }
                    override fun onPlaybackStateChanged(playbackState: Int) {
                        status.text = when (playbackState) {
                            Player.STATE_BUFFERING -> "جارٍ تحميل البث…"
                            Player.STATE_READY -> if (controller?.isPlaying == true) "يعمل التشغيل الآن." else "المحتوى جاهز للتشغيل."
                            Player.STATE_ENDED -> "انتهى المقطع."
                            else -> status.text
                        }
                    }
                    override fun onIsPlayingChanged(isPlaying: Boolean) {
                        if (isPlaying) status.text = "يعمل التشغيل الآن — يمكنك الخروج وسيستمر الصوت."
                    }
                })
                intent.getStringExtra("media_url")?.let { source ->
                    urlInput.setText(source)
                    playUrl(source, intent.getStringExtra("media_title") ?: "مقطع مرئي")
                } ?: run { status.text = "جاهز للتشغيل — أدخل رابط MP4 أو M3U8." }
            } catch (_: Exception) {
                status.text = "تعذر الاتصال بخدمة التشغيل."
            }
        }, mainExecutor)
    }

    private fun playUrl(source: String, title: String = "مقطع مرئي") {
        val uri = runCatching { Uri.parse(source) }.getOrNull()
        if (uri?.scheme != "https" || uri.host.isNullOrBlank()) {
            status.text = "أدخل رابط HTTPS صحيحًا."
            return
        }
        val activeController = controller
        if (activeController == null) {
            status.text = "انتظر اتصال المشغل ثم أعد المحاولة."
            return
        }
        status.text = "جارٍ تجهيز: $title"
        activeController.setMediaItem(MediaItem.Builder().setUri(uri).setMediaMetadata(
            androidx.media3.common.MediaMetadata.Builder().setTitle(title).build()
        ).build())
        activeController.prepare()
        activeController.play()
    }

    override fun onStart() {
        super.onStart()
        connectController()
        controller?.let { playerView.player = it }
    }

    override fun onStop() {
        playerView.player = null
        super.onStop()
    }

    override fun onDestroy() {
        controllerFuture?.let { MediaController.releaseFuture(it) }
        controllerFuture = null
        controller = null
        super.onDestroy()
    }
}
