import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { colors, typography } from '../theme';
import { ArrowLeft, Car } from 'lucide-react-native';
import OverviewTab from './tabs/OverviewTab';
import TripPlanTab from './tabs/TripPlanTab';
import ExpensesTab from './tabs/ExpensesTab';
import { mockTrips } from '../data/mockData';

const TripDetailsScreen = ({ navigation, route }: any) => {
  const [activeTab, setActiveTab] = useState<'Expenses' | 'Trip Plan' | 'Overview'>('Trip Plan');
  const trip = route.params?.trip || mockTrips[0]; // use passed trip or fallback to first mock

  const renderTabContent = () => {
    switch(activeTab) {
      case 'Overview': return <OverviewTab trip={trip} />;
      case 'Expenses': return <ExpensesTab trip={trip} />;
      case 'Trip Plan': return <TripPlanTab trip={trip} />;
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView bounces={false} stickyHeaderIndices={[2]}>
        
        {/* Parallax Image Header */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800&q=80" }} style={styles.headerImage} />
          
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <ArrowLeft color={colors.text} size={24} />
          </TouchableOpacity>
        </View>

        {/* Floating Info Card */}
        <View style={styles.infoCardWrapper}>
           <View style={styles.infoCard}>
             <Image source={{ uri: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=100&q=80"}} style={styles.cardThumb} />
             <View style={styles.infoTextContainer}>
               <Text style={styles.cardTitle}>{trip.title} trip <Car color={colors.primary} size={14} /></Text>
               <Text style={styles.cardSub}>{trip.startDate} - {trip.endDate} • {trip.distance}</Text>
             </View>
           </View>
           {/* Overlapping friends on bottom left of info card */}
           <View style={styles.cardFriends}>
             {trip.friends.slice(0, 4).map((f, i) => (
               <Image key={f.id} source={{ uri: f.avatar }} style={[styles.avatar, { marginLeft: i > 0 ? -10 : 0, zIndex: 10-i }]} />
             ))}
             <View style={[styles.avatar, styles.addFriend]}>
                <Text style={{color: '#FFF'}}>+</Text>
             </View>
           </View>
        </View>

        {/* Tab Bar */}
        <View style={{ width: '100%', backgroundColor: colors.white }}>
          <View style={styles.tabContainer}>
             {['Expenses', 'Trip Plan', 'Overview'].map((tab: any) => (
               <TouchableOpacity 
                 key={tab} 
                 style={[styles.tabBtn, activeTab === tab && styles.tabBtnActive]} 
                 onPress={() => setActiveTab(tab)}
                 activeOpacity={0.7}
               >
                 <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]} numberOfLines={1}>{tab}</Text>
               </TouchableOpacity>
             ))}
          </View>
        </View>

        {/* Dynamic Content */}
        {renderTabContent()}

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  imageContainer: {
    height: 250,
    width: '100%',
    position: 'relative'
  },
  headerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    backgroundColor: 'rgba(255,255,255,0.9)',
    width: 40, height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoCardWrapper: {
    paddingHorizontal: 24,
    marginTop: -80, // pull up into the image
    marginBottom: 20,
  },
  infoCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
    minHeight: 120, // tall enough for avatars
  },
  cardThumb: {
    width: 48,
    height: 48,
    borderRadius: 8,
    marginRight: 16,
  },
  infoTextContainer: { flex: 1 },
  cardTitle: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 18,
    color: colors.text,
  },
  cardSub: {
    fontFamily: typography.fontFamily.regular,
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
  cardFriends: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    flexDirection: 'row',
  },
  avatar: {
    width: 28, height: 28, borderRadius: 14,
    borderWidth: 2, borderColor: colors.white,
  },
  addFriend: {
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  tabContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  tabBtnActive: {
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },
  tabText: {
    fontFamily: typography.fontFamily.medium,
    color: colors.textSecondary,
    fontSize: 14,
  },
  tabTextActive: {
    color: colors.primary,
  }
});

export default TripDetailsScreen;
