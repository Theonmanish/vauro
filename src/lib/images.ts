import { SITE_CONFIG } from "@/config/constants";
import type { ImageAsset } from "@/types/site";

export function getImageAsset(imageKey: string): ImageAsset {
  const asset = SITE_CONFIG.images[imageKey];
  if (!asset) {
    throw new Error(
      `Image key "${imageKey}" was not found in SITE_CONFIG.images. Check src/config/constants.ts.`
    );
  }
  return asset;
}
