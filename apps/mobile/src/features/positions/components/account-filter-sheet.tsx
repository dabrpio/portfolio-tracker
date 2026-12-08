import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { getBrokerByName, type AccountPositions } from '@portfolio-tracker/shared';

interface AccountFilterSheetProps {
  visible: boolean;
  onClose: () => void;
  selectedAccountId: string | null;
  onSelectAccount: (accountId: string | null) => void;
  accounts: AccountPositions[];
  totalNetWorth: number;
  currency: string;
}

export function AccountFilterSheet({
  visible,
  onClose,
  selectedAccountId,
  onSelectAccount,
  accounts,
  totalNetWorth,
  currency,
}: AccountFilterSheetProps) {
  const insets = useSafeAreaInsets();

  function handleSelect(id: string | null) {
    onSelectAccount(id);
    onClose();
  }

  const formattedTotalNetWorth = totalNetWorth.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />

        <View
          style={[styles.sheetContainer, { paddingBottom: insets.bottom + 16 }]}
        >
          {/* Grab handle */}
          <View style={styles.handleContainer}>
            <View style={styles.handle} />
          </View>

          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Filter Account</Text>
            <Pressable
              onPress={onClose}
              hitSlop={8}
              style={({ pressed }) => [
                styles.closeButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <MaterialCommunityIcons name="close" size={22} color="#64748b" />
            </Pressable>
          </View>

          <ScrollView style={styles.list}>
            {/* All Accounts Option */}
            <Pressable
              style={({ pressed }) => [
                styles.optionRow,
                selectedAccountId === null && styles.optionSelected,
                pressed && styles.buttonPressed,
              ]}
              onPress={() => handleSelect(null)}
            >
              <View style={styles.optionLeft}>
                <View style={[styles.iconContainer, styles.allAccountsIcon]}>
                  <MaterialCommunityIcons
                    name="wallet-travel"
                    size={22}
                    color="#0f172a"
                  />
                </View>
                <View>
                  <Text style={styles.optionName}>All Accounts</Text>
                  <Text style={styles.optionSub}>
                    Combined portfolio overview
                  </Text>
                </View>
              </View>

              <View style={styles.optionRight}>
                <Text style={styles.optionBalance}>
                  {formattedTotalNetWorth} {currency}
                </Text>
                {selectedAccountId === null ? (
                  <MaterialCommunityIcons
                    name="check-circle"
                    size={22}
                    color="#0f172a"
                  />
                ) : (
                  <View style={styles.radioPlaceholder} />
                )}
              </View>
            </Pressable>

            <View style={styles.divider} />

            {/* Individual Accounts */}
            {accounts.map((acc) => {
              const brokerData = acc.broker
                ? getBrokerByName(acc.broker)
                : undefined;
              const logoUrl = brokerData?.domain
                ? `https://img.logo.dev/${brokerData.domain}?token=${process.env.EXPO_PUBLIC_LOGO_DEV_PUBLISHABLE_KEY}`
                : null;
              const isSelected = selectedAccountId === acc.accountId;

              const formattedBalance = acc.totalValue.toLocaleString(
                undefined,
                {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                },
              );

              return (
                <Pressable
                  key={acc.accountId}
                  style={({ pressed }) => [
                    styles.optionRow,
                    isSelected && styles.optionSelected,
                    pressed && styles.buttonPressed,
                  ]}
                  onPress={() => handleSelect(acc.accountId)}
                >
                  <View style={styles.optionLeft}>
                    <View style={styles.iconContainer}>
                      {logoUrl ? (
                        <Image
                          source={{ uri: logoUrl }}
                          style={styles.brokerLogo}
                          resizeMode="contain"
                        />
                      ) : (
                        <MaterialCommunityIcons
                          name="chart-line"
                          size={20}
                          color="#64748b"
                        />
                      )}
                    </View>
                    <View>
                      <Text style={styles.optionName} numberOfLines={1}>
                        {acc.accountName}
                      </Text>
                      {acc.broker ? (
                        <Text style={styles.optionSub}>{acc.broker}</Text>
                      ) : null}
                    </View>
                  </View>

                  <View style={styles.optionRight}>
                    <Text style={styles.optionBalance}>
                      {formattedBalance} {acc.currency}
                    </Text>
                    {isSelected ? (
                      <MaterialCommunityIcons
                        name="check-circle"
                        size={22}
                        color="#0f172a"
                      />
                    ) : (
                      <View style={styles.radioPlaceholder} />
                    )}
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'flex-end',
  },
  backdrop: {
    flex: 1,
  },
  sheetContainer: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  handleContainer: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#cbd5e1',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e2e8f0',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  closeButton: {
    padding: 4,
  },
  buttonPressed: {
    opacity: 0.7,
  },
  list: {
    marginTop: 10,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 14,
    marginBottom: 6,
  },
  optionSelected: {
    backgroundColor: '#f8fafc',
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
    marginRight: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  allAccountsIcon: {
    backgroundColor: '#e2e8f0',
  },
  brokerLogo: {
    width: 24,
    height: 24,
  },
  optionName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  optionSub: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 1,
  },
  optionRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  optionBalance: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
  },
  radioPlaceholder: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#cbd5e1',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#e2e8f0',
    marginVertical: 8,
  },
});
