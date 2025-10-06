<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import checkmarkIcon from '@/assets/images/icon-checkmark.svg'
import dropdownIcon from '@/assets/images/icon-dropdown.svg'
import errorIcon from '@/assets/images/icon-error.svg'
import loadingIcon from '@/assets/images/icon-loading.svg'
import retryIcon from '@/assets/images/icon-retry.svg'
import searchIcon from '@/assets/images/icon-search.svg'
import unitsIcon from '@/assets/images/icon-units.svg'
import drizzleIcon from '@/assets/images/icon-drizzle.webp'
import fogIcon from '@/assets/images/icon-fog.webp'
import overcastIcon from '@/assets/images/icon-overcast.webp'
import partlyCloudyIcon from '@/assets/images/icon-partly-cloudy.webp'
import rainIcon from '@/assets/images/icon-rain.webp'
import snowIcon from '@/assets/images/icon-snow.webp'
import stormIcon from '@/assets/images/icon-storm.webp'
import sunnyIcon from '@/assets/images/icon-sunny.webp'

type DisplayIconType = 'checkmark' | 'dropdown' | 'error' | 'loading' | 'retry' | 'search' | 'units'

type WeatherIconType =
  | 'drizzle'
  | 'fog'
  | 'overcast'
  | 'partly-cloudy'
  | 'rain'
  | 'snow'
  | 'storm'
  | 'sunny'

type IconSize = 'sm' | 'md' | 'lg'

type IconProps =
  | {
      variant: 'display'
      type: DisplayIconType
      size?: IconSize
      alt?: string
      decorative?: boolean
    }
  | {
      variant: 'weather'
      type: WeatherIconType
      size?: IconSize
      alt?: string
      decorative?: boolean
    }

const props = withDefaults(defineProps<IconProps>(), {
  size: 'md',
  decorative: false,
})

const attrs = useAttrs()

const displaySources: Record<DisplayIconType, string> = {
  checkmark: checkmarkIcon,
  dropdown: dropdownIcon,
  error: errorIcon,
  loading: loadingIcon,
  retry: retryIcon,
  search: searchIcon,
  units: unitsIcon,
}

const weatherSources: Record<WeatherIconType, string> = {
  drizzle: drizzleIcon,
  fog: fogIcon,
  overcast: overcastIcon,
  'partly-cloudy': partlyCloudyIcon,
  rain: rainIcon,
  snow: snowIcon,
  storm: stormIcon,
  sunny: sunnyIcon,
}

const displaySizes: Record<IconSize, string> = {
  sm: 'w-200 h-200',
  md: 'w-250 h-250',
  lg: 'w-[50px] h-[50px]',
}

const weatherSizes: Record<IconSize, string> = {
  sm: 'w-500 h-500',
  md: 'w-[60px] h-[60px]',
  lg: 'w-[120px] h-[120px]',
}

const src = computed(() => {
  return props.variant === 'display' ? displaySources[props.type] : weatherSources[props.type]
})

const sizeClass = computed(() => {
  const sizeKey = (props.size ?? 'md') as IconSize
  return props.variant === 'display' ? displaySizes[sizeKey] : weatherSizes[sizeKey]
})

const altText = computed(() => {
  if (props.decorative) return ''
  if (props.alt) return props.alt

  const formatted = props.type.replace(/-/g, ' ')
  return `${formatted} icon`
})

const ariaHidden = computed(() => (props.decorative ? 'true' : undefined))

const loadingMode = computed<'lazy' | 'eager'>(() => {
  const attrValue = 'loading' in attrs ? (attrs.loading as string | undefined) : undefined
  if (attrValue === 'lazy' || attrValue === 'eager') return attrValue
  return props.variant === 'weather' ? 'lazy' : 'eager'
})
</script>

<template>
  <img
    v-bind="attrs"
    :src="src"
    :alt="altText"
    :aria-hidden="ariaHidden"
    :loading="loadingMode"
    decoding="async"
    :class="['icon', sizeClass]"
  />
</template>

<style scoped>
.icon {
  display: inline-block;
}
</style>
