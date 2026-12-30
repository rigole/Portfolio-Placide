import { RootDocument } from "@/app/RootDocument";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata("fr");

export default function FrenchLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument language="fr">{children}</RootDocument>;
}
