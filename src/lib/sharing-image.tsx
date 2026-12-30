import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { buildShape } from "@/components/particles/shapes";
import { dictionaries } from "@/content/dictionary";
import type { Language } from "@/content/languages";
import { SITE_NAME } from "./site";

export const SHARING_IMAGE_SIZE = { width: 1200, height: 630 };

/** Red, green and blue of the live particles: from low to high, then the passing glow. */
const BLUES = [
  [61, 87],
  [69, 204],
  [255, 255],
];
const AMBER = [255, 189, 71];

/** The "Model" network of the hero, as still dots in an SVG drawing. */
function drawNetwork(width: number, height: number): string {
  const positions = buildShape("model", 9000, "");
  // Same turn, perspective and colours as the live scene.
  const turnY = -0.42;
  const turnX = 0.16;
  let dots = "";
  for (let i = 0; i < positions.length; i += 3) {
    const [x, y, z] = positions.subarray(i, i + 3);
    const x1 = x * Math.cos(turnY) + z * Math.sin(turnY);
    const z1 = z * Math.cos(turnY) - x * Math.sin(turnY);
    const y1 = y * Math.cos(turnX) - z1 * Math.sin(turnX);
    const z2 = z1 * Math.cos(turnX) + y * Math.sin(turnX);
    const distance = 4.4 - z2;
    const scale = 710 / distance;

    const lightness = Math.min(1, Math.max(0, 0.5 + y * 0.34 + x * 0.16));
    const wave = Math.max(0, Math.sin(x * 1.6 + y * 0.9 - 0.35)) ** 18;
    const color = BLUES
      .map(([low, high]) => low + (high - low) * lightness)
      .map((value, channel) => Math.round(value + (AMBER[channel] - value) * wave));
    const opacity = Math.min(1, Math.max(0.25, 1.25 - (distance - 3) * 0.33));

    dots += `<circle cx="${(width / 2 + x1 * scale).toFixed(1)}" cy="${(height / 2 - y1 * scale).toFixed(1)}" r="${(5.2 / distance).toFixed(2)}" fill="rgb(${color.join()})" opacity="${opacity.toFixed(2)}"/>`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${dots}</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

/** The image shown when the page is shared, one per language. */
export async function createSharingImage(language: Language): Promise<ImageResponse> {
  const font = await readFile(join(process.cwd(), "src/assets/Sora-SemiBold.ttf"));
  const { width, height } = SHARING_IMAGE_SIZE;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#070a1e",
          color: "#f1f3ff",
          fontFamily: "Sora",
        }}
      >
        {/* ImageResponse needs a plain image element. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={drawNetwork(700, height)}
          width={700}
          height={height}
          alt=""
          style={{ position: "absolute", left: width - 670, top: 0 }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "68px 72px",
          }}
        >
          <div style={{ fontSize: 34, letterSpacing: "-0.02em" }}>{SITE_NAME}</div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 88,
              lineHeight: 1.05,
              letterSpacing: "-0.05em",
            }}
          >
            {dictionaries[language].hero.title.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...SHARING_IMAGE_SIZE,
      fonts: [{ name: "Sora", data: font, style: "normal", weight: 600 }],
    },
  );
}
