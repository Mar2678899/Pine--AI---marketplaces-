import Image from "next/image"
import { ArrowRight, PlayCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* subtle emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[520px] w-[720px] translate-x-1/4 rounded-full bg-primary/15 blur-[130px]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-12 pt-14 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:pt-20">
        {/* Copy */}
        <div className="max-w-xl">
          <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Discover. Subscribe. Empower.{" "}
            <span className="text-primary">Everything AI. All in One Place.</span>
          </h1>

          <p className="mt-5 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
            Pine AI Marketplace is the trusted home for the best AI apps, agents,
            and tools — verified for quality and built for impact.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" className="group w-full font-medium sm:w-auto">
              Explore Now
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full bg-transparent font-medium sm:w-auto"
            >
              <PlayCircle className="h-4 w-4" />
              How It Works
            </Button>
          </div>
        </div>

        {/* Illustration */}
        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <Image
            src="/images/ai-cube.png"
            alt="A glowing 3D cluster of AI app icons forming a cube on an emerald podium"
            width={720}
            height={620}
            priority
            className="h-auto w-full select-none object-contain"
          />
        </div>
      </div>
    </section>
  )
}
