'use client';

import React, { useState } from 'react';
import { Volume2, CheckCircle2, XCircle, RotateCcw, Award, Mic } from 'lucide-react';
import { speakEnglish } from '@/lib/speech';
import { playSFX } from '@/lib/sfx';

interface G1Term1RevisionProps {
  onEarnCoins: (coins: number) => void;
}

const TASK1_ITEMS = [
  { id: 't1-1', audio: 'A', options: ['A', 'B'], answer: 'A' },
  { id: 't1-2', audio: 'C', options: ['C', 'D'], answer: 'C' },
  { id: 't1-3', audio: 'B', options: ['B', 'D'], answer: 'B' },
  { id: 't1-4', audio: 'E', options: ['I', 'E'], answer: 'E' },
];

const TASK2_ITEMS = [
  { id: 't2-1', audio: 'Cat', a: { emoji: '🐱', label: 'Cat' }, b: { emoji: '🐶', label: 'Dog' }, answer: 'a' },
  { id: 't2-2', audio: 'Apple', a: { emoji: '🍎', label: 'Apple' }, b: { emoji: '🧁', label: 'Cake' }, answer: 'a' },
  { id: 't2-3', audio: 'Bike', a: { emoji: '🚲', label: 'Bike' }, b: { emoji: '🚗', label: 'Car' }, answer: 'a' },
  { id: 't2-4', audio: 'Pen', a: { emoji: '✏️', label: 'Pencil' }, b: { emoji: '🖊️', label: 'Pen' }, answer: 'b' },
];

const TASK3_ITEMS = [
  { id: 't3-1', emoji: '✏️', audio: 'This is a pencil.', answer: 'tick', explain: 'Đúng (✓): Hình là cây bút chì (pencil).' },
  { id: 't3-2', emoji: '🎒', audio: 'This is a book.', answer: 'cross', explain: 'Sai (✗): Hình là cặp sách (bag), không phải book.' },
  { id: 't3-3', emoji: '🩷', audio: 'It is pink.', answer: 'tick', explain: 'Đúng (✓): Màu hồng (pink).' },
  { id: 't3-4', emoji: '🍟', audio: 'I like chips.', answer: 'tick', explain: 'Đúng (✓): Bé đang ăn khoai tây chiên (chips).' },
];

const TASK4_ITEMS = [
  { id: 't4-1', emoji: '🚲', scrambled: ['b', 'k', 'i', 'e'], answer: 'bike', vi: 'Xe đạp' },
  { id: 't4-2', emoji: '🍪', scrambled: ['i', 'o', 'k', 'o', 'e', 'c'], answer: 'cookie', vi: 'Bánh quy' },
  { id: 't4-3', emoji: '🍗', scrambled: ['n', 'k', 'c', 'e', 'h', 'i', 'c'], answer: 'chicken', vi: 'Thịt gà' },
  { id: 't4-4', emoji: '🪑', scrambled: ['d', 'k', 'e', 's'], answer: 'desk', vi: 'Cái bàn học' },
];

const TASK5_ITEMS = [
  {
    id: 't5-1',
    items: [
      { key: 'A', emoji: '🎒', word: 'Bag' },
      { key: 'B', emoji: '🏀', word: 'Ball' },
      { key: 'C', emoji: '🪑', word: 'Desk' },
    ],
    answer: 'C',
    explain: 'Desk bắt đầu bằng âm /d/, còn Bag và Ball bắt đầu bằng âm /b/.',
  },
  {
    id: 't5-2',
    items: [
      { key: 'A', emoji: '🐦', word: 'Bird' },
      { key: 'B', emoji: '🥛', word: 'Milk' },
      { key: 'C', emoji: '🐟', word: 'Fish' },
    ],
    answer: 'A',
    explain: 'Bird là con chim (vần /ɜː/), còn Milk và Fish cùng là đồ ăn/uống có âm /ɪ/.',
  },
  {
    id: 't5-3',
    items: [
      { key: 'A', emoji: '🚪', word: 'Door' },
      { key: 'B', emoji: '🐶', word: 'Dog' },
      { key: 'C', emoji: '🐱', word: 'Cat' },
    ],
    answer: 'C',
    explain: 'Cat bắt đầu bằng âm /k/, còn Door và Dog bắt đầu bằng âm /d/.',
  },
];

