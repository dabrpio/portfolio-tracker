import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { AddTransactionFab } from '@/components/add-transaction-fab';
import { TabHeader } from '@/components/tab-header';
import { AccountFilterSheet } from '@/features/positions/components/account-filter-sheet';
import { AccountPositionsSection } from '@/features/positions/components/account-positions-section';
import { ChartPlaceholderCard } from '@/features/positions/components/chart-placeholder-card';
import { GlobalSortBar } from '@/features/positions/components/global-sort-bar';
import { usePositions } from '@/features/positions/hooks/use-positions';
import {
  sortPositions,
  type SortCriterion,
} from '@/features/positions/utils/sort-positions';
import { getBrokerByName } from '@portfolio-tracker/shared';

export default function NetWorth() {
  const [selectedAccountId, setSelectedAccountId] = useState<string | null>(
    null,
  );
  const [currentSort, setCurrentSort] = useState<SortCriterion>('VALUE_DESC');
  const [accountFilterVisible, setAccountFilterVisible] = useState(false);

  const { data, isLoading, isError, refetch, isRefetching } = usePositions(
    selectedAccountId || undefined,
  );

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch]),
  );

  const selectedAccount =
    selectedAccountId && data?.accounts
      ? data.accounts.find((acc) => acc.accountId === selectedAccountId) || null
      : null;

  const selectedBrokerData = selectedAccount?.broker
    ? getBrokerByName(selectedAccount.broker)
    : undefined;

  const selectedLogoUrl = selectedBrokerData?.domain
    ? `https://img.logo.dev/${selectedBrokerData.domain}?token=${process.env.EXPO_PUBLIC_LOGO_DEV_PUBLISHABLE_KEY}`
    : null;

  const totalPositionsCount =
    data?.accounts?.reduce((sum, acc) => sum + acc.positions.length, 0) ?? 0;

  return (
    <View style={styles.screen}>
      <TabHeader title="Net worth" />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.containerContent}
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
        }
      >
        {/* Account Selector Button */}
        <View style={styles.filterBarContainer}>
          <Pressable
            style={({ pressed }) => [
              styles.accountSelectorButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => setAccountFilterVisible(true)}
            accessibilityRole="button"
            accessibilityLabel="Filter account"
          >
            <View style={styles.selectorLeft}>
              {selectedAccount ? (
                selectedLogoUrl ? (
                  <Image
                    source={{ uri: selectedLogoUrl }}
                    style={styles.selectorLogo}
                    resizeMode="contain"
                  />
                ) : (
                  <MaterialCommunityIcons
                    name="bank"
                    size={18}
                    color="#0f172a"
                  />
                )
              ) : (
                <MaterialCommunityIcons
                  name="wallet-travel"
                  size={18}
                  color="#0f172a"
                />
              )}
              <Text style={styles.selectorText} numberOfLines={1}>
                {selectedAccount ? selectedAccount.accountName : 'All Accounts'}
              </Text>
            </View>

            <View style={styles.selectorRight}>
              <Text style={styles.selectorChangeText}>Change</Text>
              <MaterialCommunityIcons
                name="chevron-down"
                size={18}
                color="#64748b"
              />
            </View>
          </Pressable>
        </View>

        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#0f172a" />
            <Text style={styles.loadingText}>Calculating net worth...</Text>
          </View>
        ) : isError ? (
          <View style={styles.errorContainer}>
            <MaterialCommunityIcons
              name="alert-circle-outline"
              size={40}
              color="#dc2626"
            />
            <Text style={styles.errorTitle}>Could not load positions</Text>
            <Pressable style={styles.retryButton} onPress={() => refetch()}>
              <Text style={styles.retryButtonText}>Retry</Text>
            </Pressable>
          </View>
        ) : data ? (
          <>
            {/* Total Net Worth & Chart Placeholder Hero */}
            <ChartPlaceholderCard
              totalNetWorth={data.totalNetWorth}
              currency={data.currency}
              totalGainLoss={data.totalGainLoss}
              totalGainLossPercentage={data.totalGainLossPercentage}
            />

            {/* Global Sort Toolbar */}
            <GlobalSortBar
              currentSort={currentSort}
              onSortChange={setCurrentSort}
              totalPositionsCount={totalPositionsCount}
            />

            {/* Account Positions Sections */}
            {data.accounts.length > 0 ? (
              data.accounts.map((acc) => (
                <AccountPositionsSection
                  key={acc.accountId}
                  account={acc}
                  sortedPositions={sortPositions(acc.positions, currentSort)}
                />
              ))
            ) : (
              <View style={styles.emptyAccountsCard}>
                <MaterialCommunityIcons
                  name="wallet-outline"
                  size={36}
                  color="#94a3b8"
                />
                <Text style={styles.emptyTitle}>No accounts found</Text>
                <Text style={styles.emptySubtitle}>
                  Add an investment or cash account in settings to start
                  tracking positions.
                </Text>
              </View>
            )}
          </>
        ) : null}
      </ScrollView>

      {/* Account Filter Bottom Sheet */}
      <AccountFilterSheet
        visible={accountFilterVisible}
        onClose={() => setAccountFilterVisible(false)}
        selectedAccountId={selectedAccountId}
        onSelectAccount={setSelectedAccountId}
        accounts={data?.accounts || []}
        totalNetWorth={data?.totalNetWorth || 0}
        currency={data?.currency || 'USD'}
      />

      <AddTransactionFab />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    flex: 1,
  },
  containerContent: {
    padding: 16,
    paddingBottom: 96,
  },
  filterBarContainer: {
    marginBottom: 14,
  },
  accountSelectorButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  buttonPressed: {
    opacity: 0.75,
  },
  selectorLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
    marginRight: 10,
  },
  selectorLogo: {
    width: 20,
    height: 20,
  },
  selectorText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  selectorRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  selectorChangeText: {
    fontSize: 13,
    color: '#64748b',
    fontWeight: '600',
  },
  loadingContainer: {
    paddingVertical: 60,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loadingText: {
    fontSize: 14,
    color: '#64748b',
  },
  errorContainer: {
    paddingVertical: 50,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  errorTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  retryButton: {
    backgroundColor: '#0f172a',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 10,
  },
  retryButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyAccountsCard: {
    padding: 24,
    borderRadius: 16,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    marginTop: 10,
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#64748b',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
  },
});
