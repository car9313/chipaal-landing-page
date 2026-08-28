import {BookOpen, Compass, Leaf} from "lucide-react";
import {motion} from "framer-motion";
import {Reveal} from "./motion";
import {useLanguage} from "@/lib/locale/hooks/useLanguage";
import {EyebrowSquiggle} from "@/components/EyebrowSquiggle";

const brands = [
    {
        key: "chipaal",
        icon: Leaf,
        accent: "border-teal bg-card shadow-[var(--shadow-lift)]", // antes: border-teal bg-teal-soft
        dot: "bg-teal",
        iconTone: "bg-teal text-primary-foreground",
        current: true,
    },
    {
        key: "amauta",
        icon: BookOpen,
        accent: "border-border bg-card", // antes: bg-background — bg-card (blanco puro) contrasta mejor sobre teal-soft
        dot: "bg-mustard",
        iconTone: "bg-mustard-soft text-mustard",
    },
    {
        key: "nahual",
        icon: Compass,
        accent: "border-border bg-card",
        dot: "bg-coral",
        iconTone: "bg-coral-soft text-coral",
    },
];

function Connector({index}: { index: number }) {
    const draw = {
        hidden: {pathLength: 0, opacity: 0},
        show: {
            pathLength: 1,
            opacity: 1,
            transition: {duration: 0.8, ease: "easeOut" as const, delay: 0.3 * index},
        },
    };

    return (
        <>
            {/* Desktop: flecha horizontal */}
            <motion.svg
                viewBox="0 0 64 24"
                className="hidden h-6 w-16 shrink-0 self-center text-mint lg:block"
                fill="none"
                aria-hidden="true"
                initial="hidden"
                whileInView="show"
                viewport={{once: true, amount: 0.4}}
            >
                <motion.path
                    d="M2 12 H50"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    variants={draw}
                />
                <motion.path
                    d="M42 5 L50 12 L42 19"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    variants={draw}
                />
            </motion.svg>

            {/* Mobile: flecha vertical */}
            <motion.svg
                viewBox="0 0 24 48"
                className="h-12 w-6 shrink-0 self-center text-mint lg:hidden"
                fill="none"
                aria-hidden="true"
                initial="hidden"
                whileInView="show"
                viewport={{once: true, amount: 0.4}}
            >
                <motion.path
                    d="M12 2 V36"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    variants={draw}
                />
                <motion.path
                    d="M5 28 L12 36 L19 28"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    variants={draw}
                />
            </motion.svg>
        </>
    );
}

export function Ecosystem() {
    const {t} = useLanguage();

    return (
        <section id="ecosistema" className="section-pad bg-teal-soft">
            <div className="mx-auto max-w-6xl px-5 sm:px-6">
                <Reveal className="max-w-2xl">
                    <p className="text-sm font-bold tracking-wide text-teal uppercase">{t("ecosystem:eyebrow")}</p>
                    <EyebrowSquiggle/>
                    <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">{t("ecosystem:title")}</h2>
                    <p className="mt-4 text-lg text-muted-foreground">{t("ecosystem:description")}</p>
                </Reveal>

                <div className="mt-12 flex flex-col items-stretch gap-2 lg:flex-row lg:items-stretch lg:gap-3">
                    {brands.map((b, i) => (
                        <div
                            key={b.key}
                            className="flex flex-1 flex-col items-stretch gap-2 lg:flex-row lg:gap-3"
                        >
                            <motion.article
                                className={`flex h-full w-full flex-col rounded-3xl border-2 p-6 shadow-sm ${b.accent}`}
                                initial={{opacity: 0, y: 24}}
                                whileInView={{opacity: 1, y: 0}}
                                viewport={{once: true, amount: 0.2}}
                                transition={{duration: 0.6, ease: "easeOut", delay: i * 0.15}}
                                whileHover={{scale: 1.02}}
                            >
                                <span
                                    className={`inline-flex size-11 items-center justify-center rounded-2xl ${b.iconTone}`}
                                >
                                    <b.icon className="size-5" strokeWidth={1.75}/>
                                </span>
                                <div className="mt-4 flex items-center gap-2">
                                    <span className={`size-2.5 rounded-full ${b.dot}`}/>
                                    <p className="text-xs font-bold tracking-wide text-muted-foreground uppercase">
                                        {t(`ecosystem:brands.${b.key}.age`)}
                                    </p>
                                </div>
                                <h3 className="mt-2 font-display text-2xl font-extrabold text-navy">{t(`ecosystem:brands.${b.key}.name`)}</h3>
                                <p className="mt-2 text-muted-foreground">{t(`ecosystem:brands.${b.key}.text`)}</p>
                                {b.current && (
                                    <span className="mt-auto inline-block w-fit pt-4 text-xs font-bold text-teal">
                                        <span
                                            className="rounded-full bg-card px-3 py-1">{t("ecosystem:currentBadge")}</span>
                                    </span>
                                )}
                            </motion.article>
                            {i < brands.length - 1 && <Connector index={i}/>}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}