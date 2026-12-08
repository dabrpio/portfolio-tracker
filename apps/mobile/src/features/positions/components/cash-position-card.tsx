import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

interface CashPositionCardProps {
  balance: number;
  currency: string;
}

export function CashPositionCard({ balance, currency }: CashPositionCardProps) {
  const formattedBalance = balance.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <View style={styles.container}>
      <View style={styles.leftRow}>
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons
            name="wallet-outline"
            size={20}
            color="#059669"
          />
        </View>
        <View>
          <Text style={styles.title}>Uninvested Cash</Text>
          <Text style={styles.subtitle}>Available deposits & cash</Text>
        </View>
      </View>

      <View style={styles.rightColumn}>
        <Text style={styles.balance}>
          {formattedBalance} {currency}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f0fdf4',
    borderWidth: 1,
    borderColor: '#bbf7d0',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 10,
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#dcfce7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#065f46',
  },
  subtitle: {
    fontSize: 11,
    color: '#047857',
    marginTop: 1,
  },
  rightColumn: {
    alignItems: 'flex-end',
  },
  balance: {
    fontSize: 15,
    fontWeight: '700',
    color: '#065f46',
  },
});
