import type { Metadata } from "next";
import { MacbookShowcase, type ShowcaseSite } from "@/components/MacbookShowcase";

export const metadata: Metadata = {
  title: "MacBook Mockup Preview",
  description: "Auto-scrolling pure-CSS MacBook mockups of client websites",
};

const SITES: ShowcaseSite[] = [
  {
    label: "Finesse Touch",
    src: "/screenshots/finesse-touch.png",
    url: "https://finesse-touch.vercel.app",
  },
  {
    label: "Vericalis",
    src: "/screenshots/vericalis.png",
    url: "https://vericalis.vercel.app",
  },
  {
    label: "RM Events",
    src: "/screenshots/rmevents.png",
    url: "https://www.rmeventsexperience.com",
  },
  {
    label: "5 Senses Cuisine",
    src: "/site.png",
    url: "https://5sensescuisine.com",
  },
];

export default function MockupPreviewPage() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-paper px-4 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            Interactive Website Preview
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Client Websites
          </h1>
        </div>

        <MacbookShowcase sites={SITES} />
      </div>
    </main>
  );
}
