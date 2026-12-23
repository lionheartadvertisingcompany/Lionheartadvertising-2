/**
 * Instant Strategy Call Calendar Booking Configuration
 * ----------------------------------------------------
 * Defaults to Lion Heart Advertising's live GoHighLevel 15-Minute Strategy & AI
 * Visibility Audit calendar (`mo2kN0aEr55WqdTATUAb`). Override anytime via
 * `NEXT_PUBLIC_GHL_BOOKING_URL` in `.env.local` or Vercel Environment Variables.
 */
export const CALENDAR_BOOKING_URL = (
  process.env.NEXT_PUBLIC_GHL_BOOKING_URL ||
  'https://api.leadconnectorhq.com/widget/booking/mo2kN0aEr55WqdTATUAb'
).trim()
