import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  BucketListItem,
  CalendarEvent,
  JournalEntry,
  Letter,
  MoodKey,
  Place,
  Song,
  TimelineEvent,
  WishlistItem,
  achievements as seedAchievements,
  bucketList as seedBucketList,
  calendarEvents as seedCalendarEvents,
  couple as seedCouple,
  journalEntries as seedJournalEntries,
  letters as seedLetters,
  places as seedPlaces,
  reasonsToLove as seedReasons,
  songs as seedSongs,
  timelineEvents as seedTimelineEvents,
  wishlist as seedWishlist,
} from '../data/mockData';
import { deserialize, serialize } from './persist';

export type MoodLog = Record<string, Partial<Record<'A' | 'B', MoodKey>>>;

export type TimeCapsule = {
  id: string;
  title: string;
  message: string;
  unlockDate: Date;
  author: 'A' | 'B';
};

export type QuizScore = {
  id: string;
  date: Date;
  score: number;
  total: number;
};

type CoupleInfo = {
  nameA: string;
  nameB: string;
  relationshipStart: Date;
};

type AppData = {
  coupleInfo: CoupleInfo;
  calendarEvents: CalendarEvent[];
  timelineEvents: TimelineEvent[];
  journalEntries: JournalEntry[];
  letters: Letter[];
  bucketList: BucketListItem[];
  places: Place[];
  wishlist: WishlistItem[];
  songs: Song[];
  reasons: { id: string; author: 'A' | 'B'; text: string }[];
  moodLog: MoodLog;
  achievementsUnlocked: string[];
  timeCapsules: TimeCapsule[];
  quizScores: QuizScore[];
};

const seedData: AppData = {
  coupleInfo: { nameA: seedCouple.nameA, nameB: seedCouple.nameB, relationshipStart: seedCouple.relationshipStart },
  calendarEvents: seedCalendarEvents,
  timelineEvents: seedTimelineEvents,
  journalEntries: seedJournalEntries,
  letters: seedLetters,
  bucketList: seedBucketList,
  places: seedPlaces,
  wishlist: seedWishlist,
  songs: seedSongs,
  timeCapsules: [],
  quizScores: [],
  reasons: seedReasons,
  moodLog: {
    [new Date().toISOString().slice(0, 10)]: { A: 'happy' },
  },
  achievementsUnlocked: seedAchievements.filter((a) => a.unlocked).map((a) => a.id),
};

export function makeId(prefix: string) {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
}

type DataContextValue = {
  data: AppData;
  ready: boolean;
  addCalendarEvent: (e: Omit<CalendarEvent, 'id'>) => void;
  removeCalendarEvent: (id: string) => void;
  addTimelineEvent: (e: Omit<TimelineEvent, 'id'>) => void;
  addJournalEntry: (e: Omit<JournalEntry, 'id'>) => void;
  addLetter: (l: Omit<Letter, 'id'>) => void;
  addBucketItem: (b: Omit<BucketListItem, 'id'>) => void;
  updateBucketItem: (id: string, patch: Partial<BucketListItem>) => void;
  addPlace: (p: Omit<Place, 'id'>) => void;
  addWishlistItem: (w: Omit<WishlistItem, 'id'>) => void;
  addSong: (s: Omit<Song, 'id'>) => void;
  addReason: (author: 'A' | 'B', text: string) => void;
  setMood: (dateKey: string, who: 'A' | 'B', mood: MoodKey) => void;
  updateCoupleInfo: (patch: Partial<CoupleInfo>) => void;
  addTimeCapsule: (t: Omit<TimeCapsule, 'id'>) => void;
  addQuizScore: (score: number, total: number) => void;
  resetData: () => void;
};

const DataContext = createContext<DataContextValue | undefined>(undefined);

const STORAGE_KEY = 'poshitos.data.v1';

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<AppData>(seedData);
  const [ready, setReady] = useState(false);
  const loadedRef = useRef(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) {
          const parsed = deserialize<AppData>(raw);
          setData({ ...seedData, ...parsed });
        }
      })
      .finally(() => {
        loadedRef.current = true;
        setReady(true);
      });
  }, []);

  useEffect(() => {
    if (!loadedRef.current) return;
    AsyncStorage.setItem(STORAGE_KEY, serialize(data)).catch(() => {});
  }, [data]);

  const value = useMemo<DataContextValue>(
    () => ({
      data,
      ready,
      addCalendarEvent: (e) =>
        setData((prev) => ({
          ...prev,
          calendarEvents: [...prev.calendarEvents, { ...e, id: makeId('ev') }],
        })),
      removeCalendarEvent: (id) =>
        setData((prev) => ({
          ...prev,
          calendarEvents: prev.calendarEvents.filter((e) => e.id !== id),
        })),
      addTimelineEvent: (e) =>
        setData((prev) => ({
          ...prev,
          timelineEvents: [...prev.timelineEvents, { ...e, id: makeId('tl') }].sort(
            (a, b) => a.date.getTime() - b.date.getTime()
          ),
        })),
      addJournalEntry: (e) =>
        setData((prev) => ({
          ...prev,
          journalEntries: [{ ...e, id: makeId('j') }, ...prev.journalEntries],
        })),
      addLetter: (l) =>
        setData((prev) => ({
          ...prev,
          letters: [{ ...l, id: makeId('l') }, ...prev.letters],
        })),
      addBucketItem: (b) =>
        setData((prev) => ({
          ...prev,
          bucketList: [...prev.bucketList, { ...b, id: makeId('b') }],
        })),
      updateBucketItem: (id, patch) =>
        setData((prev) => ({
          ...prev,
          bucketList: prev.bucketList.map((item) => (item.id === id ? { ...item, ...patch } : item)),
        })),
      addPlace: (p) =>
        setData((prev) => ({
          ...prev,
          places: [{ ...p, id: makeId('p') }, ...prev.places],
        })),
      addWishlistItem: (w) =>
        setData((prev) => ({
          ...prev,
          wishlist: [{ ...w, id: makeId('w') }, ...prev.wishlist],
        })),
      addSong: (s) =>
        setData((prev) => ({
          ...prev,
          songs: [{ ...s, id: makeId('s') }, ...prev.songs],
        })),
      addReason: (author, text) =>
        setData((prev) => ({
          ...prev,
          reasons: [{ id: makeId('r'), author, text }, ...prev.reasons],
        })),
      setMood: (dateKey, who, mood) =>
        setData((prev) => ({
          ...prev,
          moodLog: {
            ...prev.moodLog,
            [dateKey]: { ...prev.moodLog[dateKey], [who]: mood },
          },
        })),
      updateCoupleInfo: (patch) =>
        setData((prev) => ({
          ...prev,
          coupleInfo: { ...prev.coupleInfo, ...patch },
        })),
      addTimeCapsule: (t) =>
        setData((prev) => ({
          ...prev,
          timeCapsules: [{ ...t, id: makeId('tc') }, ...prev.timeCapsules],
        })),
      addQuizScore: (score, total) =>
        setData((prev) => ({
          ...prev,
          quizScores: [{ id: makeId('qz'), date: new Date(), score, total }, ...prev.quizScores],
        })),
      resetData: () => setData(seedData),
    }),
    [data, ready]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within a DataProvider');
  return ctx;
}
