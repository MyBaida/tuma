import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radii } from '@/theme/tokens';

type Mode = 'request' | 'help';

export function ModeToggle({ mode, onChange }: { mode: Mode; onChange: (mode: Mode) => void }) {
  return <View style={styles.toggle}><Pressable onPress={() => onChange('request')} style={[styles.option, mode === 'request' && styles.active]}><Text style={[styles.label, mode === 'request' && styles.activeLabel]}>Request</Text></Pressable><Pressable onPress={() => onChange('help')} style={[styles.option, mode === 'help' && styles.active]}><Text style={[styles.label, mode === 'help' && styles.activeLabel]}>Help</Text></Pressable></View>;
}

const styles = StyleSheet.create({
  toggle: { flexDirection: 'row', padding: 4, borderRadius: radii.pill, backgroundColor: colors.muted },
  option: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: radii.pill },
  active: { backgroundColor: colors.primary },
  label: { color: colors.secondaryText, fontFamily: fonts.semiBold, fontSize: 11 },
  activeLabel: { color: colors.card },
});
