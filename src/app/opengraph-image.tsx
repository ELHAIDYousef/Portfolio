import { ImageResponse } from "next/og";

export const alt = "Yousef ELHAID — Hyperdoc & Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: "80px",
          background: "#050505",
          color: "#ffffff",
          borderLeft: "16px solid #44FE54",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 120,
            fontWeight: 700,
            color: "#44FE54",
            marginBottom: 24,
          }}
        >
          {">_"}
        </div>
        <div style={{ display: "flex", fontSize: 84, fontWeight: 700 }}>Yousef ELHAID</div>
        <div style={{ display: "flex", fontSize: 38, color: "#d4d4d8", marginTop: 20 }}>
          Software Engineering Student · Full Stack Developer
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#44FE54", marginTop: 36 }}>
          Hyperdoc &amp; Portfolio
        </div>
      </div>
    ),
    size,
  );
}
