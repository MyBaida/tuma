import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ArrowRight, ChevronRight, MapPin } from 'lucide-react-native';
import type { Errand } from '@/lib/api/types';
import { colors, fonts, radii, spacing } from '@/theme/tokens';
import { Card, StatusPill } from './ui';

const categoryColor: Record<Errand['category'], string> = {
  'Queue and paperwork': colors.tileViolet,
  'Pickup and deliver': colors.tileSky,
  'Shop and deliver': colors.tileAmber,
  'Pharmacy run': colors.tileRose,
  'Helping hand': colors.tileMint,
  'Something else': colors.tilePeach,
};

export function ErrandCard({ errand, onPress, showAction = false }: { errand: Errand; onPress?: () => void; showAction?: boolean }) {
  return <Pressable disabled={!onPress} onPress={onPress} style={({ pressed }) => [pressed && styles.pressed]}><Card style={styles.card}><View style={styles.row}><View style={[styles.categoryTile, { backgroundColor: categoryColor[errand.category] }]}><MapPin size={19} color={colors.primary} /></View><View style={styles.copy}><View style={styles.topLine}><StatusPill label={errand.category} tone="violet" /><Text style={styles.price}>GH₵ {errand.price}</Text></View><Text style={styles.title}>{errand.title}</Text><Text style={styles.meta}>{errand.location} · {errand.distance}</Text></View>{showAction ? <ChevronRight size={19} color={colors.secondaryText} /> : null}</View>{errand.note ? <Text style={styles.note}>{errand.note}</Text> : null}{showAction ? <View style={styles.actionLine}><Text style={styles.actionText}>View details</Text><ArrowRight size={15} color={colors.primary} /></View> : null}</Card></Pressable>;
}

const styles = StyleSheet.create({
  card: { padding: spacing.md },
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  categoryTile: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  copy: { flex: 1, gap: 5 },
  topLine: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  price: { color: colors.text, fontFamily: fonts.bold, fontSize: 14 },
  title: { color: colors.text, fontFamily: fonts.semiBold, fontSize: 14, lineHeight: 19 },
  meta: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 11, lineHeight: 16 },
  note: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 12, lineHeight: 18, marginTop: spacing.md, paddingTop: spacing.md, borderTopWidth: 1, borderTopColor: colors.border },
  actionLine: { marginTop: spacing.md, paddingTop: spacing.md, borderTopWidth: 1, borderTopColor: colors.border, flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', gap: 5 },
  actionText: { color: colors.primary, fontFamily: fonts.semiBold, fontSize: 12 },
  pressed: { opacity: 0.8 },
});
