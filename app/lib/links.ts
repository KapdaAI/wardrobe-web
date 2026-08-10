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
 * The owner must stay current. This pointed at the old `KapdaAI` org long after
 * the repo moved to `fittedhq` and kept working only via GitHub's rename
 * redirect — which disappears the moment anyone else registers that org name,
 * and the download button would then 404 with nothing in our logs to explain it.
 */
const RELEASE_REPO = "https://github.com/fittedhq/wardrobe-app";

export const ANDROID_APK = `${RELEASE_REPO}/releases/latest/download/fitted-android.apk`;

/** Release notes for whatever the current build is. */
export const ANDROID_RELEASE = `${RELEASE_REPO}/releases/latest`;

export const CONTACTS = [
  { name: "Harsh", email: "harshkeshari100@gmail.com" },
  { name: "Ashwath", email: "ash.me.cse@gmail.com" },
] as const;
