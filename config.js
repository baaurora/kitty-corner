/* Kitty Corner configuration.
   FUNCTION_URL is filled in after the Supabase edge function is deployed.
   When it is empty, the app runs fully local (localStorage only) and the
   lock screen checks DEV_PASSWORD -- handy for previewing before deploy. */
window.CONFIG = {
  FUNCTION_URL: "", // e.g. https://<project-ref>.supabase.co/functions/v1/sync
  REQUIRE_PASSWORD: false, // set true to bring back the lock screen
  DEV_PASSWORD: "2alexarae", // used only when REQUIRE_PASSWORD is true (and no backend)
  // Strava: paste a deployed Cloudflare Worker URL here to turn on "Connect Strava".
  // Empty for now - Kitty Corner runs fully local (its own storage key). A cat-specific
  // Strava/Google worker can be wired later without colliding with Bunny Meadow's.
  STRAVA_WORKER_URL: "",
  // Google sign-in (optional cloud backup + sync). Empty = local-only (data stays on the
  // device). Left off here because this app shares the github.io origin with Bunny Meadow,
  // so it would need its own storage namespace before turning sync on.
  GOOGLE_CLIENT_ID: "",
};
