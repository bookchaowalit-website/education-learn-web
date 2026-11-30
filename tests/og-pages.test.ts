import { describe, expect, it, vi } from "vitest";
import { TRACKS } from "@/lib/learn";
import { OG_IMAGE } from "@/lib/social-card";
import { generateMetadata } from "../app/paths/[id]/page";

vi.mock("next/font/google", () => ({ Geist: () => ({ variable: "font", className: "font" }) }));

describe("path pages share their own card", () => {
  it("gives every path page its own Open Graph url and title plus the card image", async () => {
    for (const track of TRACKS) {
      const meta = await generateMetadata({ params: Promise.resolve({ id: track.id }) });
      // Next.js replaces the root openGraph with this one, so the image has to be here too.
      expect(meta.openGraph).toMatchObject({ url: `/paths/${track.id}`, title: `${track.title} | Learn Paths`, images: [OG_IMAGE] });
      expect(meta.twitter).toMatchObject({ card: "summary_large_image" });
      expect(meta.twitter).not.toHaveProperty("title");
    }
  });
});
