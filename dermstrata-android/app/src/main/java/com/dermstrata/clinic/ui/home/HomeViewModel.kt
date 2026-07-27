package com.dermstrata.clinic.ui.home

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData
import androidx.lifecycle.viewModelScope
import com.dermstrata.clinic.DermstrataApp
import com.dermstrata.clinic.data.model.Service
import com.dermstrata.clinic.data.model.Settings
import com.dermstrata.clinic.data.model.Testimonial
import kotlinx.coroutines.launch

class HomeViewModel(app: Application) : AndroidViewModel(app) {

    private val repo = (app as DermstrataApp).repository

    private val _services = MutableLiveData<List<Service>>()
    val services: LiveData<List<Service>> = _services

    private val _testimonials = MutableLiveData<List<Testimonial>>()
    val testimonials: LiveData<List<Testimonial>> = _testimonials

    private val _settings = MutableLiveData<Settings>()
    val settings: LiveData<Settings> = _settings

    private val _loading = MutableLiveData(false)
    val loading: LiveData<Boolean> = _loading

    fun load() {
        viewModelScope.launch {
            _loading.value = true
            _settings.value = repo.getSettings()
            _services.value = repo.getServices()
            _testimonials.value = repo.getTestimonials()
            _loading.value = false
        }
    }
}
