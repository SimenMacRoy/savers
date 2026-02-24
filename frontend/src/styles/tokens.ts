/**
 * Design tokens — single source of truth for Village des Valeurs brand
 * These mirror the values in tailwind.config.ts but are available in TS code.
 */

export const colors = {
  brand: {
    red:   '#E31837',
    navy:  '#002B5C',
    gray:  '#F5F5F5',
    white: '#FFFFFF',
  },
  tag: {
    SILVER_S: '#C0C0C0',
    PURPLE_P: '#7C3AED',
    BLUE_B:   '#2563EB',
    GREEN_G:  '#16A34A',
    ORANGE_O: '#EA580C',
    YELLOW_Y: '#CA8A04',
  },
} as const

export const tagColorLabels: Record<string, { fr: string; en: string }> = {
  SILVER_S: { fr: 'Argent',  en: 'Silver'  },
  PURPLE_P: { fr: 'Mauve',   en: 'Purple'  },
  BLUE_B:   { fr: 'Bleu',    en: 'Blue'    },
  GREEN_G:  { fr: 'Vert',    en: 'Green'   },
  ORANGE_O: { fr: 'Orange',  en: 'Orange'  },
  YELLOW_Y: { fr: 'Jaune',   en: 'Yellow'  },
}

export const fonts = {
  sans: 'Nunito, system-ui, sans-serif',
} as const

export const breakpoints = {
  xs:  480,
  sm:  640,
  md:  768,
  lg:  1024,
  xl:  1280,
  '2xl': 1536,
} as const
