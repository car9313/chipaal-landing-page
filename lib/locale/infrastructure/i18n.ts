import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import { SUPPORTED_LOCALES } from "../domain/locale.config";
import { DEFAULT_LOCALE, DEFAULT_NS, LOCALE_NAMESPACES } from "../domain/locale.constants";
import type { LocaleId, LocaleNamespace } from "../domain/locale.types";
import { isRegionalLocale } from "../utils/locale-utils";

// ── Recursos embebidos: es-LA + en ──────────────────────────────────────────
import esCommon from "./resources/es-LA/common.json";
import esNavigation from "./resources/es-LA/navigation.json";
import esHero from "./resources/es-LA/hero.json";
import esFaq from "./resources/es-LA/faq.json";
import esFooter from "./resources/es-LA/footer.json";
import esValueProps from "./resources/es-LA/valueProps.json";
import esParentExperience from "./resources/es-LA/parentExperience.json";
import esChildSkills from "./resources/es-LA/childSkills.json";
import esEcosystem from "./resources/es-LA/ecosystem.json";
import esFinalCta from "./resources/es-LA/finalCta.json";
import esPhoneMockup from "./resources/es-LA/phoneMockup.json";

import enCommon from "./resources/en/common.json";
import enNavigation from "./resources/en/navigation.json";
import enHero from "./resources/en/hero.json";
import enFaq from "./resources/en/faq.json";
import enFooter from "./resources/en/footer.json";
import enValueProps from "./resources/en/valueProps.json";
import enParentExperience from "./resources/en/parentExperience.json";
import enChildSkills from "./resources/en/childSkills.json";
import enEcosystem from "./resources/en/ecosystem.json";
import enFinalCta from "./resources/en/finalCta.json";
import enPhoneMockup from "./resources/en/phoneMockup.json";

const resources = {
  "es-LA": {
    common: esCommon,
    navigation: esNavigation,
    hero: esHero,
    faq: esFaq,
    footer: esFooter,
    valueProps: esValueProps,
    parentExperience: esParentExperience,
    childSkills: esChildSkills,
    ecosystem: esEcosystem,
    finalCta: esFinalCta,
    phoneMockup: esPhoneMockup,
  },
  en: {
    common: enCommon,
    navigation: enNavigation,
    hero: enHero,
    faq: enFaq,
    footer: enFooter,
    valueProps: enValueProps,
    parentExperience: enParentExperience,
    childSkills: enChildSkills,
    ecosystem: enEcosystem,
    finalCta: enFinalCta,
    phoneMockup: enPhoneMockup,
  },
} satisfies Record<string, Record<LocaleNamespace, unknown>>;

export const supportedLngs = SUPPORTED_LOCALES.map((l) => l.id);

export function initI18n() {
  if (i18n.isInitialized) return;

  i18n.use(initReactI18next).init({
    resources,
    lng: DEFAULT_LOCALE,
    fallbackLng: DEFAULT_LOCALE,
    supportedLngs,
    ns: [...LOCALE_NAMESPACES],
    defaultNS: DEFAULT_NS,
    returnObjects: true,
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
  });
}

// Inicializa i18next al cargar el módulo para que SSR y el primer render
// del cliente dispongan de una instancia lista (evita NO_I18NEXT_INSTANCE).
initI18n();

/**
 * Descarga el bundle regional correspondiente y lo registra en i18next.
 * Con `fallbackLng: es-LA`, cualquier key faltante del regional cae al neutro.
 */
export async function loadRegionalBundle(locale: LocaleId): Promise<boolean> {
  if (!isRegionalLocale(locale)) return true;

  try {
    const response = await fetch(`/locales/${locale}/translation.json`, {
      headers: { Accept: "application/json" },
    });

    if (!response.ok) return false;

    const bundle = (await response.json()) as Partial<Record<LocaleNamespace, unknown>>;
    for (const ns of LOCALE_NAMESPACES) {
      const keys = bundle[ns];
      if (!keys) continue;
      i18n.addResourceBundle(locale, ns, keys, true, true);
    }
    return true;
  } catch {
    return false;
  }
}

export { i18n };
