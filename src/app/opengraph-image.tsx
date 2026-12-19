import { profile } from "@/lib/data/profile";
import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Iqra Manaqibal Atqiya — Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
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
          background: "#F4F0E6",
          color: "#182822",
        }}
      >
        <div style={{ fontSize: 28, color: "#A43722" }}>
          Software Engineer
        </div>
        <div style={{ fontSize: 72, fontWeight: 700, marginTop: 20, lineHeight: 1.1 }}>
          Iqra Manaqibal Atqiya
        </div>
        <div style={{ fontSize: 28, color: "#44564B", marginTop: 24, maxWidth: 900 }}>
          {profile.tagline}
        </div>
      </div>
    ),
    { ...size }
  );
}
