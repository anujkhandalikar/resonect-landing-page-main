import { ImageResponse } from "next/og";

// Route segment config
export const runtime = "edge";

// Image metadata
export const alt = "Resonect AI | Outcome as a Service";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  // We can load fonts here if needed, but for now we'll use system fonts 
  // to ensure reliability without external fetches.
  
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          backgroundColor: "black",
          color: "white",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top/Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
            borderBottom: "2px solid rgba(255,255,255,0.2)",
            paddingBottom: "40px",
          }}
        >
          <div style={{ fontSize: 32, letterSpacing: "-0.05em", fontWeight: "bold" }}>
            RESONECT AI
          </div>
          <div style={{ fontSize: 24, fontFamily: "monospace", opacity: 0.6 }}>
            EST. 2026
          </div>
        </div>

        {/* Main Content */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 80,
              fontWeight: 900,
              lineHeight: 0.9,
              letterSpacing: "-0.05em",
              display: "flex", 
              flexDirection: "column",
            }}
          >
            <span>OUTCOME</span>
            <span>AS A SERVICE</span>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex", 
            width: "100%",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "40px",
          }}
        >
           <div style={{ 
             display: 'flex', 
             alignItems: 'center', 
             background: 'white', 
             color: 'black', 
             padding: '10px 20px',
             fontSize: 24,
             fontWeight: 'bold',
             fontFamily: 'monospace'
           }}>
             WEEKS, NOT QUARTERS.
           </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
