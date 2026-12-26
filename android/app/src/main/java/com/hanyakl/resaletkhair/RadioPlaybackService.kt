package com.hanyakl.resaletkhair

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.media.AudioAttributes
import android.media.AudioFocusRequest
import android.media.AudioManager
import android.media.MediaMetadata
import android.media.MediaPlayer
import android.media.session.PlaybackState
import android.media.session.MediaSession
import android.net.Uri
import android.os.Build
import android.os.IBinder
import android.os.PowerManager
import org.json.JSONObject

class RadioPlaybackService : Service() {
    private lateinit var audioManager: AudioManager
    private lateinit var mediaSession: MediaSession
    private var player: MediaPlayer? = null
    private var focusRequest: AudioFocusRequest? = null
    private var isForeground = false

    private val audioAttributes: AudioAttributes
        get() = AudioAttributes.Builder()
            .setUsage(AudioAttributes.USAGE_MEDIA)
            .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
            .build()

    private val focusListener = AudioManager.OnAudioFocusChangeListener { change ->
        if (change == AudioManager.AUDIOFOCUS_LOSS ||
            change == AudioManager.AUDIOFOCUS_LOSS_TRANSIENT ||
            change == AudioManager.AUDIOFOCUS_LOSS_TRANSIENT_CAN_DUCK
        ) {
            pausePlayback()
        }
    }

    override fun onCreate() {
        super.onCreate()
        audioManager = getSystemService(Context.AUDIO_SERVICE) as AudioManager
        createNotificationChannel()
        mediaSession = MediaSession(this, "RisalaKhairRadio").apply {
            setCallback(object : MediaSession.Callback() {
                override fun onPlay() {
                    val url = currentUrl ?: return
                    startPlayback(url, currentTitle)
                }

                override fun onPause() = pausePlayback()
                override fun onStop() = stopPlayback()
            })
            setFlags(MediaSession.FLAG_HANDLES_MEDIA_BUTTONS or MediaSession.FLAG_HANDLES_TRANSPORT_CONTROLS)
            isActive = true
        }
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        when (intent?.action) {
            ACTION_PLAY -> {
                val url = intent.getStringExtra(EXTRA_URL).orEmpty()
                val title = intent.getStringExtra(EXTRA_TITLE).orEmpty()
                startPlayback(url, title)
            }
            ACTION_PAUSE -> pausePlayback()
            ACTION_STOP -> stopPlayback()
        }
        return START_NOT_STICKY
    }

    private fun startPlayback(url: String, title: String) {
        if (!isAllowedStream(url)) {
            failPlayback("مصدر البث غير مسموح.")
            return
        }

        if (currentUrl == url && player != null) {
            if (isBuffering) return
            if (player?.isPlaying == true) return
            if (!requestAudioFocus()) {
                failPlayback("تعذر الحصول على تركيز الصوت.")
                return
            }
            try {
                startAsForeground()
                player?.start()
                currentTitle = title.ifBlank { currentTitle }
                isPlaying = true
                isBuffering = false
                failure = null
                publishState()
                return
            } catch (_: IllegalStateException) {
                releasePlayer()
            }
        }

        releasePlayer()
        currentUrl = url
        currentTitle = title.ifBlank { "إذاعة رسالة خير" }
        isPlaying = false
        isBuffering = true
        failure = null
        startAsForeground()
        publishState()

        try {
            val nextPlayer = MediaPlayer()
            player = nextPlayer
            nextPlayer.setWakeMode(this, PowerManager.PARTIAL_WAKE_LOCK)
            nextPlayer.setAudioAttributes(audioAttributes)
            nextPlayer.setOnPreparedListener { prepared ->
                if (!requestAudioFocus()) {
                    failPlayback("تعذر الحصول على تركيز الصوت.")
                    return@setOnPreparedListener
                }
                try {
                    prepared.start()
                    isPlaying = true
                    isBuffering = false
                    failure = null
                    publishState()
                } catch (_: IllegalStateException) {
                    failPlayback("تعذر بدء البث. حاول مرة أخرى.")
                }
            }
            nextPlayer.setOnInfoListener { _, what, _ ->
                if (what == MediaPlayer.MEDIA_INFO_BUFFERING_START) {
                    isBuffering = true
                    publishState()
                } else if (what == MediaPlayer.MEDIA_INFO_BUFFERING_END) {
                    isBuffering = false
                    publishState()
                }
                true
            }
            nextPlayer.setOnErrorListener { _, _, _ ->
                failPlayback("تعذر الاتصال بالمحطة. تحقق من الإنترنت ثم أعد المحاولة.")
                true
            }
            nextPlayer.setDataSource(url)
            nextPlayer.prepareAsync()
        } catch (_: Exception) {
            failPlayback("تعذر الاتصال بالمحطة. تحقق من الإنترنت ثم أعد المحاولة.")
        }
    }

