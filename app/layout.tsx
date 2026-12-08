import type { Metadata } from "next";
import "./globals.css";
import MorphNavbar from "@/components/MorphNavbar";
import { Footer } from "@/components/sections/Closing";
export const metadata: Metadata = {
  metadataBase: new URL("https://academiq.example"), // PLACEHOLDER domain — set the real one at launch
  title: { default: "AcademIQ — The Research Hub", template: "%s — AcademIQ" },
  description: "Connecting curious minds, ambitious researchers and global opportunities.",
  openGraph: { title: "AcademIQ — The Research Hub", description: "Connecting Minds. Creating Opportunities.", type: "website" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><MorphNavbar /><main id="main">{children}</main><Footer /></body></html>;
}
