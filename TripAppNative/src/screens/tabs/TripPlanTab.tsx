import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { colors, typography } from '../../theme';
import { mockItinerary } from '../../data/mockData';
import { Plus, Trash, FileText, ChevronDown } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

const TripPlanTab = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      
      {/* Day 1 Accordion */}
      <View style={styles.dayContainer}>
        <View style={styles.dayHeader}>
          <View>
            <Text style={styles.dayTitle}>JAN 1, 2025</Text>
            <Text style={styles.daySub}>4 places</Text>
          </View>
          <ChevronDown color={colors.textSecondary} size={20} style={{ transform: [{rotate: '180deg'}] }} />
        </View>

        <TouchableOpacity 
          style={styles.addItineraryBtn}
          onPress={() => navigation.navigate('AddItinerary')}
        >
          <Plus color={colors.primary} size={16} />
          <Text style={styles.addItineraryText}>Add your itinerary</Text>
        </TouchableOpacity>

        {mockItinerary.map((item) => (
          <View key={item.id} style={styles.itineraryItem}>
            <Image source={{uri: item.image}} style={styles.itineraryImg} />
            <View style={styles.itineraryContent}>
              <Text style={styles.itineraryTitle}>{item.title}</Text>
              <Text style={styles.itinerarySub}>{item.rating} - ({item.reviews}) Entry: {item.entryFee}</Text>
            </View>
            <TouchableOpacity>
              <Trash color={colors.iconGray} size={20} />
            </TouchableOpacity>
          </View>
        ))}
        
        {/* Ad block mock */}
        <View style={styles.adBlock}>
           <FileText color={colors.white} size={20} />
           <Text style={styles.adText}>Pay at b-alert card & get <Text style={{fontWeight: 'bold'}}>25% OFF</Text></Text>
        </View>
      </View>

      {/* Day 2 Accordion mock */}
      <View style={[styles.dayContainer, { borderBottomWidth: 0 }]}>
        <View style={styles.dayHeader}>
          <View>
            <Text style={styles.dayTitle}>JAN 2, 2025</Text>
            <Text style={styles.daySub}>0 places</Text>
          </View>
          <ChevronDown color={colors.textSecondary} size={20} />
        </View>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingBottom: 100 },
  dayContainer: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: 24,
    marginBottom: 24,
  },
  dayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  dayTitle: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 16,
    color: colors.text,
  },
  daySub: {
    fontFamily: typography.fontFamily.regular,
    fontSize: 12,
    color: colors.textSecondary,
  },
  addItineraryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  addItineraryText: {
    color: colors.primary,
    fontFamily: typography.fontFamily.medium,
    marginLeft: 8,
  },
  itineraryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  itineraryImg: {
    width: 48,
    height: 48,
    borderRadius: 8,
    marginRight: 12,
  },
  itineraryContent: {
    flex: 1,
  },
  itineraryTitle: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: 14,
    color: colors.text,
  },
  itinerarySub: {
    fontFamily: typography.fontFamily.regular,
    fontSize: 12,
    color: colors.textSecondary,
  },
  adBlock: {
    backgroundColor: '#E8E4FA', // light purple block from screenshot
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  adText: {
    color: colors.text, // actually the text in the purple container
    marginLeft: 12,
    fontFamily: typography.fontFamily.regular,
    fontSize: 14,
  }
});

export default TripPlanTab;
