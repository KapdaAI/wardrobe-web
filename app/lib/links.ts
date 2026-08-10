/**
 * Outbound links and contacts, in one place.
 *
 * The download URL is deliberately version-less. GitHub redirects
 * /releases/latest/download/<asset> to the newest release's matching asset, so
 * cutting a release is all it takes to update the site — no rebuild, no
 * redeploy. This only works while the asset keeps a STABLE FILENAME: always
 * attach the APK as `fitted-android.apk` (the tag carries the version, the
 * filename must not). See docs/deploy-live.md.
 *
 * NOTE: these 404 for logged-out visitors while KapdaAI/wardrobe-app is
 * private. Make it public, or move releases to a public repo and change the
 * owner/repo below.
 */
const RELEASE_REPO = "https://github.com/KapdaAI/wardrobe-app";

export const ANDROID_APK = `${RELEASE_REPO}/releases/latest/download/fitted-android.apk`;

/** Release notes for whatever the current build is. */
export const ANDROID_RELEASE = `${RELEASE_REPO}/releases/latest`;

export const CONTACTS = [
  { name: "Harsh", email: "harshkeshari100@gmail.com" },
  { name: "Ashwath", email: "ash.me.cse@gmail.com" },
] as const;
