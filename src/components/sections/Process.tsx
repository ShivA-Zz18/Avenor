import { m } from 'framer-motion';
import { process } from '@/config/site';
import { fadeUp, viewportOnce } from '@/constants/motion';

export default function Process() {
  return (
    <section id="process" className="bg-graphite py-28 md:py-36">
      <div className="container-x">
        <m.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-xl"
        >
          <p className="eyebrow">Process / 03</p>
          <h2 className="display-heading mt-5 text-5xl leading-[0.95] text-text md:text-7xl">
            Quietly rigorous.
          </h2>
          <p className="mt-7 max-w-[42ch] text-[15px] leading-[1.7] text-body">
            A clear path from ambiguity to a product that earns its place in the world.
          </p>
        </m.div>

        <div className="mt-20 grid border-t border-line md:grid-cols-4">
          {process.map((step, index) => (
            <m.div
              key={step.number}
              variants={fadeUp}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="border-b border-line py-7 md:border-b-0 md:border-r md:px-6 md:py-8 md:first:pl-0 md:last:border-r-0"
            >
              <span className="font-mono text-[11px] tracking-meta text-muted">{step.number}</span>
              <h3 className="mt-12 text-[18px] font-medium text-text">{step.title}</h3>
              <p className="mt-3 max-w-[22ch] text-[14px] leading-[1.7] text-body">
                {step.description}
              </p>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
