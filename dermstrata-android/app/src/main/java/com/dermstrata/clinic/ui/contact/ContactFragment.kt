package com.dermstrata.clinic.ui.contact

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Toast
import androidx.fragment.app.Fragment
import androidx.fragment.app.viewModels
import com.dermstrata.clinic.R
import com.dermstrata.clinic.data.FallbackData
import com.dermstrata.clinic.data.model.Settings
import com.dermstrata.clinic.databinding.FragmentContactBinding
import com.dermstrata.clinic.util.Resource
import com.dermstrata.clinic.util.dialPhone
import com.dermstrata.clinic.util.openMapsDestination
import com.dermstrata.clinic.util.openUrl
import com.dermstrata.clinic.util.openWhatsApp
import com.dermstrata.clinic.util.sendEmail

class ContactFragment : Fragment() {

    private var _binding: FragmentContactBinding? = null
    private val binding get() = _binding!!

    private val viewModel: ContactViewModel by viewModels()
    private var settings: Settings = FallbackData.settings

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?, savedInstanceState: Bundle?
    ): View {
        _binding = FragmentContactBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)

        bindSettings(settings)

        binding.submitButton.setOnClickListener { submit() }
        binding.textAddress.setOnClickListener {
            requireContext().openMapsDestination(settings.address)
        }
        binding.textPhone.setOnClickListener {
            requireContext().dialPhone(settings.phone)
        }
        binding.whatsappButton.setOnClickListener { requireContext().openWhatsApp(settings.phone) }
        binding.callButton.setOnClickListener { requireContext().dialPhone(settings.phone) }
        binding.emailButton.setOnClickListener { requireContext().sendEmail(settings.email) }
        binding.instagramButton.setOnClickListener {
            requireContext().openUrl(getString(R.string.instagram_url))
        }

        viewModel.settings.observe(viewLifecycleOwner) {
            settings = it
            bindSettings(it)
        }
        viewModel.submitState.observe(viewLifecycleOwner) { handleSubmitState(it) }

        viewModel.loadSettings()
    }

    private fun bindSettings(s: Settings) {
        binding.textAddress.text = s.address
        binding.textPhone.text = s.phone
        binding.textHours.text = s.hours
    }

    private fun submit() {
        val name = binding.inputName.text?.toString()?.trim().orEmpty()
        val email = binding.inputEmail.text?.toString()?.trim().orEmpty()
        val phone = binding.inputPhone.text?.toString()?.trim().orEmpty()
        val subject = binding.inputSubject.text?.toString()?.trim().orEmpty()
        val message = binding.inputMessage.text?.toString()?.trim().orEmpty()

        if (name.isEmpty() || phone.isEmpty() || message.isEmpty()) {
            Toast.makeText(requireContext(), "Please add your name, phone and message", Toast.LENGTH_SHORT).show()
            return
        }
        viewModel.submit(name, email, phone, subject, message)
    }

    private fun handleSubmitState(state: Resource<Unit>) {
        when (state) {
            is Resource.Loading -> {
                binding.progress.visibility = View.VISIBLE
                binding.submitButton.isEnabled = false
            }
            is Resource.Success -> {
                binding.progress.visibility = View.GONE
                binding.submitButton.isEnabled = true
                Toast.makeText(requireContext(), R.string.message_sent, Toast.LENGTH_LONG).show()
                clearForm()
                viewModel.resetSubmitState()
            }
            is Resource.Error -> {
                binding.progress.visibility = View.GONE
                binding.submitButton.isEnabled = true
                Toast.makeText(requireContext(), R.string.message_error, Toast.LENGTH_LONG).show()
                viewModel.resetSubmitState()
            }
            is Resource.Idle -> {
                binding.progress.visibility = View.GONE
                binding.submitButton.isEnabled = true
            }
        }
    }

    private fun clearForm() {
        binding.inputName.text?.clear()
        binding.inputEmail.text?.clear()
        binding.inputPhone.text?.clear()
        binding.inputSubject.text?.clear()
        binding.inputMessage.text?.clear()
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
