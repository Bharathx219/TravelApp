import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { colors, typography } from '../theme';
import { Trip } from '../types';
import { MoreHorizontal, Car, Bike, Plane, Bus, Train } from 'lucide-react-native';

const ModeIcon = ({ mode, color }: { mode: string, color: string }) => {
  switch (mode) {
    case 'car': return <Car color={color} size={14} />;
    case 'bike': return <Bike color={color} size={14} />;
    case 'plane': return <Plane color={color} size={14} />;
    case 'bus': return <Bus color={color} size={14} />;
    case 'train': return <Train color={color} size={14} />;
    default: return null;
  }
};

export const TripCard = ({ trip, onPress }: { trip: Trip, onPress: () => void }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: trip.image }} style={styles.image} />
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{trip.title}</Text>
          <View style={styles.modeBadge}>
             <ModeIcon mode={trip.mode} color={colors.primary} />
          </View>
          <View style={{flex: 1}}/>
          <TouchableOpacity style={styles.moreButton}>
            <MoreHorizontal color={colors.iconGray} size={20} />
          </TouchableOpacity>
        </View>
        <Text style={styles.subtitle}>{trip.startDate} - {trip.endDate} • {trip.distance}</Text>
        
        {trip.friends.length > 0 && (
          <View style={styles.friendsContainer}>
             {trip.friends.slice(0, 4).map((f, i) => (
               <Image key={f.id} source={{ uri: f.avatar }} style={[styles.avatar, { marginLeft: i > 0 ? -12 : 0, zIndex: 10 - i }]} />
             ))}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: colors.border
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: 12,
  },
  content: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: 16,
    color: colors.text,
  },
  modeBadge: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 8,
    paddingTop: 6,
    marginLeft: 8,
  },
  moreButton: {
    padding: 4,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
  },
  subtitle: {
    fontFamily: typography.fontFamily.regular,
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
  friendsContainer: {
    flexDirection: 'row',
    marginTop: 8,
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.white,
  }
});
