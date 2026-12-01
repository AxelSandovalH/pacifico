import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logoDataUrl = (() => {
  const file = path.join(process.cwd(), "public", "brand", "logo-mark.png");
  const data = fs.readFileSync(file).toString("base64");
  return `data:image/png;base64,${data}`;
})();

export default async function Image() {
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
          backgroundColor: "#05070d",
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(45,212,191,0.25), rgba(5,7,13,0) 55%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoDataUrl} width={120} height={120} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 72,
                fontWeight: 600,
                color: "#f4f6f8",
                letterSpacing: "-0.02em",
              }}
            >
              Pac&iacute;fico
            </div>
            <div
              style={{
                fontSize: 24,
                fontWeight: 500,
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "#8b96a8",
              }}
            >
              Software Consultancy
            </div>
          </div>
        </div>
        <div
          style={{
            marginTop: 48,
            fontSize: 34,
            color: "#8b96a8",
            maxWidth: 880,
            textAlign: "center",
          }}
        >
          Software a la medida que impulsa tu negocio
        </div>
      </div>
    ),
    { ...size }
  );
}
