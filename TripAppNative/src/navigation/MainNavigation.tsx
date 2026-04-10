import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { Home, Compass, Grid, Wallet, User } from 'lucide-react-native';
import { colors, typography } from '../theme';
import MyTripsScreen from '../screens/MyTripsScreen';
import NewTripScreen from '../screens/NewTripScreen';
import TripDetailsScreen from '../screens/TripDetailsScreen';
import AddItineraryScreen from '../screens/AddItineraryScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const HomeScreen = () => (
  <View style={styles.center}>
    <Text>Home</Text>
  </View>
);

const ServicesScreen = () => (
  <View style={styles.center}>
    <Text>Services</Text>
  </View>
);

const WalletScreen = () => (
  <View style={styles.center}>
    <Text>Wallet</Text>
  </View>
);

const ProfileScreen = () => (
  <View style={styles.center}>
    <Text>Profile</Text>
  </View>
);

const TripsStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="MyTripsMain" component={MyTripsScreen} />
    <Stack.Screen name="NewTrip" component={NewTripScreen} />
    <Stack.Screen name="TripDetails" component={TripDetailsScreen} />
    <Stack.Screen name="AddItinerary" component={AddItineraryScreen} />
  </Stack.Navigator>
);

const getTabIcon = (routeName: string, color: string) => {
  if (routeName === 'Home') return <Home color={color} size={24} />;
  if (routeName === 'Trips') return <Compass color={color} size={24} />;
  if (routeName === 'Services') return <Grid color={color} size={24} />;
  if (routeName === 'Wallet') return <Wallet color={color} size={24} />;
  if (routeName === 'My Profile') return <User color={color} size={24} />;
  return null;
};

const TripsTabIcon = ({
  color,
  focused,
}: {
  color: string;
  focused: boolean;
}) => (
  <View style={styles.tripsTabIcon}>
    {focused ? <View style={styles.tripsTabIndicator} /> : null}
    <Compass color={color} size={24} />
  </View>
);

export const MainNavigation = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName="Trips"
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ color }) => getTabIcon(route.name, color),
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.iconGray,
          tabBarStyle: {
            height: 80,
            paddingBottom: 20,
            paddingTop: 10,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            position: 'absolute',
            backgroundColor: colors.white,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.1,
            shadowRadius: 10,
            elevation: 10,
          },
          tabBarLabelStyle: {
            fontFamily: typography.fontFamily.medium,
            fontSize: 10,
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen
          name="Trips"
          component={TripsStack}
          options={{
            tabBarIcon: ({ focused, color }) => (
              <TripsTabIcon focused={focused} color={color} />
            ),
          }}
        />
        <Tab.Screen name="Services" component={ServicesScreen} />
        <Tab.Screen name="Wallet" component={WalletScreen} />
        <Tab.Screen name="My Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  tripsTabIcon: { alignItems: 'center', flex: 1, width: '100%' },
  tripsTabIndicator: {
    position: 'absolute',
    top: -15,
    height: 3,
    width: 40,
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
});
