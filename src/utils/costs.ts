import { Exchange, type ComparisonResult } from '../types';
import { FEE_EVIDENCE } from '../data/exchangeFees';

// Totalkostnad målt mot referansekursen (Coinbase spot): beløp minus verdien av BTC-en du får.
// Fanger både handelsgebyr, modellspread og spread som allerede ligger i kjøpskursen (ask),
// slik at børser med ask-kurs ikke ser kunstig billige ut.
export function referencePrice(results: readonly ComparisonResult[]): number | null {
  return results.find((r) => r.exchange === Exchange.Coinbase)?.spotPrice ?? null;
}

export function totalCostNok(result: ComparisonResult, reference: number | null): number {
  if (reference === null || !Number.isFinite(reference) || reference <= 0) return result.feeInNok;
  return Math.max(0, result.totalCost - result.cryptoAmount * reference);
}

// Bare børser med kontrollert gebyrkilde og egen prisdata kan rangeres.
export const isVerified = (result: ComparisonResult) =>
  FEE_EVIDENCE[result.exchange].tradeVerified && result.sourceKind !== 'reference';
