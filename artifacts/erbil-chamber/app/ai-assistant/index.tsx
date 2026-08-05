import React, { useRef, useState } from 'react';
import {
  FlatList, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@/components/Icon';
import { useRouter } from 'expo-router';
import type { Business, EventItem, Investment } from '@/data/mockData';
import { useChamberBusinesses, useChamberEvents, useChamberInvestments } from '@/lib/chamber-api';
import * as Haptics from 'expo-haptics';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  results?: SearchResult[];
  timestamp: Date;
}

interface SearchResult {
  type: 'business' | 'event' | 'news' | 'investment';
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
}

const SUGGESTED_QUERIES = [
  'Find steel factories in Erbil',
  'Show medical companies',
  'Technology companies',
  'Logistics and transport',
  'Upcoming trade fairs',
  'Investment opportunities',
];

function smartSearch(
  query: string,
  businesses: Business[],
  events: EventItem[],
  investments: Investment[],
): { answer: string; results: SearchResult[] } {
  const q = query.toLowerCase();
  const results: SearchResult[] = [];

  // Search businesses
  const matchedBusinesses = businesses.filter(
    (b) =>
      b.name.toLowerCase().includes(q) ||
      b.category.toLowerCase().includes(q) ||
      b.subcategory.toLowerCase().includes(q) ||
      b.products.some((p) => p.toLowerCase().includes(q)) ||
      b.services.some((s) => s.toLowerCase().includes(q)) ||
      b.description.toLowerCase().includes(q)
  );

  matchedBusinesses.slice(0, 4).forEach((b) => {
    results.push({
      type: 'business',
      id: b.id,
      title: b.name,
      subtitle: `${b.category} · ${b.employees} staff · ⭐ ${b.rating}`,
      icon: 'business-outline',
      color: b.colorAccent,
    });
  });

  // Search events
  if (q.includes('event') || q.includes('conference') || q.includes('fair') || q.includes('workshop') || q.includes('exhibition')) {
    events.slice(0, 2).forEach((e) => {
      results.push({
        type: 'event',
        id: e.id,
        title: e.title,
        subtitle: `${e.date} · ${e.location.split(',')[0]}`,
        icon: 'calendar-outline',
        color: '#3B82F6',
      });
    });
  }

  // Search investments
  if (q.includes('invest') || q.includes('land') || q.includes('factory') || q.includes('tender') || q.includes('opportunity')) {
    investments.slice(0, 2).forEach((i) => {
      results.push({
        type: 'investment',
        id: i.id,
        title: i.title,
        subtitle: `${i.type} · ${i.value} · ${i.location}`,
        icon: 'briefcase-outline',
        color: '#C9A227',
      });
    });
  }

  // Build natural language answer
  let answer = '';
  if (results.length === 0) {
    answer = `I searched the Erbil Chamber database for "${query}" but couldn't find specific matches. Try searching for a business category like "Industry", "Medical", "Technology", or a specific company name.`;
  } else if (matchedBusinesses.length > 0) {
    answer = `I found ${matchedBusinesses.length} ${matchedBusinesses.length === 1 ? 'business' : 'businesses'} matching "${query}" in the Erbil Chamber directory${matchedBusinesses.length > 4 ? ` — showing top 4 results` : ''}.`;
    if (matchedBusinesses[0].isPremium) {
      answer += ` ${matchedBusinesses[0].name} is a verified Premium member with ${matchedBusinesses[0].yearsExperience} years of experience.`;
    }
  } else {
    answer = `Here are relevant results from the Chamber database for "${query}".`;
  }

  return { answer, results };
}

