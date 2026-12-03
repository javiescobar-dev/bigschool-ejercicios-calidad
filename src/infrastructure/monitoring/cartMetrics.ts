const CONVERSION_THRESHOLDS = {
  excellent: 30,
  normal: 10,
} as const

export function calculateAbandonmentRate(cartStartedCount: number, checkoutCount: number): number {
  if (cartStartedCount === 0) return 0
  return ((cartStartedCount - checkoutCount) / cartStartedCount) * 100
}

export function calculateConversionRate(cartStartedCount: number, checkoutCount: number): number {
  if (cartStartedCount === 0) return 0
  return (checkoutCount / cartStartedCount) * 100
}

export function getConversionStatus(conversionRate: number): string {
  if (conversionRate >= CONVERSION_THRESHOLDS.excellent) {
    return '🟢 EXCELENTE'
  } else if (conversionRate >= CONVERSION_THRESHOLDS.normal) {
    return '🟡 NORMAL'
  } else {
    return '🔴 CRÍTICO'
  }
}

type MetricName = 'cartStartedCount' | 'checkoutCount'

export function incrementMetric(metricName: MetricName): void {
  const currentValue = getMetric(metricName)
  setMetric(metricName, currentValue + 1)
}

export function getMetric(metricName: MetricName): number {
  const value = localStorage.getItem(metricName)
  return value ? parseInt(value, 10) : 0
}

export function setMetric(metricName: MetricName, value: number): void {
  localStorage.setItem(metricName, value.toString())
}
