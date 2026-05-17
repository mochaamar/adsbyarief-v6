'use client';

import React, { useState } from 'react';
import Image from 'next/image';

const WA_LINK = 'https://wa.me/6285602298057';

// --- LOGO COMPONENTS ---
const TikTokLogo = () => (
  <Image
    src="/assets/images/tiktok-1778956179048.png"
    alt="TikTok Logo"
    width={40}
    height={40}
    className="object-contain"
  />
);

const MetaLogo = () => (
  <Image
    src="/assets/images/Meta_Platforms_Inc._logo.svg-1778956180156.png"
    alt="Meta Logo"
    width={40}
    height={40}
    className="object-contain"
  />
);

const ShopeeLogo = () => (
  <Image
    src="/assets/images/Shopee.svg-1778956179817.png"
    alt="Shopee Logo"
    width={40}
    height={40}
    className="object-contain"
  />
);

const AllChannelLogo = () => (
  <div className="flex items-center gap-1">
    <Image src="/assets/images/tiktok-1778956179048.png" alt="TikTok" width={22} height={22} className="object-contain" />
    <Image src="/assets/images/Shopee.svg-1778956179817.png" alt="Shopee" width={22} height={22} className="object-contain" />
    <Image src="/assets/images/Meta_Platforms_Inc._logo.svg-1778956180156.png" alt="Meta" width={22} height={22} className="object-contain" />
  </div>
);

// --- DATA ---
interface FacilityItem {
  label: string;
}

interface ServiceCard {
  id: string;
  title: string;
  subtitle: string;
  logo: React.ReactNode;
  fee: string;
  feeNote?: string;
  facilities: string[];
  generalBenefit?: string;
  detail?: string;
  benefit?: string;
}

interface Tab {
  id: string;
  label: string;
  cards: ServiceCard[];
}

const MENTORING_GENERAL = 'Fasilitas Umum (Periode 1 Bulan): Sesi privat via Google Meet/Zoom, praktik langsung dengan dashboard bisnis Anda sendiri, rekaman sesi pembelajaran, dan akses tanya-jawab via WhatsApp selama periode program berjalan.';

