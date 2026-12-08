import { Injectable } from '@nestjs/common';

import { AccountsService } from '../accounts/accounts.service.js';
import { TransactionsService } from '../transactions/transactions.service.js';
import type {
  AccountPositions,
  PortfolioSummary,
  Position,
} from '@portfolio-tracker/shared';

interface AssetMeta {
  name: string;
  price: number;
}

const ASSET_CATALOG: Record<string, AssetMeta> = {
  AAPL: { name: 'Apple Inc.', price: 236.4 },
  MSFT: { name: 'Microsoft Corporation', price: 428.15 },
  NVDA: { name: 'NVIDIA Corporation', price: 139.5 },
  TSLA: { name: 'Tesla, Inc.', price: 218.8 },
  GOOGL: { name: 'Alphabet Inc.', price: 179.3 },
  AMZN: { name: 'Amazon.com, Inc.', price: 189.7 },
  META: { name: 'Meta Platforms, Inc.', price: 588.2 },
  NFLX: { name: 'Netflix, Inc.', price: 690.0 },
  DIS: { name: 'The Walt Disney Company', price: 110.0 },
  INTC: { name: 'Intel Corporation', price: 24.5 },
  'VWCE.DE': { name: 'Vanguard FTSE All-World UCITS ETF', price: 125.4 },
  VWCE: { name: 'Vanguard FTSE All-World UCITS ETF', price: 125.4 },
  SPY: { name: 'SPDR S&P 500 ETF Trust', price: 582.1 },
  QQQ: { name: 'Invesco QQQ Trust', price: 492.3 },
  VUAA: { name: 'Vanguard S&P 500 UCITS ETF', price: 104.6 },
  IUSA: { name: 'iShares Core S&P 500 UCITS ETF', price: 52.8 },
};

@Injectable()
export class PositionsService {
  constructor(
    private readonly accountsService: AccountsService,
    private readonly transactionsService: TransactionsService,
  ) {}

  async getPortfolioSummary(
    userId: string,
    accountId?: string,
  ): Promise<PortfolioSummary> {
    // 1. Fetch user accounts
    let accounts = await this.accountsService.findAll(userId);

    if (accountId) {
      accounts = accounts.filter((acc) => acc.id === accountId);
    }

    // 2. Fetch user transactions
    const transactions = await this.transactionsService.findAll(
      userId,
      accountId,
    );

    // 3. Aggregate per account
    const accountsPositions: AccountPositions[] = accounts.map((account) => {
      const accountTransactions = transactions.filter(
        (tx) => tx.accountId === account.id,
      );

      let cashBalance = 0;
      const stockAggregates: Record<
        string,
        { quantity: number; totalCost: number; currency: string }
      > = {};

      for (const tx of accountTransactions) {
        if (tx.operation === 'DEPOSIT') {
          cashBalance += tx.amount;
        } else if (tx.operation === 'WITHDRAWAL') {
          cashBalance -= tx.amount;
        } else if (tx.operation === 'BUY') {
          const totalPaid =
            tx.quantity * tx.price + (tx.tradingCost || 0) + (tx.taxes || 0);
          cashBalance -= totalPaid;

          if (!stockAggregates[tx.ticker]) {
            stockAggregates[tx.ticker] = {
              quantity: 0,
              totalCost: 0,
              currency: tx.currency || account.currency,
            };
          }

          stockAggregates[tx.ticker].quantity += tx.quantity;
          stockAggregates[tx.ticker].totalCost += tx.quantity * tx.price;
        } else if (tx.operation === 'SELL') {
          const totalReceived =
            tx.quantity * tx.price - (tx.tradingCost || 0) - (tx.taxes || 0);
          cashBalance += totalReceived;

          if (stockAggregates[tx.ticker]) {
            const current = stockAggregates[tx.ticker];
            const avgCostBeforeSell =
              current.quantity > 0 ? current.totalCost / current.quantity : 0;
            current.quantity = Math.max(0, current.quantity - tx.quantity);
            current.totalCost = current.quantity * avgCostBeforeSell;
          }
        } else if (tx.operation === 'DIVIDEND' && 'amount' in tx) {
          cashBalance += (tx as { amount: number }).amount;
        } else if (tx.operation === 'REWARD' && 'quantity' in tx) {
          if (!stockAggregates[tx.ticker]) {
            stockAggregates[tx.ticker] = {
              quantity: 0,
              totalCost: 0,
              currency: tx.currency || account.currency,
            };
          }
          stockAggregates[tx.ticker].quantity += tx.quantity;
        }
      }

      // Convert aggregates to positions
      const positions: Position[] = [];

      for (const [ticker, agg] of Object.entries(stockAggregates)) {
        if (agg.quantity <= 0) continue;

        const averagePrice =
          agg.quantity > 0 ? agg.totalCost / agg.quantity : 0;
        const catalogEntry = ASSET_CATALOG[ticker.toUpperCase()];

        const name = catalogEntry ? catalogEntry.name : ticker;
        const currentPrice = catalogEntry
          ? catalogEntry.price
          : averagePrice > 0
            ? Number((averagePrice * 1.045).toFixed(2))
            : 100;

        const value = Number((agg.quantity * currentPrice).toFixed(2));
        const costBasis = agg.quantity * averagePrice;
        const gainLoss = Number((value - costBasis).toFixed(2));
        const gainLossPercentage =
          costBasis > 0
            ? Number((((value - costBasis) / costBasis) * 100).toFixed(2))
            : 0;

        positions.push({
          ticker: ticker.toUpperCase(),
          name,
          quantity: agg.quantity,
          averagePrice: Number(averagePrice.toFixed(2)),
          currentPrice: Number(currentPrice.toFixed(2)),
          value,
          currency: agg.currency || account.currency,
          gainLoss,
          gainLossPercentage,
        });
      }

      const totalPositionsValue = Number(
        positions.reduce((sum, p) => sum + p.value, 0).toFixed(2),
      );
      const roundedCash = Number(cashBalance.toFixed(2));
      const totalValue = Number((roundedCash + totalPositionsValue).toFixed(2));
      const accountGainLoss = Number(
        positions.reduce((sum, p) => sum + p.gainLoss, 0).toFixed(2),
      );
      const positionsCostBasis = totalPositionsValue - accountGainLoss;
      const accountGainLossPercentage =
        positionsCostBasis > 0
          ? Number(((accountGainLoss / positionsCostBasis) * 100).toFixed(2))
          : 0;

      return {
        accountId: account.id,
        accountName: account.name,
        broker: account.broker,
        currency: account.currency,
        cashBalance: roundedCash,
        totalPositionsValue,
        totalValue,
        gainLoss: accountGainLoss,
        gainLossPercentage: accountGainLossPercentage,
        positions,
      };
    });

    const totalNetWorth = Number(
      accountsPositions.reduce((sum, a) => sum + a.totalValue, 0).toFixed(2),
    );
    const totalGainLoss = Number(
      accountsPositions.reduce((sum, a) => sum + a.gainLoss, 0).toFixed(2),
    );
    const totalCostBasis = totalNetWorth - totalGainLoss;
    const totalGainLossPercentage =
      totalCostBasis > 0
        ? Number(((totalGainLoss / totalCostBasis) * 100).toFixed(2))
        : 0;

    const currency = accounts[0]?.currency || 'USD';

    return {
      totalNetWorth,
      currency,
      totalGainLoss,
      totalGainLossPercentage,
      accounts: accountsPositions,
    };
  }
}
