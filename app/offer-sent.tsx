import { router } from 'expo-router';
import { CheckCircle2, Clock3 } from 'lucide-react-native';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, PrimaryButton } from '@/components/ui';
import { colors, fonts, spacing } from '@/theme/tokens';

export default function OfferSentScreen() {
  return <ScrollView style={styles.screen} contentContainerStyle={styles.content}><View style={styles.icon}><CheckCircle2 size={34} color={colors.success} /></View><Text style={styles.title}>Offer sent</Text><Text style={styles.subtitle}>The requester can now accept your offer or send a counter-offer.</Text><Card style={styles.card}><View style={styles.statusRow}><Clock3 size={18} color={colors.primary} /><View style={styles.copy}><Text style={styles.heading}>Waiting for a response</Text><Text style={styles.meta}>We’ll show this errand in your activity once it is assigned to you.</Text></View></View></Card><PrimaryButton label="Back to nearby errands" onPress={() => router.replace('/(tabs)')} /></ScrollView>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, padding: spacing.page, paddingBottom: 36, justifyContent: 'center', gap: spacing.lg },
  icon: { width: 72, height: 72, borderRadius: 36, backgroundColor: colors.successSoft, alignItems: 'center', justifyContent: 'center', alignSelf: 'center' },
  title: { color: colors.text, fontFamily: fonts.bold, fontSize: 24, textAlign: 'center' },
  subtitle: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 13, lineHeight: 20, textAlign: 'center', paddingHorizontal: 20 },
  card: { gap: spacing.md },
  statusRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  copy: { flex: 1, gap: 4 },
  heading: { color: colors.text, fontFamily: fonts.semiBold, fontSize: 14 },
  meta: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 12, lineHeight: 18 },
});
