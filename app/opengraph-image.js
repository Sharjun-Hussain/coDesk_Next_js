import { ImageResponse } from "next/og";
import { SITE } from "@/data/site";

export const alt = "CoDesk — Cloud ERP, POS, CRM, HR & Accounting Software for SMEs";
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
          justifyContent: "space-between",
          background: "#08090a",
          color: "#f2f1ec",
          padding: "64px 72px",
          position: "relative",
          overflow: "hidden",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.055) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "-140px",
            top: "-180px",
            width: "620px",
            height: "620px",
            borderRadius: "999px",
            background: "radial-gradient(circle, rgba(143, 91, 255, 0.24), transparent 65%)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: "16px", position: "relative" }}>
          <div
            style={{
              width: "46px",
              height: "46px",
              borderRadius: "12px",
              background: "#8f5bff",
              color: "#08090a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 700,
            }}
          >
            C
          </div>
          <div style={{ fontSize: "30px", fontWeight: 700, letterSpacing: "-1px" }}>
            CoDesk
          </div>
          <div
            style={{
              marginLeft: "auto",
              fontSize: "15px",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "#9a9f98",
            }}
          >
            Cloud ERP · Sri Lanka & Global
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", position: "relative" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "15px",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "#8f5bff",
            }}
          >
            <div style={{ width: "8px", height: "8px", borderRadius: "99px", background: "#8f5bff" }} />
            Total control · one desk
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              columnGap: "18px",
              fontSize: "94px",
              lineHeight: 0.95,
              fontWeight: 700,
              letterSpacing: "-4px",
              maxWidth: "980px",
            }}
          >
            <span>Four systems.</span>
            <span style={{ color: "#8f5bff" }}>One login.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "26px",
            position: "relative",
          }}
        >
          <div style={{ fontSize: "20px", color: "#b8bdb5", maxWidth: "700px" }}>
            Sales · CRM · HRM · Accounting · Marketplace · Mobile apps
          </div>
          <div
            style={{
              fontSize: "18px",
              color: "#08090a",
              background: "#f2f1ec",
              padding: "10px 18px",
              borderRadius: "999px",
              fontWeight: 600,
            }}
          >
            codesk.app
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
