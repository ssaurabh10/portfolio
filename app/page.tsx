import GooeyTextReveal from "@/components/ui/gooey-text-reveal";
import { ScrollDissolveReveal } from "@/components/ui/scroll-dissolve-reveal";
import { InteractiveParticles } from "@/components/ui/interactive-particles";

export default function Home() {
  return (
    <main className="w-full bg-black text-white">
      {/* Section 1: Landing with Gooey Text Reveal */}
      <section className="relative flex min-h-svh w-full flex-col items-center justify-center px-6">
        <GooeyTextReveal
          mode="immediate"
          duration={1.5}
          stagger={0.14}
          blurAmount={0.35}
          className="text-center"
        >
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-7xl md:text-8xl">
            ssaurabh.cv
          </h1>
        </GooeyTextReveal>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-8 flex flex-col items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-white/40 sm:bottom-10"
        >
          <span>Scroll</span>
          <span className="h-8 w-px bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </section>

      {/* Section 2: Scroll Dissolve Reveal */}
      <section className="w-full">
        <ScrollDissolveReveal
          imageFront="/images/dissolve-front.jpg"
          imageBack="/images/dissolve-back.jpg"
          containerClassName="h-[220vh] sm:h-[300vh]"
          className="h-dvh"
        />
      </section>

      {/* Section 3: Interactive Particles */}
      <section className="relative h-dvh w-full bg-black">
        <InteractiveParticles
          text="ssaurabh.cv"
          maxDimension={420}
          size={1.0}
          randomness={1.4}
          depth={2.5}
          background="#000000"
          color="#ffffff"
          allowUpload={false}
        />
      </section>
    </main>
  );
}
