import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const title = (url.searchParams.get("title") ?? "Donovan Roberts").slice(0, 120);
  const subtitle = (url.searchParams.get("subtitle") ?? "").slice(0, 180);
  const locale = url.searchParams.get("locale") === "es" ? "es" : "en";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "linear-gradient(135deg, rgb(12,15,21) 0%, rgb(18,28,36) 55%, rgb(13,116,111) 140%)",
          color: "rgb(248,246,241)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              background: "rgb(94,234,212)",
              color: "rgb(8,24,24)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
              fontWeight: 800,
            }}
          >
            DR
          </div>
          <div style={{ fontSize: "24px", fontWeight: 700 }}>Donovan Roberts</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: title.length > 55 ? "56px" : "72px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              maxWidth: "1040px",
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div
              style={{
                fontSize: "28px",
                lineHeight: 1.35,
                color: "rgba(248,246,241,0.72)",
                maxWidth: "920px",
              }}
            >
              {subtitle}
            </div>
          ) : null}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "22px",
            color: "rgba(248,246,241,0.6)",
          }}
        >
          <span>Technical support · Field service · Software development · AI training</span>
          <span>portfolio.one4.dev</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: {
        "Cache-Control": "public, max-age=31536000, immutable",
        "Content-Language": locale,
      },
    },
  );
}
