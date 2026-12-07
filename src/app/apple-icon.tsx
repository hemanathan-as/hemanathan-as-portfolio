import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#161513",
          borderRadius: 36,
          border: "6px solid #2e2a24",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            width: 102,
            height: 102,
          }}
        >
          <div
            style={{
              width: 26,
              height: 102,
              backgroundColor: "#fcf9f2",
              borderRadius: 5,
            }}
          />
          <div
            style={{
              width: 50,
              height: 26,
              backgroundColor: "#f3b340",
            }}
          />
          <div
            style={{
              width: 26,
              height: 102,
              backgroundColor: "#fcf9f2",
              borderRadius: 5,
            }}
          />
          <div
            style={{
              position: "absolute",
              top: -12,
              right: 0,
              width: 22,
              height: 8,
              borderRadius: 3,
              backgroundColor: "#f3b340",
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
