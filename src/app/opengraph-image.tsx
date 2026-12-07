import { ImageResponse } from "next/og";

export const alt =
  "Hemanathan A S — Full Stack Developer (MERN Stack, Next.js 16, Python & AI)";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const HIGHLIGHTS = [
  "2+ Years Experience",
  "99.9% Production Uptime",
  "5+ Prod Portals",
  "15+ Microservices",
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#fcf9f2",
          color: "#161513",
          padding: "56px 64px",
          border: "16px solid #161513",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "2px solid #dfd7c6",
            paddingBottom: "22px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            <div
              style={{
                width: 14,
                height: 14,
                backgroundColor: "#f3b340",
              }}
            />
            <span>FULL STACK DEVELOPER</span>
          </div>
          <div
            style={{
              fontSize: 18,
              color: "#5c564d",
              fontWeight: 600,
            }}
          >
            MERN Stack · Next.js 16 · Python/FastAPI · AI
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <div
            style={{
              fontSize: 78,
              fontWeight: 900,
              lineHeight: 0.96,
              letterSpacing: "-0.04em",
            }}
          >
            HEMANATHAN A S
          </div>
          <div
            style={{
              fontSize: 30,
              lineHeight: 1.35,
              color: "#5c564d",
              maxWidth: "960px",
            }}
          >
            Production SaaS platforms, real-time WebRTC virtual classrooms, and
            multi-LLM AI systems built end-to-end.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #dfd7c6",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            {HIGHLIGHTS.map((item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  alignItems: "center",
                  backgroundColor: "#f3b340",
                  color: "#141311",
                  padding: "10px 16px",
                  fontSize: 18,
                  fontWeight: 700,
                }}
              >
                {item}
              </div>
            ))}
          </div>
          <div
            style={{
              fontSize: 18,
              fontWeight: 600,
              color: "#5c564d",
            }}
          >
            Tamil Nadu, India
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
