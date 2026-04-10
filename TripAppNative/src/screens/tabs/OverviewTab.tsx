import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { colors, typography } from '../../theme';
import { Fuel, Utensils, Bed, FileText, Plus, Zap, Navigation, Map } from 'lucide-react-native';

const OverviewTab = ({ trip }: any) => {
  return (
    <View style={styles.container}>
      
      {/* Gifted Banner */}
      <View style={styles.giftedBanner}>
        <View style={styles.giftIconWrap}>
          <Text style={{fontSize: 16}}>🎁</Text>
        </View>
        <View>
          <Text style={styles.giftedText}>
            This <Text style={{color: colors.primary, fontFamily: typography.fontFamily.bold}}>1 trip</Text> credit is gifted by
          </Text>
          <View style={{flexDirection: 'row', alignItems: 'center', marginTop: 2}}>
             <Text style={styles.giftedBrand}>Orange Tour and travels</Text>
          </View>
        </View>
      </View>

      {/* Trip Budget */}
      <Text style={styles.sectionTitle}>TRIP BUDGET</Text>
      
      <View style={styles.budgetRow}>
        <View style={styles.budgetBox}>
          <Text style={styles.budgetTitle}>Total Budget</Text>
          <Text style={styles.budgetAmount}>₹{trip?.budgetTotal?.toLocaleString() || '30,000'}</Text>
        </View>
        <View style={[styles.budgetBox, { backgroundColor: colors.success, borderColor: colors.success }]}>
          <Text style={[styles.budgetTitle, { color: colors.successText }]}>Budget Spent</Text>
          <Text style={[styles.budgetAmount, { color: colors.successText }]}>₹{trip?.budgetSpent?.toLocaleString() || '10,000'}</Text>
        </View>
      </View>

      <Text style={styles.subtext}>Categories money spent</Text>
      
      <View style={styles.grid}>
         <View style={styles.gridItem}>
           <View style={[styles.iconCircle, { backgroundColor: '#FFF3E0' }]}>
             <Fuel color="#FF9800" size={20} />
           </View>
           <Text style={styles.gridItemLabel}>Fuel</Text>
           <Text style={styles.gridItemValue}>₹1548</Text>
         </View>
         <View style={styles.gridItem}>
           <View style={[styles.iconCircle, { backgroundColor: '#F3E5F5' }]}>
             <Utensils color="#9C27B0" size={20} />
           </View>
           <Text style={styles.gridItemLabel}>Food</Text>
           <Text style={styles.gridItemValue}>₹1691</Text>
         </View>
         <View style={styles.gridItem}>
           <View style={[styles.iconCircle, { backgroundColor: '#E3F2FD' }]}>
             <Bed color="#2196F3" size={20} />
           </View>
           <Text style={styles.gridItemLabel}>Stay</Text>
           <Text style={styles.gridItemValue}>₹1790</Text>
         </View>
         <View style={styles.gridItem}>
           <View style={[styles.iconCircle, { backgroundColor: '#ECEFF1' }]}>
             <FileText color="#607D8B" size={20} />
           </View>
           <Text style={styles.gridItemLabel}>Others</Text>
           <Text style={styles.gridItemValue}>₹808</Text>
         </View>
      </View>

      {/* Vehicle Details */}
      <Text style={styles.sectionTitle}>VEHICLE DETAILS</Text>
      
      <TouchableOpacity style={styles.actionBlock}>
         <View style={styles.actionIconBox}>
           <Plus color={colors.primary} size={20} />
         </View>
         <Text style={styles.actionText}>Add New Vehicle</Text>
      </TouchableOpacity>

      <View style={styles.infoRow}>
         <View style={[styles.actionIconBox, {backgroundColor: '#FFF3E0'}]}>
            <Fuel color="#FF9800" size={20} />
         </View>
         <View style={styles.infoRowText}>
            <Text style={styles.infoRowTitle}>Petrol estimate: ₹1500-₹1800</Text>
            <Text style={styles.infoRowSub}>125Kms  •  8.5Hrs</Text>
         </View>
      </View>

      <View style={styles.infoRow}>
         <View style={[styles.actionIconBox, {backgroundColor: '#E8F5E9'}]}>
            <Zap color="#4CAF50" size={20} />
         </View>
         <View style={styles.infoRowText}>
            <Text style={styles.infoRowTitle}>Fastag estimate: ₹415</Text>
            <Text style={styles.infoRowSub}>Add vehicle to fetch balance</Text>
         </View>
      </View>

      {/* Things To Carry */}
      <View style={styles.divider} />
      <Text style={styles.sectionTitle}>THINGS TO CARRY</Text>
      <TouchableOpacity style={styles.actionBlock}>
         <View style={styles.actionIconBox}>
           <Plus color={colors.primary} size={20} />
         </View>
         <Text style={styles.actionText}>Add item</Text>
      </TouchableOpacity>

      {/* Additional Information */}
      <View style={styles.divider} />
      <Text style={styles.sectionTitle}>ADDITIONAL INFORMATION</Text>
      
      <View style={styles.metricsRow}>
         <View style={styles.metricBox}>
            <Text style={styles.metricLabel}>Total Tolls</Text>
            <Text style={styles.metricValue}>7</Text>
         </View>
         <View style={styles.metricBox}>
            <Text style={styles.metricLabel}>Speed cams</Text>
            <Text style={styles.metricValue}>10</Text>
         </View>
         <View style={styles.metricBox}>
            <Text style={styles.metricLabel}>Fuel Stations</Text>
            <Text style={styles.metricValue}>18</Text>
         </View>
         <View style={styles.metricBox}>
            <Text style={styles.metricLabel}>Service</Text>
            <Text style={styles.metricValue}>3</Text>
         </View>
      </View>

      {/* Get Directions */}
      <View style={styles.divider} />
      <Text style={styles.sectionTitle}>GET DIRECTIONS</Text>
      
      <View style={styles.mapWrapper}>
         <Image source={{uri: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80'}} style={styles.mapImg} />
         <View style={styles.mapActions}>
            <TouchableOpacity style={styles.mapActionBtn}>
               <Navigation color="#FF9800" size={16} />
               <Text style={styles.mapActionText}>Start</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.mapActionBtn}>
               <Map color="#FF9800" size={16} />
               <Text style={styles.mapActionText}>Get directions</Text>
            </TouchableOpacity>
         </View>
      </View>

      {/* Itinerary */}
      <View style={styles.divider} />
      <View style={styles.sectionHeaderRow}>
        <Text style={[styles.sectionTitle, {marginBottom: 0}]}>ITINERARY</Text>
        <Text style={styles.seeAllText}>See all</Text>
      </View>

      <ScrollView horizontal bounces={false} showsHorizontalScrollIndicator={false} style={styles.horizScroll} contentContainerStyle={{paddingRight: 24}}>
         {[1, 2].map((item, index) => (
            <View key={item} style={[styles.itineraryCard, {marginLeft: index === 0 ? 0 : 16}]}>
               <Image source={{uri: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=400&q=80'}} style={styles.itineraryCardImg} />
               <View style={styles.pill}><Text style={styles.pillText}>Hiking</Text></View>
               <View style={styles.itineraryCardContent}>
                 <View style={{flex: 1}}>
                    <Text style={styles.itineraryCardTitle} numberOfLines={1}>A Royal Experi...</Text>
                    <Text style={styles.itineraryCardSub}>Bengaluru • 212km</Text>
                    <Text style={styles.itineraryCardPrice}><Text style={{color: '#FF9800'}}>4★</Text> • from ₹35</Text>
                 </View>
                 <Text style={styles.removeText}>Remove</Text>
               </View>
            </View>
         ))}
      </ScrollView>

      {/* Footer Branding */}
      <View style={styles.footerBrand}>
        <Text style={styles.brandHuge}>TRULY</Text>
        <Text style={styles.brandHuge}>INDIAN APP!</Text>
        <Text style={styles.brandSub}>Crafted with ❤️ in Hyderabad, India</Text>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingBottom: 150 },
  giftedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  giftIconWrap: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: '#FFF9F2',
    justifyContent: 'center', alignItems: 'center',
    marginRight: 12,
  },
  giftedText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: 12, color: colors.text,
  },
  giftedBrand: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 12, color: colors.text,
  },
  sectionTitle: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 12,
    color: colors.textSecondary,
    letterSpacing: 1.5,
    marginBottom: 16,
  },
  divider: {
    height: 1, backgroundColor: colors.border,
    marginVertical: 24, marginHorizontal: -24,
  },
  budgetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  budgetBox: {
    flex: 1,
    backgroundColor: '#FFF9F2',
    borderWidth: 1,
    borderColor: '#FFE0B2',
    borderRadius: 8,
    padding: 16,
    marginHorizontal: 4,
  },
  budgetTitle: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: 12,
    color: colors.text,
  },
  budgetAmount: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 18,
    color: colors.primary,
    marginTop: 4,
  },
  subtext: {
    fontFamily: typography.fontFamily.regular,
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  gridItem: {
    alignItems: 'center',
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  gridItemLabel: {
    fontFamily: typography.fontFamily.regular,
    fontSize: 12,
    color: colors.textSecondary,
  },
  gridItemValue: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 14,
    color: colors.text,
  },
  actionBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  actionIconBox: {
    width: 48, height: 48, borderRadius: 12,
    backgroundColor: '#FFF9F2',
    justifyContent: 'center', alignItems: 'center',
    marginRight: 16,
  },
  actionText: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: 14, color: colors.primary,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  infoRowText: { flex: 1 },
  infoRowTitle: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 14, color: colors.text,
  },
  infoRowSub: {
    fontFamily: typography.fontFamily.regular,
    fontSize: 12, color: colors.textSecondary, marginTop: 2,
  },
  metricsRow: {
    flexDirection: 'row',
  },
  metricBox: {
    flex: 1,
    borderWidth: 1, borderColor: colors.border,
    borderRadius: 8, paddingVertical: 12, paddingHorizontal: 8,
    marginRight: 8, alignItems: 'center'
  },
  metricLabel: {
    fontFamily: typography.fontFamily.regular,
    fontSize: 10, color: colors.text, marginBottom: 4, textAlign: 'center'
  },
  metricValue: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 16, color: colors.text,
  },
  mapWrapper: {
    borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: colors.border,
    backgroundColor: colors.white, marginBottom: 16
  },
  mapImg: { width: '100%', height: 160, resizeMode: 'cover' },
  mapActions: { flexDirection: 'row', justifyContent: 'center', paddingVertical: 12 },
  mapActionBtn: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 16 },
  mapActionText: { fontFamily: typography.fontFamily.bold, fontSize: 14, color: '#FF9800', marginLeft: 6 },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  seeAllText: { fontFamily: typography.fontFamily.bold, fontSize: 14, color: colors.text },
  horizScroll: { marginHorizontal: -24, paddingHorizontal: 24, paddingBottom: 16 },
  itineraryCard: { width: 220, backgroundColor: colors.white },
  itineraryCardImg: { width: '100%', height: 120, borderRadius: 12 },
  pill: { position: 'absolute', top: 12, left: 12, backgroundColor: colors.white, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  pillText: { fontFamily: typography.fontFamily.semiBold, fontSize: 10, color: colors.text },
  itineraryCardContent: { flexDirection: 'row', marginTop: 12, alignItems: 'flex-start' },
  itineraryCardTitle: { fontFamily: typography.fontFamily.bold, fontSize: 14, color: colors.text },
  itineraryCardSub: { fontFamily: typography.fontFamily.regular, fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  itineraryCardPrice: { fontFamily: typography.fontFamily.regular, fontSize: 12, color: colors.textSecondary, marginTop: 4 },
  removeText: { fontFamily: typography.fontFamily.bold, fontSize: 12, color: '#FF9800' },
  footerBrand: { paddingVertical: 40, marginTop: 20 },
  brandHuge: { fontFamily: typography.fontFamily.bold, fontSize: 36, color: '#E5E7EB', lineHeight: 40 },
  brandSub: { fontFamily: typography.fontFamily.semiBold, fontSize: 16, color: colors.text, marginTop: 12 }
});

export default OverviewTab;
