import type { Config } from 'tailwindcss'
import tailwindTheme from './tokens/tailwind.tokens'

const fontFamilyWithVariables = Object.fromEntries(
  Object.entries(tailwindTheme.fontFamily ?? {}).map(([key, family]) => {
    const families = Array.isArray(family) ? family : [family]
    const fallback = families[0] ?? 'sans-serif'
    return [
      key,
      [
        `var(--font-${key}, ${fallback})`,
        ...families.filter((item, index) => families.indexOf(item) === index),
      ],
    ]
  }),
)

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{vue,ts,js,jsx,tsx}',
    './src/stories/**/*.{vue,ts,js,jsx,tsx,mdx}',
    './.storybook/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {
      colors: tailwindTheme.colors,
      spacing: tailwindTheme.spacing,
      borderRadius: tailwindTheme.borderRadius,
      fontFamily: fontFamilyWithVariables,
      fontSize: tailwindTheme.fontSize,
      lineHeight: tailwindTheme.lineHeight,
      letterSpacing: tailwindTheme.letterSpacing,
      fontWeight: tailwindTheme.fontWeight,
      screens: tailwindTheme.screens,
    },
  },
}

export default config
