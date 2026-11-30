import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#141414",
        }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Top layer — full width, concrete */}
          <polygon points="2,4 22,4 19,8 2,8" fill="#f4f4f2" />
          {/* Middle layer — slightly narrower, concrete at 82% */}
          <polygon points="2,10 19,10 16,14 2,14" fill="#d4d4d2" />
          {/* Bottom layer — Signal Vermilion accent */}
          <polygon points="2,16 16,16 13,20 2,20" fill="#e64a2e" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
