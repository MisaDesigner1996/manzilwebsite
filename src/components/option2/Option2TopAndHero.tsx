import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bell,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  CreditCard,
  FileSpreadsheet,
  Home,
  Layers,
  MessageSquare,
  NotebookPen,
  Pause,
  PhoneOff,
  Play,
  Star,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { Reveal } from '../Reveal';

export interface Option2TopAndHeroProps {
  onOpenLogin: () => void;
  onOpenDemo: () => void;
}

const NAV_LINKS = [
  { label: 'Features', href: '#opt2-features' },
  { label: 'For Associations', href: '#opt2-for-associations' },
  { label: 'For Landlords', href: '#opt2-for-landlords' },
  { label: 'For Tenants', href: '#opt2-for-tenants' },
  { label: 'Pricing', href: '#opt2-pricing' },
  { label: 'FAQ', href: '#opt2-faq' },
];

const VIDEO_SCENES = [
  {
    id: 'rent',
    label: '01 Rent & Leases',
    sidebarIndex: 1,
    duration: '0:00 — 0:11',
    title: 'Al Dana Residences · Rent Collection',
    metric: '24 / 28 Units Paid (86%)',
    sub: '4 automated payment reminders sent · Zero spreadsheets',
    rows: [
      {
        name: 'Unit 3A · Monthly Rent',
        meta: 'Paid via Manzil Portal · Lease active',
        badge: 'Paid',
        tone: 'bg-[#F3EFFA] text-[#3A1F72]',
      },
      {
        name: 'Unit 204 · Upcoming Payment',
        meta: 'Automated reminder delivered to tenant',
        badge: 'Reminder Sent',
        tone: 'bg-[#FAF9FC] text-[#6B6778]',
      },
      {
        name: 'Unit 4C · Lease Renewal',
        meta: 'Digital contract & ID records verified',
        badge: 'Active',
        tone: 'bg-[#F3EFFA] text-[#3A1F72]',
      },
    ],
  },
  {
    id: 'maintenance',
    label: '02 Photo Tickets',
    sidebarIndex: 2,
    duration: '0:12 — 0:23',
    title: 'Maintenance & Facility Operations',
    metric: '3 Active Jobs · 100% Tracked',
    sub: 'Tenant photo upload → Technician Tariq assigned → Live status',
    rows: [
      {
        name: 'Ticket #108 · Unit 2B AC Cooling',
        meta: '2 photos attached · Assigned to Technician Tariq',
        badge: 'In Progress',
        tone: 'bg-[#3A1F72] text-white',
      },
      {
        name: 'Lobby Intercom Inspection',
        meta: 'Preventive schedule · Facility Team A',
        badge: 'Scheduled',
        tone: 'bg-[#F3EFFA] text-[#3A1F72]',
      },
      {
        name: 'Unit 5C · Tap Leak Fixed',
        meta: 'Resident notified automatically on completion',
        badge: 'Completed',
        tone: 'bg-[#FAF9FC] text-[#111111]',
      },
    ],
  },
  {
    id: 'hoa',
    label: '03 HOA Community',
    sidebarIndex: 4,
    duration: '0:24 — 0:35',
    title: 'Homeowner Association Ledger & Notices',
    metric: '36 / 40 Owners Paid · 34 Read',
    sub: 'Fee collection, shared-area bookings & transparent board finances',
    rows: [
      {
        name: 'Quarterly Association Meeting Notice',
        meta: 'Confirmed read by 34 / 40 property owners',
        badge: 'Posted',
        tone: 'bg-[#3A1F72] text-white',
      },
      {
        name: 'Q4 Community Fee Assessments',
        meta: '36 / 40 units paid · Transparent budget attached',
        badge: '90% Paid',
        tone: 'bg-[#F3EFFA] text-[#3A1F72]',
      },
      {
        name: 'Courtyard & Gym Shared-Area Rules',
        meta: 'Bookings & owner guidelines live in portal',
        badge: 'Synced',
        tone: 'bg-[#FAF9FC] text-[#6B6778]',
      },
    ],
  },
  {
    id: 'unified',
    label: '04 Shared Portal',
    sidebarIndex: 0,
    duration: '0:36 — 0:45',
    title: 'One Portal Across Every Role',
    metric: '4 Roles Connected · 0 Missed Updates',
    sub: 'Landlords, tenants, facility teams & associations in one system',
    rows: [
      {
        name: 'Landlords · Portfolio View',
        meta: 'Rent, leases & documents in one clean overview',
        badge: 'Live',
        tone: 'bg-[#F3EFFA] text-[#3A1F72]',
      },
      {
        name: 'Tenants · Self-Service Portal',
        meta: 'Pay rent, upload issue photos & track repairs',
        badge: 'Live',
        tone: 'bg-[#F3EFFA] text-[#3A1F72]',
      },
      {
        name: 'HOA & Facility Teams',
        meta: 'Community finances, notices & scheduled maintenance',
        badge: 'Live',
        tone: 'bg-[#3A1F72] text-white',
      },
    ],
  },
];

