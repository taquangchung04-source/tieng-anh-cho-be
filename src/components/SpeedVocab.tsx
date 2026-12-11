'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { Volume2, Zap, Trophy, RotateCcw } from 'lucide-react';
import { SPEED_VOCAB_BANK, type SpeedVocabWord } from '@/data/curriculum';
import { speakEnglish } from '@/lib/speech';

interface SpeedVocabProps {
  onEarnCoins: (coins: number) => void;
}

function pickRound(): { target: SpeedVocabWord; choices: SpeedVocabWord[] } {
  const shuffled = [...SPEED_VOCAB_BANK].sort(() => Math.random() - 0.5);
  const choices = shuffled.slice(0, 4);
  const target = choices[Math.floor(Math.random() * choices.length)];
  return { target, choices };
}

export default function SpeedVocab({ onEarnCoins }: SpeedVocabProps) {
  const [phase, setPhase] = useState<'ready' | 'playing' | 'done'>('ready');
  const [timeLeft, setTimeLeft] = useState(45);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [round, setRound] = useState<{ target: SpeedVocabWord; choices: SpeedVocabWord[] }>(() => pickRound());
  const [flashState, setFlashState] = useState<'none' | 'good' | 'bad'>('none');

  const nextRound = useCallback(() => {
    const r = pickRound();
    setRound(r);
    speakEnglish(r.target.word);
  }, []);

  useEffect(() => {
    if (phase !== 'playing') return;
    if (timeLeft <= 0) {
      setPhase('done');
      if (score > 0) {
        onEarnCoins(Math.min(score * 3, 60));
      }
      return;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, timeLeft, score, onEarnCoins]);

  const startGame = () => {
    setScore(0);
    setCombo(0);
    setTimeLeft(45);
    setPhase('playing');
    const r = pickRound();
    setRound(r);
    setTimeout(() => speakEnglish(r.target.word), 200);
  };

  const handlePick = (item: SpeedVocabWord) => {
    if (phase !== 'playing') return;
    if (item.word === round.target.word) {
      setScore((s) => s + 1);
      setCombo((c) => c + 1);
      setFlashState('good');
    } else {
      setCombo(0);
      setFlashState('bad');
    }
    setTimeout(() => {
      setFlashState('none');
      nextRound();
    }, 260);
  };

  if (phase === 'ready') {
    return (
      <div className="max-w-2xl mx-auto rounded-3xl bg-white p-7 shadow-sm border-2 border-sky-100 text-center">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mb-4">
          <Zap className="w-9 h-9" />
        </div>
        <h2 className="text-2xl font-black text-slate-800 mb-2">Phản xạ từ vựng 45 giây</h2>
        <p className="text-slate-600 text-sm max-w-md mx-auto mb-6">
          Lắng nghe phát âm tiếng Anh và chạm thật nhanh vào hình tương ứng. Trả lời đúng liên tiếp để tăng Combo và nhận Xu thưởng!
        </p>
        <button
          id="btn-start-speed-vocab"
          onClick={startGame}
          className="btn-3d-amber rounded-2xl px-8 py-3.5 font-extrabold text-lg cursor-pointer"
        >
          Bắt đầu ngay! ⚡
        </button>
      </div>
    );
  }

  if (phase === 'done') {
    const coins = Math.min(score * 3, 60);
    return (
      <div className="max-w-md mx-auto rounded-3xl bg-white p-7 shadow-sm border-2 border-amber-200 text-center">
        <Trophy className="w-14 h-14 text-amber-500 mx-auto mb-3" />
        <h2 className="text-2xl font-black text-slate-800 mb-1">Hết giờ rồi!</h2>
        <p className="text-slate-500 text-sm mb-5">Bé phản xạ siêu nhanh luôn!</p>
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="rounded-2xl bg-sky-50 border border-sky-200 p-3">
            <div className="text-xs font-bold text-sky-700">Từ đúng</div>
            <div className="text-3xl font-black text-sky-600">{score}</div>
          </div>
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3">
            <div className="text-xs font-bold text-amber-700">Xu thưởng</div>
            <div className="text-3xl font-black text-amber-600">+{coins}</div>
          </div>
        </div>
        <button
          onClick={startGame}
          className="w-full btn-3d-sky rounded-2xl py-3 font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Chơi lại lượt mới
        </button>
      </div>
    );
  }

  return (
    <div
      className={`max-w-2xl mx-auto rounded-3xl bg-white p-6 shadow-sm border-2 transition-colors ${
        flashState === 'good'
          ? 'border-emerald-400 bg-emerald-50/40'
          : flashState === 'bad'
          ? 'border-rose-400 bg-rose-50/40'
          : 'border-sky-100'
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-5">
        <div className="rounded-xl bg-amber-100 text-amber-900 font-black px-3.5 py-1.5 text-sm">
          ⏱ {timeLeft}s
        </div>
        <div className="rounded-xl bg-emerald-100 text-emerald-800 font-black px-3.5 py-1.5 text-sm">
          Điểm: {score} {combo >= 3 && `🔥 x${combo}`}
        </div>
      </div>

      <div className="text-center mb-6">
        <button
          onClick={() => speakEnglish(round.target.word)}
          className="inline-flex items-center gap-2.5 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white px-6 py-3.5 font-black text-xl shadow-md cursor-pointer"
        >
          <Volume2 className="w-6 h-6" />
          <span>{round.target.word}</span>
        </button>
        <p className="text-xs font-bold text-slate-400 mt-2">Bấm vào loa để nghe lại</p>
      </div>

      <div className="grid grid-cols-2 gap-3.5">
        {round.choices.map((item) => (
          <button
            key={item.word}
            onClick={() => handlePick(item)}
            className="btn-3d-white rounded-2xl p-5 flex flex-col items-center gap-1.5 cursor-pointer"
          >
            <span className="text-5xl">{item.emoji}</span>
            <span className="text-sm font-bold text-slate-600">{item.vi}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
