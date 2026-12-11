import { Tabs } from 'expo-router';
import { Activity, House, UserRound, Wallet } from 'lucide-react-native';
import { colors, fonts } from '@/theme/tokens';

export default function TabLayout() {
  return <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.primary, tabBarInactiveTintColor: colors.secondaryText, tabBarStyle: { height: 78, paddingTop: 10, paddingBottom: 14, borderTopColor: colors.border, backgroundColor: colors.card }, tabBarLabelStyle: { fontFamily: fonts.semiBold, fontSize: 10 }, tabBarIconStyle: { marginBottom: 2 } }}>
    <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color, focused }) => <House size={20} color={color} strokeWidth={focused ? 2.5 : 2} /> }} />
    <Tabs.Screen name="activity" options={{ title: 'Activity', tabBarIcon: ({ color, focused }) => <Activity size={20} color={color} strokeWidth={focused ? 2.5 : 2} /> }} />
    <Tabs.Screen name="wallet" options={{ title: 'Wallet', tabBarIcon: ({ color, focused }) => <Wallet size={20} color={color} strokeWidth={focused ? 2.5 : 2} /> }} />
    <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ color, focused }) => <UserRound size={20} color={color} strokeWidth={focused ? 2.5 : 2} /> }} />
  </Tabs>;
}
