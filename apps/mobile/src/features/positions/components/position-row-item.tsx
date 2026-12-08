import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import type { Position } from '@portfolio-tracker/shared';

interface PositionRowItemProps {
  position: Position;
}

export function PositionRowItem({ position }: PositionRowItemProps) {
  const isPositive = position.gainLoss >= 0;
  const sign = isPositive ? '+' : '';

  const formattedQuantity = Number.isInteger(position.quantity)
    ? position.quantity.toString()
    : position.quantity.toFixed(4).replace(/\.?0+$/, '');

  const formattedValue = position.value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const formattedGainLoss = `${sign}${position.gainLoss.toLocaleString(
    undefined,
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    },
  )} (${sign}${position.gainLossPercentage.toFixed(2)}%)`;

  return (
    <View style={styles.container}>
      <View style={styles.leftRow}>
        <View style={styles.logoWrapper}>
          <Image
            source={{
              uri: `https://img.logo.dev/ticker/${position.ticker}?token=${process.env.EXPO_PUBLIC_LOGO_DEV_PUBLISHABLE_KEY}`,
            }}
            style={styles.logo}
            contentFit="contain"
            transition={200}
          />
        </View>

        <View style={styles.infoColumn}>
          <Text style={styles.name} numberOfLines={1}>
            {position.name}
          </Text>

          <View style={styles.subRow}>
            <Text style={styles.tickerText}>{position.ticker}</Text>
            <View style={styles.tickerBadge}>
              <Text style={styles.quantityText}>x{formattedQuantity}</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.rightColumn}>
        <Text style={styles.value}>
          {formattedValue} {position.currency}
        </Text>
        <View
          style={[
            styles.gainLossBadge,
            isPositive ? styles.gainBadge : styles.lossBadge,
          ]}
        >
          <Text
            style={[
              styles.gainLossText,
              isPositive ? styles.gainText : styles.lossText,
            ]}
          >
            {formattedGainLoss}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#f1f5f9',
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  logoWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginRight: 12,
  },
  logo: {
    width: 26,
    height: 26,
  },
  fallbackLogo: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f1f5f9',
  },
  fallbackInitial: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
  },
  infoColumn: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 4,
  },
  subRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  tickerBadge: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  tickerText: {
    color: '#64748b',
    fontSize: 12,
    letterSpacing: 0.2,
  },
  quantityText: {
    fontSize: 10,
    color: '#334155',
    fontWeight: '500',
  },
  rightColumn: {
    alignItems: 'flex-end',
  },
  value: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 3,
  },
  gainLossBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  gainBadge: {
    backgroundColor: '#dcfce7',
  },
  lossBadge: {
    backgroundColor: '#fee2e2',
  },
  gainLossText: {
    fontSize: 11,
    fontWeight: '700',
  },
  gainText: {
    color: '#15803d',
  },
  lossText: {
    color: '#b91c1c',
  },
});
