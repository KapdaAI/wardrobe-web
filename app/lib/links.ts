/**
 * Outbound links and contacts, in one place.
 *
 * NOTE: ANDROID_APK points at a release on KapdaAI/wardrobe-app, which is
 * currently a PRIVATE repo — the asset 404s for logged-out visitors. Make that
 * repo public, or re-upload the APK to a public releases repo, and update this
 * constant. Nothing else needs to change.
 */
export const ANDROID_APK =
  "https://github.com/KapdaAI/wardrobe-app/releases/download/v0.1.0/fitted-android-v0.1.0.apk";

/** Release notes page — a friendlier landing spot than a raw file download. */
export const ANDROID_RELEASE =
  "https://github.com/KapdaAI/wardrobe-app/releases/tag/v0.1.0";

export const APK_VERSION = "v0.1.0";
export const APK_SIZE = "42 MB";

export const CONTACTS = [
  { name: "Harsh", email: "harshkeshari100@gmail.com" },
  { name: "Ashwath", email: "ash.me.cse@gmail.com" },
] as const;
