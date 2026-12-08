import { apiFetch } from '@/lib/api-client';
import type { PortfolioSummary } from '@portfolio-tracker/shared';

export async function getPositions(
  accountId?: string,
): Promise<PortfolioSummary> {
  const query = accountId ? `?accountId=${encodeURIComponent(accountId)}` : '';
  return apiFetch<PortfolioSummary>(`/positions${query}`);
}
