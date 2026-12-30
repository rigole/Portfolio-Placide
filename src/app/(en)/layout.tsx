import { RootDocument } from "@/app/RootDocument";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata("en");

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument language="en">{children}</RootDocument>;
}
