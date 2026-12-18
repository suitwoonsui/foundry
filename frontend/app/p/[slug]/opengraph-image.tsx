import { ImageResponse } from "next/og";
import { ECOSYSTEM_NAME, PRODUCT_NAME } from "@/lib/brand";
import { OG_SIZE, OG_THEME } from "@/lib/design-tokens";
import { getProjectPathAccent } from "@/lib/path-accents";
import { getAllSlugs, getProjectBySlug } from "@/lib/projects";

export const alt = "A project on SuiTwo Community Foundry";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

/**
 * The social card for a project.
 *
 * The card carries the project's own pillar accent as a band, its name, and
 * the funding state, so a shared link says what the project is before the
 * reader opens it.
 */
export default async function ProjectOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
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

  const accent = getProjectPathAccent(project.pathSlugs);
  const from =
    accent.mode === "dual"
      ? accent.a.progressFrom
      : accent.mode === "single"
        ? accent.layer.progressFrom
        : OG_THEME.accent;
  const to =
    accent.mode === "dual"
      ? accent.b.progressTo
      : accent.mode === "single"
        ? accent.layer.progressTo
        : OG_THEME.accentBright;

  const raised = project.raisedSui.toLocaleString();
  const target = project.targetSui.toLocaleString();
  const pct = Math.min(100, Math.round((project.raisedSui / Math.max(1, project.targetSui)) * 100));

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
        <div style={{ display: "flex", flexDirection: "row", height: "18px", backgroundColor: from }}>
          <div style={{ display: "flex", width: "60%", backgroundColor: from }} />
          <div style={{ display: "flex", width: "40%", backgroundColor: to }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", padding: "72px 96px" }}>
          <div style={{ display: "flex", fontSize: "24px", letterSpacing: "8px", color: OG_THEME.inkMuted }}>
            {ECOSYSTEM_NAME.toUpperCase()}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "78px",
              lineHeight: 1.1,
              color: OG_THEME.inkPrimary,
              marginTop: "18px",
            }}
          >
            {project.name}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "32px",
              color: OG_THEME.inkSecondary,
              marginTop: "20px",
            }}
          >
            {project.shortGoal}
          </div>

          <div style={{ display: "flex", flexDirection: "row", alignItems: "center", marginTop: "48px" }}>
            <div style={{ display: "flex", fontSize: "52px", color: OG_THEME.inkPrimary }}>
              {raised}
            </div>
            <div style={{ display: "flex", fontSize: "28px", color: OG_THEME.inkSecondary, marginLeft: "14px" }}>
              of {target} SUI
            </div>
            <div style={{ display: "flex", fontSize: "32px", color: OG_THEME.accentBright, marginLeft: "32px" }}>
              {pct}%
            </div>
          </div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
