import type { Dictionary } from "@/content/dictionary";
import { LAYERS, layerId } from "@/content/layers";

/**
 * The text of the five layers, as plain server HTML.
 * Up to 900px wide the scene covers the top half of the screen, so the text
 * starts below it. On larger screens the scene is on the right, behind the text.
 */
export function LayerSections({ layers }: { layers: Dictionary["layers"] }) {
  return LAYERS.map((layer, index) => {
    const { name, text, tools, proof } = layers[layer];
    return (
      <section
        key={layer}
        id={layerId(index)}
        className="relative flex min-h-svh flex-col px-[5%] pt-[calc(50svh+12px)] pb-12 min-[901px]:z-10 min-[901px]:min-h-[780px] min-[901px]:justify-center min-[901px]:py-[60px]"
      >
        <div className="max-w-[470px]">
          <h2 className="mb-3 font-heading text-[40px] leading-[1.02] font-semibold tracking-[-0.05em] min-[901px]:mb-[18px] min-[901px]:text-[clamp(40px,5.6vw,76px)]">
            {name}
          </h2>
          <p className="mb-4 text-[19px] leading-normal text-pretty text-ice-soft min-[901px]:mb-5 min-[901px]:text-[22px]">
            {text}
          </p>
          <p className="mb-1 font-semibold text-amber">{tools}</p>
          <p className="text-ice-dim">{proof}</p>
        </div>
      </section>
    );
  });
}
