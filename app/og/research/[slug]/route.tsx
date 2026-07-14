import { ImageResponse } from "@vercel/og";
import { getResearchNoteBySlug } from "@/data/research";

export const runtime = "edge";

const domainColors: Record<string, string> = {
  FPGA: "#00B4D8",
  "Edge AI": "#7B61FF",
  Embedded: "#FF6B35",
  Research: "#FFB800",
  Robotics: "#00C853",
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const note = getResearchNoteBySlug(slug);

  const accent = note ? domainColors[note.domain] || "#76B900" : "#76B900";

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
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4M12 8h.01" />
            </svg>
          </div>
          <span style={{ fontSize: 20, color: "#8E8E93" }}>
            monjurul.dev / research
          </span>
        </div>
        <h1 style={{ fontSize: 44, color: "#F5F5F7", margin: 0, lineHeight: 1.2 }}>
          {note?.title || "Research Note"}
        </h1>
        <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
          {note && (
            <span style={{ fontSize: 20, color: accent, fontWeight: 600 }}>
              {note.domain.toUpperCase()}
            </span>
          )}
          <span style={{ fontSize: 20, color: "#A1A1A6" }}>
            Research Note
          </span>
        </div>
        {note && (
          <p style={{ fontSize: 20, color: "#A1A1A6", marginTop: 16, maxWidth: 600, lineHeight: 1.4 }}>
            {note.question.substring(0, 140)}...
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
