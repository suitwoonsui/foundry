import { FoundryHomeHero } from "@/components/foundry-home-hero";
import { HomeFundingGrid } from "@/components/home-funding-grid";
import { HomePathsColumn } from "@/components/home-paths-column";
import { HomeRecognitionStrip } from "@/components/home-recognition-strip";
import { SiteShell } from "@/components/site-shell";
import { PRODUCT_FULL_NAME } from "@/lib/brand";
import { MEASURE_STANDARD } from "@/lib/design-tokens";
import { MOCK_USER } from "@/lib/mock-user";

export const metadata = {
  description: `Seven pillars, earned paths, and recognition, where your commitments meet the work at ${PRODUCT_FULL_NAME}.`,
};

export default function HomePage() {
  return (
    <SiteShell>
      <HomeRecognitionStrip items={MOCK_USER.recognitionItems} />
      <FoundryHomeHero />

      <section className={`${MEASURE_STANDARD} py-12 lg:py-16`} aria-label="Funding and paths">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <HomeFundingGrid />
          </div>
          <div className="lg:col-span-4">
            <HomePathsColumn />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
