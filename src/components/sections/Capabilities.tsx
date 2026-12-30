import { m } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { capabilities } from '@/config/site';
import { fadeUp, viewportOnce } from '@/constants/motion';

export default function Capabilities() {
  return (
    <section id="capabilities" className="bg-graphite py-28 md:py-36">
      <div className="container-x">
        <m.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col justify-between gap-8 md:flex-row md:items-end"
        >
          <div>
            <p className="eyebrow">Capabilities / 01</p>
            <h2 className="display-heading mt-5 max-w-[12ch] text-5xl leading-[0.95] text-text md:text-7xl">
              Built for the next version.
            </h2>
          </div>
          <p className="max-w-[34ch] text-[15px] leading-[1.7] text-body">
            From the first sharp idea to the system underneath it, we turn complexity into something
            people can use.
          </p>
        </m.div>

        <div className="mt-20">
          {capabilities.map((capability, index) => (
            <m.article
              key={capability.number}
              variants={fadeUp}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="group grid gap-6 border-t border-line py-8 md:grid-cols-[80px_minmax(220px,0.8fr)_1.2fr_32px] md:items-start md:gap-8 md:py-10"
            >
              <span className="font-mono text-[11px] tracking-meta text-muted">
                {capability.number}
              </span>
              <h3 className="text-[22px] font-medium tracking-tight text-text md:text-[25px]">
                {capability.title}
              </h3>
              <div>
                <p className="max-w-[48ch] text-[15px] leading-[1.7] text-body">
                  {capability.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                  {capability.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] uppercase tracking-meta text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <ArrowUpRight
                size={18}
                strokeWidth={1.25}
                aria-hidden="true"
                className="text-muted transition-all duration-500 ease-quiet group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-text"
              />
            </m.article>
          ))}
          <div className="border-t border-line" />
        </div>
      </div>
    </section>
  );
}
