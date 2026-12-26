package com.hanyakl.resaletkhair

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.media.RingtoneManager
import android.os.Build
import androidx.core.app.NotificationCompat

class PrayerAlarmReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent?) {
        if (intent?.action == Intent.ACTION_BOOT_COMPLETED || intent?.action == Intent.ACTION_MY_PACKAGE_REPLACED) {
            PrayerAlarmScheduler.scheduleNext(context)
            return
        }
        val key = intent?.getStringExtra("prayer_key") ?: return
        val label = intent.getStringExtra("prayer_label") ?: "الصلاة"
        val manager = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        val channelId = "rk_prayer_alarm"
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(channelId, "تنبيهات الصلاة — رسالة خير", NotificationManager.IMPORTANCE_HIGH).apply {
                description = "تنبيه مستقل لمواقيت الصلاة حتى عند إغلاق التطبيق"
                enableVibration(true)
                setSound(RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM), android.media.AudioAttributes.Builder().setUsage(android.media.AudioAttributes.USAGE_ALARM).build())
            }
            manager.createNotificationChannel(channel)
        }
        val open = PendingIntent.getActivity(context, 7100, Intent(context, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        val notification = NotificationCompat.Builder(context, channelId)
            .setSmallIcon(context.applicationInfo.icon.takeIf { it != 0 } ?: android.R.drawable.ic_lock_idle_alarm)
            .setContentTitle("حان الآن وقت صلاة $label")
            .setContentText("حيّ على الصلاة · رسالة خير")
            .setCategory(NotificationCompat.CATEGORY_ALARM)
            .setPriority(NotificationCompat.PRIORITY_MAX)
            .setAutoCancel(true)
            .setContentIntent(open)
            .build()
        manager.notify(7100 + key.hashCode(), notification)
        PrayerAlarmScheduler.scheduleNext(context)
    }
}
