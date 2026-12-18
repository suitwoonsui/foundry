import { ImageResponse } from "next/og";
import { ECOSYSTEM_NAME, PRODUCT_NAME } from "@/lib/brand";
import { getAllPathSlugs, getPathBySlug } from "@/lib/contribution-paths";
import { getPathAccent, OG_SIZE, OG_THEME } from "@/lib/design-tokens";

export const alt = "A path on SuiTwo Community Foundry";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllPathSlugs().map((slug) => ({ slug }));
}

/**
 * The social card for a path.
 *
 * The card carries the path's own accent as a band and the path's name, so a
 * shared link says which of the seven it is before the reader opens it.
 */
export default async function PathOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const path = getPathBySlug(slug);

  if (!path) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: OG_THEME.page,
            color: OG_THEME.inkSecondary,
            fontSize: "40px",
          }}
        >
          {PRODUCT_NAME}
        </div>
      ),
      OG_SIZE,
    );
  }

  const accent = getPathAccent(slug);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: OG_THEME.page,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            height: "18px",
            backgroundColor: accent ? accent.progressFrom : OG_THEME.accent,
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", padding: "72px 96px" }}>
          <div style={{ display: "flex", fontSize: "24px", letterSpacing: "8px", color: OG_THEME.inkMuted }}>
            {ECOSYSTEM_NAME.toUpperCase()}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "86px",
              lineHeight: 1.1,
              color: OG_THEME.inkPrimary,
              marginTop: "18px",
            }}
          >
            {path.name}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "34px",
              color: OG_THEME.inkSecondary,
              marginTop: "26px",
            }}
          >
            {path.tagline}
          </div>

          <div style={{ display: "flex", flexDirection: "row", gap: "14px", marginTop: "56px" }}>
            <div
              style={{
                display: "flex",
                width: "12px",
                height: "12px",
                borderRadius: "6px",
                backgroundColor: accent ? accent.solid : OG_THEME.accent,
              }}
            />
            <div style={{ display: "flex", fontSize: "26px", color: OG_THEME.inkMuted }}>
              One of seven paths. Ranks are earned.
            </div>
          </div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
