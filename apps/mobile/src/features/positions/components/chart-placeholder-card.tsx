import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

interface ChartPlaceholderCardProps {
  totalNetWorth: number;
  currency: string;
  totalGainLoss: number;
  totalGainLossPercentage: number;
}

export function ChartPlaceholderCard({
  totalNetWorth,
  currency,
  totalGainLoss,
  totalGainLossPercentage,
}: ChartPlaceholderCardProps) {
  const isPositive = totalGainLoss >= 0;
  const sign = isPositive ? '+' : '';

  const formattedNetWorth = totalNetWorth.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const formattedGainLoss = `${sign}${totalGainLoss.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} (${sign}${totalGainLossPercentage.toFixed(2)}%)`;

  return (
    <View style={styles.card}>
      {/* Net Worth Summary */}
      <View style={styles.summaryContainer}>
        <Text style={styles.label}>Total Net Worth</Text>
        <Text style={styles.netWorth}>
          {formattedNetWorth}{' '}
          <Text style={styles.currency}>{currency}</Text>
        </Text>

        <View style={styles.badgeRow}>
          <View
            style={[
              styles.gainLossBadge,
              isPositive ? styles.gainBadge : styles.lossBadge,
            ]}
          >
            <MaterialCommunityIcons
              name={isPositive ? 'trending-up' : 'trending-down'}
              size={16}
              color={isPositive ? '#16a34a' : '#dc2626'}
            />
            <Text
              style={[
                styles.gainLossText,
                isPositive ? styles.gainText : styles.lossText,
              ]}
            >
              {formattedGainLoss}
            </Text>
          </View>
          <Text style={styles.periodText}>all time</Text>
        </View>
      </View>

      {/* Reserved Chart Space Placeholder */}
      <View style={styles.chartPlaceholder}>
        <View style={styles.chartGridLines}>
          <View style={styles.gridLine} />
          <View style={styles.gridLine} />
          <View style={styles.gridLine} />
        </View>

        <View style={styles.chartCenterTag}>
          <MaterialCommunityIcons
            name="chart-timeline-variant"
            size={22}
            color="#64748b"
          />
          <Text style={styles.chartTagText}>Performance Chart</Text>
          <Text style={styles.chartSubTagText}>Coming soon</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  summaryContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  netWorth: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: -0.8,
  },
  currency: {
    fontSize: 18,
    fontWeight: '600',
    color: '#64748b',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  gainLossBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  gainBadge: {
    backgroundColor: '#dcfce7',
  },
  lossBadge: {
    backgroundColor: '#fee2e2',
  },
  gainLossText: {
    fontSize: 13,
    fontWeight: '700',
  },
  gainText: {
    color: '#16a34a',
  },
  lossText: {
    color: '#dc2626',
  },
  periodText: {
    fontSize: 12,
    color: '#94a3b8',
    fontWeight: '500',
  },
  chartPlaceholder: {
    height: 120,
    backgroundColor: '#f8fafc',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  chartGridLines: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'space-evenly',
    paddingHorizontal: 16,
  },
  gridLine: {
    height: 1,
    backgroundColor: '#f1f5f9',
  },
  chartCenterTag: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  chartTagText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
    marginTop: 4,
  },
  chartSubTagText: {
    fontSize: 10,
    color: '#94a3b8',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 1,
  },
});
