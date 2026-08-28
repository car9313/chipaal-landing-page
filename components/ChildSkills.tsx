import {Hand, HeartPulse, MessageSquare, Shapes, Sparkles, Target, Users,} from "lucide-react";
import {motion} from "framer-motion";
import {Reveal, staggerContainer, staggerItem} from "./motion";
import {useLanguage} from "@/lib/locale/hooks/useLanguage";

const skills = [
    {icon: MessageSquare, key: "language", tone: "bg-teal-soft text-teal"},
    {icon: Target, key: "attention", tone: "bg-mustard-soft text-mustard"},
    {icon: Users, key: "social", tone: "bg-mint-soft text-teal"},
    {icon: HeartPulse, key: "emotional", tone: "bg-coral-soft text-coral"},
    {icon: Hand, key: "motor", tone: "bg-teal-soft text-teal"},
    {icon: Shapes, key: "logic", tone: "bg-mustard-soft text-mustard"},
    {icon: Sparkles, key: "autonomy", tone: "bg-mint-soft text-teal"},
];

export function ChildSkills() {
    const {t} = useLanguage();

    return (
        <section id="habilidades" className="section-pad bg-card">
            <div className="mx-auto max-w-6xl px-5 sm:px-6">
                <Reveal className="max-w-2xl">
                    <p className="text-sm font-bold tracking-wide text-teal uppercase">
                        {t("childSkills:eyebrow")}
                    </p>
                    <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">
                        {t("childSkills:title")}
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        {t("childSkills:description")}
                    </p>
                </Reveal>

                <motion.ul
                    className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{once: true, amount: 0.2}}
                >
                    {skills.map((s) => (
                        <motion.li
                            key={s.key}
                            variants={staggerItem}
                            whileHover={{scale: 1.03}}
                            transition={{duration: 0.2, ease: "easeOut"}}
                            className="flex items-center gap-4 rounded-3xl border border-border bg-background p-5 shadow-sm hover:shadow-lg"
                        >
              <span
                  className={`inline-flex size-11 shrink-0 items-center justify-center rounded-2xl ${s.tone}`}
              >
                <s.icon className="size-5" strokeWidth={1.75}/>
              </span>
                            <span className="font-display text-base leading-tight font-bold text-navy">
                {t(`childSkills:skills.${s.key}`)}
              </span>
                        </motion.li>
                    ))}
                </motion.ul>
            </div>
        </section>
    );
}