    private fun isAllowedStream(url: String): Boolean {
        return try {
            val uri = Uri.parse(url)
            uri.scheme == "https" && uri.userInfo == null && uri.host?.lowercase()?.let { host -> ALLOWED_HOSTS.contains(host) || host.endsWith(".mp3quran.net") || host.endsWith(".qurango.net") } == true
        } catch (_: Exception) {
            false
        }
    }

    private fun requestAudioFocus(): Boolean {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val request = AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN)
                .setAudioAttributes(audioAttributes)
                .setOnAudioFocusChangeListener(focusListener)
                .build()
            focusRequest = request
            audioManager.requestAudioFocus(request) == AudioManager.AUDIOFOCUS_REQUEST_GRANTED
        } else {
            @Suppress("DEPRECATION")
            audioManager.requestAudioFocus(focusListener, AudioManager.STREAM_MUSIC, AudioManager.AUDIOFOCUS_GAIN) == AudioManager.AUDIOFOCUS_REQUEST_GRANTED
        }
    }

    private fun pausePlayback() {
        try {
            if (player?.isPlaying == true) player?.pause()
        } catch (_: IllegalStateException) {
            // The stream may still be preparing; keep its selected station for a later resume.
        }
        isPlaying = false
        isBuffering = false
        if (currentUrl != null) {
            stopForeground(false)
            isForeground = false
            publishState()
        }
    }

    private fun stopPlayback() {
        releasePlayer()
        abandonAudioFocus()
        currentUrl = null
        currentTitle = ""
        isPlaying = false
        isBuffering = false
        failure = null
        mediaSession.isActive = false
        stopForeground(true)
        isForeground = false
        getSystemService(NotificationManager::class.java).cancel(NOTIFICATION_ID)
        stopSelf()
    }

    private fun failPlayback(message: String) {
        releasePlayer()
        abandonAudioFocus()
        isPlaying = false
        isBuffering = false
        failure = message
        stopForeground(true)
        isForeground = false
        publishState()
        stopSelf()
    }

    private fun releasePlayer() {
        try {
            player?.release()
        } catch (_: Exception) {
            // Nothing else to release.
        }
        player = null
    }

    private fun abandonAudioFocus() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            focusRequest?.let { audioManager.abandonAudioFocusRequest(it) }
            focusRequest = null
        } else {
            @Suppress("DEPRECATION")
            audioManager.abandonAudioFocus(focusListener)
        }
    }

    private fun startAsForeground() {
        val notification = buildNotification()
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            startForeground(NOTIFICATION_ID, notification, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK)
        } else {
            startForeground(NOTIFICATION_ID, notification)
        }
        isForeground = true
    }

    private fun publishState() {
        if (currentUrl == null) return
        mediaSession.isActive = true
        mediaSession.setMetadata(
            MediaMetadata.Builder()
                .putString(MediaMetadata.METADATA_KEY_TITLE, currentTitle)
                .putString(MediaMetadata.METADATA_KEY_ARTIST, "رسالة خير")
                .build()
        )
        val playbackState = when {
            isBuffering -> PlaybackState.STATE_CONNECTING
            isPlaying -> PlaybackState.STATE_PLAYING
            else -> PlaybackState.STATE_PAUSED
        }
        mediaSession.setPlaybackState(
            PlaybackState.Builder()
                .setActions(PlaybackState.ACTION_PLAY or PlaybackState.ACTION_PAUSE or PlaybackState.ACTION_PLAY_PAUSE or PlaybackState.ACTION_STOP)
                .setState(playbackState, PlaybackState.PLAYBACK_POSITION_UNKNOWN, if (isPlaying) 1f else 0f)
                .build()
        )
        val manager = getSystemService(NotificationManager::class.java)
        if (isForeground) {
            manager.notify(NOTIFICATION_ID, buildNotification())
        } else {
            manager.notify(NOTIFICATION_ID, buildNotification())
        }
    }

    private fun createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(CHANNEL_ID, "مشغل الصوتيات — رسالة خير", NotificationManager.IMPORTANCE_LOW).apply {
                description = "عناصر التحكم في بث إذاعات القرآن"
                setShowBadge(false)
            }
            getSystemService(NotificationManager::class.java).createNotificationChannel(channel)
        }
    }

    private fun buildNotification(): Notification {
        val toggleAction = if (isPlaying || isBuffering) ACTION_PAUSE else ACTION_PLAY
        val toggleIcon = if (isPlaying || isBuffering) android.R.drawable.ic_media_pause else android.R.drawable.ic_media_play
        val toggleLabel = if (isPlaying || isBuffering) "إيقاف مؤقت" else "تشغيل"
        val toggleIntent = Intent(this, RadioPlaybackService::class.java).apply {
            action = toggleAction
            putExtra(EXTRA_URL, currentUrl)
            putExtra(EXTRA_TITLE, currentTitle)
        }
        val togglePending = PendingIntent.getService(this, if (toggleAction == ACTION_PLAY) 1 else 2, toggleIntent, pendingIntentFlags())
        val stopIntent = Intent(this, RadioPlaybackService::class.java).setAction(ACTION_STOP)
        val stopPending = PendingIntent.getService(this, 3, stopIntent, pendingIntentFlags())
        val openIntent = Intent(this, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP)
        val openPending = PendingIntent.getActivity(this, 4, openIntent, pendingIntentFlags())
        val icon = if (applicationInfo.icon != 0) applicationInfo.icon else android.R.drawable.ic_media_play
        val builder = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) Notification.Builder(this, CHANNEL_ID) else Notification.Builder(this)

        builder.setSmallIcon(icon)
            .setContentTitle("مشغل الصوتيات — رسالة خير")
            .setContentText(currentTitle.ifBlank { "البث القرآني" })
            .setContentIntent(openPending)
            .setCategory(Notification.CATEGORY_TRANSPORT)
            .setVisibility(Notification.VISIBILITY_PUBLIC)
            .setOnlyAlertOnce(true)
            .setOngoing(isPlaying || isBuffering)
            .addAction(Notification.Action.Builder(toggleIcon, toggleLabel, togglePending).build())
            .addAction(Notification.Action.Builder(android.R.drawable.ic_menu_close_clear_cancel, "إيقاف", stopPending).build())
            .setStyle(
                Notification.MediaStyle()
                    .setMediaSession(mediaSession.sessionToken)
                    .setShowActionsInCompactView(0, 1)
            )
        return builder.build()
    }

    private fun pendingIntentFlags(): Int {
        return PendingIntent.FLAG_UPDATE_CURRENT or if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) PendingIntent.FLAG_IMMUTABLE else 0
    }

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onDestroy() {
        releasePlayer()
        abandonAudioFocus()
        mediaSession.release()
        super.onDestroy()
    }

    companion object {
        const val ACTION_PLAY = "com.hanyakl.resaletkhair.radio.PLAY"
        const val ACTION_PAUSE = "com.hanyakl.resaletkhair.radio.PAUSE"
        const val ACTION_STOP = "com.hanyakl.resaletkhair.radio.STOP"
        const val EXTRA_URL = "stream_url"
        const val EXTRA_TITLE = "station_title"
        private const val CHANNEL_ID = "risala_radio_playback"
        private const val NOTIFICATION_ID = 4201
        private val ALLOWED_HOSTS = setOf("qurango.net", "backup.qurango.net", "usa3.fastcast4u.com", "cdn.islamic.network", "alquran.cloud", "everyayah.com", "mp3quran.net", "www.mp3quran.net", "server.mp3quran.net", "radioislam.org.za")

        @Volatile private var currentUrl: String? = null
        @Volatile private var currentTitle: String = ""
        @Volatile private var isPlaying: Boolean = false
        @Volatile private var isBuffering: Boolean = false
        @Volatile private var failure: String? = null

        fun stateJson(): String = JSONObject()
            .put("type", "state")
            .put("playing", isPlaying)
            .put("buffering", isBuffering)
            .put("title", currentTitle)
            .put("error", failure ?: JSONObject.NULL)
            .toString()

        fun play(context: Context, url: String, title: String) {
            val intent = Intent(context, RadioPlaybackService::class.java)
                .setAction(ACTION_PLAY)
                .putExtra(EXTRA_URL, url)
                .putExtra(EXTRA_TITLE, title)
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) context.startForegroundService(intent) else context.startService(intent)
        }

        fun command(context: Context, action: String) {
            val intent = Intent(context, RadioPlaybackService::class.java).setAction(action)
            if (action == ACTION_PLAY && Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) context.startForegroundService(intent) else context.startService(intent)
        }
    }
}
