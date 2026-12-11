import type { ComponentType, ReactNode } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radii, shadow, spacing } from '@/theme/tokens';
import { ArrowRight, Check, CircleAlert, LoaderCircle, LucideProps, MapPin, Star } from 'lucide-react-native';

type IconComponent = ComponentType<LucideProps>;

export function Screen({ children, scroll = true }: { children: ReactNode; scroll?: boolean }) {
  const content = <View style={styles.page}>{children}</View>;
  return <SafeAreaView style={styles.safe}>{scroll ? <View style={styles.flex}>{content}</View> : content}</SafeAreaView>;
}

export function Header({ title, subtitle, right }: { title: string; subtitle?: string; right?: ReactNode }) {
  return <View style={styles.header}><View style={styles.headerCopy}><Text style={styles.title}>{title}</Text>{subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}</View>{right}</View>;
}

export function Card({ children, style }: { children: ReactNode; style?: object }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function PrimaryButton({ label, onPress, icon: Icon = ArrowRight, variant = 'primary', disabled = false }: { label: string; onPress: () => void; icon?: IconComponent; variant?: 'primary' | 'accent' | 'soft'; disabled?: boolean }) {
  const isSoft = variant === 'soft';
  return <Pressable disabled={disabled} onPress={onPress} style={({ pressed }) => [styles.button, variant === 'accent' && styles.accentButton, isSoft && styles.softButton, disabled && styles.disabledButton, pressed && styles.pressed]}><Text style={[styles.buttonText, isSoft && styles.softButtonText]}>{label}</Text><Icon size={17} color={isSoft ? colors.primary : colors.text} strokeWidth={2.4} /></Pressable>;
}

export function StatusPill({ label, tone = 'success' }: { label: string; tone?: 'success' | 'warning' | 'violet' }) {
  return <View style={[styles.statusPill, tone === 'warning' && styles.warningPill, tone === 'violet' && styles.violetPill]}><View style={[styles.statusDot, tone === 'warning' && styles.warningDot, tone === 'violet' && styles.violetDot]} /><Text style={styles.statusText}>{label}</Text></View>;
}

export function SectionTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>{children}</Text>{action}</View>;
}

export function Avatar({ initials, size = 42, color = colors.primarySoft }: { initials: string; size?: number; color?: string }) {
  return <View style={[styles.avatar, { width: size, height: size, borderRadius: size / 2, backgroundColor: color }]}><Text style={[styles.avatarText, { fontSize: size * 0.3 }]}>{initials}</Text></View>;
}

export function EmptyState({ title, message }: { title: string; message: string }) {
  return <Card style={styles.empty}><CircleAlert size={22} color={colors.secondaryText} /><Text style={styles.emptyTitle}>{title}</Text><Text style={styles.emptyText}>{message}</Text></Card>;
}

export function ErrorState() {
  return <Card style={styles.empty}><CircleAlert size={22} color={colors.error} /><Text style={styles.emptyTitle}>Something went wrong</Text><Text style={styles.emptyText}>We couldn’t load this right now. Please try again.</Text></Card>;
}

export function LoadingState() {
  return <Card style={styles.empty}><LoaderCircle size={22} color={colors.primary} /><Text style={styles.emptyTitle}>Loading your Tuma</Text><Text style={styles.emptyText}>Getting the latest errands for you.</Text></Card>;
}

export function MapPreview({ live = false }: { live?: boolean }) {
  return <View style={styles.map}><View style={styles.mapRoadOne} /><View style={styles.mapRoadTwo} /><View style={styles.mapRoadThree} /><View style={styles.mapPin}><MapPin size={19} color={colors.primary} fill={colors.primarySoft} /></View>{live ? <View style={styles.liveLabel}><View style={styles.liveDot} /><Text style={styles.liveText}>Live, 12 min</Text></View> : null}</View>;
}

export function Rating({ value }: { value: number }) {
  return <View style={styles.rating}><Star size={13} color={colors.accent} fill={colors.accent} /><Text style={styles.meta}>{value}</Text></View>;
}

export function CheckRow({ children }: { children: ReactNode }) {
  return <View style={styles.checkRow}><Check size={15} color={colors.success} /><Text style={styles.meta}>{children}</Text></View>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  page: { flex: 1, paddingHorizontal: spacing.page, paddingBottom: 104 },
  header: { paddingTop: 12, paddingBottom: spacing.lg, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerCopy: { flex: 1 },
  title: { color: colors.text, fontFamily: fonts.bold, fontSize: 24, lineHeight: 30 },
  subtitle: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 12, lineHeight: 18, marginTop: 2 },
  card: { backgroundColor: colors.card, borderRadius: radii.card, padding: spacing.lg, ...shadow.card },
  button: { minHeight: 48, paddingHorizontal: spacing.lg, borderRadius: radii.pill, backgroundColor: colors.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, ...shadow.hero },
  accentButton: { backgroundColor: colors.accent, shadowColor: colors.accent },
  softButton: { backgroundColor: colors.primarySoft, shadowOpacity: 0 },
  disabledButton: { opacity: 0.5 },
  pressed: { opacity: 0.82, transform: [{ scale: 0.98 }] },
  buttonText: { color: colors.card, fontFamily: fonts.semiBold, fontSize: 14 },
  softButtonText: { color: colors.primary },
  statusPill: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 9, paddingVertical: 5, borderRadius: radii.pill, backgroundColor: colors.successSoft },
  warningPill: { backgroundColor: colors.warningSoft },
  violetPill: { backgroundColor: colors.primarySoft },
  statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.success },
  warningDot: { backgroundColor: colors.warning },
  violetDot: { backgroundColor: colors.primary },
  statusText: { color: colors.success, fontFamily: fonts.semiBold, fontSize: 11 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: spacing.md },
  sectionTitle: { color: colors.text, fontFamily: fonts.bold, fontSize: 18, lineHeight: 24 },
  avatar: { alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: colors.primary, fontFamily: fonts.bold },
  empty: { alignItems: 'center', paddingVertical: 28, gap: 8 },
  emptyTitle: { color: colors.text, fontFamily: fonts.semiBold, fontSize: 15 },
  emptyText: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 13, lineHeight: 19, textAlign: 'center' },
  map: { height: 188, borderRadius: radii.card, overflow: 'hidden', backgroundColor: '#E4E8F3', position: 'relative' },
  mapRoadOne: { position: 'absolute', left: -20, top: 104, width: '120%', height: 7, backgroundColor: colors.card, transform: [{ rotate: '-16deg' }] },
  mapRoadTwo: { position: 'absolute', left: 116, top: -20, width: 7, height: '130%', backgroundColor: colors.card, transform: [{ rotate: '12deg' }] },
  mapRoadThree: { position: 'absolute', right: -20, top: 44, width: '90%', height: 5, backgroundColor: '#D4D9E8', transform: [{ rotate: '34deg' }] },
  mapPin: { position: 'absolute', left: '48%', top: '43%', width: 38, height: 38, borderRadius: 19, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center', ...shadow.card },
  liveLabel: { position: 'absolute', top: 12, left: 12, backgroundColor: colors.card, borderRadius: radii.pill, paddingHorizontal: 10, paddingVertical: 7, flexDirection: 'row', alignItems: 'center', gap: 5 },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.success },
  liveText: { color: colors.text, fontFamily: fonts.semiBold, fontSize: 10 },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  meta: { color: colors.secondaryText, fontFamily: fonts.medium, fontSize: 12 },
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
});
