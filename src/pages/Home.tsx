import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { TextReveal } from '../components/TextReveal';
import { Link } from 'react-router-dom';
import { ParallaxImage } from '../components/ParallaxImage';
import { ImageReveal } from '../components/ImageReveal';
import { images, intrinsicDimensions } from '../assets/images';

export default function Home() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex flex-col -mt-[88px]">
      {/* Grand full-bleed hero */}
      <section className="relative isolate flex min-h-[100svh] w-full flex-col justify-end overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={reduceMotion ? false : { scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 8, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src={images.heroMultimodalSunset}
            alt="Macrobands multimodal logistics across road, sea, and air at golden hour"
            width={intrinsicDimensions.heroMultimodalSunset.width}
            height={intrinsicDimensions.heroMultimodalSunset.height}
            decoding="async"
            fetchPriority="high"
            className="h-full w-full object-cover object-[center_35%]"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/55 to-[#09090B]/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090B]/70 via-[#09090B]/25 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-36 md:px-12 md:pb-24 md:pt-40">
          <FadeIn direction="up" delay={0.15}>
            <p className="font-syne text-[clamp(2.75rem,9vw,7.5rem)] font-medium leading-[0.92] tracking-tight text-white">
              Macrobands
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.35}>
            <h1 className="mt-5 max-w-md text-sm font-light leading-relaxed text-white/75 md:mt-6 md:text-base">
              Customs and freight for the South Africa–Zimbabwe border.
            </h1>
          </FadeIn>

          <FadeIn direction="up" delay={0.5}>
            <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center md:mt-12">
              <Link
                to="/contact"
                className="bg-white px-8 py-4 text-center text-xs font-medium uppercase tracking-[0.2em] text-[#09090B] transition-colors hover:bg-[#38BDF8] hover:text-white"
              >
                Talk to us
              </Link>
              <Link
                to="/services"
                className="group flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/85 transition-colors hover:text-white"
              >
                <span>Our services</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </FadeIn>
        </div>

        <motion.div
          className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-white/50 md:block"
          animate={reduceMotion ? { opacity: 0.5 } : { y: [0, 6, 0], opacity: [0.35, 0.7, 0.35] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden
        >
          <ArrowDown size={18} strokeWidth={1.25} />
        </motion.div>
      </section>

      {/* Corridor proof — one job, minimal copy */}
      <section className="bg-[#FAFAFA] py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-6 md:grid-cols-4 md:gap-8 md:px-12">
          {[
            { label: 'Corridor nations', value: '2' },
            { label: 'Clearance rate', value: '99.8%' },
            { label: 'Border posts', value: '8+' },
            { label: 'Years active', value: '15' },
          ].map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.1} direction="up" className="flex flex-col gap-2">
              <span className="font-syne text-4xl font-light tracking-tight text-[#38BDF8] md:text-5xl">
                {stat.value}
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#09090B]/45">{stat.label}</span>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Capabilities */}
      <section className="overflow-hidden bg-[#FAFAFA] px-6 pb-28 md:px-12 md:pb-36">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
            <div className="max-w-xl">
              <FadeIn direction="up">
                <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#38BDF8]">
                  Capabilities
                </p>
              </FadeIn>
              <TextReveal delay={0.1}>
                <h2 className="font-syne text-4xl font-light leading-tight tracking-tight text-[#09090B] md:text-5xl lg:text-6xl">
                  Precision at every{' '}
                  <span className="font-display font-normal text-[#38BDF8]">crossing</span>
                </h2>
              </TextReveal>
            </div>
            <FadeIn direction="left" delay={0.2}>
              <Link
                to="/services"
                className="text-xs uppercase tracking-[0.2em] text-[#09090B] transition-colors hover:text-[#38BDF8]"
              >
                View all services
              </Link>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-3">
            {[
              {
                title: 'Customs brokering',
                desc: 'SARS and ZIMRA clearance planned before cargo hits the gate.',
                image: images.homeCustomsBrokering,
              },
              {
                title: 'Road freight',
                desc: 'Routing tuned to Musina–Beitbridge–Harare and its branch lines.',
                image: images.homeRoadFreight,
              },
              {
                title: 'Supply chain',
                desc: 'Corridor strategy that turns border friction into forward motion.',
                image: images.homeSupplyChain,
              },
            ].map((service, i) => (
              <FadeIn key={service.title} direction="up" delay={i * 0.15} className="group flex flex-col">
                <div className="mb-7 aspect-[4/3] overflow-hidden">
                  <img
                    src={service.image}
                    alt={`${service.title} for the South Africa–Zimbabwe corridor`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="mb-3 font-syne text-xl font-medium tracking-tight text-[#09090B]">
                  {service.title}
                </h3>
                <p className="text-sm font-light leading-relaxed text-[#09090B]/70">{service.desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Visual break */}
      <section className="h-[42vh] w-full overflow-hidden md:h-[58vh]">
        <ParallaxImage
          src={images.containerTerminal}
          alt="Container terminal for cross-border freight and customs logistics"
          className="h-full w-full"
        />
      </section>

      {/* Philosophy — lean editorial */}
      <section className="overflow-hidden bg-white py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 md:gap-16 md:px-12 lg:grid-cols-2">
          <div
            className="relative order-2 w-full overflow-hidden lg:order-1"
            style={{
              aspectRatio: `${intrinsicDimensions.philosophyArchitecture.width} / ${intrinsicDimensions.philosophyArchitecture.height}`,
            }}
          >
            <ImageReveal
              src={images.philosophyArchitecture}
              alt="Macrobands logistics operations—scale, discipline, and reliability"
              className="h-full w-full"
              intrinsic={intrinsicDimensions.philosophyArchitecture}
            />
          </div>

          <div className="order-1 space-y-8 lg:order-2 lg:pl-10">
            <FadeIn direction="up">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#38BDF8]">
                Philosophy
              </p>
            </FadeIn>
            <TextReveal delay={0.1}>
              <h2 className="max-w-md font-syne text-4xl font-light leading-tight tracking-tight text-[#09090B] md:text-5xl lg:text-6xl">
                Structure creates{' '}
                <span className="font-display font-normal text-[#38BDF8]">freedom.</span>
              </h2>
            </TextReveal>
            <FadeIn direction="up" delay={0.2}>
              <p className="max-w-md text-sm font-light leading-relaxed text-[#09090B]/70 md:text-base">
                Elegant corridor systems and flawless customs execution give modern trade the room to move.
              </p>
            </FadeIn>
            <FadeIn direction="up" delay={0.3}>
              <Link
                to="/expertise"
                className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#09090B] transition-colors hover:text-[#38BDF8]"
              >
                <span>See our expertise</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="relative overflow-hidden bg-[#09090B] py-28 md:py-36">
        <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-[#38BDF8]/15 blur-3xl" />
        <div className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-[#F59E0B]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 text-center md:px-12">
          <FadeIn direction="up">
            <p className="font-syne text-4xl font-light tracking-tight text-white md:text-6xl lg:text-7xl">
              Ready to move?
            </p>
          </FadeIn>
          <FadeIn direction="up" delay={0.15}>
            <p className="mx-auto mt-5 max-w-md font-display text-xl font-normal text-white/70 md:text-2xl">
              Beitbridge desk. Corridor-wide reach.
            </p>
          </FadeIn>
          <FadeIn direction="up" delay={0.3}>
            <Link
              to="/contact"
              className="mt-10 inline-block bg-white px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#09090B] transition-colors hover:bg-[#38BDF8] hover:text-white"
            >
              Contact Macrobands
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
