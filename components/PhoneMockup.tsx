import {Brain, Home, MessageSquare, Plus, Shapes, Target, User} from "lucide-react";
import {motion} from "framer-motion";
import {useLanguage} from "@/lib/locale/hooks/useLanguage";

export function PhoneMockup() {
    const {t} = useLanguage();

    const week = [
        {day: t("phoneMockup:days.mon"), value: 55, tone: "bg-teal"},
        {day: t("phoneMockup:days.tue"), value: 80, tone: "bg-mustard"},
        {day: t("phoneMockup:days.wed"), value: 40, tone: "bg-mint"},
        {day: t("phoneMockup:days.thu"), value: 70, tone: "bg-coral"},
        {day: t("phoneMockup:days.fri"), value: 95, tone: "bg-teal"},
        {day: t("phoneMockup:days.sat"), value: 50, tone: "bg-mustard"},
        {day: t("phoneMockup:days.sun"), value: 30, tone: "bg-mint"},
    ];

    const focusSkills = [
        {icon: Brain, label: t("phoneMockup:skills.logic")},
        {icon: MessageSquare, label: t("phoneMockup:skills.language")},
        {icon: Target, label: t("phoneMockup:skills.attention")},
    ];

    return (
        <motion.div
            className="mx-auto w-full max-w-[280px] rounded-[2.5rem] border-[10px] border-navy bg-navy shadow-[var(--shadow-lift)]"
            initial="hidden"
            whileInView="show"
            viewport={{once: true, amount: 0.3}}
        >
            <div className="overflow-hidden rounded-[1.9rem] bg-background">
                <div className="flex items-center justify-between bg-card px-5 pt-4 pb-3">
                    <div>
                        <p className="font-display text-base font-bold text-navy">{t("phoneMockup:today")}</p>
                        <p className="text-[11px] text-muted-foreground">{t("phoneMockup:date")}</p>
                    </div>
                    <span className="rounded-full bg-mint-soft px-2.5 py-1 text-[10px] font-bold text-teal">
                        {t("phoneMockup:streak")}
                    </span>
                </div>

                <div className="space-y-3 px-4 py-4">
                    <motion.div
                        className="rounded-2xl bg-card p-3 shadow-[var(--shadow-soft)]"
                        variants={{
                            hidden: {opacity: 0, scale: 0.9},
                            show: {
                                opacity: 1,
                                scale: 1,
                                transition: {duration: 0.4, ease: "easeOut", delay: 0.3},
                            },
                        }}
                    >
                        <div className="flex items-center justify-between">
                            <p className="text-[11px] font-bold text-muted-foreground uppercase">
                                {t("phoneMockup:activityLabel")}
                            </p>
                            <span className="text-[10px] font-bold text-mustard">{t("phoneMockup:duration")}</span>
                        </div>
                        <p className="mt-1 font-display text-sm font-bold text-navy">{t("phoneMockup:activityName")}</p>
                        <div className="mt-2 grid grid-cols-3 gap-1.5">
                            <span className="h-12 rounded-lg bg-teal/80"/>
                            <span className="h-12 rounded-lg bg-mustard/80"/>
                            <span className="h-12 rounded-lg bg-coral/80"/>
                        </div>
                    </motion.div>

                    <div className="rounded-2xl bg-card p-3 shadow-[var(--shadow-soft)]">
                        <p className="text-[11px] font-bold text-muted-foreground uppercase">{t("phoneMockup:focus")}</p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                            {focusSkills.map((c) => (
                                <span
                                    key={c.label}
                                    className="inline-flex items-center gap-1 rounded-full bg-teal-soft px-2 py-1 text-[10px] font-bold text-teal"
                                >
                                    <c.icon className="size-3"/>
                                    {c.label}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-2xl bg-card p-3 shadow-[var(--shadow-soft)]">
                        <p className="text-[11px] font-bold text-muted-foreground uppercase">{t("phoneMockup:weeklyProgress")}</p>
                        <div className="mt-3 flex h-20 items-end justify-between gap-1.5">
                            {week.map((d, i) => (
                                <div key={i} className="flex flex-1 flex-col items-center gap-1">
                                    <motion.span
                                        className={`w-full origin-bottom rounded-t-md ${d.tone}`}
                                        variants={{
                                            hidden: {height: "0%"},
                                            show: {
                                                height: `${d.value}%`,
                                                transition: {duration: 0.5, ease: "easeOut", delay: 0.2 + i * 0.08},
                                            },
                                        }}
                                    />
                                    <span className="text-[9px] text-muted-foreground">{d.day}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div
                    className="flex items-center justify-between border-t border-border bg-card px-6 py-3 text-muted-foreground">
                    <Home className="size-4 text-teal"/>
                    <Shapes className="size-4"/>
                    <span
                        className="inline-flex size-8 items-center justify-center rounded-full bg-teal text-primary-foreground">
                        <Plus className="size-4"/>
                    </span>
                    <Target className="size-4"/>
                    <User className="size-4"/>
                </div>
            </div>
        </motion.div>
    );
}