import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Arbell Energy — The Silicon Ceiling Is 30%. We Broke It.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0F0F0E",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            padding: 80,
          }}
        >
          <div
            style={{
              fontSize: 28,
              fontWeight: 800,
              color: "rgba(255,255,255,0.5)",
              letterSpacing: "-0.5px",
            }}
          >
            Arbell Energy
          </div>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              color: "#FFFFFF",
              textAlign: "center",
              lineHeight: 1.1,
              letterSpacing: "-2px",
              maxWidth: 900,
            }}
          >
            The Silicon Ceiling Is 30%.
            <br />
            <span style={{ color: "#E8830A", fontStyle: "italic" }}>We Broke It.</span>
          </div>
          <div
            style={{
              fontSize: 22,
              color: "rgba(255,255,255,0.6)",
              textAlign: "center",
            }}
          >
            Printed quantum dot solar · Up to 90% efficiency · $8M Seed Round open
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
