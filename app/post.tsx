import { useState } from 'react';
import { router } from 'expo-router';
import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';
import { ArrowLeft, ChevronDown, MapPin, Minus, Plus } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, fonts, radii, spacing } from '@/theme/tokens';
import { mockApi } from '@/lib/api/mockApi';
import type { ServiceCategory } from '@/lib/api/types';
import { PrimaryButton, Card } from '@/components/ui';

const formSchema = z.object({ title: z.string().min(5), location: z.string().min(3), price: z.number().min(5) });
const categories: ServiceCategory[] = ['Pharmacy run', 'Pickup and deliver', 'Shop and deliver', 'Queue and paperwork', 'Helping hand', 'Something else'];

export default function PostErrandScreen() {
  const [category, setCategory] = useState<ServiceCategory>('Pharmacy run');
  const [title, setTitle] = useState('Pick up prescription at Ernest Chemist');
  const [location, setLocation] = useState('Ernest Chemist, Oxford Street');
  const [destination, setDestination] = useState('14 Ringway Link, Ringway Estates');
  const [price, setPrice] = useState(25);
  const [error, setError] = useState('');
  const createErrand = useMutation({ mutationFn: mockApi.createErrand, onSuccess: () => router.replace('/helpers') });
  const submit = () => { const parsed = formSchema.safeParse({ title, location, price }); if (!parsed.success) { setError('Add a short description, pickup point, and a price of at least GH₵ 5.'); return; } setError(''); createErrand.mutate({ category, title, location, destination, price, note: 'Please keep the receipt and send a photo when picked up.' }); };
  return <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}><View style={styles.header}><Pressable onPress={() => router.back()}><ArrowLeft size={22} color={colors.text} /></Pressable><Text style={styles.headerTitle}>New errand</Text><Pressable onPress={() => router.back()}><Text style={styles.cancel}>Cancel</Text></Pressable></View><Text style={styles.label}>What do you need?</Text><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>{categories.map((item) => <Pressable key={item} onPress={() => setCategory(item)} style={[styles.chip, category === item && styles.selectedChip]}><Text style={[styles.chipText, category === item && styles.selectedChipText]}>{item}</Text></Pressable>)}</ScrollView><Card style={styles.formCard}><Text style={styles.fieldLabel}>Errand details</Text><TextInput value={title} onChangeText={setTitle} placeholder="Describe what needs doing" placeholderTextColor={colors.secondaryText} style={styles.input} /><View style={styles.fieldRow}><MapPin size={17} color={colors.primary} /><TextInput value={location} onChangeText={setLocation} placeholder="Pickup location" placeholderTextColor={colors.secondaryText} style={styles.inlineInput} /></View><View style={styles.fieldRow}><MapPin size={17} color={colors.accent} /><TextInput value={destination} onChangeText={setDestination} placeholder="Drop-off location" placeholderTextColor={colors.secondaryText} style={styles.inlineInput} /></View></Card><Text style={styles.label}>Your offer</Text><Card style={styles.priceCard}><View><Text style={styles.priceLabel}>What will you pay?</Text><Text style={styles.meta}>Helpers can accept or send one counter-offer.</Text></View><View style={styles.stepper}><Pressable onPress={() => setPrice(Math.max(5, price - 5))} style={styles.stepButton}><Minus size={16} color={colors.primary} /></Pressable><Text style={styles.price}>GH₵ {price}</Text><Pressable onPress={() => setPrice(price + 5)} style={styles.stepButton}><Plus size={16} color={colors.primary} /></Pressable></View></Card>{error ? <Text style={styles.error}>{error}</Text> : null}<PrimaryButton label={createErrand.isPending ? 'Posting…' : 'Post an errand'} onPress={submit} disabled={createErrand.isPending} icon={ChevronDown} variant="primary" /><Text style={styles.helperText}>Payment is held securely in escrow until your errand is complete.</Text></ScrollView>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.page, paddingBottom: 36, gap: spacing.lg },
  header: { paddingTop: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerTitle: { color: colors.text, fontFamily: fonts.bold, fontSize: 17 },
  cancel: { color: colors.secondaryText, fontFamily: fonts.medium, fontSize: 11 },
  label: { color: colors.text, fontFamily: fonts.bold, fontSize: 17, marginTop: 4 },
  categoryRow: { gap: spacing.sm },
  chip: { paddingHorizontal: 13, paddingVertical: 9, borderRadius: radii.pill, backgroundColor: colors.card },
  selectedChip: { backgroundColor: colors.primary },
  chipText: { color: colors.secondaryText, fontFamily: fonts.semiBold, fontSize: 11 },
  selectedChipText: { color: colors.card },
  formCard: { gap: spacing.md },
  fieldLabel: { color: colors.text, fontFamily: fonts.semiBold, fontSize: 13 },
  input: { minHeight: 50, paddingHorizontal: 14, borderWidth: 1, borderColor: colors.border, borderRadius: radii.input, color: colors.text, fontFamily: fonts.regular, fontSize: 13 },
  fieldRow: { minHeight: 48, paddingHorizontal: 13, borderWidth: 1, borderColor: colors.border, borderRadius: radii.input, flexDirection: 'row', alignItems: 'center', gap: 9 },
  inlineInput: { flex: 1, color: colors.text, fontFamily: fonts.regular, fontSize: 12 },
  priceCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: spacing.md },
  priceLabel: { color: colors.text, fontFamily: fonts.semiBold, fontSize: 13, marginBottom: 3 },
  meta: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 11, lineHeight: 16 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  stepButton: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  price: { color: colors.primary, fontFamily: fonts.extraBold, fontSize: 18 },
  error: { color: colors.error, fontFamily: fonts.medium, fontSize: 11, lineHeight: 16 },
  helperText: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 11, lineHeight: 16, textAlign: 'center', paddingHorizontal: 20 },
});
