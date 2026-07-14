import { ImageResponse } from "@vercel/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0A0A0B",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: "#76B900",
            marginBottom: 24,
          }}
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0A0A0B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
        </div>
        <h1 style={{ fontSize: 56, color: "#F5F5F7", margin: 0, textAlign: "center" }}>
          MD Monjurul Islam Bhuiyan
        </h1>
        <p style={{ fontSize: 28, color: "#76B900", margin: "12px 0 0" }}>
          FPGA · RTL · Embedded Systems · Edge AI
        </p>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
