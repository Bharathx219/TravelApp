import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { colors, typography } from '../../theme';
import { ArrowUp, ArrowDown, Plus, Utensils, Plane, Martini, Bus, Puzzle, Fuel, Bed, Ticket, ChevronDown } from 'lucide-react-native';

const ExpensesTab = ({ trip }: any) => {
  const [activeSub, setActiveSub] = useState<'Expenses'|'Group'|'Summary'>('Expenses');

  const renderGroup = () => (
    <View style={{marginTop: 16}}>
      {/* Borrow/Owe summary */}
      <View style={styles.summaryRow}>
        <View style={styles.summaryBox}>
          <View style={[styles.arrowBox, { backgroundColor: '#FFF3E0' }]}>
            <ArrowUp color={colors.primary} size={16} />
          </View>
          <View style={{marginLeft: 12}}>
            <Text style={styles.summaryBoxTitle}>You borrowed</Text>
            <Text style={styles.borrowText}>₹4,200</Text>
          </View>
        </View>
        <View style={styles.summaryBox}>
          <View style={[styles.arrowBox, { backgroundColor: '#E8F5E9' }]}>
            <ArrowDown color={colors.successText} size={16} />
          </View>
          <View style={{marginLeft: 12}}>
            <Text style={styles.summaryBoxTitle}>You owe</Text>
            <Text style={styles.oweText}>₹700</Text>
          </View>
        </View>
      </View>

      <Text style={styles.sectionTitle}>ALL FRIENDS</Text>
      
      {/* Friends List */}
      <View style={styles.friendsList}>
         {(trip?.friends || []).map((friend: any) => (
           <View key={friend.id} style={styles.friendRow}>
              <Image source={{uri: friend.avatar}} style={styles.friendAvatar} />
              <View style={styles.friendInfo}>
                 <Text style={styles.friendName}>{friend.name}</Text>
                 {friend.statusText && <Text style={styles.settledText}>{friend.statusText}</Text>}
              </View>
              <View style={styles.friendValues}>
                 {friend.lent ? (
                   <>
                     <Text style={[styles.statusText, {color: colors.successText}]}>Your lent</Text>
                     <Text style={[styles.amountText, {color: colors.successText}]}>₹{friend.lent}</Text>
                   </>
                 ) : (
                   <>
                     <Text style={[styles.statusText, {color: colors.dangerText}]}>Your borrowed</Text>
                     <Text style={[styles.amountText, {color: colors.dangerText}]}>₹{friend.borrowed}</Text>
                   </>
                 )}
              </View>
           </View>
         ))}
      </View>

      <TouchableOpacity style={styles.settleBtn}>
         <Text style={styles.settleBtnText}>Settle up</Text>
      </TouchableOpacity>
    </View>
  );

  const renderExpenses = () => (
    <View style={{marginTop: 16}}>
       <View style={styles.transactionsList}>
          {/* Item 1 */}
          <View style={styles.transactionRow}>
             <View style={[styles.iconCircle, { backgroundColor: '#FFF3E0' }]}><Utensils color="#FF9800" size={20}/></View>
             <View style={styles.transactInfo}>
               <Text style={styles.transactTitle}>Restaurant</Text>
               <Text style={styles.transactSub}>Shyam sundhar paid ₹4500</Text>
             </View>
             <View style={styles.transactValues}>
               <Text style={[styles.transactStatus, {color: colors.dangerText}]}>Your borrowed</Text>
               <Text style={[styles.transactAmt, {color: colors.dangerText}]}>₹1500</Text>
             </View>
          </View>
          {/* Item 2 */}
          <View style={styles.transactionRow}>
             <View style={[styles.iconCircle, { backgroundColor: '#E3F2FD' }]}><Plane color="#2196F3" size={20}/></View>
             <View style={styles.transactInfo}>
               <Text style={styles.transactTitle}>Flight tickets</Text>
               <Text style={styles.transactSub}>Kishore paid ₹1500</Text>
             </View>
             <View style={styles.transactValues}>
               <Text style={[styles.transactStatus, {color: colors.dangerText}]}>Your borrowed</Text>
               <Text style={[styles.transactAmt, {color: colors.dangerText}]}>₹500</Text>
             </View>
          </View>
          {/* Item 3 */}
          <View style={styles.transactionRow}>
             <View style={[styles.iconCircle, { backgroundColor: '#F3E5F5' }]}><Martini color="#9C27B0" size={20}/></View>
             <View style={styles.transactInfo}>
               <Text style={styles.transactTitle}>Cocktails night</Text>
               <Text style={styles.transactSub}>You paid ₹2000</Text>
             </View>
             <View style={styles.transactValues}>
               <Text style={[styles.transactStatus, {color: colors.successText}]}>Your lent</Text>
               <Text style={[styles.transactAmt, {color: colors.successText}]}>₹500</Text>
             </View>
          </View>
           {/* Item 4 */}
           <View style={styles.transactionRow}>
             <View style={[styles.iconCircle, { backgroundColor: '#E8EAF6' }]}><Bus color="#3F51B5" size={20}/></View>
             <View style={styles.transactInfo}>
               <Text style={styles.transactTitle}>Bus tickets</Text>
               <Text style={styles.transactSub}>Kishore paid ₹1500</Text>
             </View>
             <View style={styles.transactValues}>
               <Text style={[styles.transactStatus, {color: colors.dangerText}]}>Your borrowed</Text>
               <Text style={[styles.transactAmt, {color: colors.dangerText}]}>₹500</Text>
             </View>
          </View>
       </View>

       {/* Floating Action Button */}
       <TouchableOpacity style={styles.fabNew}>
          <Plus color={colors.white} size={20} />
          <Text style={styles.fabNewText}>Add new</Text>
       </TouchableOpacity>
    </View>
  );

  const renderSummary = () => (
    <View style={{marginTop: 16}}>
       <Text style={styles.sectionTitle}>TRIP BUDGET</Text>
      
       <View style={styles.budgetRow}>
         <View style={styles.budgetBoxSummary}>
           <Text style={styles.budgetTitle}>Total Budget</Text>
           <Text style={styles.budgetAmount}>₹30,000</Text>
         </View>
         <View style={[styles.budgetBoxSummary, { backgroundColor: colors.success, borderColor: colors.success }]}>
           <Text style={[styles.budgetTitle, { color: colors.successText }]}>Budget Spent</Text>
           <Text style={[styles.budgetAmount, { color: colors.successText }]}>₹10,000</Text>
         </View>
       </View>
       
       <Text style={styles.sectionTitleNorm}>Categories money spent</Text>
       <View style={styles.paidByRow}>
          <Text style={styles.paidByText}>Paid by</Text>
          <View style={styles.dropdownMini}>
             <Text style={styles.dropdownMiniText}>All</Text>
             <ChevronDown color={colors.iconGray} size={16} />
          </View>
       </View>

       <View style={styles.summaryGrid}>
          {[
            {label: 'Fuel', val: '1548', Icon: Fuel, bg: '#FFF3E0', color: '#FF9800'},
            {label: 'Food', val: '1691', Icon: Utensils, bg: '#F3E5F5', color: '#9C27B0'},
            {label: 'Stay', val: '1790', Icon: Bed, bg: '#E3F2FD', color: '#2196F3'},
            {label: 'Tickets', val: '1548', Icon: Ticket, bg: '#FFF3E0', color: '#FF9800'},
          ].map((item, i) => (
             <View key={i} style={styles.gridCard}>
                <View style={[styles.iconCircleGrid, { backgroundColor: item.bg }]}>
                  <item.Icon color={item.color} size={20} />
                </View>
                <Text style={styles.gridCardLabel}>{item.label}</Text>
                <Text style={styles.gridCardValue}>₹{item.val}</Text>
             </View>
          ))}
       </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Sub tabs: Expenses | Group | Summary */}
      <View style={styles.subTabsContainer}>
        <TouchableOpacity style={activeSub === 'Expenses' ? styles.subTabActive : styles.subTabInactive} onPress={() => setActiveSub('Expenses')}>
          <Text style={activeSub === 'Expenses' ? styles.subTabTextActive : styles.subTabTextInactive}>Expenses</Text>
        </TouchableOpacity>
        <TouchableOpacity style={activeSub === 'Group' ? styles.subTabActive : styles.subTabInactive} onPress={() => setActiveSub('Group')}>
          <Text style={activeSub === 'Group' ? styles.subTabTextActive : styles.subTabTextInactive}>Group</Text>
        </TouchableOpacity>
        <TouchableOpacity style={activeSub === 'Summary' ? styles.subTabActive : styles.subTabInactive} onPress={() => setActiveSub('Summary')}>
          <Text style={activeSub === 'Summary' ? styles.subTabTextActive : styles.subTabTextInactive}>Summary</Text>
        </TouchableOpacity>
      </View>

      {activeSub === 'Group' && renderGroup()}
      {activeSub === 'Expenses' && renderExpenses()}
      {activeSub === 'Summary' && renderSummary()}

    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingBottom: 150 },
  subTabsContainer: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 4,
    marginBottom: 8,
  },
  subTabActive: {
    flex: 1,
    backgroundColor: colors.primary,
    borderRadius: 6,
    paddingVertical: 8,
    alignItems: 'center',
  },
  subTabTextActive: {
    color: colors.white,
    fontFamily: typography.fontFamily.medium,
    fontSize: 14,
  },
  subTabInactive: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
  },
  subTabTextInactive: {
    color: colors.textSecondary,
    fontFamily: typography.fontFamily.medium,
    fontSize: 14,
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  summaryBox: {
    flex: 1, flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, borderColor: colors.border, padding: 16, borderRadius: 12, marginHorizontal: 4,
  },
  arrowBox: { width: 32, height: 32, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  summaryBoxTitle: { fontFamily: typography.fontFamily.semiBold, fontSize: 12, color: colors.text },
  borrowText: { fontFamily: typography.fontFamily.bold, fontSize: 16, color: colors.primary },
  oweText: { fontFamily: typography.fontFamily.bold, fontSize: 16, color: colors.successText },
  sectionTitle: { fontFamily: typography.fontFamily.bold, fontSize: 12, color: colors.textSecondary, letterSpacing: 1.5, marginBottom: 16, marginTop: 16 },
  sectionTitleNorm: { fontFamily: typography.fontFamily.regular, fontSize: 14, color: colors.textSecondary, marginBottom: 16 },
  friendsList: { marginBottom: 32 },
  friendRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  friendAvatar: { width: 40, height: 40, borderRadius: 20, marginRight: 16 },
  friendInfo: { flex: 1, justifyContent: 'center' },
  friendName: { fontFamily: typography.fontFamily.semiBold, fontSize: 14, color: colors.text },
  settledText: { fontFamily: typography.fontFamily.regular, fontSize: 10, color: '#9CA3AF', marginTop: 2 },
  friendValues: { alignItems: 'flex-end' },
  statusText: { fontFamily: typography.fontFamily.regular, fontSize: 10 },
  amountText: { fontFamily: typography.fontFamily.bold, fontSize: 14, marginTop: 2 },
  settleBtn: { backgroundColor: colors.primary, paddingVertical: 14, borderRadius: 12, alignItems: 'center', marginTop: 10, elevation: 4 },
  settleBtnText: { color: colors.white, fontFamily: typography.fontFamily.semiBold, fontSize: 14 },
  
  // Expenses specific
  transactionsList: { paddingBottom: 60 },
  transactionRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: colors.border },
  iconCircle: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  transactInfo: { flex: 1 },
  transactTitle: { fontFamily: typography.fontFamily.semiBold, fontSize: 14, color: colors.text },
  transactSub: { fontFamily: typography.fontFamily.regular, fontSize: 10, color: colors.textSecondary, marginTop: 4 },
  transactValues: { alignItems: 'flex-end' },
  transactStatus: { fontFamily: typography.fontFamily.regular, fontSize: 10 },
  transactAmt: { fontFamily: typography.fontFamily.bold, fontSize: 14, marginTop: 4 },
  fabNew: { position: 'absolute', bottom: -20, right: 0, backgroundColor: colors.primary, flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 14, borderRadius: 12, alignItems: 'center', elevation: 8 },
  fabNewText: { color: colors.white, fontFamily: typography.fontFamily.semiBold, fontSize: 14, marginLeft: 8 },

  // Summary specific
  budgetRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  budgetBoxSummary: { flex: 1, backgroundColor: '#FFF9F2', borderWidth: 1, borderColor: '#FFE0B2', borderRadius: 8, padding: 16, marginHorizontal: 4 },
  budgetTitle: { fontFamily: typography.fontFamily.semiBold, fontSize: 12, color: colors.text },
  budgetAmount: { fontFamily: typography.fontFamily.bold, fontSize: 18, color: colors.primary, marginTop: 4 },
  paidByRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  paidByText: { fontFamily: typography.fontFamily.semiBold, fontSize: 14, color: colors.text, marginRight: 12 },
  dropdownMini: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 },
  dropdownMiniText: { fontFamily: typography.fontFamily.medium, fontSize: 12, marginRight: 8 },
  summaryGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  gridCard: { width: '31%', backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginBottom: 12 },
  iconCircleGrid: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  gridCardLabel: { fontFamily: typography.fontFamily.regular, fontSize: 12, color: colors.textSecondary, marginBottom: 4 },
  gridCardValue: { fontFamily: typography.fontFamily.bold, fontSize: 14, color: colors.text }
});

export default ExpensesTab;