const tabs: Tab[] = [
  {
    id: 'ads-management',
    label: 'Ads Management',
    cards: [
      {
        id: 'tiktok-shop-ads',
        title: 'TikTok Shop Ads',
        subtitle: 'Performance Ads · TikTok',
        logo: <TikTokLogo />,
        fee: 'Rp 3.000.000',
        feeNote: '/ Bulan (Untuk 1 Toko)',
        facilities: [
          'Testing dan optimasi',
          'Setup ads campaign',
          'Referensi brief konten peak day',
          'Analisa performa yang berkaitan dengan ads',
          'Brainstorm dengan brand',
          'Forecasting',
          'Monthly meeting dan reporting',
          'Daily consultation via grup WhatsApp',
        ],
      },
      {
        id: 'shopee-ads',
        title: 'Shopee Ads',
        subtitle: 'Performance Ads · Shopee',
        logo: <ShopeeLogo />,
        fee: 'Rp 2.000.000',
        feeNote: '/ Bulan (Untuk 1 Toko)',
        facilities: [
          'Testing dan optimasi',
          'Setup ads campaign',
          'Referensi brief konten peak day',
          'Analisa performa yang berkaitan dengan ads',
          'Brainstorm dengan brand',
          'Forecasting',
          'Monthly meeting dan reporting',
          'Daily consultation via grup WhatsApp',
        ],
      },
      {
        id: 'cpas-ads',
        title: 'CPAS Ads',
        subtitle: 'Collaborative Ads · Meta × Shopee/Lazada',
        logo: <MetaLogo />,
        fee: 'Rp 3.500.000',
        feeNote: '/ Bulan (Untuk 1 Toko)',
        facilities: [
          'Testing dan optimasi',
          'Setup ads campaign',
          'Referensi brief konten peak day',
          'Analisa performa yang berkaitan dengan ads',
          'Brainstorm dengan brand',
          'Forecasting',
          'Monthly meeting dan reporting',
          'Daily consultation via grup WhatsApp',
        ],
      },
      {
        id: 'meta-ads-leadgen',
        title: 'Meta Ads (Lead Gen)',
        subtitle: 'Lead Generation · Meta',
        logo: <MetaLogo />,
        fee: 'Rp 3.500.000',
        feeNote: '/ Bulan (Suplai leads untuk 1 brand/produk)',
        facilities: [
          'Testing dan optimasi',
          'Setup ads campaign',
          'Referensi brief konten peak day',
          'Analisa performa yang berkaitan dengan ads',
          'Brainstorm dengan brand',
          'Forecasting',
          'Monthly meeting dan reporting',
          'Daily consultation via grup WhatsApp',
        ],
      },
      {
        id: 'all-channel',
        title: 'All Channel',
        subtitle: 'TikTok + Shopee + Meta · Omnichannel',
        logo: <AllChannelLogo />,
        fee: 'Rp 11.000.000',
        feeNote: '/ Bulan',
        facilities: [
          'Testing dan optimasi',
          'Setup ads campaign',
          'Referensi brief konten peak day',
          'Analisa performa yang berkaitan dengan ads',
          'Brainstorm dengan brand',
          'Forecasting',
          'Monthly meeting dan reporting',
          'Daily consultation via grup WhatsApp',
        ],
      },
    ],
  },
  {
    id: 'affiliate-management',
    label: 'Affiliate Management',
    cards: [
      {
        id: 'affiliate-basic',
        title: 'Basic Package',
        subtitle: 'Affiliate Management · Starter',
        logo: (
          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </div>
        ),
        fee: 'Rp 2.000.000',
        feeNote: '/ Bulan',
        facilities: [
          'Rekrut 50 Affiliate aktif sebulan',
          'Riset affiliate',
          'Kontroling performa affiliate',
          'Komunikasi harian dengan affiliate',
          'Pembuatan Presentation deck',
          'Laporan performa bulanan',
          'Pembuatan konsep brief / SOW',
          'Eksekusi program khusus untuk 1 SKU unggulan',
        ],
      },
      {
        id: 'affiliate-pro',
        title: 'Pro Package',
        subtitle: 'Affiliate Management · Advanced',
        logo: (
          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
          </div>
        ),
        fee: 'Rp 3.000.000',
        feeNote: '/ Bulan',
        facilities: [
          'Rekrut 70 Affiliate aktif sebulan',
          'Riset affiliate',
          'Kontroling performa affiliate',
          'Komunikasi harian dengan affiliate',
          'Pembuatan Presentation deck',
          'Laporan performa bulanan',
          'Pembuatan konsep brief / SOW',
          'Eksekusi program untuk 2 SKU',
        ],
      },
    ],
  },
  {
    id: 'private-mentoring',
    label: 'Private Mentoring',
    cards: [
      {
        id: 'mentoring-tiktok',
        title: 'TikTok Shop Ads',
        subtitle: 'Private Mentoring · TikTok',
        logo: <TikTokLogo />,
        fee: 'Rp 2.500.000',
        feeNote: '/ Program (1 Bulan)',
        facilities: [],
        generalBenefit: MENTORING_GENERAL,
        detail: 'Materi meliputi pemahaman fundamental algoritma TikTok Ads, cara membaca metrik dashboard, setup struktur campaign dasar, dan fase testing awal.',
        benefit: 'Template-template penunjang performa, checklist harian advertiser, materi, rekaman sesi, free 1 sesi konsultasi selama 30 menit via zoom.',
      },
      {
        id: 'mentoring-shopee',
        title: 'Shopee Ads',
        subtitle: 'Private Mentoring · Shopee',
        logo: <ShopeeLogo />,
        fee: 'Rp 1.500.000',
        feeNote: '/ Program (1 Bulan)',
        facilities: [],
        generalBenefit: MENTORING_GENERAL,
        detail: 'Materi meliputi pemahaman fundamental shopee, cara membaca metrik dashboard, setup struktur campaign dasar, dan fase testing awal, evaluasi dan optimasi campaign dari ads maupun organic.',
        benefit: 'Template-template penunjang performa, checklist harian advertiser, materi, rekaman sesi, free 1 sesi konsultasi selama 30 menit via zoom.',
      },
      {
        id: 'mentoring-cpas',
        title: 'CPAS Ads',
        subtitle: 'Private Mentoring · CPAS',
        logo: <MetaLogo />,
        fee: 'Rp 2.500.000',
        feeNote: '/ Program (1 Bulan)',
        facilities: [],
        generalBenefit: MENTORING_GENERAL,
        detail: 'Materi meliputi pemahaman fundamental CPAS, cara membaca metrik dashboard, setup struktur campaign dasar, dan fase testing awal, evaluasi dan optimasi campaign dari ads maupun organic.',
        benefit: 'Template-template penunjang performa, checklist harian advertiser, materi, rekaman sesi, free 1 sesi konsultasi selama 30 menit via zoom.',
      },
      {
        id: 'mentoring-meta',
        title: 'Meta Ads',
        subtitle: 'Private Mentoring · Meta',
        logo: <MetaLogo />,
        fee: 'Rp 1.500.000',
        feeNote: '/ Program (1 Bulan)',
        facilities: [],
        generalBenefit: MENTORING_GENERAL,
        detail: 'Materi meliputi pemahaman fundamental meta ads, cara membaca metrik dashboard, setup struktur campaign dasar, dan fase testing awal, evaluasi dan optimasi campaign dari ads maupun organic.',
        benefit: 'Template-template penunjang performa, checklist harian advertiser, materi, rekaman sesi, free 1 sesi konsultasi selama 30 menit via zoom.',
      },
    ],
  },
  {
    id: 'strategic-consulting',
    label: 'Strategic Consulting',
    cards: [
      {
        id: 'deep-dive-audit',
        title: 'Deep Dive Audit',
        subtitle: 'Strategic Consulting · 1-on-1 Session',
        logo: (
          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </div>
        ),
        fee: 'Rp 350.000',
        feeNote: '/ Sesi (90 Menit)',
        facilities: [
          'Sesi konsultasi tatap muka online (Meet/Zoom)',
          'Membedah total dashboard iklan yang sedang berjalan',
          'Mengidentifikasi titik kebocoran budget (bottleneck)',
          'Merumuskan peta jalan (roadmap) strategi baru',
          'Feedback langsung untuk aset creative',
          'Sesi QnA langsung bersama saya untuk mencari solusi konkrit dari masalah brand Anda',
        ],
      },
    ],
  },
];

