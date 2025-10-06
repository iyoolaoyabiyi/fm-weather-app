import type { PrecipUnit, TempUnit, WindUnit } from '@/stores/app'

const round = (value: number, digits = 0): number => {
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

export const convertTemperature = (valueC: number, unit: TempUnit): number =>
  unit === 'C' ? valueC : (valueC * 9) / 5 + 32

export const convertWind = (valueKmh: number, unit: WindUnit): number =>
  unit === 'km/h' ? valueKmh : valueKmh * 0.621371

export const convertPrecipitation = (valueMm: number, unit: PrecipUnit): number =>
  unit === 'mm' ? valueMm : valueMm / 25.4

export const formatTemperature = (
  valueC: number | null | undefined,
  unit: TempUnit,
  { includeUnit = true, digits = 0 }: { includeUnit?: boolean; digits?: number } = {},
): string => {
  if (valueC === null || valueC === undefined || Number.isNaN(valueC)) return '—'
  const converted = round(convertTemperature(valueC, unit), digits)
  return includeUnit ? `${converted}°${unit}` : `${converted}°`
}

export const formatWind = (
  valueKmh: number | null | undefined,
  unit: WindUnit,
  digits = 0,
): string => {
  if (valueKmh === null || valueKmh === undefined || Number.isNaN(valueKmh)) return '—'
  const converted = round(convertWind(valueKmh, unit), digits)
  return `${converted} ${unit}`
}

export const formatPrecipitation = (
  valueMm: number | null | undefined,
  unit: PrecipUnit,
  digits = 1,
): string => {
  if (valueMm === null || valueMm === undefined || Number.isNaN(valueMm)) return '—'
  const converted = round(convertPrecipitation(valueMm, unit), digits)
  return `${converted} ${unit}`
}

export const formatPercentage = (value: number | null | undefined): string => {
  if (value === null || value === undefined || Number.isNaN(value)) return '—'
  return `${round(value)}%`
}
