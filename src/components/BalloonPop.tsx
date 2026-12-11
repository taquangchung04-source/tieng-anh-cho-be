'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { Volume2 } from 'lucide-react';
import { SPEED_VOCAB_BANK, type SpeedVocabWord } from '@/data/curriculum';
import { speakEnglish } from '@/lib/speech';
import { playSFX } from '@/lib/sfx';

interface BalloonPopProps {
  onEarnCoins: (coins: number) => void;
  onPopCorrect: () => void;
}

const BALLOON_COLORS = [
  'bg-rose-500',
  'bg-amber-500',
  'bg-emerald-500',
  'bg-sky-500',
  'bg-violet-500',
];

function pickBalloons(): { target: SpeedVocabWord; opts: SpeedVocabWord[] } {
  const opts = [...SPEED_VOCAB_BANK].sort(() => Math.random() - 0.5).slice(0, 4);
  const target = opts[Math.floor(Math.random() * opts.length)];
  return { target, opts };
}

export default function BalloonPop({ onEarnCoins, onPopCorrect }: BalloonPopProps) {
  const [round, setRound] = useState<{ target: SpeedVocabWord; opts: SpeedVocabWord[] }>(() =>
    pickBalloons()
  );
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [message, setMessage] = useState('Nghe loa và chạm vỡ đúng quả bóng bay nhé!');

  const nextRound = useCallback(() => {
    const next = pickBalloons();
    setRound(next);
    setTimeout(() => speakEnglish(next.target.word), 200);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => speakEnglish(round.target.word), 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePop = (item: SpeedVocabWord) => {
    if (item.word === round.target.word) {
      playSFX('pop');
      setScore((s) => s + 1);
      setCombo((c) => c + 1);
      onEarnCoins(5);
      onPopCorrect();
      setMessage(`🎈 Bùm! Đúng "${item.word}" (${item.vi})! +5 xu`);
      nextRound();
    } else {
      playSFX('bup');
      setCombo(0);
      speakEnglish(round.target.word, { slow: true });
      setMessage('Nghe lại âm chậm rồi chạm đúng bóng nhé bé!');
    }
  };

  return (
    <div className="max-w-3xl mx-auto rounded-3xl bg-white p-5 sm:p-6 shadow-sm border-2 border-sky-100">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <span className="inline-block text-xs font-extrabold bg-pink-100 text-pink-700 px-3 py-1 rounded-full mb-1">
            🎈 Mini-game Đập bóng bay
          </span>
          <h2 className="text-xl font-black text-slate-800">
            Điểm: {score} {combo >= 3 && <span className="text-amber-600">🔥 Combo x{combo}</span>}
          </h2>
        </div>
        <button
          onClick={() => speakEnglish(round.target.word)}
          className="btn-3d-sky rounded-2xl px-4 py-2.5 text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer"
        >
          <Volume2 className="w-4 h-4" /> Nghe lại: {round.target.word}
        </button>
      </div>

      <p className="text-sm font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-2xl px-4 py-2 mb-4">
        {message}
      </p>

      <div className="rounded-3xl bg-gradient-to-b from-sky-200 via-sky-100 to-emerald-100 border-2 border-white p-6 min-h-[280px] flex flex-wrap items-center justify-around gap-4">
        {round.opts.map((item, idx) => (
          <button
            key={item.word}
            onClick={() => handlePop(item)}
            className={`${BALLOON_COLORS[idx % BALLOON_COLORS.length]} w-28 h-32 rounded-[50%_50%_48%_48%] border-4 border-white/70 text-white shadow-lg flex flex-col items-center justify-center gap-1 cursor-pointer hover:scale-105 transition animate-float`}
            style={{ animationDelay: `${idx * 0.35}s` }}
          >
            <span className="text-4xl">{item.emoji}</span>
            <span className="font-black text-sm">{item.word}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
