import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography } from '../theme';
import { mockTrips } from '../data/mockData';
import { TripCard } from '../components/TripCard';
import { Wallet, Plus, Car, TreePine } from 'lucide-react-native';

const MyTripsScreen = ({ navigation }: any) => {
  // Let's toggle this to false to see the Empty state, or true to see populated
  const [hasTrips] = useState(true);
  const [activeTab, setActiveTab] = useState<'ongoing' | 'completed'>('ongoing');
  const insets = useSafeAreaInsets();

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.illustration}>
         {/* Simple mock illustration */}
         <View style={styles.mockCard}><View style={styles.mockInner} /></View>
         <View style={[styles.mockCard, { top: -20, right: -20, opacity: 0.5 }]}><View style={styles.mockInner2} /></View>
         <View style={styles.carRow}>
           <Car size={64} color={colors.primary} />
           <TreePine size={32} color={colors.successText} style={{marginLeft: 20}} />
         </View>
      </View>
      <Text style={styles.emptyTitle}>Start creating your trip</Text>
      <TouchableOpacity style={styles.mainButton} onPress={() => navigation.navigate('NewTrip')}>
        <Plus color={colors.white} size={20} />
        <Text style={styles.mainButtonText}>New trip</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Trips</Text>
        <View style={styles.walletBadge}>
          <Wallet color={colors.primary} size={16} />
          <Text style={styles.walletText}>₹250</Text>
        </View>
      </View>

      {!hasTrips ? (
        renderEmptyState()
      ) : (
        <View style={styles.populatedContainer}>
          {/* Tabs */}
          <View style={styles.tabsContainer}>
            <TouchableOpacity 
               style={[styles.tab, activeTab === 'ongoing' && styles.activeTab]}
               onPress={() => setActiveTab('ongoing')}
            >
              <Text style={[styles.tabText, activeTab === 'ongoing' && styles.activeTabText]}>Ongoing</Text>
            </TouchableOpacity>
            <TouchableOpacity 
               style={[styles.tab, activeTab === 'completed' && styles.activeTab]}
               onPress={() => setActiveTab('completed')}
            >
              <Text style={[styles.tabText, activeTab === 'completed' && styles.activeTabText]}>Completed</Text>
            </TouchableOpacity>
          </View>

          {/* List */}
          <FlatList
            data={mockTrips.filter(t => t.status === activeTab)}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
              <TripCard trip={item} onPress={() => navigation.navigate('TripDetails')} />
            )}
          />

          {/* Floating Action Button */}
          <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('NewTrip')}>
            <Plus color={colors.white} size={20} />
            <Text style={styles.fabText}>New trip</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  headerTitle: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 22,
    color: colors.text,
  },
  walletBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  walletText: {
    fontFamily: typography.fontFamily.semiBold,
    color: colors.text, // Actually in screenshot it looks dark
    marginLeft: 4,
    fontSize: 14,
    marginTop: 2,
  },
  
  // Empty State
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  illustration: {
    width: 200,
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  mockCard: {
    width: 140, height: 40, backgroundColor: '#FFF', borderRadius: 8,
    shadowColor: '#000', shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.1, shadowRadius: 8, elevation: 5,
    justifyContent: 'center', paddingHorizontal: 16, position: 'absolute'
  },
  mockInner: { width: 60, height: 8, backgroundColor: '#E5E7EB', borderRadius: 4 },
  mockInner2: { width: 40, height: 8, backgroundColor: '#E5E7EB', borderRadius: 4 },
  carRow: { flexDirection: 'row', alignItems: 'flex-end', marginTop: 40 },
  emptyTitle: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 20,
    color: colors.text,
    marginBottom: 24,
  },
  mainButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  mainButtonText: {
    color: colors.white,
    fontFamily: typography.fontFamily.semiBold,
    fontSize: 16,
    marginLeft: 8,
    marginTop: 2
  },

  // Populated State
  populatedContainer: {
    flex: 1,
  },
  tabsContainer: {
    flexDirection: 'row',
    marginHorizontal: 24,
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  tabText: {
    fontFamily: typography.fontFamily.medium,
    color: colors.textSecondary,
    fontSize: 14,
  },
  activeTabText: {
    color: colors.primary,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 100, // accommodate fab and tabbar
  },
  fab: {
    position: 'absolute',
    bottom: 100, // Above bottom tab
    right: 24,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabText: {
    color: colors.white,
    fontFamily: typography.fontFamily.semiBold,
    fontSize: 16,
    marginLeft: 8,
    marginTop: 2
  }
});

export default MyTripsScreen;
