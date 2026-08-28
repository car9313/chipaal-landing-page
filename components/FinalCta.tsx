import {ArrowRight, CreditCard, Sparkles} from "lucide-react";
import {Button} from "@/components/ui/button";
import {CtaMotion, Reveal} from "./motion";
import {useLanguage} from "@/lib/locale/hooks/useLanguage";

export function FinalCta() {
    const {t} = useLanguage();

    return (
        <section id="empezar" className="section-pad">
            <div className="mx-auto max-w-6xl px-5 sm:px-6">
                <div
                    className="relative overflow-hidden rounded-[2.5rem] bg-navy px-6 py-14 text-center sm:px-12 md:py-20">
                    {/* Textura sutil de malla / red */}
                    <svg
                        className="pointer-events-none absolute inset-0 h-full w-full text-teal opacity-[0.14]"
                        aria-hidden="true"
                    >
                        <defs>
                            <pattern id="cta-mesh" width="48" height="48" patternUnits="userSpaceOnUse">
                                <path
                                    d="M0 24 H48 M24 0 V48 M0 0 L48 48 M48 0 L0 48"
                                    stroke="currentColor"
                                    strokeWidth="0.7"
                                    fill="none"
                                />
                                <circle cx="24" cy="24" r="1.6" fill="currentColor"/>
                                <circle cx="0" cy="0" r="1.2" fill="currentColor"/>
                                <circle cx="48" cy="48" r="1.2" fill="currentColor"/>
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#cta-mesh)"/>
                    </svg>
                    <span
                        className="pointer-events-none absolute -top-20 -left-16 size-64 rounded-full bg-teal/25 blur-3xl"
                        aria-hidden="true"
                    />
                    <span
                        className="pointer-events-none absolute -right-16 -bottom-24 size-72 rounded-full bg-coral/20 blur-3xl"
                        aria-hidden="true"
                    />
                    <Reveal className="relative mx-auto max-w-3xl">
                        <h2 className="text-3xl font-extrabold text-background sm:text-4xl md:text-5xl">
                            {t("finalCta:titleLine1")}
                            <br/>
                            <span className="text-mint">{t("finalCta:titleHighlight")}</span>
                        </h2>
                        <p className="mt-5 text-lg text-background/75">{t("finalCta:description")}</p>
                        <div className="mt-9 flex flex-wrap justify-center gap-3">
                            <CtaMotion>
                                <Button variant="warm" size="xl" asChild>
                                    <a href="#empezar">
                                        {t("finalCta:cta")}
                                        <ArrowRight/>
                                    </a>
                                </Button>
                            </CtaMotion>
                            <CtaMotion>
                                <Button variant="hero" size="xl" asChild>
                                    <a href="#experiencia">{t("finalCta:ctaSecondary")}</a>
                                </Button>
                            </CtaMotion>
                        </div>
                        <div
                            className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold text-background/70">
                            <span className="inline-flex items-center gap-2">
                                <CreditCard className="size-4 text-mint"/>
                                {t("finalCta:badgeCreditCard")}
                            </span>
                            <span className="inline-flex items-center gap-2">
                                <Sparkles className="size-4 text-mustard"/>
                                {t("finalCta:badgeEarlyAccess")}
                            </span>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}