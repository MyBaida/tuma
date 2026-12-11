import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Activity, House, UserRound, Wallet } from 'lucide-react-native';
import { colors, fonts } from '@/theme/tokens';

type TabName = 'Home' | 'Activity' | 'Wallet' | 'Profile';

const tabs = [
  { label: 'Home', icon: House },
  { label: 'Activity', icon: Activity },
  { label: 'Wallet', icon: Wallet },
  { label: 'Profile', icon: UserRound },
] as const;

export function BottomNav({ active, onChange }: { active: TabName; onChange: (tab: TabName) => void }) {
  return <View style={styles.nav}>{tabs.map(({ label, icon: Icon }) => { const selected = active === label; return <Pressable key={label} onPress={() => onChange(label)} style={({ pressed }) => [styles.item, pressed && styles.pressed]}><Icon size={20} color={selected ? colors.primary : colors.secondaryText} strokeWidth={selected ? 2.5 : 2} /><Text style={[styles.label, selected && styles.selected]}>{label}</Text></Pressable>; })}</View>;
}

const styles = StyleSheet.create({
  nav: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 78, paddingHorizontal: 8, paddingTop: 11, paddingBottom: 15, backgroundColor: colors.card, borderTopWidth: 1, borderTopColor: colors.border, flexDirection: 'row', justifyContent: 'space-around' },
  item: { alignItems: 'center', justifyContent: 'center', gap: 4, minWidth: 58 },
  label: { color: colors.secondaryText, fontFamily: fonts.semiBold, fontSize: 10 },
  selected: { color: colors.primary },
  pressed: { opacity: 0.7 },
});
