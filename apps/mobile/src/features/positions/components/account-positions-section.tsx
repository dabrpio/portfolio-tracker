import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, View } from 'react-native';

import { CashPositionCard } from './cash-position-card';
import { PositionRowItem } from './position-row-item';
import {
  getBrokerByName,
  type AccountPositions,
  type Position,
} from '@portfolio-tracker/shared';

interface AccountPositionsSectionProps {
  account: AccountPositions;
  sortedPositions: Position[];
}

export function AccountPositionsSection({
  account,
  sortedPositions,
}: AccountPositionsSectionProps) {
  const brokerData = account.broker
    ? getBrokerByName(account.broker)
    : undefined;

  const logoUrl = brokerData?.domain
    ? `https://img.logo.dev/${brokerData.domain}?token=${process.env.EXPO_PUBLIC_LOGO_DEV_PUBLISHABLE_KEY}`
    : null;

  const formattedTotal = account.totalValue.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const isPositive = account.gainLoss >= 0;
  const sign = isPositive ? '+' : '';

  return (
    <View style={styles.card}>
      {/* Account Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.logoContainer}>
            {logoUrl ? (
              <Image
                source={{ uri: logoUrl }}
                style={styles.logo}
                resizeMode="contain"
              />
            ) : (
              <MaterialCommunityIcons
                name="chart-line"
                size={20}
                color="#475569"
              />
            )}
          </View>
          <View>
            <Text style={styles.accountName} numberOfLines={1}>
              {account.accountName}
            </Text>
            {account.broker ? (
              <Text style={styles.brokerName}>{account.broker}</Text>
            ) : null}
          </View>
        </View>

        <View style={styles.headerRight}>
          <Text style={styles.totalValue}>
            {formattedTotal} {account.currency}
          </Text>
          {account.totalPositionsValue > 0 ? (
            <Text
              style={[
                styles.gainLossPercent,
                isPositive ? styles.gainText : styles.lossText,
              ]}
            >
              {sign}
              {account.gainLossPercentage.toFixed(2)}%
            </Text>
          ) : null}
        </View>
      </View>

      {/* Pinned Cash Balance */}
      {account.broker && (
        <CashPositionCard
          balance={account.cashBalance}
          currency={account.currency}
        />
      )}

      {/* Positions List */}
      {sortedPositions.length > 0 ? (
        <View style={styles.positionsList}>
          {sortedPositions.map((pos) => (
            <PositionRowItem key={pos.ticker} position={pos} />
          ))}
        </View>
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No stock or ETF positions yet</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e2e8f0',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
    marginRight: 12,
  },
  logoContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 24,
    height: 24,
  },
  accountName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
  },
  brokerName: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 1,
  },
  headerRight: {
    alignItems: 'flex-end',
  },
  totalValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
  },
  gainLossPercent: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  gainText: {
    color: '#16a34a',
  },
  lossText: {
    color: '#dc2626',
  },
  positionsList: {
    marginTop: 4,
  },
  emptyContainer: {
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 13,
    color: '#94a3b8',
    fontStyle: 'italic',
  },
});
