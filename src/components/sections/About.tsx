import { m } from 'framer-motion';
import { metrics, site } from '@/config/site';
import { fadeUp, viewportOnce } from '@/constants/motion';

export default function About() {
  return (
    <section id="about" className="bg-obsidian py-28 md:py-36">
      <div className="container-x grid gap-16 md:grid-cols-[1fr_0.85fr] md:gap-24">
        <m.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <p className="eyebrow">About / 04</p>
          <h2 className="display-heading mt-5 max-w-[12ch] text-5xl leading-[0.95] text-text md:text-7xl">
            Small by design. Serious about the work.
          </h2>
          <p className="mt-8 max-w-[49ch] text-[16px] leading-[1.75] text-body">
            {site.philosophy}
          </p>
        </m.div>

        <m.dl
          variants={fadeUp}
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="self-end"
        >
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="flex items-end justify-between border-t border-line py-6 last:border-b"
            >
              <dt className="font-mono text-[10px] uppercase tracking-meta text-muted">
                {metric.label}
              </dt>
              <dd className="font-display text-4xl text-text md:text-5xl">{metric.value}</dd>
            </div>
          ))}
        </m.dl>
      </div>
    </section>
  );
}
