import { router } from 'expo-router';
import { ChevronRight, HelpCircle, LogOut, ShieldCheck, Smartphone, UserRound } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Avatar, Card, Header, PrimaryButton } from '@/components/ui';
import { colors, fonts, spacing } from '@/theme/tokens';

const settings = [{ label: 'Phone number', value: '+233 24 412 8901', icon: Smartphone }, { label: 'Trust and safety', value: 'Your account is verified', icon: ShieldCheck }, { label: 'Help centre', value: 'Get support from Tuma', icon: HelpCircle }];

export default function ProfileScreen() {
  return <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}><Header title="Profile" subtitle="Your Tuma account" /><Card style={styles.profileCard}><Avatar initials="AM" size={64} color={colors.primarySoft} /><View style={styles.profileCopy}><Text style={styles.name}>Ama Mensah</Text><Text style={styles.meta}>Requester and helper · Osu, Accra</Text><View style={styles.verified}><ShieldCheck size={13} color={colors.success} /><Text style={styles.verifiedText}>Verified account</Text></View></View><UserRound size={20} color={colors.primary} /></Card><View style={styles.settings}>{settings.map(({ label, value, icon: Icon }) => <Pressable key={label} style={({ pressed }) => [styles.setting, pressed && styles.pressed]}><View style={styles.settingIcon}><Icon size={18} color={colors.primary} /></View><View style={styles.settingCopy}><Text style={styles.settingLabel}>{label}</Text><Text style={styles.meta}>{value}</Text></View><ChevronRight size={18} color={colors.secondaryText} /></Pressable>)}</View><PrimaryButton label="Sign in with another number" onPress={() => router.push('/login')} icon={LogOut} variant="soft" /><Text style={styles.footer}>Tuma helps people get everyday tasks done safely across Accra.</Text></ScrollView>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.page, paddingBottom: 32, gap: spacing.lg },
  profileCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  profileCopy: { flex: 1, minWidth: 0, gap: 4 },
  name: { color: colors.text, fontFamily: fonts.bold, fontSize: 17 },
  meta: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 11, lineHeight: 17 },
  verified: { marginTop: 3, flexDirection: 'row', alignItems: 'center', gap: 4 },
  verifiedText: { color: colors.success, fontFamily: fonts.semiBold, fontSize: 11 },
  settings: { padding: spacing.md, backgroundColor: colors.card, borderRadius: 18, gap: 2 },
  setting: { minHeight: 64, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  settingIcon: { width: 38, height: 38, borderRadius: 13, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  settingCopy: { flex: 1, gap: 2 },
  settingLabel: { color: colors.text, fontFamily: fonts.semiBold, fontSize: 13 },
  pressed: { opacity: 0.7 },
  footer: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 11, lineHeight: 17, textAlign: 'center', paddingHorizontal: 24 },
});
