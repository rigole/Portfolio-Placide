import { SiteHeader } from "@/components/sections/SiteHeader";
import type { Dictionary } from "@/content/dictionary";
import { SHOW_ASSISTANT } from "@/content/features";
import type { Language } from "@/content/languages";
import { LAYERS, layerId } from "@/content/layers";

const focusStyle =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber";

type HeroProps = {
  language: Language;
  dictionary: Dictionary;
  currentLayer: number;
  /** How long the current bar takes to fill. Null shows it full, without movement. */
  fillMs: number | null;
  playing: boolean;
  onTogglePlay: () => void;
};

export function Hero({
  language,
  dictionary,
  currentLayer,
  fillMs,
  playing,
  onTogglePlay,
}: HeroProps) {
  const { hero, layers } = dictionary;

  return (
    <section id="top" className="relative z-20 flex min-h-[860px] flex-col">
      {/* Darkens the scene behind the text: all over on small screens
          (fading out just below the hero), on the left on large ones. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -bottom-40 bg-[linear-gradient(rgba(7,10,30,0.6)_calc(100%-160px),rgba(7,10,30,0))] min-[901px]:bottom-0 min-[901px]:bg-[linear-gradient(90deg,rgba(7,10,30,0.7)_0%,rgba(7,10,30,0)_46%)]"
      />

      <SiteHeader language={language} text={dictionary.header} />

      <div className="relative flex flex-auto flex-col justify-center px-[5%] py-6">
        <h1 className="mb-6 font-heading text-[clamp(42px,7vw,98px)] leading-none font-semibold tracking-[-0.055em]">
          {hero.title[0]}
          <br />
          {hero.title[1]}
        </h1>
        <p className="mb-8 max-w-[470px] text-[21px] leading-normal text-pretty text-ice-muted">
          {hero.intro}
        </p>
        <div className="flex flex-wrap gap-3.5">
          <a
            href="#work"
            className={`rounded-full bg-azure px-7 py-[15px] font-semibold text-white transition-colors hover:bg-azure-bright ${focusStyle}`}
          >
            {hero.seeWork}
          </a>
          {SHOW_ASSISTANT && (
            <a
              href="#ask"
              className={`rounded-full border border-control-edge bg-night/60 px-[27px] py-3.5 font-semibold transition-colors hover:text-amber ${focusStyle}`}
            >
              {hero.askAi}
            </a>
          )}
        </div>
      </div>

      <div className="relative px-[5%] pb-7">
        <div className="grid grid-cols-2 gap-x-5 gap-y-2 min-[901px]:grid-cols-5">
          {LAYERS.map((layer, index) => {
            const isCurrent = index === currentLayer;
            return (
              <a
                key={layer}
                href={`#${layerId(index)}`}
                className={`block self-start py-2.5 hover:text-white ${focusStyle} ${
                  isCurrent ? "text-white" : "text-ice-dim"
                }`}
              >
                <span aria-hidden="true" className="mb-3.5 block h-0.5 overflow-hidden bg-track">
                  <span
                    className={`block h-0.5 origin-left bg-amber ${isCurrent ? "" : "scale-x-0"}`}
                    style={
                      isCurrent && fillMs
                        ? { animation: `layer-fill ${fillMs}ms linear both` }
                        : undefined
                    }
                  />
                </span>
                <span className="block font-heading text-lg leading-[1.55] font-semibold">
                  {layers[layer].name}
                </span>
                <span className="mt-0.5 block text-base leading-[1.4]">{layers[layer].tools}</span>
              </a>
            );
          })}
        </div>
        <button
          type="button"
          onClick={onTogglePlay}
          className={`mt-2.5 min-h-11 cursor-pointer text-base text-ice-dim motion-reduce:hidden ${focusStyle}`}
        >
          {playing ? hero.pause : hero.play}
        </button>
      </div>
    </section>
  );
}
