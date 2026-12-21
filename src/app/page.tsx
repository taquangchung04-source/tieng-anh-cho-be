'use client';

import React, { useEffect, useState } from 'react';
import {
  Map,
  Zap,
  Trophy,
  Sparkles,
  BarChart3,
  Volume2,
  VolumeX,
  Flame,
  Star,
  Play,
  Gift,
  CheckCircle2,
  ShieldCheck,
  Mic,
  PartyPopper,
} from 'lucide-react';
import {
  EXAMS_CATALOG,
  GRADE_INFO,
  MASCOT_OUTFITS,
  REGIONS_BY_GRADE,
  type GradeLevel,
  type Lesson,
  type Question,
} from '@/data/curriculum';
import { EXTRA_REGIONS_BY_GRADE } from '@/data/extraUnits';
import LessonPlayer from '@/components/LessonPlayer';
import SpeedVocab from '@/components/SpeedVocab';
import StickerAlbum from '@/components/StickerAlbum';
import ParentReport from '@/components/ParentReport';
import BalloonPop from '@/components/BalloonPop';
import MSpeakPractice from '@/components/MSpeakPractice';
import ExtraFeatures from '@/components/ExtraFeatures';
import G1Term1Revision from '@/components/G1Term1Revision';

type TabKey = 'map' | 'revision' | 'balloon' | 'mspeak' | 'extra' | 'speed' | 'exam' | 'album' | 'report';

interface ActiveSession {
  id: string;
  title: string;
  subtitle: string;
  questions: Question[];
  rewardCoins: number;
  isLesson: boolean;
}

interface PersistedState {
  childName: string;
  grade: GradeLevel;
  coins: number;
  streakDays: number;
  streakShields: number;
  completedLessons: Record<string, number>; // lessonId -> stars
  unlockedStickers: string[];
  ownedOutfits: string[];
  equippedOutfit: string;
}

const DEFAULT_STATE: PersistedState = {
  childName: 'Minh Anh',
  grade: 1,
  coins: 120,
  streakDays: 3,
  streakShields: 1,
  completedLessons: {},
  unlockedStickers: ['st-fox'],
  ownedOutfits: ['safari-hat'],
  equippedOutfit: 'safari-hat',
};

const STORAGE_KEY = 'tieng-anh-phieu-luu-state-v1';