const CONVERGENCE_NODES = [
  {
    id: 'spreadsheets',
    side: 'left' as const,
    label: 'Rent Spreadsheets',
    pain: 'Rent is late and no one knows who has paid',
    solution: 'Replaced by live unit-by-unit rent tracking and automated reminders',
    icon: FileSpreadsheet,
  },
  {
    id: 'whatsapp',
    side: 'left' as const,
    label: 'WhatsApp Complaints',
    pain: 'Maintenance requests disappear between the tenant and the technician',
    solution: 'Replaced by photo maintenance tickets routed straight to technicians',
    icon: MessageSquare,
  },
  {
    id: 'notebooks',
    side: 'left' as const,
    label: 'Paper Notebooks',
    pain: "Owners have no visibility into the association's finances",
    solution: 'Replaced by transparent HOA fee ledgers and board spending reports',
    icon: NotebookPen,
  },
  {
    id: 'calls',
    side: 'right' as const,
    label: 'Lost Repair Calls',
    pain: 'Tenants keep calling to ask when the technician will arrive',
    solution: 'Replaced by live repair progress updates visible to every resident',
    icon: PhoneOff,
  },
  {
    id: 'notices',
    side: 'right' as const,
    label: 'Scattered Notices',
    pain: 'Notices and decisions reach residents too late or not at all',
    solution: 'Replaced by building-wide notices with instant owner read confirmation',
    icon: Bell,
  },
  {
    id: 'records',
    side: 'right' as const,
    label: 'Disconnected Files',
    pain: 'Leases, IDs, and shared-area rules sit across folders and emails',
    solution: 'Replaced by one role-scoped portal for landlords, tenants & associations',
    icon: Users,
  },
];

