// Live Google reviews via the Google Places API (Place Details).
// Returns overall rating, total count, and up to 5 recent reviews.
// Server-only (uses a secret key) — never import into a client component.

export interface PlaceReview {
  name: string
  role: string
  text: string
  rating: number
  photo?: string
}

export interface PlaceData {
  reviews: PlaceReview[]
  rating: number | null
  total: number | null
}

const KEY = process.env.GOOGLE_MAPS_API_KEY
const PLACE_ID = process.env.GOOGLE_PLACE_ID
const PLACE_QUERY =
  process.env.GOOGLE_PLACE_QUERY ||
  "Dr. Anu's Dermstrata Aesthetics and Laser Clinic, Kharghar, Navi Mumbai"

const EMPTY: PlaceData = { reviews: [], rating: null, total: null }

/** Resolve a Place ID from env, or look it up by name (cached a day). */
async function resolvePlaceId(): Promise<string | null> {
  if (PLACE_ID) return PLACE_ID
  if (!KEY) return null
  try {
    const url =
      'https://maps.googleapis.com/maps/api/place/findplacefromtext/json' +
      `?input=${encodeURIComponent(PLACE_QUERY)}` +
      `&inputtype=textquery&fields=place_id&key=${KEY}`
    const res = await fetch(url, { next: { revalidate: 86400 } })
    const data = await res.json()
    return data?.candidates?.[0]?.place_id ?? null
  } catch {
    return null
  }
}

/**
 * Fetches the clinic's Google rating + recent reviews. Cached for 30 minutes
 * (adjust the revalidate below to make it more/less "live"). Returns empty data
 * if the API isn't configured, so callers can fall back to CMS testimonials.
 */
export async function getGooglePlace(): Promise<PlaceData> {
  if (!KEY) return EMPTY
  try {
    const placeId = await resolvePlaceId()
    if (!placeId) return EMPTY

    const url =
      'https://maps.googleapis.com/maps/api/place/details/json' +
      `?place_id=${placeId}` +
      '&fields=reviews,rating,user_ratings_total' +
      '&reviews_sort=newest&reviews_no_translations=true' +
      `&key=${KEY}`

    const res = await fetch(url, { next: { revalidate: 1800 } })
    const data = await res.json()
    const result = data?.result
    if (!result) return EMPTY

    const reviews: PlaceReview[] = (result.reviews ?? [])
      .filter((r: any) => r?.text?.trim())
      .map((r: any) => ({
        name: r.author_name ?? 'Google user',
        role: r.relative_time_description || 'Google review',
        text: r.text as string,
        rating: Number(r.rating) || 5,
        photo: r.profile_photo_url,
      }))

    return {
      reviews,
      rating: typeof result.rating === 'number' ? result.rating : null,
      total: typeof result.user_ratings_total === 'number' ? result.user_ratings_total : null,
    }
  } catch {
    return EMPTY
  }
}
