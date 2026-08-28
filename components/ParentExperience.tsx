'use client';
import {ClipboardCheck, Eye, Heart, MessageCircle} from "lucide-react";
/*import { PhoneMockup } from "./PhoneMockup";*/
import {motion} from "framer-motion";
import {Reveal} from "./motion";
import {useLanguage} from "@/lib/locale/hooks/useLanguage";
import {PhoneMockup} from "@/components/PhoneMockup";

const momentIcons = [
    {key: "whatToSay", icon: MessageCircle, tone: "bg-teal-soft text-teal"},
    {key: "whatToObserve", icon: Eye, tone: "bg-mustard-soft text-mustard"},
    {key: "progressNotes", icon: ClipboardCheck, tone: "bg-mint-soft text-teal"},
    {key: "parentResources", icon: Heart, tone: "bg-coral-soft text-coral"},
];

export function ParentExperience() {
    const {t} = useLanguage();

    return (
        <section id="experiencia" className="section-pad">
            <div className="mx-auto max-w-6xl px-5 sm:px-6">
                <Reveal className="max-w-2xl">
                    <p className="text-sm font-bold tracking-wide text-teal uppercase">
                        {t('parentExperience:label')}
                    </p>
                    <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">
                        {t('parentExperience:title')}
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        {t('parentExperience:subtitle')}
                    </p>
                </Reveal>

                <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
                    <ol className="space-y-4">
                        {momentIcons.map((m, i) => (
                            <motion.li
                                key={m.key}
                                className="card-hover flex gap-4 rounded-3xl border border-border bg-card p-5"
                                initial={{opacity: 0, y: 20}}
                                whileInView={{opacity: 1, y: 0}}
                                viewport={{once: true, amount: 0.2}}
                                transition={{duration: 0.6, ease: "easeOut", delay: i * 0.07}}
                            >
                <span
                    className={`inline-flex size-12 shrink-0 items-center justify-center rounded-2xl ${m.tone}`}
                >
                  <m.icon className="size-6" strokeWidth={1.75}/>
                </span>
                                <div>
                                    <p className="text-xs font-bold text-muted-foreground">{t('parentExperience:stepLabel')} {i + 1}</p>
                                    <h3 className="text-xl font-bold text-navy">{t(`parentExperience:moments.${m.key}.title`)}</h3>
                                    <p className="mt-1 text-muted-foreground">{t(`parentExperience:moments.${m.key}.text`)}</p>
                                </div>
                            </motion.li>
                        ))}
                    </ol>

                    <PhoneMockup/>
                </div>
            </div>
        </section>
    );
}
