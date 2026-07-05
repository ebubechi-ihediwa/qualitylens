import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#3b4a5a",
          border: "2px solid #f4762a",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 15,
          fontWeight: 900,
          color: "#f4762a",
          fontFamily: "monospace",
        }}
      >
        Q
      </div>
    ),
    size
  );
}
