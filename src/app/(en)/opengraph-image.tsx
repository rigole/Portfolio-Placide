import { dictionaries } from "@/content/dictionary";
import { createSharingImage, SHARING_IMAGE_SIZE } from "@/lib/sharing-image";

export const alt = dictionaries.en.meta.title;
export const size = SHARING_IMAGE_SIZE;
export const contentType = "image/png";

export default function Image() {
  return createSharingImage("en");
}
