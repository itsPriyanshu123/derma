package com.dermstrata.clinic.ui.locations

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
import com.dermstrata.clinic.data.FallbackData
import com.dermstrata.clinic.databinding.FragmentLocationsBinding
import com.dermstrata.clinic.util.openUrl
import com.dermstrata.clinic.util.openWhatsApp

class LocationsFragment : Fragment() {

    private var _binding: FragmentLocationsBinding? = null
    private val binding get() = _binding!!

    private val adapter = LocationAdapter(
        onBook = { loc ->
            requireContext().openWhatsApp(
                loc.phone,
                "Hi, I would like to book an appointment at ${loc.name}"
            )
        },
        onDirections = { loc -> requireContext().openUrl(loc.mapUrl) }
    )

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?, savedInstanceState: Bundle?
    ): View {
        _binding = FragmentLocationsBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        binding.locationsRecycler.adapter = adapter
        adapter.submitList(FallbackData.locations)
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
