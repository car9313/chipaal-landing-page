'use client';
import {MessageCircle, Puzzle, ShieldCheck, TrendingUp, Users} from 'lucide-react';
import {motion} from 'framer-motion';
import {Reveal, staggerContainer, staggerItem} from './motion';
import {useLanguage} from '@/lib/locale/hooks/useLanguage';

const pillarIcons = [
    {key: 'qualityTime', icon: Users, tone: 'bg-teal-soft text-teal'},
    {key: 'learningThroughPlay', icon: Puzzle, tone: 'bg-mustard-soft text-mustard'},
    {key: 'strengtheningInteraction', icon: MessageCircle, tone: 'bg-coral-soft text-coral'},
    {key: 'visibleProgress', icon: TrendingUp, tone: 'bg-mint-soft text-teal'},
    {key: 'lessScreenTime', icon: ShieldCheck, tone: 'bg-teal-soft text-teal'},
];

export function ValueProps() {
    const {t} = useLanguage();

    return (
        <section id="propuesta" className="section-pad bg-(--chipaal-teal-soft)">
            <div className="mx-auto max-w-6xl px-5 sm:px-6">
                <Reveal className="max-w-2xl">
                    <p className="text-sm font-bold tracking-wide text-teal uppercase">
                        {t('valueProps:label')}
                    </p>
                    <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">
                        {t('valueProps:title')}
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        {t('valueProps:subtitle')}
                    </p>
                </Reveal>

                <motion.div
                    className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{once: true, amount: 0.2}}
                >
                    {pillarIcons.map((p) => (
                        <motion.article
                            key={p.key}
                            variants={staggerItem}
                            whileHover={{scale: 1.03}}
                            transition={{duration: 0.2, ease: 'easeOut'}}
                            className="rounded-3xl border border-border bg-background p-6 shadow-sm hover:shadow-lg"
                        >
              <span
                  className={`inline-flex size-12 items-center justify-center rounded-2xl ${p.tone}`}
              >
                <p.icon className="size-6" strokeWidth={1.75}/>
              </span>
                            <h3 className="mt-5 text-xl font-bold text-navy">
                                {t(`valueProps:pillars.${p.key}.title`)}
                            </h3>
                            <p className="mt-2 text-muted-foreground">
                                {t(`valueProps:pillars.${p.key}.text`)}
                            </p>
                        </motion.article>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}