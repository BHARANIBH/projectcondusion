import React, { useState, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet,
  ActivityIndicator, RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { COLORS } from '../../../config';
import { partnerOrderAPI } from '../../services/api';

const FILTERS = ['All', 'Pending', 'Processing', 'Delivered', 'Cancelled'];

const STATUS_COLOR = {
  pending:          COLORS.secondary,
  confirmed:        COLORS.primary,
  processing:       '#ff9800',
  out_for_delivery: '#2196f3',
  delivered:        COLORS.success,
  cancelled:        COLORS.danger,
};

export default function OrdersScreen({ navigation }) {
  const [orders, setOrders]       = useState([]);
  const [filter, setFilter]       = useState('All');
  const [loading, setLoading]     = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchOrders = useCallback(async () => {
    try {
      const res = await partnerOrderAPI.getOrders();
      setOrders(res.orders || res || []);
    } catch {}
    setLoading(false);
    setRefreshing(false);
  }, []);

  useFocusEffect(useCallback(() => { fetchOrders(); }, [fetchOrders]));

  const filtered = filter === 'All'
    ? orders
    : orders.filter(o => o.orderStatus?.toLowerCase().includes(filter.toLowerCase()));

  const renderOrder = ({ item }) => {
    const color = STATUS_COLOR[item.orderStatus] || COLORS.textLight;
    const date  = item.createdAt ? new Date(item.createdAt).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.orderId}>#{String(item._id).slice(-6).toUpperCase()}</Text>
          <View style={[styles.badge, { backgroundColor: color }]}>
            <Text style={styles.badgeText}>{item.orderStatus?.replace(/_/g, ' ')}</Text>
          </View>
        </View>
        {(item.items || []).map((i, idx) => (
          <Text key={idx} style={styles.itemLine}>{i.name} × {i.qty}</Text>
        ))}
        <View style={styles.cardFooter}>
          <Text style={styles.date}>{date}</Text>
          <Text style={styles.total}>₹{item.total}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>All Orders</Text>
      </View>

      <FlatList
        horizontal
        data={FILTERS}
        keyExtractor={f => f}
        showsHorizontalScrollIndicator={false}
        style={styles.filterList}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.filterChip, filter === item && styles.filterChipActive]}
            onPress={() => setFilter(item)}
          >
            <Text style={[styles.filterText, filter === item && styles.filterTextActive]}>{item}</Text>
          </TouchableOpacity>
        )}
      />

      {loading ? (
        <ActivityIndicator size="large" color={COLORS.primary} style={{ flex: 1 }} />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={item => String(item._id)}
          renderItem={renderOrder}
          contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12, paddingBottom: 30 }}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchOrders(); }} colors={[COLORS.primary]} />}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={{ fontSize: 48 }}>📋</Text>
              <Text style={styles.emptyText}>No orders found</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:            { flex: 1, backgroundColor: COLORS.background },
  header:          { paddingHorizontal: 16, paddingVertical: 14, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: COLORS.border },
  headerTitle:     { fontSize: 20, fontWeight: '800', color: COLORS.text },
  filterList:      { maxHeight: 52, paddingVertical: 8, backgroundColor: '#fff' },
  filterChip:      { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 16, borderWidth: 1.5, borderColor: COLORS.border, marginRight: 8 },
  filterChipActive:{ backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  filterText:      { fontSize: 13, color: COLORS.text, fontWeight: '600' },
  filterTextActive:{ color: '#fff' },
  card:            { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, elevation: 2 },
  cardHeader:      { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  orderId:         { fontSize: 14, fontWeight: '800', color: COLORS.text },
  badge:           { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 },
  badgeText:       { fontSize: 11, color: '#fff', fontWeight: '700', textTransform: 'capitalize' },
  itemLine:        { fontSize: 13, color: COLORS.textLight, marginBottom: 2 },
  cardFooter:      { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8, paddingTop: 8, borderTopWidth: 1, borderTopColor: COLORS.border },
  date:            { fontSize: 12, color: COLORS.textMuted },
  total:           { fontSize: 15, fontWeight: '800', color: COLORS.primary },
  empty:           { alignItems: 'center', paddingTop: 60 },
  emptyText:       { fontSize: 16, color: COLORS.textLight, marginTop: 12 },
});
