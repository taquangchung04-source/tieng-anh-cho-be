'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Volume2, Play, Pause, SkipForward, RotateCcw, Sparkles } from 'lucide-react';
import { speakEnglish, stopSpeaking } from '@/lib/speech';
import { playSFX } from '@/lib/sfx';
import { SPEED_VOCAB_BANK } from '@/data/curriculum';

interface ExtraFeaturesProps {
  onEarnCoins: (coins: number) => void;
}

type FeatureKey = 'snap' | 'roleplay' | 'bedtime' | 'story' | 'coplay';

const ROLEPLAY_TURNS = [
  {
    owlEn: 'Hello! I am Wise Owl. What is your name?',
    owlVi: 'Xin chào! Mình là Cú Mèo Thông Thái. Tên bạn là gì?',
    replies: [
      { en: 'Hi! My name is Minh Anh.', vi: 'Chào bạn! Tên mình là Minh Anh.' },
      { en: 'Hello! I am Minh Anh.', vi: 'Xin chào! Mình là Minh Anh.' },
    ],
  },
  {
    owlEn: 'Nice to meet you! How are you today?',
    owlVi: 'Rất vui được gặp bạn! Hôm nay bạn có khỏe không?',
    replies: [
      { en: 'I am fine, thank you!', vi: 'Mình khỏe, cảm ơn bạn!' },
      { en: 'I am happy today!', vi: 'Hôm nay mình rất vui!' },
    ],
  },
  {
    owlEn: 'Awesome! What do you like: cake or apple?',
    owlVi: 'Tuyệt vời! Bạn thích bánh kem hay quả táo?',
    replies: [
      { en: 'I like cake!', vi: 'Mình thích bánh kem!' },
      { en: 'I like apple!', vi: 'Mình thích quả táo!' },
    ],
  },
];

const STORY_PAGES = [
  {
    title: 'Trang 1/3 · Buổi sáng ở công viên',
    scene: '🌞 🌳 🦉 ⚽',
    en: 'Good morning! Wise Owl has a red ball.',
    vi: 'Chào buổi sáng! Cú Mèo Thông Thái có một quả bóng đỏ.',
    hotspots: [
      { em: '🦉', en: 'Owl', vi: 'Cú mèo' },
      { em: '⚽', en: 'Ball', vi: 'Quả bóng' },
    ],
  },
  {
    title: 'Trang 2/3 · Gặp người bạn Mèo',
    scene: '🐱 🚲 📘',
    en: 'Cat rides a bike and reads a big book.',
    vi: 'Bạn Mèo đi xe đạp và đọc một quyển sách lớn.',
    hotspots: [
      { em: '🐱', en: 'Cat', vi: 'Con mèo' },
      { em: '🚲', en: 'Bike', vi: 'Xe đạp' },
      { em: '📘', en: 'Book', vi: 'Quyển sách' },
    ],
  },
  {
    title: 'Trang 3/3 · Bữa tiệc bánh kem',
    scene: '🎂 🍎 🎉',
    en: 'They eat cake and apple together. Yummy!',
    vi: 'Các bạn cùng ăn bánh kem và táo. Ngon quá!',
    hotspots: [
      { em: '🎂', en: 'Cake', vi: 'Bánh kem' },
      { em: '🍎', en: 'Apple', vi: 'Quả táo' },
    ],
  },
];

