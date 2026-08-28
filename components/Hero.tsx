'use client';

import {motion} from 'motion/react';
import {ArrowRight, Clock, HeartHandshake} from 'lucide-react';

import {Button} from '@/components/ui/button';
import {CtaMotion} from '@/components/motion';
import {useLanguage} from '@/lib/locale/hooks/useLanguage';
import {HeroWave} from '@/components/HeroWave';

const item = (i: number) => ({
    initial: {
        opacity: 0,
        y: 20,
    },
    animate: {
        opacity: 1,
        y: 0,
    },
    transition: {
        duration: 0.5,
        ease: 'easeOut' as const,
        delay: i * 0.12,
    },
});

export function Hero() {
    const {t} = useLanguage();

    return (
        <section
            id="hero"
            className="
        relative
        overflow-hidden
        bg-background
      "
        >
            {/* ------------------------------------------
          BACKGROUND DECORATION (estático)
      ------------------------------------------ */}
            <div
                className="
          pointer-events-none
          absolute
          -top-32
          -right-24
          h-96
          w-96
          rounded-full
          bg-mint-soft
          blur-3xl
          will-change-transform
        "
                aria-hidden="true"
            />

            {/* ------------------------------------------
          HERO CONTENT
      ------------------------------------------ */}
            <div
                className="
          section-pad
          relative
          z-10
          mx-auto
          grid
          max-w-6xl
          items-center
          gap-12
          px-5
          sm:px-6
          lg:grid-cols-2
        "
            >
                {/* ----- COPY ----- */}
                <div>
                    <motion.span
                        {...item(0)}
                        className="
              inline-flex
              items-center
              gap-2
              rounded-full
              bg-mustard-soft
              px-4
              py-1.5
              text-xs
              font-bold
              tracking-wide
              text-navy
              uppercase
            "
                    >
                        <HeartHandshake className="size-4 text-mustard"/>
                        {t('hero:badge')}
                    </motion.span>

                    <motion.h1
                        {...item(1)}
                        className="
              mt-8
              text-4xl
              leading-[1.08]
              font-extrabold
              text-navy
              sm:text-5xl
              lg:text-6xl
            "
                    >
                        {t('hero:titleLine1')}
                        <br/>
                        <span className="text-teal">{t('hero:titleHighlight')}</span>
                    </motion.h1>

                    <motion.p
                        {...item(2)}
                        className="mt-5 max-w-xl text-lg text-muted-foreground"
                    >
                        {t('hero:subtitle')}
                    </motion.p>

                    <motion.div
                        {...item(3)}
                        className="mt-8 flex flex-wrap items-center gap-3"
                    >
                        <CtaMotion>
                            <Button variant="hero" size="xl" asChild>
                                <a href="#empezar">
                                    {t('hero:cta')}
                                    <ArrowRight/>
                                </a>
                            </Button>
                        </CtaMotion>

                        <CtaMotion>
                            <Button variant="heroSoft" size="xl" asChild>
                                <a href="#experiencia">{t('hero:ctaSecondary')}</a>
                            </Button>
                        </CtaMotion>
                    </motion.div>

                    <motion.p
                        {...item(4)}
                        className="
              mt-5
              flex
              items-center
              gap-2
              text-sm
              font-semibold
              text-muted-foreground
            "
                    >
                        <Clock className="size-4 text-teal"/>
                        {t('hero:note')}
                    </motion.p>
                </div>

                {/* ----- IMAGE (estática) ----- */}
                <div className="relative">
                    <div
                        className="
              relative
              aspect-[5/4]
              overflow-hidden
              rounded-[2rem]
              bg-card
              shadow-[var(--shadow-lift)]
            "
                    >
                        <img
                            src="/img/hero-parent-child.jpg"
                            alt={t('hero:heroImageAlt')}
                            width={1280}
                            height={1024}
                            className="
                absolute
                inset-0
                h-full
                w-full
                object-cover
              "
                        />
                    </div>

                    {/* ----- FLOATING CARD (estática) ----- */}
                    <div
                        className="
              absolute
              -bottom-6
              left-4
              z-20
              rounded-2xl
              bg-card
              px-5
              py-3.5
              shadow-[var(--shadow-soft)]
              sm:left-8
            "
                    >
                        <p className="text-xs font-semibold text-muted-foreground">
                            {t('hero:activityLabel')}
                        </p>
                        <p className="font-display text-lg font-bold text-navy">
                            {t('hero:activityName')}
                        </p>
                    </div>
                </div>
            </div>

            {/* ------------------------------------------
          ORGANIC TRANSITION (wave estática)
      ------------------------------------------ */}
            <HeroWave/>
        </section>
    );
}