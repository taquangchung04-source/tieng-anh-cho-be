'use client';

import React, { useEffect, useState } from 'react';
import { Volume2, Snail, X, CheckCircle2, Sparkles, ArrowRight, RotateCcw, Lightbulb } from 'lucide-react';
import type { Question } from '@/data/curriculum';
import { speakEnglish, stopSpeaking } from '@/lib/speech';

interface LessonPlayerProps {
  title: string;
  subtitle: string;
  questions: Question[];
  rewardCoins: number;
  mascotEmoji: string;
  soundEnabled: boolean;
  onComplete: (result: { correctCount: number; total: number; stars: number; coinsEarned: number }) => void;
  onExit: () => void;
}

export default function LessonPlayer({
  title,
  subtitle,
  questions,
  rewardCoins,
  mascotEmoji,
  soundEnabled,
  onComplete,
  onExit,
}: LessonPlayerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [builtWords, setBuiltWords] = useState<string[]>([]);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [correctCount, setCorrectCount] = useState(0);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[currentIndex];
  const progressPct = Math.round(((currentIndex + (status !== 'idle' ? 1 : 0)) / questions.length) * 100);

  // Auto-play audio when entering a new question
  useEffect(() => {
    if (!finished && soundEnabled && currentQuestion?.audioText) {
      const timer = setTimeout(() => {
        speakEnglish(currentQuestion.audioText);
      }, 250);
      return () => clearTimeout(timer);
    }
    return () => stopSpeaking();
  }, [currentIndex, finished, soundEnabled, currentQuestion]);

  // Lock background page scroll while LessonPlayer overlay is open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Escape key closes exit confirm modal
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showExitConfirm) {
        setShowExitConfirm(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [showExitConfirm]);

  const handleSelectOption = (optionId: string) => {
    if (status !== 'idle') return;
    setSelectedOptionId(optionId);
    const isCorrect = optionId === currentQuestion.correctOptionId;
    if (isCorrect) {
      setStatus('correct');
      setCorrectCount((c) => c + 1);
      if (soundEnabled && currentQuestion.audioText) {
        speakEnglish(currentQuestion.audioText);
      }
    } else {
      setStatus('wrong');
    }
  };

  const handleToggleWord = (word: string, fromBuilt: boolean, idx: number) => {
    if (status !== 'idle') return;
    if (fromBuilt) {
      setBuiltWords((prev) => prev.filter((_, i) => i !== idx));
    } else {
      setBuiltWords((prev) => [...prev, word]);
    }
  };

  const handleCheckSentence = () => {
    if (status !== 'idle' || builtWords.length === 0) return;
    const attempt = builtWords.join(' ').trim().toLowerCase();
    const expected = (currentQuestion.correctSentence || '').trim().toLowerCase();
    if (attempt === expected) {
      setStatus('correct');
      setCorrectCount((c) => c + 1);
      if (soundEnabled && currentQuestion.audioText) {
        speakEnglish(currentQuestion.audioText);
      }
    } else {
      setStatus('wrong');
    }
  };

  const handleNext = () => {
    stopSpeaking();
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedOptionId(null);
      setBuiltWords([]);
      setStatus('idle');
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    const accuracy = Math.round((correctCount / questions.length) * 100);
    const stars = accuracy >= 90 ? 3 : accuracy >= 60 ? 2 : 1;
    const coinsEarned = Math.round((rewardCoins * Math.max(accuracy, 40)) / 100);

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-sky-100/95 backdrop-blur-sm p-4">
        <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-xl border-2 border-amber-200 text-center">
          <img
            src="./mascot-owl-cheer.jpg"
            alt="Cú Mèo Thông Thái ăn mừng"
            className="w-24 h-24 rounded-full object-cover mx-auto mb-3 border-4 border-amber-200 shadow-md animate-float"
          />
          <div className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-sm font-extrabold text-amber-800 mb-3">
            <Sparkles className="w-4 h-4" /> Hoàn thành bài học!
          </div>
          <h2 className="text-2xl font-black text-slate-800 mb-1">{title}</h2>
          <p className="text-sm text-slate-500 mb-5">Cú Thám Hiểm rất tự hào về bé!</p>

          <div className="flex justify-center gap-2 text-4xl mb-6">
            {[1, 2, 3].map((s) => (
              <span key={s} className={s <= stars ? 'text-amber-400 drop-shadow-sm' : 'text-slate-200'}>
                ★
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3">
              <div className="text-xs font-bold text-emerald-700 uppercase">Chính xác</div>
              <div className="text-2xl font-black text-emerald-600">{accuracy}%</div>
              <div className="text-xs text-slate-500">
                {correctCount}/{questions.length} câu đúng
              </div>
            </div>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3">
              <div className="text-xs font-bold text-amber-700 uppercase">Thưởng Xu</div>
              <div className="text-2xl font-black text-amber-600">+{coinsEarned}</div>
              <div className="text-xs text-slate-500">Dùng mua sticker</div>
            </div>
          </div>

          <button
            id="btn-finish-lesson"
            onClick={() => onComplete({ correctCount, total: questions.length, stars, coinsEarned })}
            className="w-full btn-3d-amber rounded-2xl py-3.5 font-extrabold text-lg cursor-pointer"
          >
            Nhận thưởng & Về bản đồ
          </button>
        </div>
      </div>
    );
  }

  // Remaining words in wordBank for sentence-build
  const remainingWords = (() => {
    if (currentQuestion.type !== 'sentence-build' || !currentQuestion.wordBank) return [];
    const used = [...builtWords];
    return currentQuestion.wordBank.filter((w) => {
      const idx = used.indexOf(w);
      if (idx !== -1) {
        used.splice(idx, 1);
        return false;
      }
      return true;
    });
  })();

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-gradient-to-b from-sky-100 via-white to-emerald-50 overflow-y-auto">
      {/* Top Bar */}
      <header className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-slate-200 px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center gap-3">
          <button
            id="btn-exit-lesson"
            onClick={() => setShowExitConfirm(true)}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
            aria-label="Thoát bài học"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex-1">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-1">
              <span className="truncate">{title}</span>
              <span>
                Câu {currentIndex + 1}/{questions.length}
              </span>
            </div>
            <div className="h-3 w-full rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-300"
                style={{ width: `${Math.max(progressPct, 8)}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Question Area */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-6 max-w-2xl mx-auto w-full">
        <div className="w-full rounded-3xl bg-white p-6 sm:p-8 shadow-md border-2 border-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="text-xs font-extrabold uppercase tracking-wide text-sky-700 bg-sky-100 px-3 py-1 rounded-full">
              {subtitle}
            </span>
            <div className="flex items-center gap-2">
              <button
                id="btn-speak-normal"
                onClick={() => speakEnglish(currentQuestion.audioText)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white px-3.5 py-2 text-sm font-bold shadow-sm cursor-pointer"
              >
                <Volume2 className="w-4 h-4" /> Nghe lại
              </button>
              <button
                id="btn-speak-slow"
                onClick={() => speakEnglish(currentQuestion.audioText, { slow: true })}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 px-3 py-2 text-sm font-bold cursor-pointer"
                title="Đọc chậm hơn cho bé dễ nghe"
              >
                <Snail className="w-4 h-4" /> Chậm
              </button>
            </div>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 mb-5">
            {currentQuestion.promptVi}
          </h2>

          {/* Visual cue for image-word / fill-blank / sentence-build */}
          {currentQuestion.visualEmoji && (
            <div className="flex flex-col items-center justify-center rounded-2xl bg-sky-50/80 border border-sky-100 py-5 px-4 mb-6">
              <div className="text-6xl mb-2">{currentQuestion.visualEmoji}</div>
              {currentQuestion.sentenceWithBlank && (
                <div className="text-2xl font-black text-slate-800 tracking-wide">
                  {currentQuestion.sentenceWithBlank}
                </div>
              )}
            </div>
          )}

          {/* Options Grid for multiple-choice */}
          {currentQuestion.options && (
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {currentQuestion.options.map((opt) => {
                const isSelected = selectedOptionId === opt.id;
                const isCorrectOpt = opt.id === currentQuestion.correctOptionId;
                let stateClass = 'btn-3d-white';
                if (status !== 'idle') {
                  if (isCorrectOpt) {
                    stateClass = 'bg-emerald-50 border-2 border-emerald-500 text-emerald-900 shadow-sm';
                  } else if (isSelected && !isCorrectOpt) {
                    stateClass = 'bg-rose-50 border-2 border-rose-400 text-rose-900';
                  } else {
                    stateClass = 'bg-slate-50 border-2 border-slate-200 text-slate-400 opacity-75';
                  }
                }
                return (
                  <button
                    key={opt.id}
                    id={`opt-${opt.id}`}
                    disabled={status !== 'idle'}
                    onClick={() => handleSelectOption(opt.id)}
                    className={`rounded-2xl p-4 text-center flex flex-col items-center justify-center gap-1.5 cursor-pointer transition ${stateClass}`}
                  >
                    {opt.emoji && <span className="text-4xl sm:text-5xl">{opt.emoji}</span>}
                    {(currentQuestion.type !== 'listen-image' || status !== 'idle') && (
                      <span className="text-lg font-extrabold">{opt.label}</span>
                    )}
                    {opt.sublabel && <span className="text-xs font-semibold text-slate-500">{opt.sublabel}</span>}
                  </button>
                );
              })}
            </div>
          )}

          {/* Sentence Builder */}
          {currentQuestion.type === 'sentence-build' && (
            <div>
              <div className="min-h-[64px] rounded-2xl border-2 border-dashed border-sky-300 bg-sky-50/50 p-3 flex flex-wrap gap-2 items-center mb-4">
                {builtWords.length === 0 ? (
                  <span className="text-sm font-semibold text-slate-400">
                    Bấm vào các từ bên dưới để ghép thành câu...
                  </span>
                ) : (
                  builtWords.map((word, idx) => (
                    <button
                      key={`${word}-${idx}`}
                      onClick={() => handleToggleWord(word, true, idx)}
                      className="rounded-xl bg-sky-500 text-white font-extrabold px-3.5 py-2 text-base shadow-sm cursor-pointer hover:bg-sky-600"
                    >
                      {word}
                    </button>
                  ))
                )}
              </div>

              <div className="flex flex-wrap gap-2.5 justify-center mb-5">
                {remainingWords.map((word, idx) => (
                  <button
                    key={`${word}-bank-${idx}`}
                    disabled={status !== 'idle'}
                    onClick={() => handleToggleWord(word, false, idx)}
                    className="btn-3d-white rounded-xl px-4 py-2.5 font-extrabold text-base cursor-pointer"
                  >
                    {word}
                  </button>
                ))}
              </div>

              {status === 'idle' && (
                <div className="flex gap-2">
                  <button
                    onClick={() => setBuiltWords([])}
                    className="rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-3 font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" /> Xếp lại
                  </button>
                  <button
                    id="btn-check-sentence"
                    disabled={builtWords.length === 0}
                    onClick={handleCheckSentence}
                    className="flex-1 btn-3d-emerald rounded-2xl py-3 font-extrabold text-base disabled:opacity-50 cursor-pointer"
                  >
                    Kiểm tra đáp án
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Feedback Panel */}
        {status !== 'idle' && (
          <div
            className={`w-full mt-4 rounded-3xl p-5 border-2 shadow-sm ${
              status === 'correct'
                ? 'bg-emerald-50 border-emerald-300'
                : 'bg-amber-50 border-amber-300'
            }`}
          >
            <div className="flex items-start gap-3">
              <img
                src={status === 'correct' ? './mascot-owl-cheer.jpg' : './mascot-owl-hint.jpg'}
                alt="Cú Mèo Thông Thái"
                className="w-16 h-16 rounded-2xl object-cover shrink-0 border-2 border-white shadow-sm"
              />
              <div className="flex-1">
                {status === 'correct' ? (
                  <>
                    <div className="flex items-center gap-1.5 font-black text-emerald-700 text-lg">
                      <CheckCircle2 className="w-5 h-5" /> Xuất sắc quá bé ơi!
                    </div>
                    <p className="text-sm font-semibold text-emerald-900 mt-1">
                      {currentQuestion.explanationVi}
                    </p>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-1.5 font-black text-amber-800 text-lg">
                      <Lightbulb className="w-5 h-5" /> Chưa đúng rồi, xem gợi ý nhé!
                    </div>
                    <p className="text-sm font-semibold text-amber-900 mt-1">
                      {currentQuestion.hintVi}
                    </p>
                    <p className="text-sm font-extrabold text-slate-800 mt-1.5">
                      Đáp án: {currentQuestion.explanationVi}
                    </p>
                  </>
                )}
              </div>
            </div>

            <button
              id="btn-next-question"
              onClick={handleNext}
              className={`w-full mt-4 rounded-2xl py-3 font-extrabold text-base inline-flex items-center justify-center gap-2 cursor-pointer ${
                status === 'correct' ? 'btn-3d-emerald' : 'btn-3d-amber'
              }`}
            >
              {status === 'correct' ? 'Tiếp tục' : 'Đã hiểu, tiếp tục'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </main>

      {/* Exit Confirm Modal */}
      {showExitConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
        >
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-xl text-center">
            <div className="text-5xl mb-2">{mascotEmoji}</div>
            <h3 className="text-xl font-black text-slate-800 mb-1">Bé muốn nghỉ một chút à?</h3>
            <p className="text-sm text-slate-500 mb-5">
              Tiến độ bài học hôm nay vẫn luôn sẵn sàng để bé quay lại làm tiếp nhé!
            </p>
            <div className="flex gap-2.5">
              <button
                onClick={() => setShowExitConfirm(false)}
                className="flex-1 btn-3d-emerald rounded-2xl py-2.5 font-extrabold cursor-pointer"
              >
                Học tiếp
              </button>
              <button
                onClick={() => {
                  stopSpeaking();
                  onExit();
                }}
                className="flex-1 btn-3d-white rounded-2xl py-2.5 font-extrabold cursor-pointer"
              >
                Thoát ra
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
