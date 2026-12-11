import { router } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Avatar, Card, MapPreview, StatusPill } from '@/components/ui';
import { mockApi } from '@/lib/api/mockApi';
import { colors, fonts, radii, spacing } from '@/theme/tokens';

export default function TrackScreen() {
  const errand = useQuery({ queryKey: ['home', 'request'], queryFn: () => mockApi.getHomeData('request') });
  const activeErrand = errand.data?.activeErrand;
  const digits = ['4', '8', '2', '9'];
  return <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}><View style={styles.header}><Pressable onPress={() => router.back()}><ArrowLeft size={22} color={colors.text} /></Pressable><View><Text style={styles.headerTitle}>Track your errand</Text><Text style={styles.meta}>Pharmacy run · {activeErrand?.status === 'in_progress' ? 'In progress' : 'Helper assigned'}</Text></View><View style={styles.headerSpacer} /></View>{errand.isLoading ? null : activeErrand ? <><MapPreview live /><View style={styles.stepper}><View style={styles.stepActive}><CheckCircle2 size={15} color={colors.primary} /><Text style={styles.stepText}>Accepted</Text></View><View style={styles.stepLine} /><View style={styles.stepActive}><CheckCircle2 size={15} color={colors.primary} /><Text style={styles.stepText}>{activeErrand.status === 'in_progress' ? 'On the way' : 'Awaiting start'}</Text></View><View style={styles.stepLine} /><View style={styles.step}><Text style={styles.stepNumber}>3</Text><Text style={styles.stepMuted}>Handover</Text></View></View><Card style={styles.helperCard}><Avatar initials="KM" size={44} /><View style={styles.helperCopy}><Text style={styles.helperName}>{activeErrand.helper}</Text><View style={styles.verified}><ShieldCheck size={13} color={colors.success} /><Text style={styles.meta}>Verified helper · 4.9 rating</Text></View></View><Pressable style={styles.message}><MessageCircle size={17} color={colors.primary} /></Pressable></Card><Card style={styles.codeCard}><View style={styles.codeHeader}><View style={styles.codeCopy}><Text style={styles.codeLabel}>Your completion code</Text><Text style={styles.meta}>Share this only when your errand is complete.</Text></View><StatusPill label="Held securely" /></View><View style={styles.codeRow}>{digits.map((digit) => <View key={digit} style={styles.codeDigit}><Text style={styles.code}>{digit}</Text></View>)}</View></Card><Text style={styles.report}>Report a problem</Text></> : <Card><Text style={styles.meta}>This errand is not currently assigned.</Text></Card>}</ScrollView>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.page, paddingBottom: 36, gap: spacing.lg },
  header: { paddingTop: 8, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  headerTitle: { color: colors.text, fontFamily: fonts.bold, fontSize: 16 },
  headerSpacer: { flex: 1 },
  meta: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 11, lineHeight: 17 },
  stepper: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  stepActive: { alignItems: 'center', gap: 4 },
  step: { alignItems: 'center', gap: 4 },
  stepLine: { flex: 1, height: 1, marginHorizontal: 8, backgroundColor: colors.primary },
  stepText: { color: colors.primary, fontFamily: fonts.semiBold, fontSize: 10 },
  stepMuted: { color: colors.secondaryText, fontFamily: fonts.medium, fontSize: 10 },
  stepNumber: { width: 15, height: 15, borderRadius: 8, backgroundColor: colors.muted, textAlign: 'center', color: colors.secondaryText, fontFamily: fonts.semiBold, fontSize: 10, lineHeight: 15 },
  helperCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  helperCopy: { flex: 1, gap: 4 },
  helperName: { color: colors.text, fontFamily: fonts.semiBold, fontSize: 14 },
  verified: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  message: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  codeCard: { backgroundColor: colors.primary, padding: spacing.lg },
  codeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8 },
  codeCopy: { flex: 1, minWidth: 150 },
  codeLabel: { color: colors.card, fontFamily: fonts.semiBold, fontSize: 14, marginBottom: 4 },
  codeRow: { flexDirection: 'row', gap: 8, marginTop: spacing.lg },
  codeDigit: { flex: 1, height: 47, borderRadius: radii.input, backgroundColor: 'rgba(255,255,255,0.16)', alignItems: 'center', justifyContent: 'center' },
  code: { color: colors.card, fontFamily: fonts.extraBold, fontSize: 21, letterSpacing: 1 },
  report: { color: colors.error, fontFamily: fonts.semiBold, fontSize: 12, textAlign: 'center' },
});