const TASK6_ITEMS = [
  { id: 't6-1', emoji: '🍰', prefix: 'I have a', opts: ['cake', 'candy'], answer: 'cake' },
  { id: 't6-2', emoji: '🍟', prefix: 'I like', opts: ['fish', 'chips'], answer: 'chips' },
  { id: 't6-3', emoji: '🦆', prefix: 'This is a', opts: ['dog', 'duck'], answer: 'duck' },
  { id: 't6-4', emoji: '👦', prefix: 'I am', opts: ['Bill', 'Mary'], answer: 'Bill' },
];

const TASK7_GRID = [
  ['p', 'e', 'n', 'c', 'i', 'l'],
  ['f', 'i', 's', 'h', 'c', 'x'],
  ['o', 't', 'm', 'e', 'a', 'b'],
  ['n', 'b', 'i', 'd', 'k', 'o'],
  ['b', 'e', 'l', 'l', 'e', 'o'],
  ['h', 'b', 'k', 'q', 'd', 'k'],
];
const TASK7_WORDS = [
  { word: 'pencil', emoji: '✏️', cells: ['0-0', '0-1', '0-2', '0-3', '0-4', '0-5'] },
  { word: 'bell', emoji: '🔔', cells: ['4-0', '4-1', '4-2', '4-3'] },
  { word: 'milk', emoji: '🥛', cells: ['2-2', '3-2', '4-2', '5-2'] },
  { word: 'cake', emoji: '🧁', cells: ['1-4', '2-4', '3-4', '4-4'] },
  { word: 'fish', emoji: '🐟', cells: ['1-0', '1-1', '1-2', '1-3'] },
  { word: 'book', emoji: '📘', cells: ['2-5', '3-5', '4-5', '5-5'] },
];

const TASK8_ITEMS = [
  { id: 't8-1', emoji: '🍗', word: 'Chicken', opts: ['Ii', 'Ee', 'Dd'], answer: 'Ii', explain: 'Ch-i-cken có âm /ɪ/ (chữ Ii).' },
  { id: 't8-2', emoji: '🚗', word: 'Car', opts: ['Ee', 'Bb', 'Cc'], answer: 'Cc', explain: 'Car bắt đầu bằng chữ Cc.' },
  { id: 't8-3', emoji: '🐱', word: 'Cat', opts: ['Bb', 'Aa', 'Dd'], answer: 'Aa', explain: 'C-a-t có âm /æ/ (chữ Aa).' },
  { id: 't8-4', emoji: '🔴', word: 'Red', opts: ['Aa', 'Ii', 'Ee'], answer: 'Ee', explain: 'R-e-d có âm /e/ (chữ Ee).' },
];

const TASK9_ITEMS = [
  { id: 't9-1', sent: 'This is a desk.', a: { emoji: '🪑', label: 'Desk' }, b: { emoji: '🐶', label: 'Dog' }, answer: 'a' },
  { id: 't9-2', sent: 'This is my bag.', a: { emoji: '🎒', label: 'Bag' }, b: { emoji: '👒', label: 'Hat' }, answer: 'a' },
  { id: 't9-3', sent: 'I like chicken.', a: { emoji: '🧁', label: 'Cake' }, b: { emoji: '🍗', label: 'Chicken' }, answer: 'b' },
  { id: 't9-4', sent: 'I have a pen.', a: { emoji: '✏️', label: 'Pencil' }, b: { emoji: '🖊️', label: 'Pen' }, answer: 'b' },
];

const TASK10_ITEMS = [
  { id: 't10-1', sent: '1. This is my hat.', answer: 'b' },
  { id: 't10-2', sent: '2. This is my apple.', answer: 'a' },
  { id: 't10-3', sent: '3. This is my dog.', answer: 'c' },
];
const TASK10_PICS = [
  { key: 'a', emoji: '🍎', label: 'Apple' },
  { key: 'b', emoji: '👒', label: 'Hat' },
  { key: 'c', emoji: '🐶', label: 'Dog' },
];

