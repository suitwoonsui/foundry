import { ImageResponse } from "next/og";
import { ECOSYSTEM_NAME, PRODUCT_NAME, PRODUCT_TAGLINE } from "@/lib/brand";
import { OG_SIZE, OG_THEME, PATH_ACCENTS, PATH_SLUGS } from "@/lib/design-tokens";

export const alt = `${ECOSYSTEM_NAME} ${PRODUCT_NAME}`;
export const size = OG_SIZE;
export const contentType = "image/png";

/**
 * The social card for the site.
 *
 * A shared link used to render as a bare title, which is the most visible sign
 * of an unfinished site from outside it. This card carries the same grammar
 * as the header: the ecosystem name as an eyebrow over the product wordmark,
 * the tagline under it, and the seven pillar colours as a quiet row.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: OG_THEME.page,
          padding: "96px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "20px" }}>
          <div style={{ display: "flex", width: "10px", height: "76px", backgroundColor: OG_THEME.accent }} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: "26px",
                letterSpacing: "10px",
                color: OG_THEME.inkMuted,
              }}
            >
              {ECOSYSTEM_NAME.toUpperCase()}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "96px",
                lineHeight: 1.1,
                color: OG_THEME.inkPrimary,
                marginTop: "6px",
              }}
            >
              {PRODUCT_NAME}
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: "38px",
            color: OG_THEME.accentBright,
            marginTop: "44px",
          }}
        >
          {PRODUCT_TAGLINE}
        </div>

        <div style={{ display: "flex", flexDirection: "row", gap: "12px", marginTop: "64px" }}>
          {PATH_SLUGS.map((slug) => (
            <div
              key={slug}
              style={{
                display: "flex",
                width: "64px",
                height: "10px",
                borderRadius: "6px",
                backgroundColor: PATH_ACCENTS[slug].solid,
              }}
            />
          ))}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
