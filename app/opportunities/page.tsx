import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import Board from "@/components/Board";
import { meta } from "@/lib/site";
export const metadata = meta("Opportunities", "Search calls for papers, scholarships, conferences, fellowships and more. Sample records are labelled DEMO.");
export default function Page() { return <><PageHero eyebrow="Opportunities board" title="Find your next academic step." sub="Search and filter sample listings. All records are demonstration data until verified content is added." tone="#10B981" /><Suspense fallback={<p className="wrap py-14">Loading…</p>}><Board /></Suspense></>; }
