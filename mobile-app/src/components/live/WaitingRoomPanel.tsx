import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export type WaitingPerson = { userId: number; name: string };

/** For the trainer or admin: who is waiting to be let in. */
export function WaitingRoomPanel({
  waiting,
  busy,
  onDecide,
}: {
  waiting: WaitingPerson[] | undefined;
  busy: boolean;
  onDecide: (userId: number | 'all', decision: 'admit' | 'deny') => void;
}) {
  if (!waiting?.length) return null;
  return (
    <View style={styles.panel} accessibilityLabel="Waiting room" accessibilityLiveRegion="polite">
      <View style={styles.row}>
        <Text style={[styles.title, styles.grow]}>Waiting to join ({waiting.length})</Text>
        <TouchableOpacity style={styles.primary} disabled={busy} onPress={() => onDecide('all', 'admit')}>
          <Text style={styles.btnText}>Admit all</Text>
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.list}>
        {waiting.map((person) => (
          <View key={person.userId} style={styles.row}>
            <Text style={[styles.name, styles.grow]} numberOfLines={1}>
              {person.name}
            </Text>
            <TouchableOpacity
              style={styles.primary}
              disabled={busy}
              onPress={() => onDecide(person.userId, 'admit')}
              accessibilityLabel={`Admit ${person.name}`}
            >
              <Text style={styles.btnText}>Admit</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.ghost}
              disabled={busy}
              onPress={() => onDecide(person.userId, 'deny')}
              accessibilityLabel={`Deny ${person.name}`}
            >
              <Text style={styles.btnText}>Deny</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    position: 'absolute',
    top: 8,
    left: 8,
    right: 8,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
    backgroundColor: '#0f172a',
    zIndex: 10,
  },
  list: { maxHeight: 180 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 4 },
  grow: { flex: 1, minWidth: 0 },
  title: { color: '#f8fafc', fontWeight: '800' },
  name: { color: '#e2e8f0' },
  primary: { backgroundColor: '#1a237e', borderRadius: 8, paddingHorizontal: 14, paddingVertical: 10 },
  ghost: { borderWidth: 1, borderColor: '#475569', borderRadius: 8, paddingHorizontal: 14, paddingVertical: 10 },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 13 },
});
