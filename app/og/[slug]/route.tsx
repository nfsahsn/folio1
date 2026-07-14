import { ImageResponse } from "@vercel/og";
import { getProjectBySlug } from "@/data/projects";

export const runtime = "edge";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  const domainColors: Record<string, string> = {
    FPGA: "#00B4D8",
    RTL: "#00B4D8",
    Embedded: "#FF6B35",
    "Edge AI": "#7B61FF",
    Robotics: "#00C853",
    Research: "#FFB800",
  };

  const accent = project ? domainColors[project.domain] || "#76B900" : "#76B900";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          backgroundColor: "#0A0A0B",
          fontFamily: "Inter, sans-serif",
          padding: 80,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: "#111113",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F5F5F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <span style={{ fontSize: 20, color: "#8E8E93" }}>
            monjurul.dev
          </span>
        </div>
        <h1 style={{ fontSize: 48, color: "#F5F5F7", margin: 0, lineHeight: 1.2 }}>
          {project?.name || "Project Case Study"}
        </h1>
        <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
          {project && (
            <span style={{ fontSize: 20, color: accent, fontWeight: 600 }}>
              {project.domain.toUpperCase()}
            </span>
          )}
          <span style={{ fontSize: 20, color: "#A1A1A6" }}>
            Case Study
          </span>
        </div>
        {project && (
          <p style={{ fontSize: 22, color: "#A1A1A6", marginTop: 16, maxWidth: 600, lineHeight: 1.4 }}>
            {project.problem.substring(0, 140)}...
          </p>
        )}
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