export const Option2TopAndHero: React.FC<Option2TopAndHeroProps> = ({
  onOpenLogin,
  onOpenDemo,
}) => {
  const [bannerOpen, setBannerOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Interactive Dashboard Video Player state (44s total walkthrough across 4 chapters)
  const TOTAL_VIDEO_SECONDS = 44;
  const [elapsedSec, setElapsedSec] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeNodeId, setActiveNodeId] = useState('spreadsheets');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isPlaying || prefersReduced) return;

    const timer = window.setInterval(() => {
      setElapsedSec((prev) => (prev + 1) % TOTAL_VIDEO_SECONDS);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const sceneIdx = Math.min(
    VIDEO_SCENES.length - 1,
    Math.floor(elapsedSec / (TOTAL_VIDEO_SECONDS / VIDEO_SCENES.length))
  );
  const activeScene = VIDEO_SCENES[sceneIdx];
  const progressPct = ((elapsedSec + 1) / TOTAL_VIDEO_SECONDS) * 100;
  const formattedTime = `0:${String(elapsedSec).padStart(2, '0')} / 0:${TOTAL_VIDEO_SECONDS}`;
  const activeNode =
    CONVERGENCE_NODES.find((n) => n.id === activeNodeId) ||
    CONVERGENCE_NODES[0];

  const jumpToScene = (idx: number) => {
    setElapsedSec(idx * (TOTAL_VIDEO_SECONDS / VIDEO_SCENES.length));
  };

  const leftNodes = CONVERGENCE_NODES.filter((n) => n.side === 'left');
  const rightNodes = CONVERGENCE_NODES.filter((n) => n.side === 'right');

  return (
    <div className="font-sendr">
      {/* 1. TOP ANNOUNCEMENT BAR */}
      {bannerOpen && (
        <div className="bg-[#110A24] text-white px-4 py-2 text-[12px] font-medium flex items-center justify-center relative">
          <div className="flex items-center gap-2 pr-6 text-center">
            <span className="px-2 py-0.5 rounded bg-[#3A1F72] text-[10.5px] font-semibold text-white">
              Manzil
            </span>
            <span className="text-white/85">
              Built for Bahrain &amp; GCC · Arabic and English ·{' '}
              <button
                type="button"
                onClick={onOpenDemo}
                className="underline hover:text-white cursor-pointer"
              >
                Book a Demo
              </button>
            </span>
          </div>
          <button
            type="button"
            onClick={() => setBannerOpen(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 text-white/60 hover:text-white p-1 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* NAVBAR */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#EFEAF8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          <a
            href="#opt2-top"
            aria-label="Manzil home"
            className="inline-flex items-center shrink-0"
          >
            <img
              src="/assets/aistudio/manzil_logo_transparent_9f6b6dbe.png"
              alt="Manzil logo"
              className="h-9 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-[13.5px] font-medium text-[#4A4754]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 hover:text-[#111111] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenLogin}
              className="px-3.5 py-1.5 rounded-md border border-[#E5E1EE] bg-white hover:bg-[#F7F6FA] text-[13px] font-medium text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={onOpenDemo}
              className="px-3.5 py-1.5 rounded-md bg-[#111111] hover:bg-[#3A1F72] text-white text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book a Demo
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#E5E1EE] text-[#111111] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Layers className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-[#EFEAF8] bg-white px-4 py-4 space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 rounded-md text-sm font-medium text-[#111111] hover:bg-[#F7F6FA]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenLogin();
                }}
                className="flex-1 py-2.5 rounded-md border border-[#E5E1EE] text-sm font-medium text-[#111111] cursor-pointer"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDemo();
                }}
                className="flex-1 py-2.5 rounded-md bg-[#111111] text-white text-sm font-medium cursor-pointer"
              >
                Book a Demo
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 2. HERO + ANIMATED DASHBOARD VIDEO WALKTHROUGH */}
      <section id="opt2-top" className="bg-white pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[12.5px] font-medium text-[#5E5B6B] mb-4">
              <span className="inline-flex items-center justify-center w-4 h-4 rounded bg-[#3A1F72] text-white">
                <Star className="w-2.5 h-2.5 fill-current" aria-hidden="true" />
              </span>
              <span>Property and community management · Rated 4.9 / 5</span>
            </div>

            <h1
              className="text-[clamp(2.5rem,5vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[#111111]"
              style={{ textWrap: 'balance' }}
            >
              Run your properties and your community in one place.
            </h1>

            <p className="mt-5 text-[16px] leading-[1.6] text-[#5E5B6B] max-w-xl">
              Manzil brings landlords, tenants, facility teams, and homeowner
              associations onto one portal. Collect rent, handle maintenance,
              and manage community matters without the paperwork and the phone
              calls.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenDemo}
                className="inline-flex items-center gap-2 h-10 px-4 rounded-md bg-[#111111] hover:bg-[#3A1F72] text-white text-[13.5px] font-medium transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Book a Demo</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <a
                href="#opt2-how-it-works"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md border border-[#E5E1EE] bg-white hover:bg-[#F7F6FA] text-[13.5px] font-medium text-[#111111] transition-colors whitespace-nowrap"
              >
                <span>See how it works</span>
              </a>
              {/* PLACEHOLDER: Confirm free trial wording with client */}
              <span className="text-[12px] text-[#6B6778]">
                14-day free trial included
              </span>
            </div>
          </div>

          {/* 3. TRUST STRIP */}
          <div className="mt-12 pt-6 border-t border-[#EFEAF8] flex flex-wrap items-center justify-between gap-4 text-[12.5px] font-medium text-[#6B6778]">
            {/* PLACEHOLDER: Confirm property, resident, and association counts */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="text-[#111111] font-semibold tabular-nums">
                140+ properties managed
              </span>
              <span className="text-[#111111] font-semibold tabular-nums">
                4,800+ residents
              </span>
              <span className="text-[#111111] font-semibold tabular-nums">
                35 associations
              </span>
            </div>
            {/* PLACEHOLDER: Confirm GCC / Bahrain & PDPL wording */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>Built for Bahrain &amp; GCC</span>
              <span aria-hidden="true">·</span>
              <span>Arabic and English</span>
              <span aria-hidden="true">·</span>
              <span>Data protected under PDPL</span>
            </div>
          </div>

          {/* INTERACTIVE ANIMATED DASHBOARD VIDEO WALKTHROUGH */}
          <Reveal delayMs={60}>
            <div className="mt-10 rounded-2xl bg-[#F7F6FA] border border-[#ECE8F4] p-4 sm:p-8 shadow-ref-md">
              {/* Video Chapter Bar above screen */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  {VIDEO_SCENES.map((scene, idx) => (
                    <button
                      key={scene.id}
                      type="button"
                      onClick={() => {
                        jumpToScene(idx);
                        setIsPlaying(false);
                      }}
                      className={`px-3 py-1.5 rounded-md text-[12px] font-medium transition-colors cursor-pointer ${
                        sceneIdx === idx
                          ? 'bg-[#111111] text-white shadow-ref-sm'
                          : 'bg-white text-[#5E5B6B] border border-[#E5E1EE] hover:text-[#111111]'
                      }`}
                    >
                      {scene.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-[#E5E1EE] text-[12px] font-semibold text-[#111111] hover:border-[#3A1F72] cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5 text-[#3A1F72]" />
                      <span>Pause walkthrough</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-[#3A1F72]" />
                      <span>Play walkthrough</span>
                    </>
                  )}
                </button>
              </div>

              {/* Video Frame Screen */}
              <div className="rounded-xl bg-[#110A24] border border-[#2C1C52] shadow-ref-lg overflow-hidden">
                {/* Browser / Video Window Header */}
                <div className="px-4 py-2.5 bg-[#1B1136] border-b border-white/10 flex items-center justify-between text-[11px] text-white/75">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                    <span className="ml-2 font-medium text-white/85">
                      portal.manzil.app · Al Dana Residences
                    </span>
                  </div>
                  <span className="font-mono text-[10.5px] text-white/60 tabular-nums">
                    {activeScene.duration}
                  </span>
                </div>

                {/* Animated Live Dashboard Viewport */}
                <div className="p-4 sm:p-6 bg-white">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                    {/* Dashboard Sidebar */}
                    <div className="hidden lg:flex lg:col-span-3 flex-col justify-between rounded-xl bg-[#FAF9FC] border border-[#ECE8F4] p-4">
                      <div className="space-y-1 text-[12px] font-medium">
                        {[
                          { label: 'Shared Overview', icon: Layers },
                          { label: 'Rent & Leases', icon: CreditCard },
                          { label: 'Photo Tickets', icon: Camera },
                          { label: 'Facility Team', icon: Wrench },
                          { label: 'HOA Community', icon: Building2 },
                          { label: 'Notices', icon: Bell },
                        ].map((nav, i) => {
                          const NavIcon = nav.icon;
                          const isCurrent = activeScene.sidebarIndex === i;
                          return (
                            <div
                              key={nav.label}
                              className={`px-3 py-2 rounded-lg flex items-center gap-2.5 transition-colors ${
                                isCurrent
                                  ? 'bg-[#3A1F72] text-white font-semibold shadow-sm'
                                  : 'text-[#5E5B6B]'
                              }`}
                            >
                              <NavIcon
                                className="w-3.5 h-3.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{nav.label}</span>
                            </div>
                          );
                        })}
                      </div>

                      <div className="pt-4 border-t border-[#ECE8F4] text-[11px] text-[#6B6778]">
                        <p className="font-semibold text-[#111111]">
                          35 Associations
                        </p>
                        <p>Arabic &amp; English synced</p>
                      </div>
                    </div>

                    {/* Main Active Video Stage */}
                    <div
                      key={activeScene.id}
                      className="lg:col-span-9 rounded-xl bg-[#FCFBFE] border border-[#ECE8F4] p-5 sm:p-6 flex flex-col justify-between animate-scene-in"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#EFEAF8]">
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7060A0]">
                              {activeScene.label}
                            </p>
                            <h3 className="text-lg sm:text-xl font-semibold text-[#111111] mt-0.5">
                              {activeScene.title}
                            </h3>
                          </div>
                          <div className="text-right">
                            <p className="text-sm sm:text-base font-semibold text-[#3A1F72] tabular-nums">
                              {activeScene.metric}
                            </p>
                            <p className="text-[11.5px] text-[#6B6778]">
                              {activeScene.sub}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 space-y-2.5">
                          {activeScene.rows.map((row) => (
                            <div
                              key={row.name}
                              className="rounded-xl bg-white border border-[#E8E3F2] px-4 py-3 flex items-center justify-between gap-4 shadow-ref-sm"
                            >
                              <div className="min-w-0">
                                <p className="text-[13.5px] font-semibold text-[#111111] truncate">
                                  {row.name}
                                </p>
                                <p className="text-[12px] text-[#6B6778] truncate">
                                  {row.meta}
                                </p>
                              </div>
                              <span
                                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap shrink-0 ${row.tone}`}
                              >
                                {row.badge}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Bottom Dashboard Video Action Caption */}
                      <div className="mt-5 pt-3 border-t border-[#EFEAF8] flex items-center justify-between text-[11.5px] text-[#6B6778]">
                        <span className="inline-flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#3A1F72]" />
                          <span>All changes visible across landlord, tenant &amp; HOA views</span>
                        </span>
                        <button
                          type="button"
                          onClick={onOpenDemo}
                          className="font-semibold text-[#3A1F72] hover:underline cursor-pointer"
                        >
                          Book live demo →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Video Player Timeline & Controls Bar */}
                <div className="px-4 py-3 bg-[#160E2C] border-t border-white/10 flex items-center gap-4 text-white">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? 'Pause walkthrough' : 'Play walkthrough'}
                    className="w-8 h-8 rounded-full bg-white text-[#110A24] inline-flex items-center justify-center shrink-0 hover:bg-[#EDE7F8] transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="w-3.5 h-3.5 fill-current" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                    )}
                  </button>

                  <div
                    role="group"
                    aria-label="Walkthrough video chapters"
                    className="flex-1 grid grid-cols-4 gap-1.5 items-center"
                  >
                    {VIDEO_SCENES.map((scene, idx) => {
                      const chapterStart = idx * 11;
                      const chapterProgress =
                        elapsedSec >= chapterStart + 11
                          ? 100
                          : elapsedSec < chapterStart
                          ? 0
                          : ((elapsedSec - chapterStart + 1) / 11) * 100;
                      return (
                        <button
                          key={scene.id}
                          type="button"
                          onClick={() => jumpToScene(idx)}
                          aria-label={`Jump to ${scene.label}`}
                          className="h-2 rounded-full bg-white/15 overflow-hidden cursor-pointer group"
                        >
                          <div
                            className="h-full bg-[#A896E6] group-hover:bg-white transition-all duration-500"
                            style={{
                              width: `${Math.min(100, Math.max(0, chapterProgress))}%`,
                            }}
                          />
                        </button>
                      );
                    })}
                  </div>

                  <span className="text-[11px] font-mono text-white/75 tabular-nums shrink-0">
                    {formattedTime} · {Math.round(progressPct)}%
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. PROBLEM SECTION — Upgraded Glowing Circuit Convergence Engine (replacing basic flat boxes) */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
              <div className="lg:col-span-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7060A0] mb-3">
                  PROBLEM → MANZIL
                </p>
                <h2
                  className="text-[clamp(1.9rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#111111]"
                  style={{ textWrap: 'balance' }}
                >
                  Running a property or a community shouldn&apos;t feel like
                  juggling five tools.
                </h2>
              </div>
              <div className="lg:col-span-6 lg:pl-8">
                <p className="text-[14.5px] leading-[1.6] text-[#5E5B6B]">
                  Rent in one spreadsheet, complaints in WhatsApp, association
                  fees in a notebook, and maintenance requests lost in calls.
                  Click any disconnected tool below to see how Manzil replaces
                  it.
                </p>
              </div>
            </div>

            {/* Upgraded Dark Circuit Convergence Showcase */}
            <div className="relative rounded-3xl bg-[radial-gradient(ellipse_at_center,#321B66_0%,#150D2C_64%,#0A0614_100%)] text-white p-6 sm:p-10 lg:p-12 border border-[#3A1F72]/50 shadow-ref-lg overflow-hidden">
              {/* Glowing SVG Fiber-Optic Circuit Lines connecting all 6 nodes -> Center Manzil Hub */}
              <svg
                viewBox="0 0 1000 320"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full"
              >
                {/* Left 3 to Center (455, 145) */}
                {[78, 148, 218].map((y, i) => {
                  const node = leftNodes[i];
                  const active = activeNode.id === node.id;
                  const pathD = `M 300 ${y} C 385 ${y}, 405 145, 455 145`;
                  return (
                    <g key={node.id}>
                      <path
                        d={pathD}
                        stroke={active ? '#C4B5FD' : '#7060A0'}
                        strokeOpacity={active ? 0.35 : 0.28}
                        strokeWidth={active ? 2.4 : 1.3}
                      />
                      {active && (
                        <>
                          <path
                            d={pathD}
                            stroke="#FFFFFF"
                            strokeOpacity={0.9}
                            strokeWidth={2}
                            className="animate-flow-dash"
                          />
                          <circle cx="385" cy={(y + 145) / 2} r="4" fill="#FFFFFF" />
                        </>
                      )}
                    </g>
                  );
                })}
                {/* Right 3 to Center (545, 145) */}
                {[78, 148, 218].map((y, i) => {
                  const node = rightNodes[i];
                  const active = activeNode.id === node.id;
                  const pathD = `M 700 ${y} C 615 ${y}, 595 145, 545 145`;
                  return (
                    <g key={node.id}>
                      <path
                        d={pathD}
                        stroke={active ? '#C4B5FD' : '#7060A0'}
                        strokeOpacity={active ? 0.35 : 0.28}
                        strokeWidth={active ? 2.4 : 1.3}
                      />
                      {active && (
                        <>
                          <path
                            d={pathD}
                            stroke="#FFFFFF"
                            strokeOpacity={0.9}
                            strokeWidth={2}
                            className="animate-flow-dash"
                          />
                          <circle cx="615" cy={(y + 145) / 2} r="4" fill="#FFFFFF" />
                        </>
                      )}
                    </g>
                  );
                })}
              </svg>

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* Left 3 Interactive Disconnected Tool Tiles */}
                <div className="lg:col-span-4 space-y-3">
                  {leftNodes.map((node) => {
                    const Icon = node.icon;
                    const isActive = activeNode.id === node.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setActiveNodeId(node.id)}
                        className={`w-full text-left rounded-xl px-4 py-3.5 border transition-all flex items-center gap-3 cursor-pointer ${
                          isActive
                            ? 'bg-[#2C1859] border-[#B8A8E8] shadow-[0_0_24px_rgba(184,168,232,0.28)]'
                            : 'bg-[#170F2E]/85 border-white/12 hover:border-white/30'
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                            isActive
                              ? 'bg-white text-[#3A1F72]'
                              : 'bg-white/10 text-[#C4B5FD]'
                          }`}
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <span className="text-[13.5px] font-medium text-white">
                          {node.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Center Elevated Layered Manzil Core + Live Selected Insight */}
                <div className="lg:col-span-4 flex flex-col items-center justify-center text-center py-2">
                  <div className="p-3 rounded-[28px] bg-white/5 border border-white/10 shadow-[0_0_60px_rgba(112,96,160,0.45)]">
                    <div className="w-24 h-24 rounded-2xl bg-[linear-gradient(145deg,#4C2C96_0%,#261352_100%)] border border-white/30 flex flex-col items-center justify-center">
                      <Building2
                        className="w-7 h-7 text-white mb-1"
                        aria-hidden="true"
                      />
                      <span className="text-[12px] font-semibold text-white">
                        Manzil
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right 3 Interactive Disconnected Tool Tiles */}
                <div className="lg:col-span-4 space-y-3">
                  {rightNodes.map((node) => {
                    const Icon = node.icon;
                    const isActive = activeNode.id === node.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setActiveNodeId(node.id)}
                        className={`w-full text-left rounded-xl px-4 py-3.5 border transition-all flex items-center gap-3 cursor-pointer ${
                          isActive
                            ? 'bg-[#2C1859] border-[#B8A8E8] shadow-[0_0_24px_rgba(184,168,232,0.28)]'
                            : 'bg-[#170F2E]/85 border-white/12 hover:border-white/30'
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                            isActive
                              ? 'bg-white text-[#3A1F72]'
                              : 'bg-white/10 text-[#C4B5FD]'
                          }`}
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <span className="text-[13.5px] font-medium text-white">
                          {node.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Before -> After Resolution Bar inside Dark Showcase */}
              <div className="relative z-10 mt-8 rounded-xl bg-white/8 border border-white/15 px-5 py-4 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-white/60">
                    Before · {activeNode.label}
                  </p>
                  <p className="text-[13.5px] font-medium text-white mt-0.5">
                    {activeNode.pain}
                  </p>
                </div>
                <div className="md:border-l md:border-white/15 md:pl-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C4B5FD]">
                    With Manzil
                  </p>
                  <p className="text-[13.5px] font-medium text-white mt-0.5 flex items-center gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-[#C4B5FD] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{activeNode.solution}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* 4-Column Metric Row */}
            {/* PLACEHOLDER: Confirm exact metrics with client */}
            <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              <div>
                <p className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#111111] tabular-nums">
                  140+
                </p>
                <p className="mt-1 text-xs font-medium text-[#6B6778]">
                  properties managed
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#111111] tabular-nums">
                  4,800+
                </p>
                <p className="mt-1 text-xs font-medium text-[#6B6778]">
                  residents connected
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#111111] tabular-nums">
                  35
                </p>
                <p className="mt-1 text-xs font-medium text-[#6B6778]">
                  active associations
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#111111] tabular-nums">
                  1 portal
                </p>
                <p className="mt-1 text-xs font-medium text-[#6B6778]">
                  for every group
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. SOLUTION SECTION — Full-Width Dark Atmospheric Band */}
      <section className="bg-[radial-gradient(ellipse_at_bottom,#4B2D91_0%,#1C103A_48%,#0B0714_100%)] text-white py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
              <div className="lg:col-span-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#B8A8E8] mb-3">
                  ONE SHARED SYSTEM
                </p>
                <h2
                  className="text-[clamp(2rem,4vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.03em] text-white"
                  style={{ textWrap: 'balance' }}
                >
                  One portal for everyone who lives in, rents, or manages a
                  building.
                </h2>
              </div>
              <div className="lg:col-span-5 space-y-4">
                <p className="text-[14.5px] leading-[1.6] text-white/80">
                  Manzil connects the landlord, the tenant, the facility team,
                  and the homeowner association in one shared system. Everyone
                  sees what they need, and nothing gets lost.
                </p>
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white hover:bg-[#F4F1FA] text-[#111111] text-[13px] font-semibold transition-colors cursor-pointer"
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-white text-[#111111] border border-white/20 shadow-ref-lg overflow-hidden">
              <div className="px-5 py-3 bg-[#FAF9FC] border-b border-[#ECE8F4] flex items-center justify-between text-xs text-[#6B6778]">
                <span className="font-semibold text-[#111111]">
                  Manzil · Building Operations Flow
                </span>
                <span>All roles synced in real time</span>
              </div>

              <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-5 rounded-xl bg-[#F7F6FA] border border-[#ECE8F4] p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#3A1F72]">
                      Shared Role Views
                    </span>
                    <span className="text-[11px] font-medium text-[#6B6778]">
                      Role-based access
                    </span>
                  </div>
                  <div className="space-y-2.5 text-[12.5px]">
                    {[
                      {
                        role: 'Landlords',
                        note: 'Rent, leases & full portfolio overview',
                      },
                      {
                        role: 'Tenants',
                        note: 'Rent balance, photo tickets & progress',
                      },
                      {
                        role: 'Facility Team',
                        note: 'Job queue, scheduling & status updates',
                      },
                      {
                        role: 'Associations',
                        note: 'Fees, shared areas, notices & finances',
                      },
                    ].map((row) => (
                      <div
                        key={row.role}
                        className="rounded-lg bg-white border border-[#E6E2EE] px-3.5 py-2.5 flex items-center gap-2.5"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#3A1F72] shrink-0"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-semibold text-[#111111]">
                            {row.role}
                          </p>
                          <p className="text-[11px] text-[#6B6778]">
                            {row.note}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-3">
                  {[
                    {
                      icon: Home,
                      title: 'Tenant submits request with photos',
                      sub: 'Unit 2B · AC cooling issue · Timestamped & logged',
                      tag: 'Step 1',
                    },
                    {
                      icon: Wrench,
                      title: 'Facility manager assigns technician',
                      sub: 'Tariq receives work order, unit access & photo notes',
                      tag: 'Step 2',
                    },
                    {
                      icon: CheckCircle2,
                      title: 'Status updates visible to resident & landlord',
                      sub: 'Zero phone calls — progress updates automatically',
                      tag: 'Step 3',
                    },
                    {
                      icon: Users,
                      title: 'Association fees & notices updated in parallel',
                      sub: 'Owners see clear unit ledgers and shared-area logs',
                      tag: 'Step 4',
                    },
                  ].map((step) => {
                    const StepIcon = step.icon;
                    return (
                      <div
                        key={step.title}
                        className="rounded-xl border border-[#E6E2EE] bg-white p-4 flex items-center justify-between gap-4 shadow-ref-sm"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className="w-9 h-9 rounded-lg bg-[#F4F1FA] text-[#3A1F72] flex items-center justify-center shrink-0">
                            <StepIcon className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[13px] font-semibold text-[#111111] truncate">
                              {step.title}
                            </p>
                            <p className="text-[11.5px] text-[#6B6778] truncate">
                              {step.sub}
                            </p>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3A1F72] shrink-0">
                          <Check className="w-3 h-3" aria-hidden="true" />
                          <span>{step.tag}</span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
