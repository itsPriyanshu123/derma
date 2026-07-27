package com.dermstrata.clinic.ui.services

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
import androidx.fragment.app.viewModels
import com.dermstrata.clinic.data.FallbackData
import com.dermstrata.clinic.data.model.Settings
import com.dermstrata.clinic.databinding.FragmentServicesBinding
import com.dermstrata.clinic.util.openWhatsApp

class ServicesFragment : Fragment() {

    private var _binding: FragmentServicesBinding? = null
    private val binding get() = _binding!!

    private val viewModel: ServicesViewModel by viewModels()
    private var settings: Settings = FallbackData.settings

    private val adapter = ServiceAdapter(onBook = {
        requireContext().openWhatsApp(settings.phone, "Hi, I would like to book a ${it.title} consultation.")
    })

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?, savedInstanceState: Bundle?
    ): View {
        _binding = FragmentServicesBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        binding.servicesRecycler.adapter = adapter
        binding.swipeRefresh.setOnRefreshListener { viewModel.load() }

        viewModel.services.observe(viewLifecycleOwner) { adapter.submitList(it) }
        viewModel.settings.observe(viewLifecycleOwner) { settings = it }
        viewModel.loading.observe(viewLifecycleOwner) { binding.swipeRefresh.isRefreshing = it }

        viewModel.load()
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
