'use client';

import React from 'react';
import { Shield, Gift, Check, Lock, Sparkles } from 'lucide-react';
import { MASCOT_OUTFITS, STICKERS_CATALOG } from '@/data/curriculum';
import { speakEnglish } from '@/lib/speech';

interface StickerAlbumProps {
  coins: number;
  unlockedStickers: string[];
  ownedOutfits: string[];
  equippedOutfit: string;
  streakShields: number;
  onBuySticker: (id: string, price: number) => void;
  onBuyOrEquipOutfit: (id: string, price: number) => void;
  onBuyShield: () => void;
}

export default function StickerAlbum({
  coins,
  unlockedStickers,
  ownedOutfits,
  equippedOutfit,
  streakShields,
  onBuySticker,
  onBuyOrEquipOutfit,
  onBuyShield,
}: StickerAlbumProps) {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header Banner — flex-wrap prevents right-edge clipping on all viewports */}
      <div className="rounded-3xl bg-white p-5 sm:p-6 shadow-sm border-2 border-amber-100 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-800">Album Sticker & Tủ đồ</h2>
          <p className="text-sm text-slate-500">
            Dùng Xu bé kiếm được để mở khóa sticker tiếng Anh (bấm vào sticker đã mở để nghe phát âm!)
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-2xl bg-sky-100 text-sky-800 px-3.5 py-2 text-sm font-extrabold">
            <Sparkles className="w-4 h-4" /> {unlockedStickers.length}/{STICKERS_CATALOG.length} sticker
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-2xl bg-amber-100 text-amber-900 px-4 py-2 text-sm font-black border border-amber-300">
            🪙 {coins} xu
          </span>
        </div>
      </div>

      {/* Mascot Outfits */}
      <section className="rounded-3xl bg-white p-5 sm:p-6 shadow-sm border-2 border-slate-100">
        <h3 className="text-lg font-black text-slate-800 mb-3">🦉 Tủ đồ Cú Thám Hiểm</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {MASCOT_OUTFITS.map((outfit) => {
            const owned = ownedOutfits.includes(outfit.id);
            const equipped = equippedOutfit === outfit.id;
            const canAfford = coins >= outfit.price;
            return (
              <div
                key={outfit.id}
                className={`rounded-2xl p-4 border-2 flex flex-col items-center text-center ${
                  equipped ? 'border-emerald-400 bg-emerald-50/50' : 'border-slate-100 bg-slate-50/60'
                }`}
              >
                <div className="text-4xl mb-2">{outfit.emoji}</div>
                <div className="font-extrabold text-sm text-slate-800">{outfit.name}</div>
                <p className="text-xs text-slate-500 mt-0.5 mb-3 line-clamp-2">{outfit.description}</p>
                <button
                  onClick={() => onBuyOrEquipOutfit(outfit.id, outfit.price)}
                  disabled={!owned && !canAfford}
                  className={`mt-auto w-full rounded-xl py-2 text-xs font-extrabold cursor-pointer transition ${
                    equipped
                      ? 'bg-emerald-500 text-white'
                      : owned
                      ? 'bg-sky-100 hover:bg-sky-200 text-sky-800'
                      : canAfford
                      ? 'bg-amber-400 hover:bg-amber-500 text-amber-950'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  {equipped ? 'Đang mặc ✓' : owned ? 'Mặc ngay' : `Mua · ${outfit.price} xu`}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sticker Grid */}
      <section className="rounded-3xl bg-white p-5 sm:p-6 shadow-sm border-2 border-slate-100">
        <h3 className="text-lg font-black text-slate-800 mb-3">🌟 Bộ sưu tập Sticker Từ Vựng</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {STICKERS_CATALOG.map((st) => {
            const unlocked = unlockedStickers.includes(st.id);
            const canAfford = coins >= st.price;
            return (
              <div
                key={st.id}
                onClick={() => unlocked && speakEnglish(st.englishWord)}
                className={`rounded-2xl p-4 border-2 text-center transition ${
                  unlocked
                    ? 'border-amber-200 bg-amber-50/40 cursor-pointer hover:shadow-sm'
                    : 'border-slate-100 bg-slate-50'
                }`}
              >
                <div className={`text-4xl mb-1.5 ${unlocked ? '' : 'grayscale opacity-40'}`}>{st.emoji}</div>
                <div className="font-extrabold text-sm text-slate-800">{st.name}</div>
                <div className="text-xs font-bold text-sky-600 mb-2">
                  {st.englishWord} · {st.regionName}
                </div>
                {unlocked ? (
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                    <Check className="w-3.5 h-3.5" /> Đã sở hữu 🔊
                  </span>
                ) : (
                  <button
                    disabled={!canAfford}
                    onClick={(e) => {
                      e.stopPropagation();
                      onBuySticker(st.id, st.price);
                    }}
                    className={`w-full rounded-xl py-1.5 text-xs font-extrabold inline-flex items-center justify-center gap-1 cursor-pointer ${
                      canAfford
                        ? 'bg-amber-400 hover:bg-amber-500 text-amber-950'
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    <Lock className="w-3 h-3" /> Mở · {st.price} xu
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Streak Shield & Real-life Parent Rewards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-3xl bg-white p-5 shadow-sm border-2 border-sky-100 flex items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-black text-slate-800">Khiên giữ chuỗi ({streakShields})</h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Tự động bảo vệ chuỗi ngày học nếu bé lỡ bận đột xuất.
              </p>
            </div>
          </div>
          <button
            disabled={coins < 60}
            onClick={onBuyShield}
            className="shrink-0 rounded-xl bg-sky-500 hover:bg-sky-600 disabled:bg-slate-200 disabled:text-slate-400 text-white px-4 py-2.5 text-xs font-extrabold cursor-pointer"
          >
            Mua · 60 xu
          </button>
        </div>

        <div className="rounded-3xl bg-white p-5 shadow-sm border-2 border-pink-100 flex items-start gap-3">
          <div className="w-12 h-12 rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center shrink-0">
            <Gift className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-black text-slate-800">Quà của bố mẹ</h4>
            <p className="text-xs text-slate-500 mt-0.5">
              Bố mẹ có thể đặt phần thưởng ngoài đời (ví dụ: 200 xu = 1 que kem / đi công viên) để khích lệ bé học đều mỗi ngày!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
