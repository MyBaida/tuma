import { useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';
import { Bell, BriefcaseBusiness, ChevronRight, FileText, HandHelping, MapPin, Package, Pill, ShoppingBag, Sparkles } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Switch, Text, useWindowDimensions, View } from 'react-native';
import { Avatar, Card, ErrorState, LoadingState, PrimaryButton, SectionTitle, StatusPill } from '@/components/ui';
import { ModeToggle } from '@/components/ModeToggle';
import { ErrandCard } from '@/components/ErrandCard';
import { mockApi } from '@/lib/api/mockApi';
import { useUiStore } from '@/lib/uiStore';
import { colors, fonts, radii, shadow, spacing } from '@/theme/tokens';
import type { ServiceCategory } from '@/lib/api/types';

const services: { name: ServiceCategory; icon: typeof FileText; color: string }[] = [
  { name: 'Queue and paperwork', icon: FileText, color: colors.tileViolet },
  { name: 'Pickup and deliver', icon: Package, color: colors.tileSky },
  { name: 'Shop and deliver', icon: ShoppingBag, color: colors.tileAmber },
  { name: 'Pharmacy run', icon: Pill, color: colors.tileRose },
  { name: 'Helping hand', icon: HandHelping, color: colors.tileMint },
  { name: 'Something else', icon: Sparkles, color: colors.tilePeach },
];

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const mode = useUiStore((state) => state.mode);
  const isOnline = useUiStore((state) => state.isOnline);
  const setMode = useUiStore((state) => state.setMode);
  const setOnline = useUiStore((state) => state.setOnline);
  const home = useQuery({ queryKey: ['home', mode], queryFn: () => mockApi.getHomeData(mode) });

  return <View style={styles.screen}><ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
    <View style={styles.topBar}><View style={styles.greeting}><Avatar initials="AM" size={40} /><View style={styles.greetingCopy}><Text style={styles.location}>Osu, Accra</Text><Text style={styles.greetingText} numberOfLines={1}>{width < 360 ? 'Hi, Ama' : 'Good afternoon, Ama'}</Text></View></View><ModeToggle mode={mode} onChange={setMode} /></View>
    {mode === 'request' ? <RequestHome onPost={() => router.push('/post')} activeErrand={home.data?.activeErrand} isLoading={home.isLoading} isError={home.isError} compact={width < 360} /> : <HelpHome isOnline={isOnline} onOnlineChange={setOnline} errands={home.data?.nearbyErrands ?? []} isLoading={home.isLoading} isError={home.isError} />}
  </ScrollView></View>;
}

function RequestHome({ onPost, activeErrand, isLoading, isError, compact }: { onPost: () => void; activeErrand?: Awaited<ReturnType<typeof mockApi.getHomeData>>['activeErrand']; isLoading: boolean; isError: boolean; compact: boolean }) {
  return <View style={styles.stack}><View style={styles.hero}><View style={styles.heroOrbOne} /><View style={styles.heroOrbTwo} /><Text style={styles.heroTitle}>What do you{`\n`}need done?</Text><PrimaryButton label="Post an errand" onPress={onPost} icon={ChevronRight} variant="accent" /></View><SectionTitle>Services</SectionTitle><View style={styles.serviceGrid}>{services.map(({ name, icon: Icon, color }) => <Pressable key={name} onPress={onPost} style={({ pressed }) => [styles.serviceCard, compact && styles.compactServiceCard, pressed && styles.pressed]}><View style={[styles.serviceIcon, { backgroundColor: color }]}><Icon size={20} color={colors.primary} /></View><Text style={styles.serviceLabel}>{name}</Text></Pressable>)}</View><SectionTitle action={<Text style={styles.seeAll}>See all</Text>}>Your active errand</SectionTitle>{isLoading ? <LoadingState /> : isError ? <ErrorState /> : activeErrand ? <Pressable onPress={() => router.push('/track')}><Card style={styles.activeCard}><View style={styles.activeIcon}><Pill size={20} color={colors.error} /></View><View style={styles.activeCopy}><StatusPill label={activeErrand.status === 'in_progress' ? 'In progress' : 'Assigned'} tone="warning" /><Text style={styles.activeTitle}>{activeErrand.title}</Text><Text style={styles.meta}>{activeErrand.helper} {activeErrand.status === 'in_progress' ? 'is on the way' : 'has accepted'}</Text></View><PrimaryButton label="Track" onPress={() => router.push('/track')} variant="soft" icon={MapPin} /></Card></Pressable> : <Card><Text style={styles.meta}>You have no active errands yet.</Text></Card>}</View>;
}

