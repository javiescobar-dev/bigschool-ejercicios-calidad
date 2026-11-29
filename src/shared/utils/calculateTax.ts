export function calculateTax(amount: number, taxRate: number): number {
  return amount <= 0 ? 0 : amount * (taxRate / 100)
}
