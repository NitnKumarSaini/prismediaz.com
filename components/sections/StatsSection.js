import settings from "@/data/settings.json";
import { AnimatedCounter } from "@/components/animations/MotionPrimitives";

export default function StatsSection() {
  return (
    <section aria-label="Studio Highlights" className="border-b border-border-warm bg-white py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {settings.stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-serif text-3xl font-semibold text-ink sm:text-4xl">
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                decimals={stat.decimals || 0}
              />
            </p>
            <p className="mt-1 text-xs font-medium uppercase tracking-wider text-ink-muted">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
