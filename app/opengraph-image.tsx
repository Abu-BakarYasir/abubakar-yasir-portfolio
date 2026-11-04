import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name} · ${profile.role}`;

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "72px",
          background: "#14213d",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 820,
            height: 820,
            top: -220,
            right: -120,
            background: "radial-gradient(closest-side, rgba(255,107,91,0.95), rgba(255,107,91,0))",
            display: "flex",
          }}
        />
        <div
          style={{
            display: "flex",
            fontSize: 92,
            lineHeight: 1.04,
            letterSpacing: -4,
            color: "#f4ede0",
            maxWidth: 860,
          }}
        >
          {profile.headline}
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#f4ede0", marginTop: 28 }}>
          {profile.name} · {profile.role}
        </div>
      </div>
    ),
    size,
  );
}
