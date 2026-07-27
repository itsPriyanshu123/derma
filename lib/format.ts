// Pure formatting helpers — safe to import in both Server and Client Components
// (no Supabase / server-only imports here).

/** The clinic's Instagram profile. */
export const INSTAGRAM_URL = 'https://www.instagram.com/dermstrata.clinic.kharghar'

/**
 * Android app download — a Google Drive FOLDER holding the latest APK.
 * Replace YOUR_FOLDER_ID with your Drive folder id, or override with
 * NEXT_PUBLIC_APP_DOWNLOAD_URL.
 */
export const APP_DOWNLOAD_URL =
  process.env.NEXT_PUBLIC_APP_DOWNLOAD_URL ||
  'https://drive.google.com/drive/folders/1eFoJxlIqtCfy2bjITiz0sKgn591ZZQYD'

/** Build a wa.me link from any phone string, optionally with a prefilled message. */
export function waHref(phone: string, text?: string): string {
  const digits = (phone || '').replace(/\D/g, '')
  const base = `https://wa.me/${digits}`
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}

/** Build a tel: link, keeping the leading + and digits only. */
export function telHref(phone: string): string {
  return `tel:${(phone || '').replace(/[^\d+]/g, '')}`
}
