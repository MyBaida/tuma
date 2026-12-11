import { useQuery } from '@tanstack/react-query';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ArrowDownLeft, ArrowUpRight, LockKeyhole, WalletCards } from 'lucide-react-native';
import { Card, ErrorState, Header, LoadingState, PrimaryButton, SectionTitle, StatusPill } from '@/components/ui';
import { mockApi } from '@/lib/api/mockApi';
import { colors, fonts, radii, shadow, spacing } from '@/theme/tokens';

export default function WalletScreen() {
  const wallet = useQuery({ queryKey: ['wallet'], queryFn: mockApi.getWallet });
  return <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}><Header title="Wallet" subtitle="Your Tuma balance and earnings" right={<WalletCards size={21} color={colors.primary} />} />{wallet.isLoading ? <LoadingState /> : wallet.isError ? <ErrorState /> : wallet.data ? <><View style={styles.balanceCard}><View style={styles.balanceTop}><View><Text style={styles.balanceLabel}>Available balance</Text><Text style={styles.balance}>GH₵ {wallet.data.balance.toFixed(2)}</Text></View><View style={styles.walletIcon}><WalletCards size={20} color={colors.card} /></View></View><View style={styles.escrow}><LockKeyhole size={14} color={colors.primary} /><Text style={styles.escrowText}>Pending held in escrow</Text><Text style={styles.escrowAmount}>GH₵ {wallet.data.escrow.toFixed(2)}</Text></View></View><PrimaryButton label="Withdraw to Mobile Money" onPress={() => undefined} icon={ArrowUpRight} variant="accent" /><SectionTitle>Recent transactions</SectionTitle><View style={styles.transactions}>{wallet.data.transactions.map((tx) => <Card key={tx.id} style={styles.transaction}><View style={[styles.transactionIcon, { backgroundColor: tx.type === 'credit' ? colors.tileMint : colors.tileAmber }]}>{tx.type === 'credit' ? <ArrowDownLeft size={17} color={colors.success} /> : <LockKeyhole size={17} color={colors.warning} />}</View><View style={styles.transactionCopy}><Text style={styles.transactionTitle}>{tx.title}</Text><Text style={styles.meta}>{tx.date}</Text></View><View style={styles.transactionValue}><Text style={[styles.amount, tx.type === 'credit' && styles.credit]}>{tx.type === 'credit' ? '+' : '-'}GH₵ {tx.amount.toFixed(2)}</Text><StatusPill label={tx.status === 'in_escrow' ? 'In escrow' : 'Completed'} tone={tx.status === 'in_escrow' ? 'warning' : 'success'} /></View></Card>)}</View></> : null}</ScrollView>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.page, paddingBottom: 32, gap: spacing.lg },
  balanceCard: { padding: spacing.lg, borderRadius: radii.hero, backgroundColor: colors.primary, ...shadow.hero },
  balanceTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  balanceLabel: { color: 'rgba(255,255,255,0.76)', fontFamily: fonts.medium, fontSize: 12 },
  balance: { color: colors.card, fontFamily: fonts.extraBold, fontSize: 28, marginTop: 8 },
  walletIcon: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center', borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.16)' },
  escrow: { marginTop: 24, paddingTop: 12, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.2)', flexDirection: 'row', alignItems: 'center', gap: 6 },
  escrowText: { flex: 1, color: 'rgba(255,255,255,0.76)', fontFamily: fonts.medium, fontSize: 11 },
  escrowAmount: { color: colors.card, fontFamily: fonts.semiBold, fontSize: 12 },
  transactions: { gap: spacing.md },
  transaction: { padding: spacing.md, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  transactionIcon: { width: 40, height: 40, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  transactionCopy: { flex: 1, minWidth: 0, gap: 3 },
  transactionTitle: { color: colors.text, fontFamily: fonts.semiBold, fontSize: 12 },
  transactionValue: { alignItems: 'flex-end', flexShrink: 1, gap: 5 },
  amount: { color: colors.text, fontFamily: fonts.bold, fontSize: 12 },
  credit: { color: colors.success },
  meta: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 11 },
});
