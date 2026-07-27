package com.dermstrata.clinic.ui.offers

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
import androidx.fragment.app.viewModels
import com.dermstrata.clinic.databinding.FragmentOffersBinding
import com.dermstrata.clinic.util.openWhatsApp

class OffersFragment : Fragment() {

    private var _binding: FragmentOffersBinding? = null
    private val binding get() = _binding!!

    private val viewModel: OffersViewModel by viewModels()

    private val adapter = OfferAdapter(onClaim = { offer ->
        requireContext().openWhatsApp(
            viewModel.clinicPhone,
            "Hi, I'd like to claim the offer: ${offer.title}" +
                if (offer.discount.isNotBlank()) " (${offer.discount})" else ""
        )
    })

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?, savedInstanceState: Bundle?
    ): View {
        _binding = FragmentOffersBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        binding.offersRecycler.adapter = adapter
        binding.swipeRefresh.setOnRefreshListener { viewModel.load() }

        viewModel.offers.observe(viewLifecycleOwner) { offers ->
            adapter.submitList(offers)
            binding.emptyView.visibility = if (offers.isEmpty()) View.VISIBLE else View.GONE
        }
        viewModel.loading.observe(viewLifecycleOwner) { binding.swipeRefresh.isRefreshing = it }

        viewModel.load()
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