export default function HomePage() {
  const [state, setState] = useState<PersistedState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>('map');
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setState({ ...DEFAULT_STATE, ...JSON.parse(saved) });
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state, hydrated]);

  const currentOutfit =
    MASCOT_OUTFITS.find((o) => o.id === state.equippedOutfit) || MASCOT_OUTFITS[0];
  const regions = [
    ...REGIONS_BY_GRADE[state.grade],
    ...(EXTRA_REGIONS_BY_GRADE[state.grade] || []),
  ];
  const totalStars = Object.values(state.completedLessons).reduce((a, b) => a + b, 0);
  const completedCount = Object.keys(state.completedLessons).length;

  const startLesson = (lesson: Lesson) => {
    setActiveSession({
      id: lesson.id,
      title: lesson.title,
      subtitle: `${GRADE_INFO[state.grade].label} · ${lesson.unitTag}`,
      questions: lesson.questions,
      rewardCoins: lesson.rewardCoins,
      isLesson: true,
    });
  };

  const handleSessionComplete = (result: {
    correctCount: number;
    total: number;
    stars: number;
    coinsEarned: number;
  }) => {
    if (!activeSession) return;
    setState((prev) => {
      const nextCompleted = { ...prev.completedLessons };
      if (activeSession.isLesson) {
        nextCompleted[activeSession.id] = Math.max(
          nextCompleted[activeSession.id] || 0,
          result.stars
        );
      }
      return {
        ...prev,
        coins: prev.coins + result.coinsEarned,
        streakDays: Math.max(prev.streakDays, 1),
        completedLessons: nextCompleted,
      };
    });
    setActiveSession(null);
  };

  const navItems: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    { key: 'map', label: 'Bản đồ', icon: <Map className="w-5 h-5" /> },
    { key: 'revision', label: 'Ôn HK1', icon: <CheckCircle2 className="w-5 h-5" /> },
    { key: 'balloon', label: 'Bóng bay', icon: <PartyPopper className="w-5 h-5" /> },
    { key: 'mspeak', label: 'M-Speak', icon: <Mic className="w-5 h-5" /> },
    { key: 'extra', label: 'Mở rộng', icon: <Gift className="w-5 h-5" /> },
    { key: 'speed', label: 'Phản xạ', icon: <Zap className="w-5 h-5" /> },
    { key: 'exam', label: 'Thi thử', icon: <Trophy className="w-5 h-5" /> },
    { key: 'album', label: 'Sticker', icon: <Sparkles className="w-5 h-5" /> },
    { key: 'report', label: 'Báo cáo', icon: <BarChart3 className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row pb-20 md:pb-0">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 lg:w-68 flex-col bg-white/90 backdrop-blur border-r border-sky-100 p-4 sticky top-0 h-screen shrink-0">
        <div className="flex items-center gap-3 px-2 mb-6">
          <img
            src="./mascot-owl.jpg"
            alt="Cú Mèo Thông Thái"
            className="w-12 h-12 rounded-2xl object-cover border-2 border-amber-200 shadow-sm"
          />
          <div>
            <h1 className="font-black text-lg text-slate-800 leading-tight">Tiếng Anh Cho Bé</h1>
            <p className="text-xs font-bold text-emerald-600">SGK Global Success 1–5</p>
          </div>
        </div>

        <nav className="space-y-1.5 flex-1">
          {navItems.map((item) => {
            const active = activeTab === item.key;
            return (
              <button
                key={item.key}
                id={`nav-${item.key}`}
                onClick={() => setActiveTab(item.key)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-extrabold text-sm transition cursor-pointer ${
                  active
                    ? 'bg-sky-500 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-sky-50 hover:text-sky-700'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Child Mini Card */}
        <div className="rounded-2xl bg-gradient-to-br from-amber-50 to-sky-50 border border-amber-200/70 p-3.5 mt-4">
          <div className="flex items-center gap-2.5 mb-2">
            <span className="text-3xl">{currentOutfit.emoji}</span>
            <div className="min-w-0">
              <div className="font-black text-sm text-slate-800 truncate">{state.childName}</div>
              <div className="text-xs font-bold text-slate-500">
                {GRADE_INFO[state.grade].label} · {totalStars} ★
              </div>
            </div>
          </div>
          <div className="text-[11px] font-bold text-emerald-700 bg-emerald-100/80 rounded-lg px-2.5 py-1 inline-flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" /> Chế độ chơi thử miễn phí
          </div>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-20 bg-white/85 backdrop-blur border-b border-sky-100 px-4 py-3">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
            {/* Grade 1-5 Switcher */}
            <div className="flex items-center gap-1.5 overflow-x-auto">
              {([1, 2, 3, 4, 5] as GradeLevel[]).map((g) => {
                const selected = state.grade === g;
                return (
                  <button
                    key={g}
                    id={`grade-btn-${g}`}
                    onClick={() => setState((prev) => ({ ...prev, grade: g }))}
                    className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'bg-amber-400 text-amber-950 shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    Lớp {g}
                  </button>
                );
              })}
            </div>

            {/* Stats & Sound */}
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-xl bg-orange-50 border border-orange-200 text-orange-700 px-2.5 py-1.5 text-xs font-black">
                <Flame className="w-4 h-4 text-orange-500" /> {state.streakDays}
              </span>
              <span className="inline-flex items-center gap-1 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 px-2.5 py-1.5 text-xs font-black">
                🪙 {state.coins}
              </span>
              <button
                id="btn-toggle-sound"
                onClick={() => setSoundEnabled((s) => !s)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                aria-label="Bật/tắt âm thanh"
                title={soundEnabled ? 'Đang bật đọc to tiếng Anh' : 'Đang tắt đọc to'}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 max-w-5xl mx-auto w-full">
          {activeTab === 'map' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              {/* Adventure Map Column */}
              <div className="lg:col-span-2 space-y-6">
                {/* Grade Hero Banner */}
                <div className="rounded-3xl bg-gradient-to-r from-sky-500 to-emerald-500 p-5 sm:p-6 text-white shadow-md flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-extrabold uppercase tracking-wider text-sky-100 mb-1">
                      {GRADE_INFO[state.grade].cambridgeTarget}
                    </div>
                    <h2 className="text-2xl font-black mb-1">
                      Bản đồ {GRADE_INFO[state.grade].label}
                    </h2>
                    <p className="text-sm text-sky-50">{GRADE_INFO[state.grade].subtitle}</p>
                  </div>
                  <button
                    id="btn-quick-play"
                    onClick={() => startLesson(regions[0].lessons[0])}
                    className="btn-3d-amber rounded-2xl px-5 py-3 font-black text-sm inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" /> Học bài hôm nay
                  </button>
                </div>

                {/* Regions & Lesson Nodes */}
                {regions.map((region) => (
                  <section
                    key={region.id}
                    className="rounded-3xl bg-white p-5 sm:p-6 shadow-sm border-2 border-sky-100"
                  >
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-center text-2xl">
                          {region.badgeEmoji}
                        </div>
                        <div>
                          <h3 className="font-black text-lg text-slate-800">{region.name}</h3>
                          <p className="text-xs font-semibold text-slate-500">{region.subtitle}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {region.lessons.map((lesson) => {
                        const stars = state.completedLessons[lesson.id] || 0;
                        const isDone = stars > 0;
                        return (
                          <div
                            key={lesson.id}
                            className={`rounded-2xl p-4 border-2 flex flex-wrap items-center justify-between gap-3 transition ${
                              isDone
                                ? 'border-emerald-200 bg-emerald-50/40'
                                : 'border-slate-100 bg-slate-50/60 hover:border-sky-300'
                            }`}
                          >
                            <div className="flex items-center gap-3.5 min-w-0">
                              <div
                                className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg shrink-0 ${
                                  isDone
                                    ? 'bg-emerald-500 text-white'
                                    : lesson.isGift
                                    ? 'bg-amber-400 text-amber-950'
                                    : 'bg-sky-500 text-white'
                                }`}
                              >
                                {isDone ? (
                                  <CheckCircle2 className="w-6 h-6" />
                                ) : lesson.isGift ? (
                                  <Gift className="w-6 h-6" />
                                ) : (
                                  lesson.dayNumber
                                )}
                              </div>
                              <div className="min-w-0">
                                <div className="font-extrabold text-slate-800 truncate">
                                  {lesson.title}
                                </div>
                                <div className="text-xs font-semibold text-slate-500 flex items-center gap-2 mt-0.5">
                                  <span>{lesson.topic}</span>
                                  <span>•</span>
                                  <span className="text-amber-600 font-bold">+{lesson.rewardCoins} xu</span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-3 ml-auto">
                              {isDone && (
                                <div className="flex items-center gap-0.5 text-amber-400">
                                  {[1, 2, 3].map((s) => (
                                    <Star
                                      key={s}
                                      className={`w-4 h-4 ${
                                        s <= stars ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                                      }`}
                                    />
                                  ))}
                                </div>
                              )}
                              <button
                                id={`start-${lesson.id}`}
                                onClick={() => startLesson(lesson)}
                                className={`rounded-xl px-4 py-2 text-xs font-extrabold cursor-pointer ${
                                  isDone ? 'btn-3d-white' : 'btn-3d-emerald'
                                }`}
                              >
                                {isDone ? 'Ôn lại' : 'Bắt đầu ▶'}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </div>

              {/* Right Column: Daily Streak + Difficulty */}
              <div className="space-y-5">
                <div className="rounded-3xl bg-white p-5 shadow-sm border-2 border-amber-100">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-black text-slate-800">Chuỗi ngày học</h3>
                    <span className="text-xs font-extrabold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                      1 ngày nghỉ phép
                    </span>
                  </div>
                  <div className="grid grid-cols-7 gap-1.5 text-center mb-3">
                    {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((day, idx) => {
                      const active = idx < state.streakDays;
                      return (
                        <div key={day} className="flex flex-col items-center gap-1">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${
                              active ? 'bg-amber-400 text-amber-950' : 'bg-slate-100 text-slate-400'
                            }`}
                          >
                            {active ? '✓' : day[0]}
                          </div>
                          <span className="text-[10px] font-bold text-slate-500">{day}</span>
                        </div>
                      );
                    })}
                  </div>
                  <p className="text-xs text-slate-500">
                    Bé được nghỉ 1 ngày/tuần mà không mất chuỗi. Học 10 phút mỗi ngày để giữ thói quen!
                  </p>
                </div>

                <div className="rounded-3xl bg-white p-5 shadow-sm border-2 border-slate-100">
                  <h3 className="font-black text-slate-800 mb-3">Mức độ câu hỏi</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'easy', label: 'Dễ' },
                      { id: 'medium', label: 'Vừa' },
                      { id: 'hard', label: 'Khó' },
                    ].map((d) => (
                      <button
                        key={d.id}
                        onClick={() => setDifficulty(d.id as 'easy' | 'medium' | 'hard')}
                        className={`rounded-xl py-2 text-xs font-extrabold cursor-pointer transition ${
                          difficulty === d.id
                            ? 'bg-sky-500 text-white shadow-sm'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'speed' && (
            <SpeedVocab
              onEarnCoins={(coins) => setState((prev) => ({ ...prev, coins: prev.coins + coins }))}
            />
          )}

          {activeTab === 'balloon' && (
            <BalloonPop
              onEarnCoins={(coins) => setState((prev) => ({ ...prev, coins: prev.coins + coins }))}
              onPopCorrect={() => {}}
            />
          )}

          {activeTab === 'mspeak' && (
            <MSpeakPractice
              onCompleteOne={() => setState((prev) => ({ ...prev, coins: prev.coins + 10 }))}
            />
          )}

          {activeTab === 'revision' && (
            <G1Term1Revision
              onEarnCoins={(coins) => setState((prev) => ({ ...prev, coins: prev.coins + coins }))}
            />
          )}

          {activeTab === 'extra' && (
            <ExtraFeatures
              onEarnCoins={(coins) => setState((prev) => ({ ...prev, coins: prev.coins + coins }))}
            />
          )}

          {activeTab === 'exam' && (
            <div className="max-w-4xl mx-auto space-y-5">
              <div className="rounded-3xl bg-white p-6 shadow-sm border-2 border-amber-100">
                <h2 className="text-2xl font-black text-slate-800 mb-1">
                  Thi thử SGK & Cambridge Quốc Tế
                </h2>
                <p className="text-sm text-slate-500">
                  Luyện đề kiểm tra trên trường (Global Success) và mô phỏng chứng chỉ Cambridge Starters · Movers · Flyers.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {EXAMS_CATALOG.map((exam) => (
                  <div
                    key={exam.id}
                    className="rounded-3xl bg-white p-5 shadow-sm border-2 border-slate-100 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className={`text-xs font-extrabold px-3 py-1 rounded-full ${
                            exam.category === 'sgk'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-violet-100 text-violet-800'
                          }`}
                        >
                          {exam.badge}
                        </span>
                        <span className="text-xs font-bold text-slate-400">
                          {exam.gradeRange} · ⏱ {exam.durationMin} phút
                        </span>
                      </div>
                      <h3 className="font-black text-lg text-slate-800">{exam.title}</h3>
                      <p className="text-xs text-slate-500 mt-1">{exam.subtitle}</p>
                    </div>
                    <button
                      onClick={() =>
                        setActiveSession({
                          id: exam.id,
                          title: exam.title,
                          subtitle: `Thi thử · ${exam.badge}`,
                          questions: exam.questions,
                          rewardCoins: 60,
                          isLesson: false,
                        })
                      }
                      className="w-full btn-3d-amber rounded-2xl py-2.5 text-sm font-extrabold cursor-pointer"
                    >
                      Bắt đầu thi thử ▶
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'album' && (
            <StickerAlbum
              coins={state.coins}
              unlockedStickers={state.unlockedStickers}
              ownedOutfits={state.ownedOutfits}
              equippedOutfit={state.equippedOutfit}
              streakShields={state.streakShields}
              onBuySticker={(id, price) =>
                setState((prev) =>
                  prev.coins >= price && !prev.unlockedStickers.includes(id)
                    ? {
                        ...prev,
                        coins: prev.coins - price,
                        unlockedStickers: [...prev.unlockedStickers, id],
                      }
                    : prev
                )
              }
              onBuyOrEquipOutfit={(id, price) =>
                setState((prev) => {
                  if (prev.ownedOutfits.includes(id)) {
                    return { ...prev, equippedOutfit: id };
                  }
                  if (prev.coins >= price) {
                    return {
                      ...prev,
                      coins: prev.coins - price,
                      ownedOutfits: [...prev.ownedOutfits, id],
                      equippedOutfit: id,
                    };
                  }
                  return prev;
                })
              }
              onBuyShield={() =>
                setState((prev) =>
                  prev.coins >= 60
                    ? { ...prev, coins: prev.coins - 60, streakShields: prev.streakShields + 1 }
                    : prev
                )
              }
            />
          )}

          {activeTab === 'report' && (
            <ParentReport
              childName={state.childName}
              grade={state.grade}
              completedLessonsCount={completedCount}
              streakDays={state.streakDays}
              totalStars={totalStars}
              coins={state.coins}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation (5 compact tabs in 1 row) */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur border-t border-slate-200 px-2 py-1.5 grid grid-cols-5 gap-1">
        {navItems
          .filter((item) => ['map', 'revision', 'mspeak', 'extra', 'report'].includes(item.key))
          .map((item) => {
            const active = activeTab === item.key;
            return (
              <button
                key={item.key}
                onClick={() => setActiveTab(item.key)}
                className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-[11px] font-extrabold cursor-pointer ${
                  active ? 'text-sky-600 bg-sky-50' : 'text-slate-500'
                }`}
              >
                {item.icon}
                <span className="mt-0.5">{item.label}</span>
              </button>
            );
          })}
      </nav>

      {/* Active Lesson / Exam Overlay */}
      {activeSession && (
        <LessonPlayer
          title={activeSession.title}
          subtitle={activeSession.subtitle}
          questions={activeSession.questions}
          rewardCoins={activeSession.rewardCoins}
          mascotEmoji={currentOutfit.emoji}
          soundEnabled={soundEnabled}
          onComplete={handleSessionComplete}
          onExit={() => setActiveSession(null)}
        />
      )}
    </div>
  );
}
