import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { SortCriterion } from '../utils/sort-positions';

interface GlobalSortBarProps {
  currentSort: SortCriterion;
  onSortChange: (sort: SortCriterion) => void;
  totalPositionsCount: number;
}

const SORT_OPTIONS: { id: SortCriterion; label: string; icon: string }[] = [
  {
    id: 'VALUE_DESC',
    label: 'Value: High to Low',
    icon: 'sort-numeric-descending',
  },
  {
    id: 'VALUE_ASC',
    label: 'Value: Low to High',
    icon: 'sort-numeric-ascending',
  },
  { id: 'QUANTITY_DESC', label: 'Quantity: High to Low', icon: 'sort-variant' },
  { id: 'QUANTITY_ASC', label: 'Quantity: Low to High', icon: 'sort-variant' },
];

export function GlobalSortBar({
  currentSort,
  onSortChange,
  totalPositionsCount,
}: GlobalSortBarProps) {
  const [modalVisible, setModalVisible] = useState(false);
  const insets = useSafeAreaInsets();

  const currentOption =
    SORT_OPTIONS.find((opt) => opt.id === currentSort) || SORT_OPTIONS[0];

  function handleSelect(sort: SortCriterion) {
    onSortChange(sort);
    setModalVisible(false);
  }

  return (
    <>
      <View style={styles.bar}>
        <View style={styles.left}>
          <Text style={styles.heading}>Positions</Text>
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{totalPositionsCount}</Text>
          </View>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.sortButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => setModalVisible(true)}
          accessibilityRole="button"
          accessibilityLabel={`Sort by: ${currentOption.label}`}
        >
          <MaterialCommunityIcons
            name="sort-variant"
            size={16}
            color="#0f172a"
          />
          <Text style={styles.sortButtonText}>{currentOption.label}</Text>
          <MaterialCommunityIcons
            name="chevron-down"
            size={16}
            color="#64748b"
          />
        </Pressable>
      </View>

      {/* Sort Options Modal */}
      <Modal
        visible={modalVisible}
        animationType="fade"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <Pressable
            style={styles.modalBackdrop}
            onPress={() => setModalVisible(false)}
          />

          <View
            style={[styles.modalSheet, { paddingBottom: insets.bottom + 16 }]}
          >
            <View style={styles.handleContainer}>
              <View style={styles.handle} />
            </View>

            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Sort Positions</Text>
              <Pressable
                onPress={() => setModalVisible(false)}
                hitSlop={8}
                style={styles.closeBtn}
              >
                <MaterialCommunityIcons
                  name="close"
                  size={20}
                  color="#64748b"
                />
              </Pressable>
            </View>

            <View style={styles.optionsList}>
              {SORT_OPTIONS.map((option) => {
                const isSelected = option.id === currentSort;
                return (
                  <Pressable
                    key={option.id}
                    style={({ pressed }) => [
                      styles.optionItem,
                      isSelected && styles.optionItemSelected,
                      pressed && styles.buttonPressed,
                    ]}
                    onPress={() => handleSelect(option.id)}
                  >
                    <View style={styles.optionLeft}>
                      <MaterialCommunityIcons
                        name={option.icon as any}
                        size={20}
                        color={isSelected ? '#0f172a' : '#64748b'}
                      />
                      <Text
                        style={[
                          styles.optionText,
                          isSelected && styles.optionTextSelected,
                        ]}
                      >
                        {option.label}
                      </Text>
                    </View>

                    {isSelected ? (
                      <MaterialCommunityIcons
                        name="check"
                        size={20}
                        color="#0f172a"
                      />
                    ) : null}
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    marginBottom: 8,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  heading: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  countBadge: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  countText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#ffffff',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  sortButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0f172a',
  },
  buttonPressed: {
    opacity: 0.7,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'flex-end',
  },
  modalBackdrop: {
    flex: 1,
  },
  modalSheet: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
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
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e2e8f0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  closeBtn: {
    padding: 4,
  },
  optionsList: {
    marginTop: 8,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 4,
  },
  optionItemSelected: {
    backgroundColor: '#f8fafc',
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  optionText: {
    fontSize: 15,
    color: '#475569',
    fontWeight: '500',
  },
  optionTextSelected: {
    color: '#0f172a',
    fontWeight: '700',
  },
});
