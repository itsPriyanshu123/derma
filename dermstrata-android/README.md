# Dermstrata — Android App

Native Android app for **Dr. Anu's Dermstrata Aesthetics & Laser Clinic**, mirroring the
website. Built with **Kotlin + MVVM + XML views**, sharing the **same Supabase backend**
as the web app (services, testimonials, blog, appointments, settings).

## Tech stack

- Kotlin, **MVVM** (ViewModel + LiveData + Repository)
- XML layouts + **ViewBinding** (no Jetpack Compose)
- **Navigation Component** + BottomNavigationView (7 screens)
- **Retrofit + Gson + Coroutines** → Supabase PostgREST REST API
- **Glide** for images, **Material 3** components
- Static **fallback content** so the app runs even without Supabase configured

## Screens (mirrors the website)

| Screen | Source |
|--------|--------|
| Home | Hero, services preview, why-choose-us, testimonials, CTA |
| Services | Live from `services` table |
| Gallery | Curated local set (same images as the site) |
| Blog | Live from `blog_posts` (published only) |
| Contact | Form → inserts into `appointments`; WhatsApp / Call / Email / Instagram |
| About | Doctor profile, credentials, stats, philosophy |
| Locations | Two Kharghar branches, WhatsApp + Directions |

About & Locations are in the top-right overflow menu (⋮) and on the Home screen.

## Project structure

```
app/src/main/
├── java/com/dermstrata/clinic/
│   ├── DermstrataApp.kt          # Application + repository holder
│   ├── MainActivity.kt           # Toolbar + bottom nav + NavHost
│   ├── data/
│   │   ├── model/Models.kt       # Service, Testimonial, BlogPost, Settings, ...
│   │   ├── remote/               # SupabaseApi (Retrofit) + Network
│   │   ├── FallbackData.kt       # Built-in content (mirrors website)
│   │   └── repository/ContentRepository.kt
│   ├── ui/                       # home / services / gallery / blog / about / locations / contact
│   │   └── <screen>/             # Fragment + ViewModel + Adapter
│   └── util/                     # Resource, intent + format extensions
└── res/                          # layouts, drawables (icons/gradients), nav_graph, menus, theme
```

## Setup

1. **Open in Android Studio** (Koala or newer). Let it sync — it will download the
   Gradle wrapper and any missing SDK components.
   - If Studio reports a **Gradle / Android Gradle Plugin compatibility** warning,
     accept the suggested AGP upgrade (**Tools → AGP Upgrade Assistant**), or set the
     `distributionUrl` in `gradle/wrapper/gradle-wrapper.properties` to a Gradle
     version matching your AGP.

2. **Connect Supabase (optional but recommended).** Use the **same project** as the
   website. Add your keys to `gradle.properties`:
   ```properties
   SUPABASE_URL=https://your-project-ref.supabase.co
   SUPABASE_ANON_KEY=your-anon-public-key
   ```
   (Do **not** commit real keys. For CI, pass them as `-PSUPABASE_URL=... -PSUPABASE_ANON_KEY=...`.)

   > The database schema/RLS is already created by the website's `supabase/schema.sql`.
   > The app reads with the public `anon` key (RLS allows public read + appointment insert),
   > exactly like the website.

3. **Run** on an emulator or device (min SDK 24 / Android 7.0).

## Skin Analysis, Offers & extra tables

Run these extra SQL files (Supabase → SQL Editor) once, alongside the website's `schema.sql`:
- `supabase/skin_assessments.sql` — stores diagnosis submissions (doctor grades them in admin → "Skin Analyses").
- `supabase/offers.sql` — promotional offers (managed in admin → "Offers", shown in the app + notified).

## Google Sign-In (social login)

Native Google sign-in exchanged for a Supabase session. Optional — the app runs
anonymously if it's not configured.

1. **Supabase → Authentication → Providers → Google:** enable it, and paste your
   Google **Web client** ID and secret.
2. **Google Cloud Console → Credentials:** create OAuth client IDs:
   - a **Web application** client (its ID goes to Supabase *and* into the app), and
   - an **Android** client with your app's package name `com.dermstrata.clinic` and
     your signing **SHA-1** (debug or release).
3. Put the **Web** client id in `gradle.properties`:
   ```properties
   GOOGLE_WEB_CLIENT_ID=xxxxxxxx.apps.googleusercontent.com
   ```
4. Rebuild. Tap the **account icon** in the toolbar to sign in; the diagnosis form
   then pre-fills the user's name/email, and assessments are tied to their Supabase id.

## Offers & notifications

- The admin creates offers in **admin → Offers**. The app shows active offers under
  the toolbar overflow **⋮ → Offers**, with a "Claim this offer" WhatsApp button.
- A background **WorkManager** job checks for new offers roughly every 6 hours and posts
  a **local notification** when the admin publishes a new one (no Firebase needed).
  Android 13+ asks for the notification permission on first launch.
- **Want instant push** (the moment the admin hits save)? That needs **Firebase Cloud
  Messaging (FCM)**: add a Firebase project + `google-services.json`, store device FCM
  tokens in Supabase, and trigger a send from a Supabase Edge Function / DB webhook on
  offer insert. The current local-poll approach is the no-Firebase version — say the
  word and I'll wire full FCM.

## Behaviour without Supabase

If `SUPABASE_URL` / `SUPABASE_ANON_KEY` are blank, the app uses the bundled
`FallbackData` (same content as the website's static fallback). The contact form
still completes (it just isn't stored) — WhatsApp/Call remain available as direct
booking channels.

## Notes

- Content edited in the website's **/admin CMS** appears in the app automatically
  (both read the same tables). Pull-to-refresh on Home/Services/Blog re-fetches.
- Images are loaded from URLs stored in the CMS (Unsplash by default). Swap them in
  the CMS to use the clinic's own photos.
- Phone/WhatsApp/Instagram all derive from the `settings` table, matching the website.
