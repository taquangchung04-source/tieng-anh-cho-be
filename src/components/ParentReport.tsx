'use client';

import React, { useState } from 'react';
import { Lock, Share2, CheckCircle2, TrendingUp, BookOpen, Flame, Clock } from 'lucide-react';
import { GRADE_INFO, type GradeLevel } from '@/data/curriculum';

interface ParentReportProps {
  childName: string;
  grade: GradeLevel;
  completedLessonsCount: number;
  streakDays: number;
  totalStars: number;
  coins: number;
}

const DEMO_14_DAYS = [12, 0, 15, 10, 18, 8, 14, 0, 12, 16, 10, 15, 12, 14];

export default function ParentReport({
  childName,
  grade,
  completedLessonsCount,
  streakDays,
  totalStars,
  coins,
}: ParentReportProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState(false);
  const [downloadedMsg, setDownloadedMsg] = useState(false);

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '1234') {
      setUnlocked(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const handleExportZaloCard = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 460;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    const grad = ctx.createLinearGradient(0, 0, 800, 460);
    grad.addColorStop(0, '#e0f2fe');
    grad.addColorStop(1, '#dcfce7');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 800, 460);

    // Card
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(36, 36, 728, 388, 28);
    ctx.fill();

    // Header
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText('🦉 Báo cáo học Tiếng Anh tuần này', 68, 96);

    ctx.fillStyle = '#475569';
    ctx.font = '20px sans-serif';
    ctx.fillText(`Bé: ${childName}  •  ${GRADE_INFO[grade].label} (SGK Global Success)`, 68, 134);

    // Stats boxes
    const stats = [
      { label: 'Bài đã học', value: `${completedLessonsCount} bài`, color: '#10b981' },
      { label: 'Chuỗi ngày', value: `${streakDays} ngày`, color: '#f59e0b' },
      { label: 'Tổng sao', value: `${totalStars} ★`, color: '#0ea5e9' },
      { label: 'Xu tích lũy', value: `${coins} xu`, color: '#ec4899' },
    ];

    stats.forEach((st, i) => {
      const x = 68 + i * 170;
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.roundRect(x, 168, 154, 110, 18);
      ctx.fill();

      ctx.fillStyle = st.color;
      ctx.font = 'bold 28px sans-serif';
      ctx.fillText(st.value, x + 16, 222);

      ctx.fillStyle = '#64748b';
      ctx.font = '15px sans-serif';
      ctx.fillText(st.label, x + 16, 254);
    });

    // Footer tip
    ctx.fillStyle = '#0f766e';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('💡 Gợi ý cho bố mẹ: Cho bé nghe lại từ vựng 5 phút mỗi tối trước khi ngủ.', 68, 336);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '15px sans-serif';
    ctx.fillText('Tiếng Anh Phiêu Lưu · SGK Global Success Lớp 1–5', 68, 384);

    const link = document.createElement('a');
    link.download = `bao-cao-tieng-anh-${childName.toLowerCase().replace(/\s+/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    setDownloadedMsg(true);
    setTimeout(() => setDownloadedMsg(false), 3000);
  };

  if (!unlocked) {
    return (
      <div className="max-w-md mx-auto rounded-3xl bg-white p-7 shadow-sm border-2 border-slate-100 text-center">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center mb-3">
          <Lock className="w-7 h-7" />
        </div>
        <h2 className="text-xl font-black text-slate-800 mb-1">Khu vực Bố Mẹ</h2>
        <p className="text-sm text-slate-500 mb-5">
          Nhập mã PIN 4 số để xem báo cáo học tập & xuất ảnh gửi Zalo. (Mã PIN demo: <strong className="text-slate-800">1234</strong>)
        </p>

        <form onSubmit={handlePinSubmit} className="space-y-3">
          <input
            id="input-parent-pin"
            type="password"
            inputMode="numeric"
            maxLength={4}
            value={pin}
            onChange={(e) => {
              setPin(e.target.value);
              setPinError(false);
            }}
            placeholder="Nhập 1234"
            className="w-full text-center tracking-[0.5em] text-2xl font-black placeholder:tracking-normal placeholder:text-base placeholder:font-bold rounded-2xl border-2 border-slate-200 focus:border-sky-400 outline-none py-3"
          />
          {pinError && <p className="text-xs font-bold text-rose-500">Mã PIN chưa đúng (thử 1234 nhé).</p>}
          <button
            id="btn-unlock-parent"
            type="submit"
            className="w-full btn-3d-sky rounded-2xl py-3 font-extrabold cursor-pointer"
          >
            Mở khóa Báo cáo
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header + Zalo Export */}
      <div className="rounded-3xl bg-white p-5 sm:p-6 shadow-sm border-2 border-sky-100 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-800">Báo cáo học tập của {childName}</h2>
          <p className="text-sm text-slate-500">{GRADE_INFO[grade].subtitle}</p>
        </div>
        <button
          id="btn-export-zalo"
          onClick={handleExportZaloCard}
          className="btn-3d-sky rounded-2xl px-5 py-2.5 text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer"
        >
          <Share2 className="w-4 h-4" />
          {downloadedMsg ? 'Đã tải ảnh! Gửi Zalo ngay ✓' : 'Tải ảnh tóm tắt tuần gửi Zalo'}
        </button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl bg-white p-4 border-2 border-emerald-100">
          <div className="flex items-center gap-2 text-emerald-600 text-xs font-extrabold uppercase mb-1">
            <BookOpen className="w-4 h-4" /> Tiến độ
          </div>
          <div className="text-2xl font-black text-slate-800">{completedLessonsCount} bài</div>
          <div className="text-xs text-slate-500">Đã hoàn thành</div>
        </div>
        <div className="rounded-2xl bg-white p-4 border-2 border-amber-100">
          <div className="flex items-center gap-2 text-amber-600 text-xs font-extrabold uppercase mb-1">
            <Flame className="w-4 h-4" /> Chuỗi học
          </div>
          <div className="text-2xl font-black text-slate-800">{streakDays} ngày</div>
          <div className="text-xs text-slate-500">Có 1 ngày nghỉ phép/tuần</div>
        </div>
        <div className="rounded-2xl bg-white p-4 border-2 border-sky-100">
          <div className="flex items-center gap-2 text-sky-600 text-xs font-extrabold uppercase mb-1">
            <TrendingUp className="w-4 h-4" /> Đúng lần đầu
          </div>
          <div className="text-2xl font-black text-slate-800">88%</div>
          <div className="text-xs text-slate-500">Rất tốt ở kỹ năng Nghe</div>
        </div>
        <div className="rounded-2xl bg-white p-4 border-2 border-violet-100">
          <div className="flex items-center gap-2 text-violet-600 text-xs font-extrabold uppercase mb-1">
            <Clock className="w-4 h-4" /> Tuần này
          </div>
          <div className="text-2xl font-black text-slate-800">79 phút</div>
          <div className="text-xs text-slate-500">Trung bình 11 phút/ngày</div>
        </div>
      </div>

      {/* 14-day Chart & Parent Coaching Tips */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-3xl bg-white p-5 shadow-sm border-2 border-slate-100">
          <h3 className="font-black text-slate-800 mb-4">Thời gian học 14 ngày qua (phút)</h3>
          <div className="flex items-end justify-between gap-1.5 h-36 pt-4">
            {DEMO_14_DAYS.map((mins, i) => (
              <div key={i} className="flex-1 h-full flex flex-col justify-end items-center gap-1">
                <div
                  className={`w-full rounded-t-lg transition-all ${
                    mins > 0 ? 'bg-gradient-to-t from-sky-500 to-emerald-400' : 'bg-slate-100'
                  }`}
                  style={{ height: `${Math.max((mins / 20) * 100, 8)}%` }}
                  title={`Ngày ${i + 1}: ${mins} phút`}
                />
                <span className="text-[10px] font-bold text-slate-400">{i + 1}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white p-5 shadow-sm border-2 border-slate-100">
          <h3 className="font-black text-slate-800 mb-3">💡 Gợi ý đồng hành cho bố mẹ tuần này</h3>
          <ul className="space-y-3 text-sm text-slate-700">
            <li className="flex items-start gap-2.5 rounded-2xl bg-emerald-50 p-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>Nghe & Nhận diện từ vựng (92%):</strong> Bé nghe âm đầu rất tốt. Bố mẹ có thể khen bé mỗi khi bé đọc to theo loa.
              </span>
            </li>
            <li className="flex items-start gap-2.5 rounded-2xl bg-amber-50 p-3">
              <TrendingUp className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <span>
                <strong>Ghép câu tiếng Anh (74%):</strong> Cho bé ôn thêm 5 phút phần ghép câu ngắn (<em>I have a...</em> / <em>Where are you from?</em>) để nhớ trật tự từ.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
