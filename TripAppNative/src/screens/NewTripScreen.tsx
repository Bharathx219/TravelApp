import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography } from '../theme';
import { ArrowLeft, Car, Bike, Train, Bus, Plane, Navigation, Calendar, ChevronDown, Plus } from 'lucide-react-native';
import { mockTrips } from '../data/mockData';
import { Image } from 'react-native';

const TravelMode = ({ icon: Icon, active, onPress }: any) => (
  <TouchableOpacity 
    style={[styles.modeButton, active && styles.modeButtonActive]} 
    onPress={onPress}
  >
    <Icon color={active ? colors.primary : colors.iconGray} size={24} />
  </TouchableOpacity>
);

const NewTripScreen = ({ navigation }: any) => {
  const [activeMode, setActiveMode] = useState('car');
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ArrowLeft color={colors.text} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Trip</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionTitle}>TRIP DETAILS</Text>

        {/* Destination */}
        <Text style={styles.label}>Choose destination</Text>
        <View style={styles.destinationContainer}>
           <View style={styles.destRow}>
             <View style={styles.iconCol}>
                <View style={styles.circleIcon} />
                <View style={styles.verticalLine} />
             </View>
             <TextInput style={styles.inputField} placeholder="Hyderabad, Telangana" value="Hyderabad, Telangana" />
           </View>
           <View style={styles.destRow}>
             <View style={styles.iconCol}>
                <Navigation color={colors.iconGray} size={16} />
             </View>
             <TextInput style={styles.inputField} placeholder="Destination" placeholderTextColor={colors.iconGray} />
           </View>
        </View>

        {/* Travel Mode */}
        <Text style={styles.label}>Travel mode</Text>
        <View style={styles.modesContainer}>
          <TravelMode icon={Car} active={activeMode === 'car'} onPress={() => setActiveMode('car')} />
          <TravelMode icon={Bike} active={activeMode === 'bike'} onPress={() => setActiveMode('bike')} />
          <TravelMode icon={Bus} active={activeMode === 'bus'} onPress={() => setActiveMode('bus')} />
          <TravelMode icon={Train} active={activeMode === 'train'} onPress={() => setActiveMode('train')} />
          <TravelMode icon={Plane} active={activeMode === 'plane'} onPress={() => setActiveMode('plane')} />
        </View>

        {/* Select Vehicle */}
        <Text style={styles.label}>Select Vehicle</Text>
        <TouchableOpacity style={styles.dropdownInput}>
          <Text style={styles.placeholderText}>Select vehicle</Text>
          <ChevronDown color={colors.iconGray} size={20} />
        </TouchableOpacity>

        {/* Trip Date */}
        <Text style={styles.label}>Trip Date</Text>
        <View style={styles.inputContainer}>
          <Calendar color={colors.iconGray} size={20} />
          <TextInput style={[styles.inputField, {marginLeft: 10}]} placeholder="Select date range" placeholderTextColor={colors.iconGray} />
        </View>

        {/* Trip Budget */}
        <Text style={styles.label}>Trip Budget</Text>
        <View style={styles.inputContainer}>
          <Text style={{color: colors.text, fontSize: 16, fontFamily: typography.fontFamily.medium}}>₹</Text>
          <TextInput style={[styles.inputField, {marginLeft: 10}]} placeholder="0" keyboardType="numeric" />
        </View>

        <Text style={[styles.sectionTitle, {marginTop: 30}]}>INVITE TRIP MATES</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.friendsScroll}>
          <TouchableOpacity style={styles.addFriendCircle}>
            <Plus color={colors.primary} size={24} />
          </TouchableOpacity>
          {mockTrips[0].friends.map((friend) => (
            <View key={friend.id} style={styles.friendItem}>
              <Image source={{ uri: friend.avatar }} style={styles.friendAvatarLarge} />
              <Text style={styles.friendNameSmall} numberOfLines={1}>{friend.name.split(' ')[0]}</Text>
            </View>
          ))}
        </ScrollView>
      </ScrollView>

      {/* Footer */}
      <View style={[styles.footer, { paddingBottom: 16 }]}>
        <TouchableOpacity style={styles.createButton}>
          <Text style={styles.createButtonText}>Create Trip</Text>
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
    borderBottomColor: colors.background
  },
  backButton: { marginRight: 16 },
  headerTitle: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 20,
    color: colors.text,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 220, // space for footer and tabbar
  },
  sectionTitle: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 12,
    color: colors.text,
    letterSpacing: 2,
    marginBottom: 16,
  },
  label: {
    fontFamily: typography.fontFamily.medium,
    fontSize: 14,
    color: colors.text,
    marginBottom: 8,
    marginTop: 16,
  },
  destinationContainer: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
  },
  destRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCol: {
    width: 24,
    alignItems: 'center',
    marginRight: 12,
  },
  circleIcon: {
    width: 12, height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.iconGray,
  },
  verticalLine: {
    width: 1,
    height: 24,
    backgroundColor: colors.border,
    marginVertical: 4,
  },
  inputField: {
    flex: 1,
    fontFamily: typography.fontFamily.regular,
    fontSize: 14,
    color: colors.text,
  },
  modesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 4,
  },
  modeButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  modeButtonActive: {
    backgroundColor: colors.primaryLight,
  },
  dropdownInput: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  placeholderText: {
    fontFamily: typography.fontFamily.regular,
    color: colors.iconGray,
    fontSize: 14,
  },
  footer: {
    position: 'absolute',
    bottom: 85, // Sit cleanly above the 80px tab bar
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 16, // internal padding
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  createButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  createButtonText: {
    color: colors.white,
    fontFamily: typography.fontFamily.semiBold,
    fontSize: 16,
  },
  friendsScroll: {
    flexDirection: 'row',
    marginTop: 8,
  },
  addFriendCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: colors.primary,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  friendItem: {
    alignItems: 'center',
    marginRight: 16,
    width: 60,
  },
  friendAvatarLarge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 8,
  },
  friendNameSmall: {
    fontFamily: typography.fontFamily.medium,
    fontSize: 12,
    color: colors.text,
    textAlign: 'center',
  }
});

export default NewTripScreen;
