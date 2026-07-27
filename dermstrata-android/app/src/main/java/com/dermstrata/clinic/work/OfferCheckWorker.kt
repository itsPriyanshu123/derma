package com.dermstrata.clinic.work

import android.content.Context
import androidx.work.CoroutineWorker
import androidx.work.WorkerParameters
import com.dermstrata.clinic.data.SessionManager
import com.dermstrata.clinic.data.remote.Network
import com.dermstrata.clinic.notifications.OfferNotifier

/**
 * Periodically checks Supabase for the newest active offer and posts a local
 * notification when a new one appears (pushed by the admin). This is the
 * no-Firebase approach; for instant push, wire FCM (see README).
 */
class OfferCheckWorker(
    context: Context,
    params: WorkerParameters
) : CoroutineWorker(context, params) {

    override suspend fun doWork(): Result {
        val api = Network.api ?: return Result.success()
        val offers = runCatching { api.getOffers() }.getOrNull() ?: return Result.success()
        val latest = offers.firstOrNull() ?: return Result.success()

        val session = SessionManager(applicationContext)

        // On the first ever run, remember the current latest without notifying —
        // so we don't fire for offers that existed before install.
        if (!session.offersInitialized) {
            session.offersInitialized = true
            session.lastSeenOfferId = latest.id
            return Result.success()
        }

        if (session.lastSeenOfferId != latest.id) {
            session.lastSeenOfferId = latest.id
            OfferNotifier.show(applicationContext, latest)
        }
        return Result.success()
    }
}
