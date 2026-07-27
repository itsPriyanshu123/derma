package com.dermstrata.clinic.ui.diagnosis

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Toast
import androidx.activity.OnBackPressedCallback
import androidx.fragment.app.Fragment
import androidx.fragment.app.viewModels
import androidx.navigation.fragment.findNavController
import com.dermstrata.clinic.R
import com.dermstrata.clinic.databinding.FragmentDiagnosisBinding
import com.dermstrata.clinic.util.Resource
import com.dermstrata.clinic.util.openWhatsApp

class DiagnosisFragment : Fragment() {

    private var _binding: FragmentDiagnosisBinding? = null
    private val binding get() = _binding!!

    private val viewModel: DiagnosisViewModel by viewModels()

    private lateinit var optionAdapter: OptionAdapter

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?, savedInstanceState: Bundle?
    ): View {
        _binding = FragmentDiagnosisBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)

        optionAdapter = OptionAdapter { option ->
            val step = viewModel.step.value ?: 0
            if (step < viewModel.questions.size) {
                val q = viewModel.questions[step]
                viewModel.toggle(q, option.value)
                optionAdapter.submit(q.options, viewModel.selectedFor(q.id).toSet())
            }
        }
        binding.optionsRecycler.adapter = optionAdapter

        binding.backButton.setOnClickListener { viewModel.back() }
        binding.submitButton.setOnClickListener { onPrimaryAction() }
        binding.successWhatsApp.setOnClickListener { sendToDoctor() }
        binding.successDone.setOnClickListener { findNavController().popBackStack() }

        // System back navigates a step at a time.
        requireActivity().onBackPressedDispatcher.addCallback(
            viewLifecycleOwner,
            object : OnBackPressedCallback(true) {
                override fun handleOnBackPressed() {
                    val step = viewModel.step.value ?: 0
                    if (step > 0 && viewModel.submitState.value !is Resource.Success) {
                        viewModel.back()
                    } else {
                        isEnabled = false
                        findNavController().popBackStack()
                    }
                }
            }
        )

        viewModel.step.observe(viewLifecycleOwner) { render(it) }
        viewModel.submitState.observe(viewLifecycleOwner) { handleSubmit(it) }
    }

    private fun render(step: Int) {
        val total = viewModel.questions.size + 1
        binding.stepCount.text = "Step ${step + 1} of $total"
        binding.progress.setProgressCompat(((step + 1) * 100) / total, true)
        binding.backButton.visibility = if (step > 0) View.VISIBLE else View.INVISIBLE

        if (step < viewModel.questions.size) {
            val q = viewModel.questions[step]
            binding.stepTitle.text = q.title
            binding.stepSubtitle.text = q.subtitle ?: ""
            binding.stepSubtitle.visibility = if (q.subtitle == null) View.GONE else View.VISIBLE
            binding.optionsRecycler.visibility = View.VISIBLE
            binding.contactContainer.visibility = View.GONE
            binding.submitButton.visibility = View.VISIBLE
            binding.submitButton.text = "Next"
            binding.submitButton.setIconResource(R.drawable.ic_arrow_forward)
            optionAdapter.submit(q.options, viewModel.selectedFor(q.id).toSet())
        } else {
            // Contact step
            binding.stepTitle.text = "Almost done!"
            binding.stepSubtitle.text = "Where should the doctor reach you?"
            binding.stepSubtitle.visibility = View.VISIBLE
            binding.optionsRecycler.visibility = View.GONE
            binding.contactContainer.visibility = View.VISIBLE
            binding.submitButton.visibility = View.VISIBLE
            binding.submitButton.text = "Submit Analysis"
            binding.submitButton.setIconResource(R.drawable.ic_check)
            prefillContact()
        }
    }

    private fun onPrimaryAction() {
        val step = viewModel.step.value ?: 0
        if (step < viewModel.questions.size) {
            val q = viewModel.questions[step]
            if (viewModel.selectedFor(q.id).isEmpty()) {
                Toast.makeText(requireContext(), "Please select at least one option", Toast.LENGTH_SHORT).show()
                return
            }
            viewModel.next()
        } else {
            submit()
        }
    }

    private fun prefillContact() {
        if (binding.inputName.text.isNullOrEmpty()) binding.inputName.setText(viewModel.savedName)
        if (binding.inputPhone.text.isNullOrEmpty()) binding.inputPhone.setText(viewModel.savedPhone)
        if (binding.inputEmail.text.isNullOrEmpty()) binding.inputEmail.setText(viewModel.savedEmail)
    }

    private fun submit() {
        val name = binding.inputName.text?.toString()?.trim().orEmpty()
        val phone = binding.inputPhone.text?.toString()?.trim().orEmpty()
        val email = binding.inputEmail.text?.toString()?.trim().orEmpty()
        if (name.isEmpty() || phone.isEmpty()) {
            Toast.makeText(requireContext(), "Please enter your name and phone", Toast.LENGTH_SHORT).show()
            return
        }
        viewModel.submit(name, phone, email)
    }

    private fun handleSubmit(state: Resource<Unit>) {
        when (state) {
            is Resource.Loading -> {
                binding.submitProgress.visibility = View.VISIBLE
                binding.submitButton.visibility = View.GONE
                binding.backButton.isEnabled = false
            }
            is Resource.Success -> {
                showSuccess()
                sendToDoctor()
                viewModel.reset()
            }
            is Resource.Error -> {
                binding.submitProgress.visibility = View.GONE
                binding.submitButton.visibility = View.VISIBLE
                binding.backButton.isEnabled = true
                Toast.makeText(requireContext(), state.message, Toast.LENGTH_LONG).show()
            }
            is Resource.Idle -> Unit
        }
    }

    private fun showSuccess() {
        binding.progress.setProgressCompat(100, true)
        binding.stepCount.visibility = View.GONE
        binding.stepTitle.visibility = View.GONE
        binding.stepSubtitle.visibility = View.GONE
        binding.optionsRecycler.visibility = View.GONE
        binding.contactContainer.visibility = View.GONE
        binding.bottomBar.visibility = View.GONE
        binding.submitProgress.visibility = View.GONE
        binding.successContainer.visibility = View.VISIBLE
    }

    private fun sendToDoctor() {
        requireContext().openWhatsApp(viewModel.clinicPhone, viewModel.whatsAppMessage)
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
