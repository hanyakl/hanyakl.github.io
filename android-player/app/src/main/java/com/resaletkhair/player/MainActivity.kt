package com.resaletkhair.player

import android.graphics.Color
import android.os.Bundle
import android.view.Gravity
import android.view.View
import android.widget.Button
import android.widget.EditText
import android.widget.LinearLayout
import android.widget.TextView
import androidx.activity.ComponentActivity
import androidx.media3.common.MediaItem
import androidx.media3.common.PlaybackException
import androidx.media3.common.Player
import androidx.media3.exoplayer.ExoPlayer
import androidx.media3.ui.AspectRatioFrameLayout
import androidx.media3.ui.PlayerView

class MainActivity : ComponentActivity() {
    private var player: ExoPlayer? = null
    private lateinit var playerView: PlayerView
    private lateinit var status: TextView
    private lateinit var urlInput: EditText

    // Send a direct HTTPS media URL using the "media_url" Intent extra.
    // HLS (.m3u8) and common progressive formats such as MP4 are supported.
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
            singleLine = true
            setPadding(16, 10, 16, 10)
            inputType = android.text.InputType.TYPE_CLASS_TEXT or android.text.InputType.TYPE_TEXT_VARIATION_URI
            setBackgroundColor(Color.rgb(28, 25, 19))
            layoutParams = LinearLayout.LayoutParams(-1, -2).apply {
                setMargins(16, 8, 16, 4)
            }
        }
        val playButton = Button(this).apply {
            text = "تشغيل الرابط"
            setTextColor(Color.rgb(20, 16, 8))
            setBackgroundColor(Color.rgb(212, 175, 98))
            layoutParams = LinearLayout.LayoutParams(-1, -2).apply {
                setMargins(16, 4, 16, 10)
            }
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
            text = "جاهز للتشغيل — أرسل رابطًا عبر media_url"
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

        initializePlayer()
        intent.getStringExtra("media_url")?.takeIf { it.startsWith("https://") }?.let {
            urlInput.setText(it)
            playUrl(it, intent.getStringExtra("media_title") ?: "مقطع مرئي")
        }
    }

    private fun initializePlayer() {
        player = ExoPlayer.Builder(this).build().also { exo ->
            playerView.player = exo
            exo.addListener(object : Player.Listener {
                override fun onPlayerError(error: PlaybackException) {
                    status.text = "تعذر تشغيل المحتوى: تحقق من الرابط أو توفر البث."
                }
                override fun onPlaybackStateChanged(playbackState: Int) {
                    if (playbackState == Player.STATE_BUFFERING) status.text = "جارٍ تحميل البث…"
                    if (playbackState == Player.STATE_READY) status.text = "المحتوى جاهز للتشغيل"
                    if (playbackState == Player.STATE_ENDED) status.text = "انتهى المقطع"
                }
            })
        }
    }

    fun playUrl(url: String, title: String = "مقطع مرئي") {
        if (!url.startsWith("https://")) {
            status.text = "يُسمح بروابط HTTPS فقط."
            return
        }
        status.text = title
        player?.setMediaItem(MediaItem.fromUri(url))
        player?.prepare()
        player?.playWhenReady = true
    }

    override fun onStart() {
        super.onStart()
        if (player == null) initializePlayer()
    }

    override fun onStop() {
        playerView.player = null
        player?.release()
        player = null
        super.onStop()
    }
}
