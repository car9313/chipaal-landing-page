# Guía: Agregar traducciones a nuevas secciones

**Objetivo:** Documentar el proceso paso a paso para internacionalizar una nueva sección o componente en CHIPAAL.

---

## Estructura de archivos

```
lib/locale/infrastructure/resources/
├── es-LA/
│   ├── hero.json
│   ├── problems.json
│   ├── howItWorks.json
│   ├── solutions.json
│   ├── survey.json
│   ├── faq.json
│   ├── pricing.json
│   ├── cta.json
│   ├── footer.json
│   ├── navigation.json
│   └── common.json
└── en/
    └── (misma estructura)
```

---

## Paso 1: Crear el archivo JSON de traducciones

Crear `{namespace}.json` en ambas carpetas (`es-LA/` y `en/`).

### Ejemplo: nueva sección `features`

**`lib/locale/infrastructure/resources/es-LA/features.json`**
```json
{
  "title": "Características principales",
  "subtitle": "Todo lo que necesitas para acompañar a tu hijo",
  "items": {
    "tracking": {
      "title": "Seguimiento semanal",
      "description": "Mira cómo avanza tu hijo cada semana"
    },
    "activities": {
      "title": "Actividades guiadas",
      "description": "Juegos cortos diseñados por expertos"
    }
  }
}
```

**`lib/locale/infrastructure/resources/en/features.json`**
```json
{
  "title": "Key Features",
  "subtitle": "Everything you need to support your child",
  "items": {
    "tracking": {
      "title": "Weekly Tracking",
      "description": "See your child progress each week"
    },
    "activities": {
      "title": "Guided Activities",
      "description": "Short games designed by experts"
    }
  }
}
```

---

## Paso 2: Registrar el namespace en i18n

Abrir `lib/locale/infrastructure/i18n.ts` y agregar:

### 2.1 Imports

```ts
// Al final de los imports de es-LA
import esFeatures from "./resources/es-LA/features.json";

// Al final de los imports de en
import enFeatures from "./resources/en/features.json";
```

### 2.2 Resource bundle

Agregar en el objeto `resources`:

```ts
const resources = {
  "es-LA": {
    // ... existentes
    features: esFeatures,  // ← agregar
  },
  en: {
    // ... existentes
    features: enFeatures,  // ← agregar
  },
};
```

### 2.3 Namespace list (si aplica)

Si el namespace es nuevo, verificar que esté en `LOCALE_NAMESPACES`:

```ts
// lib/locale/domain/locale.constants.ts
export const LOCALE_NAMESPACES = [
  "common",
  "navigation",
  "hero",
  "problems",
  "howItWorks",
  "solutions",
  "survey",
  "faq",
  "pricing",
  "cta",
  "footer",
  "features",  // ← agregar si es nuevo
] as const;
```

---

## Paso 3: Usar las traducciones en el componente

### 3.1 Importar el hook

```tsx
'use client';
import { useLanguage } from "@/lib/locale/hooks/useLanguage";
```

### 3.2 Llamar el hook y usar `t()`

```tsx
export function MyComponent() {
  const { t } = useLanguage();

  return (
    <section>
      <h2>{t('features:title')}</h2>
      <p>{t('features:subtitle')}</p>
      
      {/* Keys anidadas */}
      <h3>{t('features:items.tracking.title')}</h3>
      <p>{t('features:items.tracking.description')}</p>
    </section>
  );
}
```

### Convención de keys

| Patrón | Ejemplo | Uso |
|--------|---------|-----|
| `{namespace}:title` | `features:title` | Título de la sección |
| `{namespace}:subtitle` | `features:subtitle` | Subtítulo |
| `{namespace}:cta` | `features:cta` | Texto de botón |
| `{namespace}:items.{id}.{field}` | `features:items.tracking.title` | Items de una lista |
| `{namespace}:{field}Alt` | `hero:heroImageAlt` | Textos alternativos |

---

## Paso 4: Verificar

```bash
npm run build
```

Si el build pasa, las traducciones están correctamente registradas.

---

## Referencia rápida

| Archivo | Propósito |
|---------|-----------|
| `lib/locale/infrastructure/resources/es-LA/*.json` | Textos en español |
| `lib/locale/infrastructure/resources/en/*.json` | Textos en inglés |
| `lib/locale/infrastructure/i18n.ts` | Registro de imports y bundles |
| `lib/locale/domain/locale.constants.ts` | Lista de namespaces |
| `lib/locale/hooks/useLanguage.ts` | Hook `useLanguage()` → `t()` |

---

## Ejemplo completo: Hero (referencia)

```tsx
'use client';
import { useLanguage } from "@/lib/locale/hooks/useLanguage";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section>
      <span>{t('hero:badge')}</span>
      <h1>
        {t('hero:titleLine1')}
        <br />
        <span>{t('hero:titleHighlight')}</span>
      </h1>
      <p>{t('hero:subtitle')}</p>
      <a href="#empezar">{t('hero:cta')}</a>
      <img alt={t('hero:heroImageAlt')} />
    </section>
  );
}
```
