import {Logo} from "./Logo";
import {useLanguage} from "@/lib/locale/hooks/useLanguage";
import {HeroWave} from "./HeroWave";

const groups = [
    {
        key: "producto",
        links: [
            {key: "whyChipaal", href: "#propuesta"},
            {key: "howItWorks", href: "#experiencia"},
            {key: "skills", href: "#habilidades"},
        ],
    },
    {
        key: "ecosystem",
        links: [
            {key: "amauta", href: "#ecosistema"},
            {key: "nahual", href: "#ecosistema"},
            {key: "axentra", href: "#ecosistema"},
        ],
    },
    {
        key: "family",
        links: [
            {key: "earlyAccess", href: "#empezar"},
            {key: "parentResources", href: "#experiencia"},
            {key: "contact", href: "#empezar"},
        ],
    },
];

export function Footer() {
    const {t} = useLanguage();

    return (
        <footer className="relative overflow-hidden bg-[var(--chipaal-teal-soft)]">
            {/* Wave superior: color = fondo de FinalCta (navy) */}
            <HeroWave
                fill="var(--chipaal-background)"
                invert={true}
            />

            <div className="section-pad relative z-10 mx-auto max-w-6xl px-5 sm:px-6 pt-24 sm:pt-28">
                <div className="grid gap-10 md:grid-cols-[1.3fr_repeat(3,1fr)]">
                    <div>
                        <Logo/>
                        <p className="mt-4 max-w-xs text-sm text-muted-foreground">
                            {t("footer:description")}
                        </p>
                    </div>
                    {groups.map((g) => (
                        <nav key={g.key} aria-label={t(`footer:groups.${g.key}.title`)}>
                            <h3 className="text-sm font-bold text-navy">
                                {t(`footer:groups.${g.key}.title`)}
                            </h3>
                            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                                {g.links.map((l) => (
                                    <li key={l.key}>
                                        <a href={l.href} className="transition-colors hover:text-teal">
                                            {t(`footer:groups.${g.key}.links.${l.key}`)}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}
                </div>

                <div
                    className="mt-12 flex flex-col gap-2 border-t border-white/20 pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                    <p>{t("footer:copyright", {year: new Date().getFullYear()})}</p>
                    <p className="font-semibold text-navy">{t("footer:tagline")}</p>
                </div>
            </div>
        </footer>
    );
}