function HelpHome({ isOnline, onOnlineChange, errands, isLoading, isError }: { isOnline: boolean; onOnlineChange: (value: boolean) => void; errands: Awaited<ReturnType<typeof mockApi.getHomeData>>['nearbyErrands']; isLoading: boolean; isError: boolean }) {
  return <View style={styles.stack}><Card style={styles.onlineCard}><View style={styles.onlineCopy}><View style={styles.onlineTitleRow}><View style={styles.greenDot} /><Text style={styles.onlineTitle}>{isOnline ? 'You’re online' : 'You’re offline'}</Text></View><Text style={styles.meta}>{isOnline ? 'You’ll see errands near you' : 'Go online to see nearby errands'}</Text></View><Switch value={isOnline} onValueChange={onOnlineChange} trackColor={{ false: colors.border, true: colors.primary }} thumbColor={colors.card} /></Card><View style={styles.helpHero}><View style={styles.helpIcon}><BriefcaseBusiness size={23} color={colors.primary} /></View><View style={{ flex: 1 }}><Text style={styles.helpTitle}>Earn by helping nearby</Text><Text style={styles.meta}>Choose errands that fit your route and schedule.</Text></View><Bell size={20} color={colors.primary} /></View><SectionTitle action={<Text style={styles.seeAll}>Filter</Text>}>Nearby errands</SectionTitle>{!isOnline ? <Card style={styles.offline}><Text style={styles.onlineTitle}>You’re currently offline</Text><Text style={styles.meta}>Turn on your availability to discover errands in Accra.</Text></Card> : isLoading ? <LoadingState /> : isError ? <ErrorState /> : errands.length ? <View style={styles.errandList}>{errands.map((errand) => <ErrandCard key={errand.id} errand={errand} showAction onPress={() => router.push('/offer')} />)}</View> : <Card><Text style={styles.meta}>No nearby errands right now.</Text></Card>}</View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.page, paddingBottom: 28 },
  topBar: { paddingTop: 12, paddingBottom: spacing.lg, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
  greeting: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  greetingCopy: { flex: 1, minWidth: 0 },
  location: { color: colors.secondaryText, fontFamily: fonts.medium, fontSize: 11, lineHeight: 16 },
  greetingText: { color: colors.text, fontFamily: fonts.semiBold, fontSize: 14, lineHeight: 20 },
  stack: { gap: spacing.lg },
  hero: { minHeight: 174, padding: spacing.xl, borderRadius: radii.hero, backgroundColor: colors.primary, overflow: 'hidden', justifyContent: 'space-between', ...shadow.hero },
  heroOrbOne: { position: 'absolute', width: 132, height: 132, borderRadius: 66, top: -40, right: -22, backgroundColor: 'rgba(255,255,255,0.12)' },
  heroOrbTwo: { position: 'absolute', width: 90, height: 90, borderRadius: 45, bottom: -32, right: 28, backgroundColor: 'rgba(255,176,32,0.25)' },
  heroTitle: { color: colors.card, fontFamily: fonts.bold, fontSize: 24, lineHeight: 30 },
  serviceGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  serviceCard: { width: '31.5%', minHeight: 108, padding: spacing.md, borderRadius: radii.card, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center', gap: spacing.sm, ...shadow.card },
  compactServiceCard: { width: '48%' },
  serviceIcon: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  serviceLabel: { color: colors.text, fontFamily: fonts.semiBold, fontSize: 10, lineHeight: 14, textAlign: 'center' },
  activeCard: { padding: spacing.md, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  activeIcon: { width: 42, height: 42, borderRadius: 14, backgroundColor: colors.tileRose, alignItems: 'center', justifyContent: 'center' },
  activeCopy: { flex: 1, minWidth: 0, gap: 4 },
  activeTitle: { color: colors.text, fontFamily: fonts.semiBold, fontSize: 13 },
  meta: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 11, lineHeight: 17 },
  seeAll: { color: colors.primary, fontFamily: fonts.semiBold, fontSize: 12 },
  pressed: { opacity: 0.82, transform: [{ scale: 0.98 }] },
  onlineCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  onlineCopy: { gap: 5 },
  onlineTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  greenDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.success },
  onlineTitle: { color: colors.text, fontFamily: fonts.semiBold, fontSize: 15 },
  helpHero: { padding: spacing.lg, borderRadius: radii.card, backgroundColor: colors.primarySoft, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  helpIcon: { width: 44, height: 44, borderRadius: 14, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' },
  helpTitle: { color: colors.text, fontFamily: fonts.semiBold, fontSize: 14, marginBottom: 4 },
  errandList: { gap: spacing.md },
  offline: { alignItems: 'center', gap: spacing.sm },
});
