import { useMutation, useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';
import { ArrowLeft, Check, MessageCircle, ShieldCheck, Star } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Avatar, Card, ErrorState, LoadingState, PrimaryButton, StatusPill } from '@/components/ui';
import { mockApi } from '@/lib/api/mockApi';
import { colors, fonts, spacing } from '@/theme/tokens';

export default function HelpersScreen() {
  const offers = useQuery({ queryKey: ['offers'], queryFn: () => mockApi.getOffers('errand-active') });
  const choose = useMutation({ mutationFn: (offerId: string) => mockApi.chooseOffer('errand-active', offerId), onSuccess: () => router.replace('/track') });
  return <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}><View style={styles.header}><Pressable onPress={() => router.back()}><ArrowLeft size={22} color={colors.text} /></Pressable><View><Text style={styles.headerTitle}>3 helpers offered</Text><Text style={styles.headerMeta}>Pharmacy run · Ernest Chemist</Text></View><View style={styles.headerSpacer} /></View><Card style={styles.errandSummary}><StatusPill label="Pharmacy run" tone="violet" /><Text style={styles.errandTitle}>Pick up prescription at Ernest Chemist</Text><Text style={styles.meta}>Collect prescription and drop off at 14 Ringway Link.</Text><View style={styles.summaryPrice}><Text style={styles.meta}>Your offer</Text><Text style={styles.price}>GH₵ 25</Text></View></Card><Text style={styles.sectionTitle}>Choose a trusted helper</Text>{offers.isLoading ? <LoadingState /> : offers.isError ? <ErrorState /> : <View style={styles.list}>{offers.data?.map((offer) => <Card key={offer.id} style={styles.offerCard}><View style={styles.offerTop}><Avatar initials={offer.initials} size={42} color={offer.counterOffer ? colors.tileAmber : colors.primarySoft} /><View style={styles.offerCopy}><View style={styles.nameRow}><Text style={styles.name}>{offer.helper}</Text>{offer.verified ? <ShieldCheck size={14} color={colors.success} /> : null}</View><View style={styles.rating}><Star size={13} color={colors.accent} fill={colors.accent} /><Text style={styles.meta}>{offer.rating} · {offer.completed} errands · {offer.distance}</Text></View></View><Text style={styles.offerPrice}>GH₵ {offer.price}</Text></View><View style={styles.offerBottom}><StatusPill label={offer.counterOffer ? 'Counter offer' : 'Accepted your price'} tone={offer.counterOffer ? 'warning' : 'success'} /><View style={styles.actions}><Pressable style={styles.message}><MessageCircle size={15} color={colors.primary} /><Text style={styles.messageText}>Message</Text></Pressable><PrimaryButton label="Choose" onPress={() => choose.mutate(offer.id)} disabled={choose.isPending} icon={Check} variant="soft" /></View></View></Card>)}</View>}<Text style={styles.note}>Your payment is held securely until the errand is confirmed complete.</Text></ScrollView>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.page, paddingBottom: 36, gap: spacing.lg },
  header: { paddingTop: 8, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  headerTitle: { color: colors.text, fontFamily: fonts.bold, fontSize: 16 },
  headerMeta: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 10, marginTop: 3 },
  headerSpacer: { flex: 1 },
  errandSummary: { gap: 8 },
  errandTitle: { color: colors.text, fontFamily: fonts.semiBold, fontSize: 14, lineHeight: 20 },
  meta: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 11, lineHeight: 17 },
  summaryPrice: { paddingTop: 10, marginTop: 4, borderTopWidth: 1, borderTopColor: colors.border, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { color: colors.text, fontFamily: fonts.bold, fontSize: 16 },
  sectionTitle: { color: colors.text, fontFamily: fonts.bold, fontSize: 18 },
  list: { gap: spacing.md },
  offerCard: { padding: spacing.md, gap: spacing.md },
  offerTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  offerCopy: { flex: 1, minWidth: 0, gap: 5 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  name: { color: colors.text, fontFamily: fonts.semiBold, fontSize: 13 },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  offerPrice: { color: colors.text, fontFamily: fonts.bold, fontSize: 14 },
  offerBottom: { paddingTop: spacing.md, borderTopWidth: 1, borderTopColor: colors.border, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: spacing.md },
  actions: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: spacing.sm },
  message: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 4 },
  messageText: { color: colors.primary, fontFamily: fonts.semiBold, fontSize: 11 },
  note: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 11, textAlign: 'center', paddingHorizontal: 20 },
});
