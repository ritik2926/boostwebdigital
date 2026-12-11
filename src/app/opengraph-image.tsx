import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Boost Web Digital — SEO, AEO, GEO & Performance Marketing";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          backgroundColor: "#0a1172",
          backgroundImage: "linear-gradient(135deg, #d9c8ff 0%, #8fe9f4 28%, #2b46e0 62%, #0a1172 100%)",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 1.1,
          }}
        >
          Boost Web Digital
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 34,
            fontWeight: 400,
            color: "rgba(255,255,255,0.85)",
          }}
        >
          SEO, AEO, GEO & Performance Marketing
        </div>
      </div>
    ),
    { ...size }
  );
}
