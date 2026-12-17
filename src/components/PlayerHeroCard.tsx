import React, { useState, useRef } from 'react';
import { Camera, Check, Plus, Maximize2 } from 'lucide-react';
import { PLAYER_PROFILE, PLAYER_IMAGE_URL } from '../data/aliData';
import { AlQuwaCrestSvg, IraqFlagSvg } from './FotmobIcons';

interface PlayerHeroCardProps {
  following: boolean;
  onToggleFollow: () => void;
  customPhotoUrl: string | null;
  onUploadPhoto: (dataUrl: string) => void;
  onOpenPhotoModal: () => void;
  onSelectClub: () => void;
}

export const PlayerHeroCard: React.FC<PlayerHeroCardProps> = ({
  following,
  onToggleFollow,
  customPhotoUrl,
  onUploadPhoto,
  onOpenPhotoModal,
  onSelectClub,
}) => {
  const [selectedPosition, setSelectedPosition] = useState<'ST' | 'SS'>('ST');
  const [imgError, setImgError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const photoSrc = customPhotoUrl || PLAYER_IMAGE_URL;
  const followerCount = PLAYER_PROFILE.followersBase + (following ? 1 : 0);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImgError(false);
        onUploadPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section id="hero-section" className="fm-card">
      {/* Top Player Head Row */}
      <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--fm-divider)]">
        <div className="flex items-center gap-4 min-w-0">
          {/* Player Avatar with Team Crest Overlay */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={onOpenPhotoModal}
              title="عرض الصورة بالحجم الكامل"
              className="group relative w-[84px] h-[84px] sm:w-[92px] sm:h-[92px] rounded-full overflow-hidden bg-[var(--fm-bg-surface)] border border-[var(--fm-border)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--fm-accent)]"
            >
              {!imgError ? (
                <img
                  src={photoSrc}
                  alt={PLAYER_PROFILE.nameAr}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top transition-transform duration-200 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#00985f] to-[#0a4da2] text-white text-2xl font-bold">
                  4
                </div>
              )}
              <span className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Maximize2 className="w-4 h-4 text-white" />
              </span>
            </button>

            {/* Club Crest Badge */}
            <div
              className="absolute -bottom-0.5 -left-0.5 w-7 h-7 rounded-full bg-[var(--fm-bg-card)] border border-[var(--fm-border)] flex items-center justify-center shadow-sm"
              title={PLAYER_PROFILE.club}
            >
              <AlQuwaCrestSvg className="w-5 h-5" />
            </div>

            {/* Subtle Upload Trigger */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="تحديث صورة اللاعب"
              aria-label="تحديث صورة اللاعب"
              className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-[var(--fm-bg-surface)] hover:bg-[var(--fm-bg-surface-hover)] border border-[var(--fm-border)] flex items-center justify-center text-[var(--fm-text-secondary)] hover:text-[var(--fm-text-primary)] transition-colors cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          {/* Name & Club */}
          <div className="min-w-0">
            <h1 className="text-[22px] sm:text-[26px] font-extrabold text-[var(--fm-text-primary)] leading-tight tracking-tight">
              {PLAYER_PROFILE.nameAr}
            </h1>
            <div className="text-[13px] text-[var(--fm-text-secondary)] mt-0.5">
              {PLAYER_PROFILE.nameEn}
            </div>
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <button
                type="button"
                onClick={onSelectClub}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--fm-text-primary)] hover:underline cursor-pointer"
              >
                <AlQuwaCrestSvg className="w-4 h-4" />
                <span>{PLAYER_PROFILE.club}</span>
              </button>
              <span aria-hidden="true" className="text-[var(--fm-text-muted)]">·</span>
              <span className="text-[13px] text-[var(--fm-text-secondary)] tabular-nums">
                رقم {PLAYER_PROFILE.shirtNumber}
              </span>
            </div>
          </div>
        </div>

        {/* Follow CTA */}
        <div className="flex flex-col items-end gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleFollow}
            className={`min-h-[42px] px-6 py-2 rounded-full text-[14px] font-bold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              following
                ? 'bg-[var(--fm-bg-surface)] text-[var(--fm-text-primary)] border border-[var(--fm-border)] hover:bg-[var(--fm-bg-surface-hover)]'
                : 'bg-[var(--fm-text-primary)] text-[var(--fm-bg-page)] hover:opacity-90'
            }`}
          >
            {following ? (
              <>
                <Check className="w-4 h-4 text-[var(--fm-accent)]" />
                <span>تتابعه</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                <span>تابع</span>
              </>
            )}
          </button>
          <span className="text-[12px] text-[var(--fm-text-muted)] tabular-nums">
            {followerCount.toLocaleString('en-US')} متابع
          </span>
        </div>
      </div>

      {/* Bio Grid + Position Pitch Map (Exact FotMob BioAndPositionWrapper) */}
      <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-center">
        {/* 6-Cell Bio Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-5">
          <div>
            <div className="text-[16px] font-bold text-[var(--fm-text-primary)] tabular-nums">
              {PLAYER_PROFILE.height}
            </div>
            <div className="text-[12.5px] text-[var(--fm-text-secondary)] mt-0.5">
              الطول
            </div>
          </div>

          <div>
            <div className="text-[16px] font-bold text-[var(--fm-text-primary)] tabular-nums">
              {PLAYER_PROFILE.age} سنة
            </div>
            <div className="text-[12.5px] text-[var(--fm-text-secondary)] mt-0.5 tabular-nums">
              {PLAYER_PROFILE.birthDateAr}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 text-[16px] font-bold text-[var(--fm-text-primary)]">
              <IraqFlagSvg className="w-[18px] h-[18px] shrink-0" />
              <span>{PLAYER_PROFILE.country}</span>
            </div>
            <div className="text-[12.5px] text-[var(--fm-text-secondary)] mt-0.5">
              الدولة
            </div>
          </div>

          <div>
            <div className="text-[16px] font-bold text-[var(--fm-text-primary)]">
              {PLAYER_PROFILE.preferredFoot}
            </div>
            <div className="text-[12.5px] text-[var(--fm-text-secondary)] mt-0.5">
              القدم المفضلة
            </div>
          </div>

          <div>
            <div className="text-[16px] font-bold text-[var(--fm-text-primary)] fm-mono">
              #{PLAYER_PROFILE.shirtNumber}
            </div>
            <div className="text-[12.5px] text-[var(--fm-text-secondary)] mt-0.5">
              رقم القميص
            </div>
          </div>

          <div>
            <div className="text-[16px] font-bold text-[var(--fm-accent)] tabular-nums">
              {PLAYER_PROFILE.marketValue}
            </div>
            <div className="text-[12.5px] text-[var(--fm-text-secondary)] mt-0.5">
              القيمة السوقية
            </div>
          </div>
        </div>

        {/* Position & Pitch SVG */}
        <div className="flex items-center justify-between md:justify-end gap-6 pt-4 md:pt-0 border-t md:border-t-0 md:border-r border-[var(--fm-divider)] md:pr-6">
          <div className="space-y-3 min-w-[140px]">
            <div className="text-[15px] font-bold text-[var(--fm-text-primary)]">
              المركز
            </div>

            <button
              type="button"
              onClick={() => setSelectedPosition('ST')}
              className={`block text-right w-full rounded-lg p-2 transition-colors cursor-pointer ${
                selectedPosition === 'ST'
                  ? 'bg-[var(--fm-accent-soft)]'
                  : 'hover:bg-[var(--fm-bg-surface)]'
              }`}
            >
              <div className="text-[12px] text-[var(--fm-text-secondary)]">رئيسي</div>
              <div className="text-[14px] font-bold text-[var(--fm-text-primary)]">
                {PLAYER_PROFILE.primaryPositionAr}
              </div>
            </button>

            <button
              type="button"
              onClick={() => setSelectedPosition('SS')}
              className={`block text-right w-full rounded-lg p-2 transition-colors cursor-pointer ${
                selectedPosition === 'SS'
                  ? 'bg-[var(--fm-accent-soft)]'
                  : 'hover:bg-[var(--fm-bg-surface)]'
              }`}
            >
              <div className="text-[12px] text-[var(--fm-text-secondary)]">ثانوي</div>
              <div className="text-[14px] font-bold text-[var(--fm-text-primary)]">
                {PLAYER_PROFILE.secondaryPositionAr}
              </div>
            </button>
          </div>

          {/* Authentic FotMob 170x230 Pitch Diagram */}
          <div className="relative w-[150px] h-[204px] sm:w-[166px] sm:h-[224px] shrink-0">
            <svg
              viewBox="0 0 170 230"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
              aria-label="خريطة مركز اللعب في الملعب"
            >
              {/* Pitch Background */}
              <rect
                x="0"
                y="0"
                width="170"
                height="230"
                rx="8"
                fill="var(--fm-pitch-bg)"
              />
              {/* Outer Border */}
              <rect
                x="8"
                y="8"
                width="154"
                height="214"
                rx="3"
                stroke="var(--fm-pitch-lines)"
                strokeWidth="2.5"
              />
              {/* Halfway Line & Center Circle */}
              <line
                x1="8"
                y1="115"
                x2="162"
                y2="115"
                stroke="var(--fm-pitch-lines)"
                strokeWidth="2.5"
              />
              <circle
                cx="85"
                cy="115"
                r="24"
                stroke="var(--fm-pitch-lines)"
                strokeWidth="2.5"
              />
              <circle cx="85" cy="115" r="2.5" fill="var(--fm-pitch-lines)" />

              {/* Top Attacking Penalty Box */}
              <rect
                x="35"
                y="8"
                width="100"
                height="36"
                stroke="var(--fm-pitch-lines)"
                strokeWidth="2.5"
              />
              <rect
                x="61"
                y="8"
                width="48"
                height="15"
                stroke="var(--fm-pitch-lines)"
                strokeWidth="2.5"
              />
              <path
                d="M66 44C71 51 77.8 55 85 55C92.2 55 99 51 104 44"
                stroke="var(--fm-pitch-lines)"
                strokeWidth="2.5"
              />

              {/* Bottom Defending Penalty Box */}
              <rect
                x="35"
                y="186"
                width="100"
                height="36"
                stroke="var(--fm-pitch-lines)"
                strokeWidth="2.5"
              />
              <rect
                x="61"
                y="207"
                width="48"
                height="15"
                stroke="var(--fm-pitch-lines)"
                strokeWidth="2.5"
              />
              <path
                d="M66 186C71 179 77.8 175 85 175C92.2 175 99 179 104 186"
                stroke="var(--fm-pitch-lines)"
                strokeWidth="2.5"
              />

              {/* Secondary Position Marker: SS (Second Striker) */}
              <g
                onClick={() => setSelectedPosition('SS')}
                className="cursor-pointer"
              >
                <rect
                  x="67"
                  y="56"
                  width="36"
                  height="22"
                  rx="6"
                  fill={selectedPosition === 'SS' ? 'var(--fm-pitch-badge-bg)' : 'var(--fm-bg-surface-hover)'}
                  stroke={selectedPosition === 'SS' ? 'var(--fm-pitch-badge-bg)' : 'var(--fm-text-muted)'}
                  strokeWidth="1.5"
                />
                <text
                  x="85"
                  y="71"
                  textAnchor="middle"
                  fill={selectedPosition === 'SS' ? 'var(--fm-pitch-badge-text)' : 'var(--fm-text-primary)'}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  SS
                </text>
              </g>

              {/* Primary Position Marker: ST (Striker) */}
              <g
                onClick={() => setSelectedPosition('ST')}
                className="cursor-pointer"
              >
                <rect
                  x="65"
                  y="24"
                  width="40"
                  height="24"
                  rx="6"
                  fill={selectedPosition === 'ST' ? 'var(--fm-pitch-badge-bg)' : 'var(--fm-bg-surface-hover)'}
                  stroke="var(--fm-pitch-badge-bg)"
                  strokeWidth="1.5"
                />
                <text
                  x="85"
                  y="40"
                  textAnchor="middle"
                  fill={selectedPosition === 'ST' ? 'var(--fm-pitch-badge-text)' : 'var(--fm-text-primary)'}
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  ST
                </text>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};
