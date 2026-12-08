export interface Position {
  ticker: string;
  name: string;
  quantity: number;
  averagePrice: number;
  currentPrice: number;
  value: number;
  currency: string;
  gainLoss: number;
  gainLossPercentage: number;
}

export interface AccountPositions {
  accountId: string;
  accountName: string;
  broker: string | null;
  currency: string;
  cashBalance: number;
  totalPositionsValue: number;
  totalValue: number;
  gainLoss: number;
  gainLossPercentage: number;
  positions: Position[];
}

export interface PortfolioSummary {
  totalNetWorth: number;
  currency: string;
  totalGainLoss: number;
  totalGainLossPercentage: number;
  accounts: AccountPositions[];
}
