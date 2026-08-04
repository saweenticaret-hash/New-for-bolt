import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Language = 'en' | 'ar' | 'ku';
export type UserRole = 'guest' | 'member' | 'premium' | 'admin';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  isRTL: boolean;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  userRole: UserRole;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    home: 'Home',
    directory: 'Directory',
    market: 'Market',
    events: 'Events',
    more: 'More',
    search: 'Search businesses...',
    goodMorning: 'Good Morning',
    goodAfternoon: 'Good Afternoon',
    goodEvening: 'Good Evening',
    seeAll: 'See All',
    marketPrices: 'Market Prices',
    news: 'News & Announcements',
    upcomingEvents: 'Upcoming Events',
    opportunities: 'Opportunities',
    categories: 'Categories',
    all: 'All',
    register: 'Register',
    share: 'Share',
    save: 'Save',
    contact: 'Contact',
    viewProfile: 'View Profile',
    sendInquiry: 'Send Inquiry',
    membership: 'My Membership',
    aiAssistant: 'AI Assistant',
    investments: 'Investments',
    requests: 'Business Requests',
    documents: 'Documents',
    emergency: 'Emergency',
  },
  ar: {
    home: 'الرئيسية',
    directory: 'الدليل',
    market: 'السوق',
    events: 'الفعاليات',
    more: 'المزيد',
    search: 'البحث عن الأعمال...',
    goodMorning: 'صباح الخير',
    goodAfternoon: 'مساء الخير',
    goodEvening: 'مساء الخير',
    seeAll: 'عرض الكل',
    marketPrices: 'أسعار السوق',
    news: 'الأخبار والإعلانات',
    upcomingEvents: 'الفعاليات القادمة',
    opportunities: 'الفرص',
    categories: 'الفئات',
    all: 'الكل',
    register: 'التسجيل',
    share: 'مشاركة',
    save: 'حفظ',
    contact: 'تواصل',
    viewProfile: 'عرض الملف',
    sendInquiry: 'إرسال استفسار',
    membership: 'عضويتي',
    aiAssistant: 'المساعد الذكي',
    investments: 'الاستثمارات',
    requests: 'طلبات الأعمال',
    documents: 'المستندات',
    emergency: 'الطوارئ',
  },
  ku: {
    home: 'ماڵەوە',
    directory: 'ڕاهێنان',
    market: 'بازار',
    events: 'ئیتاماگەل',
    more: 'زیاتر',
    search: 'گەڕان بۆ بازرگانی...',
    goodMorning: 'بەیانی باش',
    goodAfternoon: 'نیوەرۆ باش',
    goodEvening: 'ئێوارە باش',
    seeAll: 'هەموو ببینە',
    marketPrices: 'نرخەکانی بازار',
    news: 'هەواڵ و ڕاگەیاندن',
    upcomingEvents: 'ئیتاماگەلی داهاتوو',
    opportunities: 'دەرفەتەکان',
    categories: 'پۆلەکان',
    all: 'هەموو',
    register: 'تۆمارکردن',
    share: 'هاوبەشکردن',
    save: 'پاشەکەوتکردن',
    contact: 'پەیوەندی',
    viewProfile: 'پرۆفایل ببینە',
    sendInquiry: 'پرسیار ناردن',
    membership: 'ئەندامێتیم',
    aiAssistant: 'یاریدەدەری زیرەک',
    investments: 'وەبەرهێنانەکان',
    requests: 'داواکاری بازرگانی',
    documents: 'بەڵگەنامەکان',
    emergency: 'ئەوارەیی',
  },
};

const AppContext = createContext<AppContextType>({
  language: 'en',
  setLanguage: () => {},
  isRTL: false,
  favorites: [],
  toggleFavorite: () => {},
  isFavorite: () => false,
  userRole: 'member',
  t: (key) => key,
});

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');
  const [favorites, setFavorites] = useState<string[]>([]);
  const userRole: UserRole = 'premium';

  useEffect(() => {
    (async () => {
      try {
        const [lang, favs] = await Promise.all([
          AsyncStorage.getItem('language'),
          AsyncStorage.getItem('favorites'),
        ]);
        if (lang) setLanguageState(lang as Language);
        if (favs) setFavorites(JSON.parse(favs));
      } catch {}
    })();
  }, []);

  const setLanguage = useCallback(async (lang: Language) => {
    setLanguageState(lang);
    await AsyncStorage.setItem('language', lang);
  }, []);

  const toggleFavorite = useCallback(async (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id];
      AsyncStorage.setItem('favorites', JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites]);

  const t = useCallback(
    (key: string) => translations[language]?.[key] ?? translations.en[key] ?? key,
    [language]
  );

  const isRTL = language === 'ar' || language === 'ku';

  return (
    <AppContext.Provider value={{ language, setLanguage, isRTL, favorites, toggleFavorite, isFavorite, userRole, t }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
