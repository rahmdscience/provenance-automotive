import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
  // The archive is prerendered at build time, so serve cached pages from
  // Workers Static Assets instead of an external cache bucket.
  incrementalCache: staticAssetsIncrementalCache,
});
