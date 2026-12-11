import { useState } from 'react';
import { router } from 'expo-router';
import { useMutation, useQuery } from '@tanstack/react-query';
import { ArrowLeft, CheckCircle2, MapPin } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Card, MapPreview, PrimaryButton } from '@/components/ui';
import { mockApi } from '@/lib/api/mockApi';
import { colors, fonts, spacing } from '@/theme/tokens';

export default function HelperActiveScreen() {
  const [code, setCode] = useState('');
  const errand = useQuery({ queryKey: ['home', 'help'], queryFn: () => mockApi.getHomeData('help') });
  const start = useMutation({ mutationFn: () => mockApi.startErrand('errand-active'), onSuccess: () => errand.refetch() });
  const complete = useMutation({ mutationFn: () => mockApi.completeErrand('errand-active', code), onSuccess: () => router.replace('/(tabs)/activity') });
  const activeErrand = errand.data?.activeErrand;
  const isInProgress = activeErrand?.status === 'in_progress';
  return <ScrollView style={styles.screen} contentContainerStyle={styles.content}><View style={styles.header}><Pressable onPress={() => router.back()}><ArrowLeft size={22} color={colors.text} /></Pressable><View><Text style={styles.title}>{isInProgress ? 'Errand in progress' : 'Errand assigned'}</Text><Text style={styles.meta}>Pharmacy run · 1.4 km away</Text></View></View>{errand.isLoading ? null : activeErrand ? <><MapPreview live /><Card style={styles.card}><View style={styles.row}><View style={styles.icon}><MapPin size={18} color={colors.primary} /></View><View style={styles.copy}><Text style={styles.heading}>{activeErrand.title}</Text><Text style={styles.meta}>Drop-off · {activeErrand.destination}</Text></View></View></Card>{isInProgress ? <Card style={styles.card}><Text style={styles.heading}>Enter requester’s 4-digit completion code</Text><Text style={styles.meta}>Ask Ama for the code once the handover is complete.</Text><TextInput value={code} onChangeText={(value) => setCode(value.replace(/[^0-9]/g, '').slice(0, 4))} keyboardType="number-pad" placeholder="4 8 2 9" placeholderTextColor={colors.secondaryText} style={styles.input} maxLength={4} /><PrimaryButton label={complete.isPending ? 'Completing…' : 'Confirm and complete'} onPress={() => complete.mutate()} disabled={code.length !== 4 || complete.isPending} icon={CheckCircle2} /></Card> : <PrimaryButton label={start.isPending ? 'Starting…' : 'Start errand'} onPress={() => start.mutate()} disabled={start.isPending} icon={CheckCircle2} />}</> : <Card style={styles.card}><Text style={styles.heading}>No assigned errand</Text><Text style={styles.meta}>This errand has not been assigned to you yet.</Text></Card>}</ScrollView>;
}

const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: colors.background }, content: { padding: spacing.page, paddingBottom: 36, gap: spacing.lg }, header: { paddingTop: 8, flexDirection: 'row', alignItems: 'center', gap: spacing.md }, title: { color: colors.text, fontFamily: fonts.bold, fontSize: 17 }, meta: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 11, lineHeight: 17 }, card: { gap: spacing.md }, row: { flexDirection: 'row', gap: spacing.md }, icon: { width: 40, height: 40, borderRadius: 14, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' }, copy: { flex: 1, gap: 4 }, heading: { color: colors.text, fontFamily: fonts.semiBold, fontSize: 14, lineHeight: 20 }, input: { height: 52, borderWidth: 1, borderColor: colors.border, borderRadius: 14, textAlign: 'center', letterSpacing: 14, color: colors.text, fontFamily: fonts.extraBold, fontSize: 20 } });
