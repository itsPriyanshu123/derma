package com.dermstrata.clinic.ui.contact

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData
import androidx.lifecycle.viewModelScope
import com.dermstrata.clinic.DermstrataApp
import com.dermstrata.clinic.data.model.AppointmentRequest
import com.dermstrata.clinic.data.model.Settings
import com.dermstrata.clinic.util.Resource
import kotlinx.coroutines.launch

class ContactViewModel(app: Application) : AndroidViewModel(app) {

    private val repo = (app as DermstrataApp).repository

    private val _settings = MutableLiveData<Settings>()
    val settings: LiveData<Settings> = _settings

    private val _submitState = MutableLiveData<Resource<Unit>>(Resource.Idle)
    val submitState: LiveData<Resource<Unit>> = _submitState

    fun loadSettings() {
        viewModelScope.launch {
            _settings.value = repo.getSettings()
        }
    }

    fun submit(name: String, email: String, phone: String, subject: String, message: String) {
        viewModelScope.launch {
            _submitState.value = Resource.Loading
            val result = repo.submitAppointment(
                AppointmentRequest(name, email, phone, subject, message)
            )
            _submitState.value = result.fold(
                onSuccess = { Resource.Success(Unit) },
                onFailure = { Resource.Error(it.message ?: "Submission failed") }
            )
        }
    }

    fun resetSubmitState() {
        _submitState.value = Resource.Idle
    }
}
