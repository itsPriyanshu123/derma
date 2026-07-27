package com.dermstrata.clinic

import android.Manifest
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.RenderEffect
import android.graphics.Shader
import android.os.Build
import android.os.Bundle
import android.util.Log
import android.view.Menu
import android.view.MenuItem
import android.view.View
import android.widget.Toast
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import androidx.lifecycle.lifecycleScope
import androidx.navigation.NavController
import androidx.navigation.fragment.NavHostFragment
import androidx.navigation.ui.AppBarConfiguration
import androidx.navigation.ui.navigateUp
import androidx.navigation.ui.onNavDestinationSelected
import androidx.navigation.ui.setupWithNavController
import com.dermstrata.clinic.auth.AuthManager
import com.dermstrata.clinic.databinding.ActivityMainBinding
import kotlinx.coroutines.launch

class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding
    private lateinit var appBarConfiguration: AppBarConfiguration
    private lateinit var navController: NavController
    private val session by lazy { (application as DermstrataApp).session }
    private val authManager by lazy { AuthManager(session) }

    private val notificationPermissionLauncher =
        registerForActivityResult(ActivityResultContracts.RequestPermission()) { /* no-op */ }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setSupportActionBar(binding.toolbar)

        // Get the NavController from the NavHostFragment (reliable with
        // FragmentContainerView; Activity.findNavController() is not, in onCreate).
        val navHostFragment = supportFragmentManager
            .findFragmentById(R.id.nav_host_fragment) as NavHostFragment
        navController = navHostFragment.navController

        // Bottom-nav destinations are the top-level ones.
        appBarConfiguration = AppBarConfiguration(
            setOf(
                R.id.homeFragment,
                R.id.servicesFragment,
                R.id.galleryFragment,
                R.id.blogFragment,
                R.id.contactFragment
            )
        )

        binding.toolbar.setupWithNavController(navController, appBarConfiguration)
        binding.bottomNav.setupWithNavController(navController)

        binding.loginGoogle.setOnClickListener { signIn() }
        binding.loginGuest.setOnClickListener { hideLoginGate() }

        maybeRequestNotificationPermission()

        // Gate the app behind sign-in (guest allowed) whenever not signed in.
        if (session.isSignedIn) hideLoginGate() else showLoginGate()

        // Handle an OAuth redirect that launched/returned to the app.
        handleAuthRedirect(intent)
    }

    private fun showLoginGate() {
        binding.loginOverlay.visibility = View.VISIBLE
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            binding.contentRoot.setRenderEffect(
                RenderEffect.createBlurEffect(30f, 30f, Shader.TileMode.CLAMP)
            )
        }
    }

    private fun hideLoginGate() {
        binding.loginOverlay.visibility = View.GONE
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            binding.contentRoot.setRenderEffect(null)
        }
    }

    private fun signIn() {
        if (!authManager.startGoogleOAuth(this)) {
            Log.e(TAG, "Google sign-in not configured")
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        handleAuthRedirect(intent)
    }

    private fun handleAuthRedirect(intent: Intent?) {
        val data = intent?.data ?: return
        if (data.scheme == "dermstrata" && data.host == "auth-callback") {
            lifecycleScope.launch {
                authManager.completeOAuth(data)
                    .onSuccess {
                        hideLoginGate()
                        Log.i(TAG, "Signed in as $it")
                    }
                    .onFailure {
                        Log.e(TAG, "OAuth completion failed: ${it.message}", it)
                    }
            }
        }
    }

    private fun maybeRequestNotificationPermission() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            val granted = ContextCompat.checkSelfPermission(
                this, Manifest.permission.POST_NOTIFICATIONS
            ) == PackageManager.PERMISSION_GRANTED
            if (!granted) {
                notificationPermissionLauncher.launch(Manifest.permission.POST_NOTIFICATIONS)
            }
        }
    }

    override fun onCreateOptionsMenu(menu: Menu): Boolean {
        menuInflater.inflate(R.menu.top_app_bar_menu, menu)
        return true
    }

    override fun onOptionsItemSelected(item: MenuItem): Boolean {
        when (item.itemId) {
            R.id.action_share -> { shareApp(); return true }
            R.id.action_account -> { onAccountClicked(); return true }
        }
        // Remaining menu item ids match nav destination ids (about/locations) -> auto navigate.
        return item.onNavDestinationSelected(navController) || super.onOptionsItemSelected(item)
    }

    private fun onAccountClicked() {
        if (session.isSignedIn) {
            AlertDialog.Builder(this)
                .setTitle("Account")
                .setMessage("Signed in as ${session.displayName}\n${session.email}")
                .setPositiveButton("Sign out") { _, _ ->
                    authManager.signOut()
                    Toast.makeText(this, "Signed out", Toast.LENGTH_SHORT).show()
                    showLoginGate()
                }
                .setNegativeButton("Close", null)
                .show()
        } else {
            signIn()
        }
    }

    /** Shares a link to the app/website via the system share sheet. */
    private fun shareApp() {
        val intent = Intent(Intent.ACTION_SEND).apply {
            type = "text/plain"
            putExtra(Intent.EXTRA_SUBJECT, getString(R.string.app_name))
            putExtra(Intent.EXTRA_TEXT, getString(R.string.share_text))
        }
        startActivity(Intent.createChooser(intent, "Share ${getString(R.string.app_name)}"))
    }

    override fun onSupportNavigateUp(): Boolean {
        return navController.navigateUp(appBarConfiguration) || super.onSupportNavigateUp()
    }

    private companion object {
        const val TAG = "DermstrataAuth"
    }
}