export default function ExtraFeatures({ onEarnCoins }: ExtraFeaturesProps) {
  const [active, setActive] = useState<FeatureKey>('roleplay');

  // Roleplay state
  const [rpStep, setRpStep] = useState(0);
  const [rpHistory, setRpHistory] = useState<{ from: 'owl' | 'kid'; en: string; vi: string }[]>([
    { from: 'owl', en: ROLEPLAY_TURNS[0].owlEn, vi: ROLEPLAY_TURNS[0].owlVi },
  ]);
  const [rpDone, setRpDone] = useState(false);

  // Snap-to-Quiz state
  const [snapText, setSnapText] = useState(
    'Apple - Quả táo\nBall - Quả bóng\nCat - Con mèo\nBook - Quyển sách'
  );
  const [snapWords, setSnapWords] = useState<{ en: string; vi: string }[] | null>(null);

  // Bedtime Audio state
  const [bedPlaying, setBedPlaying] = useState(false);
  const [bedIdx, setBedIdx] = useState(0);
  const bedTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Story state
  const [storyPage, setStoryPage] = useState(0);
  const [hotspotInfo, setHotspotInfo] = useState('');

  // Co-play state
  const [coRound, setCoRound] = useState(0);
  const [coScore, setCoScore] = useState(0);
  const [coDone, setCoDone] = useState(false);
  const [coOpts, setCoOpts] = useState(() => SPEED_VOCAB_BANK.slice(0, 4));
  const [coTarget, setCoTarget] = useState(() => SPEED_VOCAB_BANK[0]);

  useEffect(() => {
    return () => {
      if (bedTimerRef.current) clearInterval(bedTimerRef.current);
      stopSpeaking();
    };
  }, []);

  const toggleBedtime = () => {
    if (bedPlaying) {
      setBedPlaying(false);
      if (bedTimerRef.current) clearInterval(bedTimerRef.current);
      stopSpeaking();
      return;
    }
    setBedPlaying(true);
    const playIdx = (i: number) => {
      const w = SPEED_VOCAB_BANK[i % SPEED_VOCAB_BANK.length];
      speakEnglish(w.word, { slow: true });
    };
    playIdx(bedIdx);
    bedTimerRef.current = setInterval(() => {
      setBedIdx((prev) => {
        const next = (prev + 1) % SPEED_VOCAB_BANK.length;
        playIdx(next);
        return next;
      });
    }, 4000);
  };

  const resetRoleplay = () => {
    setRpStep(0);
    setRpDone(false);
    setRpHistory([{ from: 'owl', en: ROLEPLAY_TURNS[0].owlEn, vi: ROLEPLAY_TURNS[0].owlVi }]);
    speakEnglish(ROLEPLAY_TURNS[0].owlEn);
  };

  const handleReply = (r: { en: string; vi: string }) => {
    playSFX('ting');
    speakEnglish(r.en);
    const nextHist = [...rpHistory, { from: 'kid' as const, en: r.en, vi: r.vi }];
    if (rpStep + 1 < ROLEPLAY_TURNS.length) {
      const nextStep = rpStep + 1;
      setRpStep(nextStep);
      setRpHistory(nextHist);
      setTimeout(() => {
        setRpHistory((h) => [
          ...h,
          { from: 'owl', en: ROLEPLAY_TURNS[nextStep].owlEn, vi: ROLEPLAY_TURNS[nextStep].owlVi },
        ]);
        speakEnglish(ROLEPLAY_TURNS[nextStep].owlEn);
      }, 800);
    } else {
      setRpHistory(nextHist);
      setRpDone(true);
      onEarnCoins(30);
    }
  };

  const nextCoplay = (reset = false) => {
    const shuffled = [...SPEED_VOCAB_BANK].sort(() => Math.random() - 0.5).slice(0, 4);
    const target = shuffled[Math.floor(Math.random() * 4)];
    setCoOpts(shuffled);
    setCoTarget(target);
    if (reset) {
      setCoRound(0);
      setCoScore(0);
      setCoDone(false);
    }
    setTimeout(() => speakEnglish(target.word), 200);
  };

  const pickCoplay = (word: string) => {
    if (word === coTarget.word) {
      playSFX('ting');
      setCoScore((s) => s + 1);
    } else {
      playSFX('bup');
    }
    if (coRound + 1 < 6) {
      setCoRound((r) => r + 1);
      nextCoplay(false);
    } else {
      setCoDone(true);
      onEarnCoins(50);
    }
  };

  const tabs: { key: FeatureKey; label: string }[] = [
    { key: 'roleplay', label: '💬 Hội thoại Cú' },
    { key: 'snap', label: '📸 Chụp SGK' },
    { key: 'bedtime', label: '🎧 Trước khi ngủ' },
    { key: 'story', label: '📖 Truyện tranh' },
    { key: 'coplay', label: '👨‍👩‍👧 Bố Mẹ & Bé' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Feature Selector Pills */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => {
              if (bedPlaying) toggleBedtime();
              setActive(t.key);
            }}
            className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-extrabold cursor-pointer transition ${
              active === t.key
                ? 'bg-amber-400 text-amber-950 shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-sky-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* 1. Mini Roleplay */}
      {active === 'roleplay' && (
        <div className="rounded-3xl bg-white p-6 shadow-sm border-2 border-sky-100">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-3">
              <img
                src="./mascot-owl.jpg"
                alt="Cú Mèo Thông Thái"
                className="w-12 h-12 rounded-2xl object-cover border-2 border-amber-200"
              />
              <div>
                <h2 className="font-black text-lg text-slate-800">Hội thoại 3 lượt cùng Cú Mèo</h2>
                <p className="text-xs text-slate-500">Rèn phản xạ giao tiếp tiếng Anh thực tế</p>
              </div>
            </div>
            <button
              onClick={resetRoleplay}
              className="btn-3d-white rounded-xl px-3 py-1.5 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Chơi lại
            </button>
          </div>

          <div className="space-y-3 mb-5">
            {rpHistory.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm font-bold ${
                  m.from === 'owl'
                    ? 'bg-sky-50 border border-sky-200 text-sky-900'
                    : 'ml-auto bg-emerald-50 border border-emerald-200 text-emerald-900'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span>{m.en}</span>
                  <button
                    onClick={() => speakEnglish(m.en)}
                    className="text-sky-600 hover:text-sky-800 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="text-xs font-semibold opacity-75 mt-0.5">{m.vi}</div>
              </div>
            ))}
          </div>

          {rpDone ? (
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 text-center font-black text-emerald-700">
              🎉 Bé giao tiếp tiếng Anh tự nhiên quá! (+30 xu)
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ROLEPLAY_TURNS[rpStep].replies.map((r, i) => (
                <button
                  key={i}
                  onClick={() => handleReply(r)}
                  className="btn-3d-white rounded-2xl p-4 text-left cursor-pointer"
                >
                  <div className="font-extrabold text-slate-800">🎙️ {r.en}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{r.vi}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 2. Snap-to-Quiz */}
      {active === 'snap' && (
        <div className="rounded-3xl bg-white p-6 shadow-sm border-2 border-amber-100 space-y-4">
          <h2 className="font-black text-xl text-slate-800">📸 Chụp trang SGK → Tạo thẻ nghe ôn 5 phút</h2>
          <p className="text-sm text-slate-500">
            Nhập hoặc dán danh sách từ mới cô giáo giao (mỗi dòng dạng <code>Từ tiếng Anh - Nghĩa tiếng Việt</code>) để tạo ngay bộ thẻ phát âm chuẩn cho bé!
          </p>
          <textarea
            rows={4}
            value={snapText}
            onChange={(e) => setSnapText(e.target.value)}
            className="w-full rounded-2xl border-2 border-slate-200 p-3 text-sm font-bold focus:border-sky-400 outline-none"
          />
          <button
            onClick={() => {
              const parsed = snapText
                .split('\n')
                .map((l) => l.trim())
                .filter(Boolean)
                .map((l) => {
                  const [en, vi] = l.split('-').map((s) => s.trim());
                  return { en: en || l, vi: vi || 'Từ vựng SGK' };
                });
              setSnapWords(parsed);
            }}
            className="btn-3d-amber rounded-2xl px-6 py-3 font-extrabold text-sm cursor-pointer"
          >
            ⚡ Tạo bộ thẻ ôn tập có giọng đọc
          </button>

          {snapWords && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {snapWords.map((w, idx) => (
                <button
                  key={idx}
                  onClick={() => speakEnglish(w.en)}
                  className="rounded-2xl bg-sky-50 hover:bg-sky-100 border-2 border-sky-200 p-4 text-center cursor-pointer"
                >
                  <div className="font-black text-slate-800">{w.en} 🔊</div>
                  <div className="text-xs font-bold text-slate-500 mt-1">{w.vi}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 3. Bedtime Audio */}
      {active === 'bedtime' && (
        <div className="rounded-3xl bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 text-indigo-100 p-8 text-center shadow-lg border-2 border-indigo-700">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold bg-white/10 px-3 py-1 rounded-full mb-4">
            🌙 Nghe thụ động trước khi ngủ (Giảm nhìn màn hình)
          </div>
          <div className="text-6xl my-3">{SPEED_VOCAB_BANK[bedIdx].emoji}</div>
          <h2 className="text-3xl font-black text-white">{SPEED_VOCAB_BANK[bedIdx].word}</h2>
          <p className="text-indigo-200 font-bold mt-1 mb-6">{SPEED_VOCAB_BANK[bedIdx].vi}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={toggleBedtime}
              className="btn-3d-amber rounded-2xl px-6 py-3 font-extrabold text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              {bedPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {bedPlaying ? 'Tạm dừng' : 'Bật nghe tự động'}
            </button>
            <button
              onClick={() => {
                const next = (bedIdx + 1) % SPEED_VOCAB_BANK.length;
                setBedIdx(next);
                speakEnglish(SPEED_VOCAB_BANK[next].word, { slow: true });
              }}
              className="rounded-2xl bg-white/15 hover:bg-white/25 text-white px-5 py-3 font-extrabold text-sm inline-flex items-center gap-1.5 cursor-pointer"
            >
              Từ tiếp theo <SkipForward className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 4. Interactive Story */}
      {active === 'story' && (
        <div className="rounded-3xl bg-white p-6 shadow-sm border-2 border-violet-100">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="text-xs font-extrabold bg-violet-100 text-violet-800 px-3 py-1 rounded-full">
              📖 {STORY_PAGES[storyPage].title}
            </span>
            <button
              onClick={() => speakEnglish(STORY_PAGES[storyPage].en)}
              className="btn-3d-sky rounded-xl px-3.5 py-2 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" /> Đọc cả trang
            </button>
          </div>

          <div className="rounded-2xl bg-gradient-to-b from-sky-100 to-emerald-50 border-2 border-sky-200 p-6 text-center mb-4">
            <div className="text-5xl tracking-widest mb-4">{STORY_PAGES[storyPage].scene}</div>
            <div className="text-xl font-black text-slate-800">{STORY_PAGES[storyPage].en}</div>
            <div className="text-sm font-semibold text-slate-500 mt-1 mb-5">
              {STORY_PAGES[storyPage].vi}
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {STORY_PAGES[storyPage].hotspots.map((h) => (
                <button
                  key={h.en}
                  onClick={() => {
                    speakEnglish(h.en);
                    setHotspotInfo(`${h.em} ${h.en} = ${h.vi}`);
                  }}
                  className="btn-3d-white rounded-xl px-4 py-2 text-sm font-extrabold cursor-pointer"
                >
                  {h.em} {h.en} 🔊
                </button>
              ))}
            </div>
            {hotspotInfo && (
              <div className="mt-3 text-sm font-black text-emerald-700">{hotspotInfo}</div>
            )}
          </div>

          <div className="flex justify-between">
            <button
              disabled={storyPage === 0}
              onClick={() => {
                setStoryPage((p) => p - 1);
                setHotspotInfo('');
              }}
              className="btn-3d-white rounded-xl px-4 py-2 text-xs font-extrabold disabled:opacity-40 cursor-pointer"
            >
              ← Trang trước
            </button>
            <button
              onClick={() => {
                setStoryPage((p) => (p + 1) % STORY_PAGES.length);
                setHotspotInfo('');
              }}
              className="btn-3d-amber rounded-xl px-4 py-2 text-xs font-extrabold cursor-pointer"
            >
              Trang tiếp theo →
            </button>
          </div>
        </div>
      )}

      {/* 5. Co-play */}
      {active === 'coplay' && (
        <div className="rounded-3xl bg-white p-6 shadow-sm border-2 border-pink-100">
          {coDone ? (
            <div className="text-center py-4">
              <div className="text-6xl mb-2">🏅</div>
              <h2 className="text-2xl font-black text-emerald-700">Mở khóa Huy hiệu Gia Đình!</h2>
              <p className="text-sm text-slate-600 my-2">
                Bố Mẹ & Bé đúng cùng nhau <strong>{coScore}/6 câu</strong> · Thưởng <strong>+50 xu</strong>!
              </p>
              <button
                onClick={() => nextCoplay(true)}
                className="btn-3d-amber rounded-2xl px-6 py-3 font-extrabold text-sm mt-3 cursor-pointer"
              >
                Chơi thêm ván mới ↺
              </button>
            </div>
          ) : (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span
                  className={`text-xs font-extrabold px-3 py-1.5 rounded-full ${
                    coRound % 2 === 0
                      ? 'bg-amber-100 text-amber-900'
                      : 'bg-pink-100 text-pink-800'
                  }`}
                >
                  {coRound % 2 === 0 ? '🤠 Lượt của Bé' : '👨‍👩‍👧 Lượt của Bố/Mẹ'} · Câu {coRound + 1}/6
                </span>
                <span className="text-xs font-black text-sky-700 bg-sky-100 px-3 py-1.5 rounded-full inline-flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Điểm cả nhà: {coScore}
                </span>
              </div>
              <div className="text-center mb-5">
                <button
                  onClick={() => speakEnglish(coTarget.word)}
                  className="btn-3d-sky rounded-2xl px-6 py-3 font-black text-base inline-flex items-center gap-2 cursor-pointer"
                >
                  <Volume2 className="w-5 h-5" /> Nghe từ: {coTarget.word}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {coOpts.map((o) => (
                  <button
                    key={o.word}
                    onClick={() => pickCoplay(o.word)}
                    className="btn-3d-white rounded-2xl p-5 flex flex-col items-center gap-1 cursor-pointer"
                  >
                    <span className="text-4xl">{o.emoji}</span>
                    <span className="font-extrabold text-sm text-slate-700">{o.vi}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