// --- MODAL COMPONENT ---
interface ModalProps {
  card: ServiceCard;
  tabLabel: string;
  onClose: () => void;
}

function ServiceModal({ card, tabLabel, onClose }: ModalProps) {
  const isMentoring = card.generalBenefit !== undefined;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      {/* Modal Box */}
      <div
        className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-background shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border bg-background px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="shrink-0">{card.logo}</div>
            <div>
              <h3 className="text-lg font-800 text-foreground leading-tight">{card.title}</h3>
              <p className="text-xs text-accent font-600 mt-0.5">{card.subtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-border transition-colors"
            aria-label="Close modal"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-5">

          {/* Category badge */}
          <div>
            <span className="inline-block text-xs font-700 px-3 py-1 rounded-full bg-accent/10 text-accent border border-accent/20">
              {tabLabel}
            </span>
          </div>

          {/* Fee */}
          <div className="rounded-xl bg-muted border border-border p-4">
            <p className="text-xs text-muted-foreground font-600 uppercase tracking-wider mb-1">
              {isMentoring ? 'Investasi' : 'Fee'}
            </p>
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-2xl font-800" style={{ color: '#22C55E' }}>{card.fee}</span>
              {card.feeNote && (
                <span className="text-sm text-muted-foreground">{card.feeNote}</span>
              )}
            </div>
          </div>

          {/* General Benefit (Mentoring only) */}
          {isMentoring && card.generalBenefit && (
            <div className="rounded-xl bg-blue-950/30 border border-blue-500/20 p-4">
              <p className="text-xs font-700 text-blue-400 uppercase tracking-wider mb-2">Fasilitas Umum</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{card.generalBenefit}</p>
            </div>
          )}

          {/* Detail (Mentoring) */}
          {isMentoring && card.detail && (
            <div>
              <p className="text-xs font-700 text-muted-foreground uppercase tracking-wider mb-2">Materi</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{card.detail}</p>
            </div>
          )}

          {/* Benefit (Mentoring) */}
          {isMentoring && card.benefit && (
            <div>
              <p className="text-xs font-700 text-muted-foreground uppercase tracking-wider mb-2">Benefit Tambahan</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{card.benefit}</p>
            </div>
          )}

          {/* Facilities (non-mentoring) */}
          {!isMentoring && card.facilities.length > 0 && (
            <div>
              <p className="text-xs font-700 text-muted-foreground uppercase tracking-wider mb-3">Detail Fasilitas</p>
              <ul className="space-y-2">
                {card.facilities.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-foreground/80">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0 mt-0.5" style={{ color: '#22C55E' }}>
                      <polyline points="20 6 9 17 4 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Mentoring facilities as checklist */}
          {isMentoring && (
            <div>
              <p className="text-xs font-700 text-muted-foreground uppercase tracking-wider mb-3">Yang Kamu Dapatkan</p>
              <ul className="space-y-2">
                {[
                  'Sesi privat via Google Meet/Zoom',
                  'Praktik langsung dengan dashboard bisnis Anda',
                  'Rekaman sesi pembelajaran',
                  'Akses tanya-jawab via WhatsApp selama program',
                  'Template-template penunjang performa',
                  'Checklist harian advertiser',
                  'Materi & rekaman sesi',
                  'Free 1 sesi konsultasi 30 menit via Zoom',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-foreground/80">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0 mt-0.5" style={{ color: '#22C55E' }}>
                      <polyline points="20 6 9 17 4 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer CTA */}
        <div className="sticky bottom-0 border-t border-border bg-background px-6 py-4">
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-sm font-700 text-white transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
            style={{ backgroundColor: '#22C55E' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Diskusi Gratis
          </a>
        </div>
      </div>
    </div>
  );
}

// --- MAIN SECTION ---
export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState<string>('ads-management');
  const [selectedCard, setSelectedCard] = useState<{ card: ServiceCard; tabLabel: string } | null>(null);

  const currentTab = tabs.find((t) => t.id === activeTab)!;

  return (
    <section id="services" className="py-20 bg-background relative overflow-hidden">
      {/* Decorative blobs */}
      <div
        className="absolute left-0 bottom-0 w-96 h-96 pointer-events-none opacity-5"
        style={{ background: 'radial-gradient(circle, #22C55E 0%, transparent 70%)', filter: 'blur(100px)' }}
      />
      <div
        className="absolute right-0 top-0 w-80 h-80 pointer-events-none opacity-5"
        style={{ background: 'radial-gradient(circle, #22C55E 0%, transparent 70%)', filter: 'blur(80px)' }}
      />

      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="section-label">Layanan &amp; Investasi</span>
          <h2 className="text-section-heading text-foreground mt-2">
            Pilih Kolaborasi
            <br />
            <span className="text-accent">Yang Tepat untuk Anda</span>
          </h2>
          <p className="text-muted-foreground text-sm mt-3 max-w-md mx-auto">
            Klik kartu layanan untuk melihat detail lengkap fasilitas dan investasi.
          </p>
        </div>

        {/* LEVEL 1: Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-700 transition-all duration-200 border ${
                activeTab === tab.id
                  ? 'border-accent text-white shadow-lg shadow-accent/20'
                  : 'border-border bg-muted text-muted-foreground hover:border-accent/50 hover:text-foreground'
              }`}
              style={activeTab === tab.id ? { backgroundColor: '#22C55E' } : {}}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* LEVEL 2: Service Cards */}
        <div
          className={`grid gap-4 ${
            currentTab.cards.length === 1
              ? 'grid-cols-1 max-w-sm mx-auto'
              : currentTab.cards.length === 2
              ? 'grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto'
              : currentTab.cards.length === 4
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' :'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'
          }`}
        >
          {currentTab.cards.map((card) => (
            <button
              key={card.id}
              onClick={() => setSelectedCard({ card, tabLabel: currentTab.label })}
              className="group relative flex flex-col items-center text-center rounded-2xl border border-border bg-muted p-6 transition-all duration-200 hover:border-accent/60 hover:shadow-lg hover:shadow-accent/10 hover:-translate-y-1 cursor-pointer"
            >
              {/* Logo */}
              <div className="mb-4 flex items-center justify-center h-12">
                {card.logo}
              </div>

              {/* Title */}
              <h3 className="text-sm font-800 text-foreground mb-1 leading-tight">{card.title}</h3>
              <p className="text-xs text-muted-foreground mb-4 leading-snug">{card.subtitle}</p>

              {/* Price preview */}
              <div className="mt-auto w-full rounded-xl bg-background border border-border/50 px-3 py-2.5">
                <p className="text-xs text-muted-foreground mb-0.5">Mulai dari</p>
                <p className="text-base font-800" style={{ color: '#22C55E' }}>{card.fee}</p>
              </div>

              {/* Hover CTA hint */}
              <div className="mt-3 flex items-center gap-1 text-xs text-muted-foreground group-hover:text-accent transition-colors">
                <span>Lihat Detail</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* LEVEL 3: Modal */}
      {selectedCard && (
        <ServiceModal
          card={selectedCard.card}
          tabLabel={selectedCard.tabLabel}
          onClose={() => setSelectedCard(null)}
        />
      )}
    </section>
  );
}