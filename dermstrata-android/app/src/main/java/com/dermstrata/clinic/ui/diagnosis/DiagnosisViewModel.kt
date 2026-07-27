package com.dermstrata.clinic.ui.diagnosis

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData
import androidx.lifecycle.viewModelScope
import com.dermstrata.clinic.DermstrataApp
import com.dermstrata.clinic.data.model.AssessmentRequest
import com.dermstrata.clinic.util.Resource
import kotlinx.coroutines.launch

class DiagnosisViewModel(app: Application) : AndroidViewModel(app) {

    private val repo = (app as DermstrataApp).repository
    private val session = (app as DermstrataApp).session

    val questions = DiagnosisData.QUESTIONS

    /** Current step: 0..questions.lastIndex = questions, questions.size = contact step. */
    private val _step = MutableLiveData(0)
    val step: LiveData<Int> = _step

    val contactStepIndex = questions.size

    // Each question can hold one (single-select) or several (multi-select) values.
    private val answers = LinkedHashMap<String, MutableList<String>>()

    private val _submitState = MutableLiveData<Resource<Unit>>(Resource.Idle)
    val submitState: LiveData<Resource<Unit>> = _submitState

    var clinicPhone: String = "+91 7045 120 092"
        private set

    var whatsAppMessage: String = ""
        private set

    val savedName get() = session.name
    val savedPhone get() = session.phone
    val savedEmail get() = session.email

    init {
        viewModelScope.launch {
            clinicPhone = repo.getSettings().phone
        }
    }

    fun selectedFor(questionId: String): List<String> = answers[questionId] ?: emptyList()

    /** Toggle a value: replaces for single-select, adds/removes for multi-select. */
    fun toggle(question: Question, value: String) {
        if (question.multiSelect) {
            val list = answers.getOrPut(question.id) { mutableListOf() }
            if (list.contains(value)) list.remove(value) else list.add(value)
            if (list.isEmpty()) answers.remove(question.id)
        } else {
            answers[question.id] = mutableListOf(value)
        }
    }

    fun next() {
        val next = (_step.value ?: 0) + 1
        if (next <= contactStepIndex) _step.value = next
    }

    fun back() {
        val s = _step.value ?: 0
        if (s > 0) _step.value = s - 1
    }

    private fun flatAnswers(): Map<String, String> =
        answers.mapValues { it.value.joinToString(", ") }

    fun submit(name: String, phone: String, email: String) {
        viewModelScope.launch {
            _submitState.value = Resource.Loading
            session.saveContact(name, phone, email)

            val flat = flatAnswers()
            val request = AssessmentRequest(
                userId = session.userId,
                name = name,
                phone = phone,
                email = email,
                age = flat["age"],
                gender = flat["gender"],
                primaryConcern = flat["concern"],
                skinType = flat["skin_type"],
                duration = flat["duration"],
                severitySelf = flat["severity_self"],
                occasion = flat["occasion"],
                currentCare = flat["current_care"],
                answers = flat
            )

            whatsAppMessage = buildMessage(name, phone, email, flat)
            val result = repo.submitAssessment(request)
            _submitState.value = result.fold(
                onSuccess = { Resource.Success(Unit) },
                onFailure = { Resource.Error(it.message ?: "Submission failed") }
            )
        }
    }

    private fun buildMessage(
        name: String,
        phone: String,
        email: String,
        flat: Map<String, String>
    ): String {
        return buildString {
            appendLine("🧴 *New Skin Assessment — Dermstrata*")
            appendLine()
            appendLine("*Name:* $name")
            appendLine("*Phone:* $phone")
            if (email.isNotBlank()) appendLine("*Email:* $email")
            appendLine()
            // Print answers in question order, with friendly labels.
            questions.forEach { q ->
                val value = flat[q.id]
                if (!value.isNullOrBlank()) {
                    val label = DiagnosisData.LABELS[q.id] ?: q.id
                    appendLine("• $label: $value")
                }
            }
            appendLine()
            append("Please grade severity & suggest a course of action. — via Dermstrata app")
        }.trim()
    }

    fun reset() {
        _submitState.value = Resource.Idle
    }
}
