'use client';

import {motion, AnimatePresence} from "motion/react";
import {Button} from "@/components/ui/button";
import {CtaMotion} from "./motion";
import {LanguageSwitcher} from "./locale/LanguageSwitcher";
import {cn} from "@/lib/utils";
import {useLanguage} from "@/lib/locale/hooks/useLanguage";

const NAV_ITEMS = [
    {key: "propuesta", href: "#propuesta"},
    {key: "experiencia", href: "#experiencia"},
    {key: "habilidades", href: "#habilidades"},
    {key: "ecosistema", href: "#ecosistema"},
] as const;

interface MobileMenuProps {
    open: boolean;
    activeSection?: string;
    onClose: () => void;
    onNavigate: (href: string) => void;
}

export function MobileMenu({open, activeSection, onClose, onNavigate}: MobileMenuProps) {
    const {t} = useLanguage();

    return (
        <AnimatePresence>
            {open && (
                <>
                    <div
                        onClick={onClose}
                        className="fixed inset-0 bg-black/20 z-40 md:hidden"
                    />

                    <motion.div
                        id="mobile-menu"
                        initial={{opacity: 0, y: -12, height: 0}}
                        animate={{opacity: 1, y: 0, height: "auto"}}
                        exit={{opacity: 0, y: -12, height: 0}}
                        transition={{type: "spring", stiffness: 220, damping: 24}}
                        className="fixed top-[56px] sm:top-[64px] left-0 w-full bg-card z-50 shadow-[var(--shadow-lift)] border-b border-border md:hidden overflow-hidden"
                    >
                        <div className="px-5 py-6 flex flex-col gap-3.5 max-h-[80vh] overflow-y-auto">
                            {NAV_ITEMS.map((item) => {
                                const active = activeSection === item.href.substring(1);

                                return (
                                    <motion.div
                                        key={item.key}
                                        initial={{opacity: 0, x: -16}}
                                        animate={{opacity: 1, x: 0}}
                                        exit={{opacity: 0, x: -16}}
                                    >
                                        <a
                                            href={item.href}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                onNavigate(item.href);
                                            }}
                                            className={cn(
                                                "flex items-center gap-3 rounded-2xl px-4 py-3 text-base font-semibold transition-all min-h-[44px]",
                                                active
                                                    ? "bg-navy text-white shadow-sm"
                                                    : "text-foreground hover:bg-teal-soft hover:text-navy",
                                            )}
                                        >
                                            {t(`navigation:items.${item.key}`)}
                                        </a>
                                    </motion.div>
                                );
                            })}

                            <motion.div
                                initial={{opacity: 0, x: -16}}
                                animate={{opacity: 1, x: 0}}
                                exit={{opacity: 0, x: -16}}
                                className="pt-2"
                            >
                                <CtaMotion className="w-full">
                                    <Button
                                        variant="hero"
                                        size="lg"
                                        className="w-full font-bold"
                                        asChild
                                    >
                                        <a
                                            href="#empezar"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                onNavigate("#empezar");
                                            }}
                                        >
                                            {t('navigation:cta')}
                                        </a>
                                    </Button>
                                </CtaMotion>
                            </motion.div>

                            <motion.div
                                initial={{opacity: 0, x: -16}}
                                animate={{opacity: 1, x: 0}}
                                exit={{opacity: 0, x: -16}}
                                className="pt-2"
                            >
                                <LanguageSwitcher className="w-full justify-center"/>
                            </motion.div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
