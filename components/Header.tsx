'use client';

import {useCallback, useEffect, useState} from "react";
import {motion} from "motion/react";
import {cn} from "@/lib/utils";
import {Logo} from "./Logo";
import {MobileMenu} from "./MobileMenu";
import {useLanguage} from "@/lib/locale/hooks/useLanguage";
import {Button} from "@/components/ui/button";
import {CtaMotion} from "./motion";

const NAV_LINKS = [
    {key: "propuesta", href: "#propuesta"},
    {key: "experiencia", href: "#experiencia"},
    {key: "habilidades", href: "#habilidades"},
    {key: "ecosistema", href: "#ecosistema"},
] as const;

interface HeaderProps {
    activeSection?: string;
}

export function Header({activeSection}: HeaderProps) {
    const {t} = useLanguage();
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        if (!mobileOpen) {
            document.body.style.overflow = "";
            return;
        }

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setMobileOpen(false);
        };

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [mobileOpen]);

    const handleNavClick = useCallback((href: string) => {
        setMobileOpen(false);
        const element = document.querySelector(href);
        element?.scrollIntoView({behavior: "smooth", block: "start"});
    }, []);

    return (
        <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-6">
                <a href="#hero" aria-label="CHIPAAL inicio">
                    <Logo/>
                </a>

                <ul className="hidden items-center gap-8 text-sm font-semibold text-muted-foreground md:flex">
                    {NAV_LINKS.map((link) => {
                        const active = activeSection === link.href.substring(1);
                        return (
                            <li key={link.key}>
                                <a
                                    href={link.href}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleNavClick(link.href);
                                    }}
                                    className={cn(
                                        "relative transition-colors hover:text-teal",
                                        active ? "text-teal font-bold" : "text-muted-foreground"
                                    )}
                                >
                                    {t(`navigation:items.${link.key}`)}
                                    {active && (
                                        <motion.div
                                            layoutId="activeNavIndicator"
                                            className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-teal"
                                        />
                                    )}
                                </a>
                            </li>
                        );
                    })}
                </ul>

                <div className="hidden items-center gap-4 md:flex">
                    <CtaMotion>
                        <Button variant="hero" size="lg" asChild>
                            <a href="#empezar">{t('navigation:cta')}</a>
                        </Button>
                    </CtaMotion>
                </div>

                <button
                    onClick={() => setMobileOpen((v) => !v)}
                    className="md:hidden rounded-xl p-2.5 flex flex-col justify-center items-center gap-1.5 min-w-11 min-h-11 transition-all focus:outline-none focus:ring-2 focus:ring-teal relative hover:bg-teal-soft/50 text-navy"
                    aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
                    aria-expanded={mobileOpen}
                    aria-controls="mobile-menu"
                >
                    <motion.span
                        animate={mobileOpen ? {rotate: 45, y: 7} : {rotate: 0, y: 0}}
                        transition={{type: "spring", stiffness: 280, damping: 18}}
                        className="w-6 h-0.75 rounded-full bg-navy"
                    />
                    <motion.span
                        animate={mobileOpen ? {opacity: 0, x: -12} : {opacity: 1, x: 0}}
                        transition={{duration: 0.15}}
                        className="w-6 h-0.75 rounded-full bg-navy"
                    />
                    <motion.span
                        animate={mobileOpen ? {rotate: -45, y: -7} : {rotate: 0, y: 0}}
                        transition={{type: "spring", stiffness: 280, damping: 18}}
                        className="w-6 h-0.75 rounded-full bg-navy"
                    />
                </button>
            </nav>

            <MobileMenu
                open={mobileOpen}
                activeSection={activeSection}
                onClose={() => setMobileOpen(false)}
                onNavigate={handleNavClick}
            />
        </header>
    );
}
