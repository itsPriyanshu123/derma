package com.dermstrata.clinic.notifications

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import com.dermstrata.clinic.MainActivity
import com.dermstrata.clinic.R
import com.dermstrata.clinic.data.model.Offer

object OfferNotifier {

    const val CHANNEL_ID = "offers"
    private const val CHANNEL_NAME = "Offers & Promotions"

    fun createChannel(context: Context) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                CHANNEL_ID, CHANNEL_NAME, NotificationManager.IMPORTANCE_DEFAULT
            ).apply { description = "New offers from Dermstrata" }
            val manager = context.getSystemService(NotificationManager::class.java)
            manager.createNotificationChannel(channel)
        }
    }

    fun show(context: Context, offer: Offer) {
        val title = if (offer.discount.isNotBlank()) {
            "${offer.discount} — ${offer.title}"
        } else {
            offer.title
        }

        val intent = Intent(context, MainActivity::class.java).apply {
            flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
        }
        val pendingIntent = PendingIntent.getActivity(
            context, 0, intent,
            PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
        )

        val notification = NotificationCompat.Builder(context, CHANNEL_ID)
            .setSmallIcon(R.drawable.ic_offer)
            .setContentTitle(title)
            .setContentText(offer.description.ifBlank { "Tap to view this exclusive offer." })
            .setStyle(NotificationCompat.BigTextStyle().bigText(offer.description))
            .setPriority(NotificationCompat.PRIORITY_DEFAULT)
            .setAutoCancel(true)
            .setContentIntent(pendingIntent)
            .build()

        try {
            NotificationManagerCompat.from(context).notify(offer.id.hashCode(), notification)
        } catch (e: SecurityException) {
            // POST_NOTIFICATIONS not granted — silently ignore.
        }
    }
}
