import { ImageResponse } from "next/og";

/**
 * PNG version of the site icon (same design as app/icon.svg: teal square, white "NF", lime bar), for the
 * apple-touch-icon and /favicon.ico, which some browsers and Google request even when an SVG icon is declared.
 */
export function brandIcon(size: number) {
  const r = Math.round(size * 0.22);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#009A99", borderRadius: r }}>
        <div style={{ display: "flex", color: "#fff", fontSize: size * 0.46, fontWeight: 900, letterSpacing: -size * 0.02, lineHeight: 1 }}>NF</div>
        <div style={{ display: "flex", width: size * 0.47, height: size * 0.08, marginTop: size * 0.07, borderRadius: size * 0.04, background: "#C9EE7C" }} />
      </div>
    ),
    { width: size, height: size },
  );
}
