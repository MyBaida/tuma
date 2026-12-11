import { useQuery } from '@tanstack/react-query';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { CheckCircle2, Clock3, MapPin } from 'lucide-react-native';
import { ErrandCard } from '@/components/ErrandCard';
import { EmptyState, ErrorState, Header, LoadingState } from '@/components/ui';
import { mockApi } from '@/lib/api/mockApi';
import { useUiStore } from '@/lib/uiStore';
import { colors, fonts, spacing } from '@/theme/tokens';

export default function ActivityScreen() {
  const mode = useUiStore((state) => state.mode);
  const activity = useQuery({ queryKey: ['activity', mode], queryFn: mockApi.getActivity });
  const openErrand = (status: string) => {
    if (status !== 'assigned' && status !== 'in_progress') return;
    router.push(mode === 'help' ? '/helper-active' : '/track');
  };
  return <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}><Header title="Activity" subtitle="Keep track of every errand" />{activity.isLoading ? <LoadingState /> : activity.isError ? <ErrorState /> : activity.data?.errands.length ? <View style={styles.list}>{activity.data.errands.map((errand) => <Pressable key={errand.id} onPress={() => openErrand(errand.status)}><ErrandCard errand={errand} /></Pressable>)}</View> : <EmptyState title="No activity yet" message="Your completed and active errands will appear here." />}<View style={styles.summary}><View style={styles.summaryItem}><CheckCircle2 size={18} color={colors.success} /><Text style={styles.summaryText}>12 completed</Text></View><View style={styles.summaryItem}><Clock3 size={18} color={colors.accent} /><Text style={styles.summaryText}>1 in progress</Text></View><View style={styles.summaryItem}><MapPin size={18} color={colors.primary} /><Text style={styles.summaryText}>Accra, Ghana</Text></View></View></ScrollView>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.page, paddingBottom: 32 },
  list: { gap: spacing.md },
  summary: { marginTop: spacing.xl, padding: spacing.lg, borderRadius: 18, backgroundColor: colors.card, gap: spacing.md },
  summaryItem: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  summaryText: { color: colors.text, fontFamily: fonts.medium, fontSize: 12 },
});
