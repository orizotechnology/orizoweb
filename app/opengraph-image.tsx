import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Orizo Technologies — Business Solutions & EdTech";
export const size = { width: 1200, height: 630 };

export default function OpenGraphImage() {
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
          background: "#ffffff",
          color: "#0f172a",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 20,
              background: "linear-gradient(135deg, #F97316, #EA580C)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 56,
              fontWeight: 700,
              color: "white",
            }}
          >
            O
          </div>
          <div style={{ fontSize: 56, fontWeight: 700 }}>Orizo Technologies</div>
        </div>
        <div style={{ marginTop: 32, fontSize: 30, color: "#EA580C" }}>
          Business Solutions &amp; EdTech Development
        </div>
        <div style={{ marginTop: 16, fontSize: 22, color: "#64748b" }}>
          Enterprise • SMB • EdTech • AI • Cloud
        </div>
      </div>
    ),
    size
  );
}
