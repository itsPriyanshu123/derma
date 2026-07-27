package com.dermstrata.clinic.ui.offers

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData
import androidx.lifecycle.viewModelScope
import com.dermstrata.clinic.DermstrataApp
import com.dermstrata.clinic.data.model.Offer
import kotlinx.coroutines.launch

class OffersViewModel(app: Application) : AndroidViewModel(app) {

    private val repo = (app as DermstrataApp).repository

    private val _offers = MutableLiveData<List<Offer>>()
    val offers: LiveData<List<Offer>> = _offers

    private val _loading = MutableLiveData(false)
    val loading: LiveData<Boolean> = _loading

    var clinicPhone: String = "+91 7045 120 092"
        private set

    fun load() {
        viewModelScope.launch {
            _loading.value = true
            clinicPhone = repo.getSettings().phone
            _offers.value = repo.getOffers()
            _loading.value = false
        }
    }
}
