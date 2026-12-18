'use client';

import React, { useState } from 'react';
import { Mic, Volume2, Sparkles, ArrowRight } from 'lucide-react';
import { speakEnglish } from '@/lib/speech';
import { playSFX } from '@/lib/sfx';

interface MSpeakPracticeProps {
  onCompleteOne: () => void;
}

const SENTENCES = [
  { emoji: '⚽', sent: 'I have a red ball', vi: 'Mình có một quả bóng đỏ' },
  { emoji: '📘', sent: 'This is my big book', vi: 'Đây là quyển sách lớn của mình' },
  { emoji: '🎂', sent: 'I like yummy cake', vi: 'Mình thích bánh kem ngon' },
  { emoji: '🇻🇳', sent: 'I am from Vietnam', vi: 'Mình đến từ Việt Nam' },
  { emoji: '🐬', sent: 'My favourite animal is dolphin', vi: 'Con vật yêu thích của mình là cá heo' },
];

export default function MSpeakPractice({ onCompleteOne }: MSpeakPracticeProps) {
  const [idx, setIdx] = useState(0);
  const [results, setResults] = useState<{ word: string; ok: boolean }[] | null>(null);
  const [score, setScore] = useState<number | null>(null);
  const [statusMsg, setStatusMsg] = useState(
    'Bấm nghe câu mẫu rồi đọc to — từ chuẩn tô xanh lá, từ cần sửa tô cam!'
  );

  const item = SENTENCES[idx % SENTENCES.length];

  const evaluate = (spoken: string, simulate = false) => {
    const words = item.sent.split(' ');
    const lower = spoken.toLowerCase();
    const res = words.map((w, i) => ({
      word: w,
      ok: simulate ? i !== 2 : lower.includes(w.toLowerCase().replace(/[^a-z]/g, '')),
    }));
    const good = res.filter((r) => r.ok).length;
    const pct = Math.round((good / words.length) * 100);
    setResults(res);
    setScore(pct);
    setStatusMsg(
      pct >= 80
        ? '🌟 Phát âm rất chuẩn! Bấm vào từ màu cam (nếu có) để nghe đọc chậm.'
        : '💪 Bé đọc khá tốt! Bấm vào từ màu cam để nghe chậm và đọc lại nhé.'
    );
    playSFX('ting');
    if (!simulate) {
      onCompleteOne();
    }
  };

  const startMic = () => {
    interface SpeechRecognitionLike {
      lang: string;
      onresult: ((e: { results?: ArrayLike<ArrayLike<{ transcript?: string }>> }) => void) | null;
      onerror: (() => void) | null;
      start: () => void;
    }
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SR = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SR) {
      setStatusMsg('Trình duyệt không hỗ trợ micro — bấm "Chấm thử mẫu M-Speak" để xem kết quả nhé!');
      return;
    }
    try {
      const rec = new SR();
      rec.lang = 'en-US';
      setStatusMsg('🎙️ Đang nghe bé đọc cả câu...');
      rec.onresult = (e) => {
        const text = e.results?.[0]?.[0]?.transcript || '';
        evaluate(text, false);
      };
      rec.onerror = () => {
        setStatusMsg('Chưa nghe rõ micro — bấm "Chấm thử mẫu M-Speak" để test nhé!');
      };
      rec.start();
    } catch {
      evaluate('', true);
    }
  };

  return (
    <div className="max-w-2xl mx-auto rounded-3xl bg-white p-6 shadow-sm border-2 border-violet-100 text-center">
      <span className="inline-flex items-center gap-1 text-xs font-extrabold bg-violet-100 text-violet-800 px-3 py-1 rounded-full mb-3">
        <Sparkles className="w-3.5 h-3.5" /> Luyện nói M-Speak · Tô màu từng từ
      </span>
      <div className="text-6xl my-2">{item.emoji}</div>
      <div className="text-sm font-bold text-slate-500 mb-3">{item.vi}</div>

      <div className="flex flex-wrap justify-center gap-2 my-4">
        {results
          ? results.map((r, i) => (
              <button
                key={i}
                onClick={() => speakEnglish(r.word, { slow: true })}
                className={`px-3.5 py-2 rounded-2xl font-black text-lg border-2 cursor-pointer ${
                  r.ok
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-700'
                    : 'bg-orange-50 border-orange-400 text-orange-700'
                }`}
              >
                {r.word} {r.ok ? '✓' : '🔊'}
              </button>
            ))
          : item.sent.split(' ').map((w, i) => (
              <button
                key={i}
                onClick={() => speakEnglish(w, { slow: true })}
                className="px-3.5 py-2 rounded-2xl font-black text-lg bg-slate-100 border-2 border-slate-200 text-slate-700 cursor-pointer hover:bg-sky-50"
              >
                {w}
              </button>
            ))}
      </div>

      {score !== null && (
        <div className="text-2xl font-black text-emerald-600 mb-2">Điểm phát âm: {score}%</div>
      )}
      <p className="text-xs sm:text-sm font-bold text-slate-600 mb-5">{statusMsg}</p>

      <div className="flex flex-wrap justify-center gap-2.5">
        <button
          onClick={() => speakEnglish(item.sent)}
          className="btn-3d-sky rounded-2xl px-4 py-2.5 text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Volume2 className="w-4 h-4" /> Nghe câu mẫu
        </button>
        <button
          onClick={startMic}
          className="btn-3d-amber rounded-2xl px-4 py-2.5 text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Mic className="w-4 h-4" /> Đọc bằng Micro
        </button>
        <button
          onClick={() => evaluate('', true)}
          className="btn-3d-emerald rounded-2xl px-4 py-2.5 text-sm font-extrabold cursor-pointer"
        >
          ✨ Chấm thử mẫu
        </button>
        <button
          onClick={() => {
            setIdx((n) => n + 1);
            setResults(null);
            setScore(null);
            setStatusMsg('Bấm nghe câu mẫu rồi đọc to nhé!');
          }}
          className="btn-3d-white rounded-2xl px-4 py-2.5 text-sm font-extrabold inline-flex items-center gap-1 cursor-pointer"
        >
          Câu tiếp <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
