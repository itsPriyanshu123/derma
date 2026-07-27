package com.dermstrata.clinic.ui.home

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
import androidx.fragment.app.viewModels
import androidx.navigation.fragment.findNavController
import androidx.recyclerview.widget.LinearLayoutManager
import com.dermstrata.clinic.R
import com.dermstrata.clinic.data.model.Settings
import com.dermstrata.clinic.databinding.FragmentHomeBinding
import com.dermstrata.clinic.util.dialPhone
import com.dermstrata.clinic.util.openWhatsApp

class HomeFragment : Fragment() {

    private var _binding: FragmentHomeBinding? = null
    private val binding get() = _binding!!

    private val viewModel: HomeViewModel by viewModels()

    private val servicesAdapter = ServiceHomeAdapter(onClick = { goToServices() })
    private val testimonialsAdapter = TestimonialAdapter()

    private var settings: Settings = com.dermstrata.clinic.data.FallbackData.settings

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?, savedInstanceState: Bundle?
    ): View {
        _binding = FragmentHomeBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)

        binding.servicesRecycler.layoutManager =
            LinearLayoutManager(requireContext(), LinearLayoutManager.HORIZONTAL, false)
        binding.servicesRecycler.adapter = servicesAdapter

        binding.testimonialsRecycler.layoutManager =
            LinearLayoutManager(requireContext(), LinearLayoutManager.HORIZONTAL, false)
        binding.testimonialsRecycler.adapter = testimonialsAdapter

        setupFeatures()

        binding.heroBook.setOnClickListener { requireContext().openWhatsApp(settings.phone) }
        binding.ctaBook.setOnClickListener { requireContext().openWhatsApp(settings.phone) }
        binding.ctaCall.setOnClickListener { requireContext().dialPhone(settings.phone) }
        binding.heroExplore.setOnClickListener { goToServices() }
        binding.viewAllServices.setOnClickListener { goToServices() }
        binding.aboutButton.setOnClickListener { findNavController().navigate(R.id.aboutFragment) }
        binding.locationsButton.setOnClickListener { findNavController().navigate(R.id.locationsFragment) }
        binding.analysisButton.setOnClickListener { findNavController().navigate(R.id.diagnosisFragment) }

        binding.swipeRefresh.setOnRefreshListener { viewModel.load() }

        observe()
        viewModel.load()
    }

    private fun observe() {
        viewModel.services.observe(viewLifecycleOwner) { servicesAdapter.submitList(it) }
        viewModel.testimonials.observe(viewLifecycleOwner) { testimonialsAdapter.submitList(it) }
        viewModel.settings.observe(viewLifecycleOwner) { settings = it }
        viewModel.loading.observe(viewLifecycleOwner) { binding.swipeRefresh.isRefreshing = it }
    }

    private fun setupFeatures() {
        binding.feature1.featureIcon.setImageResource(R.drawable.ic_star)
        binding.feature1.featureTitle.text = "4.9★ Rating"
        binding.feature1.featureDesc.text = "Trusted by thousands"

        binding.feature2.featureIcon.setImageResource(R.drawable.ic_shield)
        binding.feature2.featureTitle.text = "Advanced Tech"
        binding.feature2.featureDesc.text = "FDA-approved equipment"

        binding.feature3.featureIcon.setImageResource(R.drawable.ic_bolt)
        binding.feature3.featureTitle.text = "Expert Care"
        binding.feature3.featureDesc.text = "By Dr. Anushri Pangam"

        binding.feature4.featureIcon.setImageResource(R.drawable.ic_people)
        binding.feature4.featureTitle.text = "Holistic Approach"
        binding.feature4.featureDesc.text = "Personalized, patient-centric"
    }

    private fun goToServices() {
        findNavController().navigate(R.id.servicesFragment)
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