const SPEAKING_PARTS = [
  {
    part: 'Part 1. Interview (2 pts)',
    q: 'Hello! Nice to meet you. What is your name?',
    sample: "Hi! Nice to meet you, too. I'm Minh Anh.",
  },
  {
    part: 'Part 2. Point and say (5 pts)',
    q: 'What is this? (🎒 bag / 🚗 car) — What do you have? — What do you like?',
    sample: 'This is my bag. I have a bike. I like chicken.',
  },
  {
    part: 'Part 3. Communicative Q&A (2 pts)',
    q: 'What letter is this? What sound does it make? (Letter B / ball, Letter C / cat)',
    sample: "It's letter B. /b/ - ball. It's letter C. /k/ - cat.",
  },
  {
    part: 'Goodbye (1 pt)',
    q: 'Goodbye. / Bye.',
    sample: 'Goodbye! See you again!',
  },
];

export default function G1Term1Revision({ onEarnCoins }: G1Term1RevisionProps) {
  const [task, setTask] = useState<number>(1);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [task4Inputs, setTask4Inputs] = useState<Record<string, number[]>>({});
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [speakingDone, setSpeakingDone] = useState<number[]>([]);
  const [rewarded, setRewarded] = useState(false);

  const pickAnswer = (key: string, val: string, isCorrect: boolean) => {
    setAnswers((prev) => ({ ...prev, [key]: val }));
    playSFX(isCorrect ? 'ting' : 'bup');
  };

  const toggleTask4Letter = (itemId: string, letterIdx: number, fromBuilt: boolean) => {
    setTask4Inputs((prev) => {
      const cur = prev[itemId] || [];
      const next = fromBuilt ? cur.filter((_, i) => i !== letterIdx) : [...cur, letterIdx];
      const item = TASK4_ITEMS.find((x) => x.id === itemId);
      if (item && next.length === item.scrambled.length) {
        const word = next.map((i) => item.scrambled[i]).join('');
        if (word === item.answer) {
          playSFX('ting');
          speakEnglish(item.answer);
        } else {
          playSFX('bup');
        }
      }
      return { ...prev, [itemId]: next };
    });
  };

  const foundCellSet = new Set(
    TASK7_WORDS.filter((w) => foundWords.includes(w.word)).flatMap((w) => w.cells)
  );

  const handleCompleteRevision = () => {
    if (!rewarded) {
      setRewarded(true);
      onEarnCoins(80);
      playSFX('ting');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Header Banner matching PDF Revision theme */}
      <div className="rounded-3xl bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white p-5 sm:p-6 shadow-md flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-block text-xs font-extrabold uppercase bg-white/20 px-3 py-1 rounded-full mb-1">
            Lớp 1 · SGK Global Success · Học kì 1
          </span>
          <h2 className="text-2xl font-black">📝 Revision – Ôn tập Học kì 1 (10 Tasks + Speaking)</h2>
          <p className="text-xs sm:text-sm text-fuchsia-100 mt-0.5">
            Xây dựng chuẩn theo phiếu ôn tập TLBT G1 GS - T1 Revision
          </p>
        </div>
        <button
          onClick={handleCompleteRevision}
          className="btn-3d-amber rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-black inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Award className="w-4 h-4" />
          {rewarded ? 'Đã nhận +80 xu ✓' : 'Hoàn thành & Nhận +80 xu'}
        </button>
      </div>

      {/* Task Switcher Bar (Task 1..10 + Speaking) */}
      <div className="flex flex-wrap gap-1.5">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((n) => (
          <button
            key={n}
            onClick={() => setTask(n)}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer transition ${
              task === n
                ? 'bg-fuchsia-600 text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-fuchsia-50'
            }`}
          >
            {n === 11 ? '🎙️ Speaking' : `Task ${n}`}
          </button>
        ))}
      </div>

      {/* TASK 1: Listen and colour the correct letters */}
      {task === 1 && (
        <div className="rounded-3xl bg-white p-6 shadow-sm border-2 border-fuchsia-100 space-y-4">
          <h3 className="font-black text-lg text-slate-800">Task 1. Listen and colour the correct letters.</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TASK1_ITEMS.map((item, idx) => {
              const chosen = answers[item.id];
              return (
                <div key={item.id} className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="font-black text-slate-500">{idx + 1}.</span>
                    <button
                      onClick={() => speakEnglish(item.audio)}
                      className="btn-3d-sky rounded-xl px-3 py-2 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" /> Nghe
                    </button>
                  </div>
                  <div className="flex gap-2">
                    {item.options.map((opt) => {
                      const isSel = chosen === opt;
                      const isRight = opt === item.answer;
                      return (
                        <button
                          key={opt}
                          onClick={() => pickAnswer(item.id, opt, isRight)}
                          className={`w-12 h-12 rounded-2xl font-black text-xl border-2 cursor-pointer transition ${
                            isSel
                              ? isRight
                                ? 'bg-emerald-400 border-emerald-600 text-white'
                                : 'bg-rose-400 border-rose-600 text-white'
                              : 'bg-white border-slate-300 text-slate-700 hover:bg-amber-50'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TASK 2: Listen and tick (✓) */}
      {task === 2 && (
        <div className="rounded-3xl bg-white p-6 shadow-sm border-2 border-fuchsia-100 space-y-4">
          <h3 className="font-black text-lg text-slate-800">Task 2. Listen and tick (✓).</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TASK2_ITEMS.map((item, idx) => {
              const chosen = answers[item.id];
              return (
                <div key={item.id} className="rounded-2xl bg-amber-50/40 border-2 border-amber-200 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-black text-slate-700">Câu {idx + 1}</span>
                    <button
                      onClick={() => speakEnglish(item.audio)}
                      className="btn-3d-sky rounded-xl px-3 py-1.5 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" /> Nghe từ
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {(['a', 'b'] as const).map((k) => {
                      const opt = item[k];
                      const isSel = chosen === k;
                      const isRight = k === item.answer;
                      return (
                        <button
                          key={k}
                          onClick={() => pickAnswer(item.id, k, isRight)}
                          className={`rounded-2xl p-3 border-2 text-center cursor-pointer ${
                            isSel
                              ? isRight
                                ? 'bg-emerald-50 border-emerald-500'
                                : 'bg-rose-50 border-rose-400'
                              : 'bg-white border-amber-200 hover:border-sky-400'
                          }`}
                        >
                          <div className="text-4xl mb-1">{opt.emoji}</div>
                          <div className="text-xs font-black text-slate-600">
                            {k.toUpperCase()} {isSel && (isRight ? '✓' : '✗')}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TASK 3: Listen and tick (✓) or cross (✗) */}
      {task === 3 && (
        <div className="rounded-3xl bg-white p-6 shadow-sm border-2 border-fuchsia-100 space-y-4">
          <h3 className="font-black text-lg text-slate-800">Task 3. Listen and tick (✓) or cross (✗).</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TASK3_ITEMS.map((item, idx) => {
              const chosen = answers[item.id];
              return (
                <div key={item.id} className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-center">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-black text-slate-600">Hình {idx + 1}</span>
                    <button
                      onClick={() => speakEnglish(item.audio)}
                      className="btn-3d-sky rounded-xl px-3 py-1.5 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" /> Nghe câu
                    </button>
                  </div>
                  <div className="text-5xl my-3">{item.emoji}</div>
                  <div className="flex justify-center gap-3">
                    <button
                      onClick={() => pickAnswer(item.id, 'tick', item.answer === 'tick')}
                      className={`px-5 py-2 rounded-xl font-black text-sm border-2 inline-flex items-center gap-1 cursor-pointer ${
                        chosen === 'tick'
                          ? item.answer === 'tick'
                            ? 'bg-emerald-500 border-emerald-600 text-white'
                            : 'bg-rose-500 border-rose-600 text-white'
                          : 'bg-white border-slate-300 text-emerald-700'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" /> Đúng (✓)
                    </button>
                    <button
                      onClick={() => pickAnswer(item.id, 'cross', item.answer === 'cross')}
                      className={`px-5 py-2 rounded-xl font-black text-sm border-2 inline-flex items-center gap-1 cursor-pointer ${
                        chosen === 'cross'
                          ? item.answer === 'cross'
                            ? 'bg-emerald-500 border-emerald-600 text-white'
                            : 'bg-rose-500 border-rose-600 text-white'
                          : 'bg-white border-slate-300 text-rose-600'
                      }`}
                    >
                      <XCircle className="w-4 h-4" /> Sai (✗)
                    </button>
                  </div>
                  {chosen && <p className="text-xs font-bold text-slate-600 mt-2">{item.explain}</p>}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TASK 4: Reorder the letters to make the words */}
      {task === 4 && (
        <div className="rounded-3xl bg-white p-6 shadow-sm border-2 border-fuchsia-100 space-y-4">
          <h3 className="font-black text-lg text-slate-800">Task 4. Reorder the letters to make the words.</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TASK4_ITEMS.map((item, idx) => {
              const built = task4Inputs[item.id] || [];
              const attempt = built.map((i) => item.scrambled[i]).join('');
              const isSolved = attempt === item.answer;
              return (
                <div key={item.id} className="rounded-2xl bg-sky-50/50 border-2 border-sky-100 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-black text-slate-700">
                      {idx + 1}. {item.emoji} ({item.vi})
                    </span>
                    <button
                      onClick={() => setTask4Inputs((p) => ({ ...p, [item.id]: [] }))}
                      className="text-xs font-bold text-slate-500 hover:text-slate-800 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Xếp lại
                    </button>
                  </div>
                  <div className="min-h-[44px] rounded-xl bg-white border-2 border-dashed border-sky-300 px-3 py-2 flex flex-wrap gap-1.5 items-center mb-3">
                    {built.length === 0 ? (
                      <span className="text-xs text-slate-400 font-bold">Bấm các chữ cái bên dưới...</span>
                    ) : (
                      built.map((li, pos) => (
                        <button
                          key={pos}
                          onClick={() => toggleTask4Letter(item.id, pos, true)}
                          className={`px-2.5 py-1 rounded-lg font-black text-sm cursor-pointer ${
                            isSolved ? 'bg-emerald-500 text-white' : 'bg-sky-500 text-white'
                          }`}
                        >
                          {item.scrambled[li]}
                        </button>
                      ))
                    )}
                    {isSolved && <span className="ml-auto text-xs font-black text-emerald-600">Đúng ✓</span>}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {item.scrambled.map((ch, i) =>
                      built.includes(i) ? null : (
                        <button
                          key={i}
                          onClick={() => toggleTask4Letter(item.id, i, false)}
                          className="btn-3d-white rounded-lg px-3 py-1.5 font-black text-sm cursor-pointer"
                        >
                          {ch}
                        </button>
                      )
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TASK 5: Odd one out */}
      {task === 5 && (
        <div className="rounded-3xl bg-white p-6 shadow-sm border-2 border-fuchsia-100 space-y-4">
          <h3 className="font-black text-lg text-slate-800">Task 5. Say the words and tick (✓) the odd one out.</h3>
          {TASK5_ITEMS.map((row, idx) => {
            const chosen = answers[row.id];
            return (
              <div key={row.id} className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                <div className="font-black text-sm text-slate-600 mb-3">Câu {idx + 1}: Chọn hình khác loại</div>
                <div className="grid grid-cols-3 gap-3">
                  {row.items.map((it) => {
                    const isSel = chosen === it.key;
                    const isRight = it.key === row.answer;
                    return (
                      <button
                        key={it.key}
                        onClick={() => {
                          speakEnglish(it.word);
                          pickAnswer(row.id, it.key, isRight);
                        }}
                        className={`rounded-2xl p-3 border-2 text-center cursor-pointer ${
                          isSel
                            ? isRight
                              ? 'bg-emerald-50 border-emerald-500'
                              : 'bg-rose-50 border-rose-400'
                            : 'bg-white border-slate-200 hover:border-sky-400'
                        }`}
                      >
                        <div className="text-4xl mb-1">{it.emoji}</div>
                        <div className="font-black text-xs text-slate-700">
                          {it.key}. {it.word}
                        </div>
                      </button>
                    );
                  })}
                </div>
                {chosen && <p className="text-xs font-bold text-emerald-700 mt-2">💡 {row.explain}</p>}
              </div>
            );
          })}
        </div>
      )}

      {/* TASK 6: Look and trace/choose the correct words */}
      {task === 6 && (
        <div className="rounded-3xl bg-white p-6 shadow-sm border-2 border-fuchsia-100 space-y-4">
          <h3 className="font-black text-lg text-slate-800">Task 6. Look and choose the correct words.</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TASK6_ITEMS.map((item, idx) => {
              const chosen = answers[item.id];
              return (
                <div key={item.id} className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-center">
                  <div className="text-5xl mb-2">{item.emoji}</div>
                  <div className="font-extrabold text-base text-slate-800 mb-3">
                    {idx + 1}. {item.prefix} ___ .
                  </div>
                  <div className="flex justify-center gap-2.5">
                    {item.opts.map((o) => {
                      const isSel = chosen === o;
                      const isRight = o === item.answer;
                      return (
                        <button
                          key={o}
                          onClick={() => {
                            speakEnglish(`${item.prefix} ${o}`);
                            pickAnswer(item.id, o, isRight);
                          }}
                          className={`px-4 py-2 rounded-xl font-black text-sm border-2 cursor-pointer ${
                            isSel
                              ? isRight
                                ? 'bg-emerald-500 border-emerald-600 text-white'
                                : 'bg-rose-500 border-rose-600 text-white'
                              : 'bg-white border-slate-300 text-slate-700'
                          }`}
                        >
                          {o}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TASK 7: Find the words (6x6 Word Search) */}
      {task === 7 && (
        <div className="rounded-3xl bg-white p-6 shadow-sm border-2 border-fuchsia-100 space-y-4">
          <h3 className="font-black text-lg text-slate-800">Task 7. Find the words (Bấm vào từng hình để tìm từ trong bảng chữ!).</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="grid grid-cols-3 gap-2.5">
              {TASK7_WORDS.map((w) => {
                const found = foundWords.includes(w.word);
                return (
                  <button
                    key={w.word}
                    onClick={() => {
                      speakEnglish(w.word);
                      playSFX('ting');
                      if (!found) setFoundWords((prev) => [...prev, w.word]);
                    }}
                    className={`rounded-2xl p-3 border-2 text-center cursor-pointer ${
                      found ? 'bg-emerald-50 border-emerald-400' : 'bg-slate-50 border-slate-200 hover:border-sky-400'
                    }`}
                  >
                    <div className="text-3xl">{w.emoji}</div>
                    <div className="text-xs font-black mt-1 text-slate-700">
                      {found ? `${w.word} ✓` : 'Tìm từ 🔍'}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-6 gap-1.5 max-w-[280px] mx-auto">
              {TASK7_GRID.map((row, r) =>
                row.map((ch, c) => {
                  const active = foundCellSet.has(`${r}-${c}`);
                  return (
                    <div
                      key={`${r}-${c}`}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-base uppercase border-2 transition ${
                        active
                          ? 'bg-amber-300 border-amber-500 text-amber-950 scale-105'
                          : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      {ch}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* TASK 8: Look and choose the correct letters */}
      {task === 8 && (
        <div className="rounded-3xl bg-white p-6 shadow-sm border-2 border-fuchsia-100 space-y-4">
          <h3 className="font-black text-lg text-slate-800">Task 8. Look and choose the correct letters.</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TASK8_ITEMS.map((item, idx) => {
              const chosen = answers[item.id];
              return (
                <div key={item.id} className="rounded-2xl bg-emerald-50/40 border-2 border-emerald-200 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-4xl">{item.emoji}</span>
                    <button
                      onClick={() => speakEnglish(item.word)}
                      className="btn-3d-sky rounded-xl px-3 py-1.5 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" /> Hình {idx + 1}
                    </button>
                  </div>
                  <div className="flex gap-2 justify-center">
                    {item.opts.map((o) => {
                      const isSel = chosen === o;
                      const isRight = o === item.answer;
                      return (
                        <button
                          key={o}
                          onClick={() => pickAnswer(item.id, o, isRight)}
                          className={`px-4 py-2 rounded-xl font-black text-base border-2 cursor-pointer ${
                            isSel
                              ? isRight
                                ? 'bg-emerald-500 border-emerald-600 text-white'
                                : 'bg-rose-500 border-rose-600 text-white'
                              : 'bg-white border-slate-300 text-slate-700'
                          }`}
                        >
                          {o}
                        </button>
                      );
                    })}
                  </div>
                  {chosen && <p className="text-xs font-bold text-slate-600 mt-2 text-center">{item.explain}</p>}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TASK 9: Read and put a tick (✓) in the correct box */}
      {task === 9 && (
        <div className="rounded-3xl bg-white p-6 shadow-sm border-2 border-fuchsia-100 space-y-4">
          <h3 className="font-black text-lg text-slate-800">Task 9. Read and put a tick (✓) in the correct box.</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TASK9_ITEMS.map((item, idx) => {
              const chosen = answers[item.id];
              return (
                <div key={item.id} className="rounded-2xl bg-amber-50/40 border-2 border-amber-200 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-black text-slate-800">
                      {idx + 1}. {item.sent}
                    </span>
                    <button
                      onClick={() => speakEnglish(item.sent)}
                      className="text-sky-600 hover:text-sky-800 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {(['a', 'b'] as const).map((k) => {
                      const opt = item[k];
                      const isSel = chosen === k;
                      const isRight = k === item.answer;
                      return (
                        <button
                          key={k}
                          onClick={() => pickAnswer(item.id, k, isRight)}
                          className={`rounded-2xl p-3 border-2 text-center cursor-pointer ${
                            isSel
                              ? isRight
                                ? 'bg-emerald-50 border-emerald-500'
                                : 'bg-rose-50 border-rose-400'
                              : 'bg-white border-amber-200'
                          }`}
                        >
                          <div className="text-4xl">{opt.emoji}</div>
                          <div className="text-xs font-black mt-1">
                            {k.toUpperCase()} {isSel && (isRight ? '✓' : '✗')}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TASK 10: Trace and match */}
      {task === 10 && (
        <div className="rounded-3xl bg-white p-6 shadow-sm border-2 border-fuchsia-100 space-y-4">
          <h3 className="font-black text-lg text-slate-800">Task 10. Read and match (Nối câu với hình đúng).</h3>
          <div className="space-y-3">
            {TASK10_ITEMS.map((item) => {
              const chosen = answers[item.id];
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-lime-50/60 border-2 border-lime-200 p-4 flex flex-wrap items-center justify-between gap-3"
                >
                  <button
                    onClick={() => speakEnglish(item.sent.slice(3))}
                    className="font-black text-base text-slate-800 inline-flex items-center gap-2 cursor-pointer"
                  >
                    {item.sent} <Volume2 className="w-4 h-4 text-sky-600" />
                  </button>
                  <div className="flex gap-2">
                    {TASK10_PICS.map((p) => {
                      const isSel = chosen === p.key;
                      const isRight = p.key === item.answer;
                      return (
                        <button
                          key={p.key}
                          onClick={() => pickAnswer(item.id, p.key, isRight)}
                          className={`px-3.5 py-2 rounded-xl border-2 text-xl cursor-pointer ${
                            isSel
                              ? isRight
                                ? 'bg-emerald-500 border-emerald-600 text-white'
                                : 'bg-rose-500 border-rose-600 text-white'
                              : 'bg-white border-slate-200'
                          }`}
                        >
                          {p.emoji}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SPEAKING TEST EXAMPLE (Page 29 of PDF) */}
      {task === 11 && (
        <div className="rounded-3xl bg-white p-6 shadow-sm border-2 border-amber-200 space-y-4">
          <div className="flex items-center gap-3">
            <img
              src="./mascot-owl.jpg"
              alt="Cú Mèo Thông Thái"
              className="w-14 h-14 rounded-2xl object-cover border-2 border-amber-200"
            />
            <div>
              <h3 className="font-black text-lg text-slate-800">🎙️ Speaking Test Example (10 điểm)</h3>
              <p className="text-xs text-slate-500">
                Luyện thi nói cuối Học kì 1 theo đúng bảng chấm điểm trong phiếu ôn tập
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {SPEAKING_PARTS.map((sp, i) => {
              const done = speakingDone.includes(i);
              return (
                <div key={i} className="rounded-2xl bg-amber-50/50 border-2 border-amber-200 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-black text-amber-800 uppercase">{sp.part}</span>
                    <button
                      onClick={() => speakEnglish(sp.q)}
                      className="btn-3d-sky rounded-xl px-3 py-1 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Cô giáo hỏi
                    </button>
                  </div>
                  <div className="font-black text-slate-800 text-sm mb-2">👩‍🏫 {sp.q}</div>
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-white rounded-xl p-3 border border-amber-100">
                    <span className="text-xs sm:text-sm font-bold text-emerald-700">
                      💬 Mẫu trả lời: {sp.sample}
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => speakEnglish(sp.sample)}
                        className="rounded-lg bg-sky-100 text-sky-800 px-2.5 py-1 text-xs font-extrabold cursor-pointer"
                      >
                        🔊 Nghe mẫu
                      </button>
                      <button
                        onClick={() => {
                          playSFX('ting');
                          if (!done) setSpeakingDone((prev) => [...prev, i]);
                        }}
                        className={`rounded-lg px-2.5 py-1 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer ${
                          done ? 'bg-emerald-500 text-white' : 'bg-amber-400 text-amber-950'
                        }`}
                      >
                        <Mic className="w-3.5 h-3.5" /> {done ? 'Đã nói xong ✓' : 'Bé đã nói'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
