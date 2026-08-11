import { ImageResponse } from "next/og";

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
          padding: "80px 90px",
          background: "#0F2942",
          color: "#FFFFFF",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 28,
            fontWeight: 700,
            color: "#2D6CDF",
            marginBottom: 28,
          }}
        >
          <span style={{ marginRight: 10 }}>»</span>
          MÉTODO SITE EXPRESS
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 60,
            fontWeight: 800,
            lineHeight: 1.15,
            maxWidth: 920,
          }}
        >
          Site profissional em dias, não semanas.
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 30,
            color: "#F2F3F5",
            marginTop: 28,
            maxWidth: 880,
          }}
        >
          Crie e venda sites profissionais usando Lovable e Claude.
        </div>
      </div>
    ),
    { ...size }
  );
}
