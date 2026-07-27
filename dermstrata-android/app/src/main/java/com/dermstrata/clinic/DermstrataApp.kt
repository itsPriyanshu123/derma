package com.dermstrata.clinic

import android.app.Application
import androidx.work.Constraints
import androidx.work.ExistingPeriodicWorkPolicy
import androidx.work.NetworkType
import androidx.work.PeriodicWorkRequestBuilder
import androidx.work.WorkManager
import com.dermstrata.clinic.data.SessionManager
import com.dermstrata.clinic.data.repository.ContentRepository
import com.dermstrata.clinic.notifications.OfferNotifier
import com.dermstrata.clinic.work.OfferCheckWorker
import java.util.concurrent.TimeUnit

/** Holds the app-wide repository + session (simple manual DI via AndroidViewModel). */
class DermstrataApp : Application() {
    val repository: ContentRepository by lazy { ContentRepository() }
    val session: SessionManager by lazy { SessionManager(this) }

    override fun onCreate() {
        super.onCreate()
        OfferNotifier.createChannel(this)
        scheduleOfferChecks()
    }

    private fun scheduleOfferChecks() {
        val request = PeriodicWorkRequestBuilder<OfferCheckWorker>(6, TimeUnit.HOURS)
            .setConstraints(
                Constraints.Builder()
                    .setRequiredNetworkType(NetworkType.CONNECTED)
                    .build()
            )
            .build()

        WorkManager.getInstance(this).enqueueUniquePeriodicWork(
            "offer_check",
            ExistingPeriodicWorkPolicy.KEEP,
            request
        )
    }
}