function MessageBubble({ message }: { message: Message }) {
  const colors = useColors();
  const router = useRouter();
  const isUser = message.role === 'user';

  return (
    <View style={[styles.messagePair, isUser && styles.userPair]}>
      {!isUser && (
        <View style={[styles.aiAvatar, { backgroundColor: colors.primary }]}>
          <Ionicons name="sparkles" size={14} color={colors.gold} />
        </View>
      )}
      <View style={[styles.bubble, isUser
        ? [styles.userBubble, { backgroundColor: colors.primary }]
        : [styles.aiBubble, { backgroundColor: colors.card, borderColor: colors.border }]
      ]}>
        <Text style={[styles.bubbleText, { color: isUser ? '#fff' : colors.foreground }]}>
          {message.text}
        </Text>
        {message.results && message.results.length > 0 && (
          <View style={styles.resultsContainer}>
            {message.results.map((result) => (
              <TouchableOpacity
                key={result.id}
                style={[styles.resultCard, { backgroundColor: colors.background, borderColor: colors.border }]}
                onPress={() => {
                  if (result.type === 'business') router.push(`/company/${result.id}` as any);
                }}
              >
                <View style={[styles.resultIcon, { backgroundColor: result.color + '20' }]}>
                  <Ionicons name={result.icon as any} size={16} color={result.color} />
                </View>
                <View style={styles.resultInfo}>
                  <Text style={[styles.resultTitle, { color: colors.foreground }]} numberOfLines={1}>
                    {result.title}
                  </Text>
                  <Text style={[styles.resultSub, { color: colors.mutedForeground }]} numberOfLines={1}>
                    {result.subtitle}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={14} color={colors.mutedForeground} />
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>
    </View>
  );
}

export default function AIAssistantScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const bottomPad = Platform.OS === 'web' ? 34 : insets.bottom;
  const router = useRouter();
  const flatListRef = useRef<FlatList>(null);
  const { data: businesses = [] } = useChamberBusinesses();
  const { data: events = [] } = useChamberEvents();
  const { data: investments = [] } = useChamberInvestments();
  const [query, setQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'assistant',
      text: 'Hello! I\'m the Erbil Chamber AI Assistant. I can help you find businesses, trade opportunities, events, and investments across Kurdistan Region. What are you looking for?',
      timestamp: new Date(),
    },
  ]);

  const sendMessage = (text?: string) => {
    const msgText = text || query.trim();
    if (!msgText) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setQuery('');

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: msgText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const { answer, results } = smartSearch(msgText, businesses, events, investments);
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: answer,
        results,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 800 + Math.random() * 600);
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 10, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={colors.foreground} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <View style={[styles.aiIcon, { backgroundColor: colors.primary }]}>
            <Ionicons name="sparkles" size={16} color={colors.gold} />
          </View>
          <View>
            <Text style={[styles.headerTitle, { color: colors.foreground }]}>AI Business Assistant</Text>
            <Text style={[styles.headerStatus, { color: colors.green }]}>Online · Powered by Chamber Data</Text>
          </View>
        </View>
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MessageBubble message={item} />}
        contentContainerStyle={[styles.messagesList, { paddingBottom: 16 }]}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        ListFooterComponent={
          isTyping ? (
            <View style={styles.typingRow}>
              <View style={[styles.aiAvatar, { backgroundColor: colors.primary }]}>
                <Ionicons name="sparkles" size={14} color={colors.gold} />
              </View>
              <View style={[styles.typingBubble, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <Text style={[styles.typingDots, { color: colors.mutedForeground }]}>Searching...</Text>
              </View>
            </View>
          ) : null
        }
      />

      {/* Suggested Queries */}
      {messages.length <= 1 && (
        <View style={styles.suggestionsWrapper}>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={SUGGESTED_QUERIES}
            keyExtractor={(item) => item}
            contentContainerStyle={styles.suggestions}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => sendMessage(item)}
                style={[styles.suggestionChip, { backgroundColor: colors.secondary, borderColor: colors.border }]}
              >
                <Text style={[styles.suggestionText, { color: colors.primary }]}>{item}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}

      {/* Input */}
      <View style={[styles.inputWrapper, { paddingBottom: bottomPad + 10, backgroundColor: colors.background, borderTopColor: colors.border }]}>
        <View style={[styles.inputRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Ask about businesses, investments..."
            placeholderTextColor={colors.mutedForeground}
            style={[styles.input, { color: colors.foreground, fontFamily: 'Inter_400Regular' }]}
            onSubmitEditing={() => sendMessage()}
            returnKeyType="send"
            multiline={false}
          />
          <TouchableOpacity
            style={[styles.sendBtn, { backgroundColor: query.trim() ? colors.primary : colors.secondary }]}
            onPress={() => sendMessage()}
            disabled={!query.trim()}
          >
            <Ionicons name="send" size={16} color={query.trim() ? '#fff' : colors.mutedForeground} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  headerCenter: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  aiIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { fontSize: 16, fontFamily: 'Inter_700Bold' },
  headerStatus: { fontSize: 11, fontFamily: 'Inter_400Regular', marginTop: 1 },
  messagesList: { paddingHorizontal: 16, paddingTop: 12 },
  messagePair: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
    marginBottom: 12,
  },
  userPair: { flexDirection: 'row-reverse' },
  aiAvatar: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginBottom: 2,
  },
  bubble: {
    maxWidth: '80%',
    borderRadius: 16,
    padding: 12,
    gap: 10,
  },
  userBubble: {
    borderBottomRightRadius: 4,
  },
  aiBubble: {
    borderBottomLeftRadius: 4,
    borderWidth: 1,
  },
  bubbleText: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    lineHeight: 20,
  },
  resultsContainer: { gap: 8, marginTop: 4 },
  resultCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  resultIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultInfo: { flex: 1 },
  resultTitle: { fontSize: 13, fontFamily: 'Inter_600SemiBold' },
  resultSub: { fontSize: 11, fontFamily: 'Inter_400Regular', marginTop: 1 },
  typingRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  typingBubble: {
    padding: 12,
    borderRadius: 16,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
  },
  typingDots: { fontSize: 13, fontFamily: 'Inter_400Regular' },
  suggestionsWrapper: { marginBottom: 8 },
  suggestions: {
    paddingHorizontal: 16,
    gap: 8,
  },
  suggestionChip: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 1,
  },
  suggestionText: { fontSize: 13, fontFamily: 'Inter_500Medium' },
  inputWrapper: {
    paddingHorizontal: 16,
    paddingTop: 10,
    borderTopWidth: 1,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
    maxHeight: 80,
  },
  sendBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
