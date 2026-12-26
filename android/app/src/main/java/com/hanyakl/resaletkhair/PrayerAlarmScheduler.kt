package com.hanyakl.resaletkhair

import android.app.AlarmManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.os.Build
import org.json.JSONObject
import java.util.Calendar

object PrayerAlarmScheduler {
    private const val PREFS = "rk_prayer_alarm_native"
    private const val TIMES = "times"
    private const val ENABLED = "enabled"

    fun saveAndSchedule(context: Context, times: JSONObject, enabled: JSONObject) {
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
            .putString(TIMES, times.toString())
            .putString(ENABLED, enabled.toString())
            .apply()
        scheduleNext(context)
    }

    fun scheduleNext(context: Context) {
        val prefs = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
        val times = try { JSONObject(prefs.getString(TIMES, "{}") ?: "{}") } catch (_: Exception) { JSONObject() }
        val enabled = try { JSONObject(prefs.getString(ENABLED, "{}") ?: "{}") } catch (_: Exception) { JSONObject() }
        val manager = context.getSystemService(Context.ALARM_SERVICE) as AlarmManager
        val prayers = listOf("Fajr" to "الفجر", "Dhuhr" to "الظهر", "Asr" to "العصر", "Maghrib" to "المغرب", "Isha" to "العشاء")
        var nextAt = Long.MAX_VALUE
        var nextKey: String? = null
        var nextLabel = ""
        val now = System.currentTimeMillis()
        for ((key, label) in prayers) {
            val pi = pendingIntent(context, key, label)
            manager.cancel(pi)
            if (!enabled.optBoolean(key, false)) continue
            val raw = times.optString(key, "")
            val match = Regex("(\\d{1,2}):(\\d{2})").find(raw) ?: continue
            val calendar = Calendar.getInstance().apply {
                set(Calendar.HOUR_OF_DAY, match.groupValues[1].toInt())
                set(Calendar.MINUTE, match.groupValues[2].toInt())
                set(Calendar.SECOND, 0)
                set(Calendar.MILLISECOND, 0)
                if (timeInMillis <= now) add(Calendar.DAY_OF_YEAR, 1)
            }
            if (calendar.timeInMillis < nextAt) {
                nextAt = calendar.timeInMillis
                nextKey = key
                nextLabel = label
            }
        }
        if (nextKey != null) {
            val pi = pendingIntent(context, nextKey!!, nextLabel)
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S && manager.canScheduleExactAlarms()) {
                manager.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, nextAt, pi)
            } else {
                manager.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, nextAt, pi)
            }
        }
    }

    private fun pendingIntent(context: Context, key: String, label: String): PendingIntent {
        val intent = Intent(context, PrayerAlarmReceiver::class.java).apply {
            action = "com.hanyakl.resaletkhair.PRAYER_ALARM.$key"
            putExtra("prayer_key", key)
            putExtra("prayer_label", label)
        }
        return PendingIntent.getBroadcast(context, key.hashCode(), intent, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
    }
}
