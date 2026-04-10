import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, FlatList, TextInput, Alert } from 'react-native';
import { colors, typography } from '../theme';
import { ArrowLeft, Search, Check } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { mockItinerary } from '../data/mockData';

const AddItineraryScreen = ({ navigation }: any) => {
  const insets = useSafeAreaInsets();
  const [addedItems, setAddedItems] = useState<string[]>([]);

  const toggleAdd = (id: string, name: string) => {
    if (addedItems.includes(id)) {
      setAddedItems(addedItems.filter(i => i !== id));
    } else {
      setAddedItems([...addedItems, id]);
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color={colors.text} size={24} />
        </TouchableOpacity>
        <View style={styles.searchBar}>
          <Search color={colors.iconGray} size={20} style={{marginRight: 10}} />
          <TextInput 
            placeholder="Search itinerary" 
            placeholderTextColor={colors.iconGray} 
            style={styles.searchInput}
          />
        </View>
      </View>

      {/* List */}
      <FlatList
        data={mockItinerary}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.listContent, { paddingBottom: 200 }]} // extra space for footer + tabs
        renderItem={({ item }) => {
          const isAdded = addedItems.includes(item.id);
          return (
            <View style={styles.itemRow}>
              <Image source={{ uri: item.image }} style={styles.itemImg} />
              <View style={styles.itemInfo}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.itemSub}>{item.rating} - ({item.reviews}) Entry: {item.entryFee}</Text>
              </View>
              <TouchableOpacity 
                style={[styles.addButton, isAdded && styles.addButtonActive]} 
                onPress={() => toggleAdd(item.id, item.title)}
              >
                {isAdded ? (
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Check color={colors.white} size={14} />
                    <Text style={[styles.addButtonText, {marginLeft: 4}]}>Added</Text>
                  </View>
                ) : (
                  <Text style={styles.addButtonText}>+ Add</Text>
                )}
              </TouchableOpacity>
            </View>
          );
        }}
      />

      {/* Footer */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 80 }]}>
        <TouchableOpacity style={styles.continueButton} onPress={() => navigation.goBack()}>
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginLeft: 16,
    height: 48,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: {
    flex: 1,
    fontFamily: typography.fontFamily.regular,
    fontSize: 14,
    color: colors.text,
  },
  listContent: {
    padding: 24,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  itemImg: {
    width: 64,
    height: 64,
    borderRadius: 12,
    marginRight: 16,
    backgroundColor: '#F3F4F6' // Placeholder while loading
  },
  itemInfo: {
    flex: 1,
    marginRight: 8,
  },
  itemTitle: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: 14, // Slightly smaller to fit Better
    color: colors.text,
  },
  itemSub: {
    fontFamily: typography.fontFamily.regular,
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 4,
  },
  addButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    minWidth: 80,
    alignItems: 'center'
  },
  addButtonActive: {
    backgroundColor: colors.success,
  },
  addButtonText: {
    color: colors.white,
    fontFamily: typography.fontFamily.bold,
    fontSize: 12,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    paddingHorizontal: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 20
  },
  continueButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  continueText: {
    color: colors.white,
    fontFamily: typography.fontFamily.bold,
    fontSize: 16,
  },
});

export default AddItineraryScreen;
