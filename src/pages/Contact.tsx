import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

type MessengerPanel = 'horse' | 'owl' | 'eagle' | 'dragon' | null;
type ScriptMood = 'owl' | 'raven';

interface SceneMeta {
  num: string;
  label: string;
}

const SCENES: SceneMeta[] = [
  { num: '00', label: 'Welcome' },
  { num: '01', label: 'Pigeon · WhatsApp' },
  { num: '02', label: 'Horse · Email' },
  { num: '03', label: 'Owl & raven · Scripts' },
  { num: '04', label: 'Eagle · Files' },
  { num: '05', label: 'Dragon · Brief' },
];

const PANEL_TAGS: Record<Exclude<MessengerPanel, null>, string> = {
  horse: '02 · Courier Horse · Email',
  owl: '03 · Owl & Raven · Scripts',
  eagle: '04 · Eagle · File Transfer',
  dragon: '05 · Dragon · Production Brief',
};

const PROJECT_TYPES = [
  'TV commercial',
  'Digital ad film',
  'Brand film',
  'Social content',
  'Music video',
  'Animation & VFX',
  'Documentary',
  'Feature / series',
  'Full campaign',
];

const BUDGET_RANGES = [
  'Under ₹5L',
  '₹5–15L',
  '₹15–50L',
  '₹50L+',
  'Not sure yet',
];

const DESKS = [
  {
    tag: 'New Business',
    title: 'Agencies & brands',
    desc: 'Pitches, estimates and director treatments.',
    email: 'business@firelightfilms.in',
  },
  {
    tag: 'Representation',
    title: 'Directors & talent',
    desc: 'Director availability, reels and commercial representation.',
    email: 'reps@firelightfilms.in',
  },
  {
    tag: 'Press',
    title: 'Media & festivals',
    desc: 'Interviews, press kits, stills and festival submissions.',
    email: 'press@firelightfilms.in',
  },
  {
    tag: 'Careers & Crew',
    title: 'Join the crew',
    desc: 'Directors, DOPs, editors, artists and interns. Send your reel and CV.',
    email: 'careers@firelightfilms.in',
  },
];

const FAQ_ITEMS = [
  {
    q: 'Do you work with agencies, brands, or both?',
    a: 'Both. We produce for advertising agencies and work directly with brands, from a single film to a full campaign.',
  },
  {
    q: 'Is there a minimum budget?',
    a: 'Every brief gets a reply. Sharing an indicative budget range helps us suggest the right director, crew and production scale.',
  },
  {
    q: 'Will you sign an NDA first?',
    a: 'Yes. Tick the NDA box on any form and we will send one before you share confidential material.',
  },
  {
    q: 'Do you shoot outside Mumbai and India?',
    a: 'Yes. We travel with our crews across India and internationally, and line-produce or service shoots worldwide.',
  },
  {
    q: 'How long does a commercial take?',
    a: 'It depends on scope. Share your delivery date and we will plan backwards from it on the discovery call.',
  },
  {
    q: 'Can I send my script or reel?',
    a: 'Scripts go to the owl or raven (03). Directors, DOPs and crew can send reels to the careers desk above.',
  },
];

const TRUSTED_CLIENTS = [
  'Maruti Suzuki',
  'Aditya Birla Capital',
  'Godrej',
  'ZEE5 Original',
];

const WA_BASE = 'https://wa.me/919867446301?text=';

const WA_PROMPTS = [
  {
    label: 'Available on [date]?',
    href: WA_BASE + encodeURIComponent('Hi Fire Light Films, are you available for a shoot on '),
  },
  {
    label: 'Share your rate card',
    href: WA_BASE + encodeURIComponent('Hi Fire Light Films, could you share your rate card?'),
  },
  {
    label: 'Quick question',
    href: WA_BASE + encodeURIComponent('Hi Fire Light Films, quick question: '),
  },
  {
    label: 'Send your showreel',
    href: WA_BASE + encodeURIComponent('Hi Fire Light Films, could you send your latest showreel?'),
  },
];

const EMBERS = [
  { left: '12%', bottom: '10%', delay: '0s', duration: '8.5s' },
  { left: '26%', bottom: '18%', delay: '2.1s', duration: '9.4s' },
  { left: '44%', bottom: '8%', delay: '4.2s', duration: '10.2s' },
  { left: '63%', bottom: '16%', delay: '1.3s', duration: '8.8s' },
  { left: '78%', bottom: '12%', delay: '3.4s', duration: '9.6s' },
  { left: '89%', bottom: '20%', delay: '5.1s', duration: '10.5s' },
];

function MessengerArtwork({
  kind,
  mood,
}: {
  kind: 'pigeon' | 'horse' | 'owl' | 'eagle' | 'dragon' | 'sprout';
  mood?: ScriptMood;
}) {
  if (kind === 'pigeon') {
    return (
      <div className="contact-art contact-art--pigeon" aria-hidden="true">
        <div className="contact-art-halo" />
        <svg viewBox="0 0 280 280" fill="none" className="contact-art-svg">
          <defs>
            <radialGradient id="fl-pigeon-glow" cx="50%" cy="45%" r="52%">
              <stop offset="0%" stopColor="#ff7518" stopOpacity="0.42" />
              <stop offset="65%" stopColor="#f3a44a" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#080706" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="fl-ember-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffd48a" />
              <stop offset="55%" stopColor="#f3a44a" />
              <stop offset="100%" stopColor="#ff7518" />
            </linearGradient>
          </defs>
          <circle cx="140" cy="140" r="118" fill="url(#fl-pigeon-glow)" />
          <circle cx="140" cy="140" r="98" stroke="rgba(244,233,215,0.12)" strokeDasharray="3 6" />
          <path
            d="M54 118c34-34 78-36 112-10 14-14 34-18 52-10-12 14-12 30-4 44-24 26-58 44-100 44-28 0-50-10-66-26 24-4 42-16 52-32-16 0-32-2-46-10z"
            fill="rgba(243,164,74,0.1)"
            stroke="url(#fl-ember-stroke)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M92 106c10-28 34-46 66-52-10 22-8 42 4 58"
            stroke="#ffd48a"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M178 124l24 8-20 12"
            stroke="#ffd48a"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="170" cy="116" r="3" fill="#ffd48a" />
          {/* Glowing wax-sealed scroll */}
          <rect
            x="116"
            y="180"
            width="52"
            height="18"
            rx="9"
            fill="#1c140e"
            stroke="#f3a44a"
            strokeWidth="2"
          />
          <circle cx="142" cy="189" r="5" fill="#ff7518" />
          <path d="M134 166v14M150 166v14" stroke="#f3a44a" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <span className="contact-art-caption">01 · Homing Pigeon · Instant Reply</span>
      </div>
    );
  }

  if (kind === 'horse') {
    return (
      <div className="contact-art contact-art--horse" aria-hidden="true">
        <div className="contact-art-halo" />
        <svg viewBox="0 0 280 280" fill="none" className="contact-art-svg">
          <defs>
            <radialGradient id="fl-horse-glow" cx="55%" cy="40%" r="54%">
              <stop offset="0%" stopColor="#f3a44a" stopOpacity="0.34" />
              <stop offset="70%" stopColor="#ff7518" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#080706" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="140" cy="140" r="118" fill="url(#fl-horse-glow)" />
          <path
            d="M72 204c16-42 36-62 66-70l18-48c14-12 34-14 48-2l12 20-16 14-12-4-10 34c18 14 26 36 22 56"
            stroke="#f3a44a"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="rgba(243,164,74,0.08)"
          />
          <path
            d="M156 86l-10-20 18 8M178 96a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z"
            stroke="#ffd48a"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M126 142c-16 6-30 18-40 34M56 188h54M72 202h38"
            stroke="rgba(244,233,215,0.45)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Mail satchel */}
          <rect
            x="128"
            y="152"
            width="44"
            height="32"
            rx="7"
            fill="#17120e"
            stroke="#ffd48a"
            strokeWidth="2"
          />
          <path d="M128 158l22 14 22-14" stroke="#ff7518" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
        <span className="contact-art-caption">02 · Courier Horse · Direct Correspondence</span>
      </div>
    );
  }

  if (kind === 'owl') {
    const isRaven = mood === 'raven';
    return (
      <div
        className={`contact-art ${isRaven ? 'contact-art--raven' : 'contact-art--owl'}`}
        aria-hidden="true"
      >
        <div className="contact-art-halo" />
        <svg viewBox="0 0 280 280" fill="none" className="contact-art-svg">
          <defs>
            <radialGradient id="fl-script-glow" cx="50%" cy="38%" r="54%">
              <stop offset="0%" stopColor={isRaven ? '#ff7518' : '#ffd48a'} stopOpacity="0.34" />
              <stop offset="68%" stopColor="#f3a44a" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#080706" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="140" cy="140" r="118" fill="url(#fl-script-glow)" />
          {!isRaven ? (
            <>
              <circle cx="140" cy="76" r="24" stroke="rgba(255,212,138,0.28)" strokeWidth="1.4" />
              <path
                d="M52 132c26-26 56-34 88-20 32-14 62-6 88 20-26 18-56 26-88 20-32 6-62-2-88-20z"
                fill="rgba(255,212,138,0.09)"
                stroke="#ffd48a"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
              <ellipse
                cx="140"
                cy="128"
                rx="28"
                ry="34"
                fill="#17120e"
                stroke="#f3a44a"
                strokeWidth="2.1"
              />
              <circle cx="129" cy="122" r="7" stroke="#ffd48a" strokeWidth="1.8" />
              <circle cx="151" cy="122" r="7" stroke="#ffd48a" strokeWidth="1.8" />
              <circle cx="129" cy="122" r="2.2" fill="#ff7518" />
              <circle cx="151" cy="122" r="2.2" fill="#ff7518" />
              <path d="M136 132l4 6 4-6" stroke="#f3a44a" strokeWidth="1.8" strokeLinejoin="round" />
              <rect
                x="110"
                y="174"
                width="60"
                height="24"
                rx="6"
                fill="#1c140e"
                stroke="#ffd48a"
                strokeWidth="1.8"
              />
              <circle cx="140" cy="186" r="5" fill="#ff7518" />
            </>
          ) : (
            <>
              <path
                d="M44 152c36-50 86-66 132-44l54-24-30 46c-14 28-46 50-92 54-24 2-46-10-64-32z"
                fill="rgba(255,117,24,0.12)"
                stroke="#ff7518"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M174 108l38-6-26 16M90 80l18 22M116 66l12 24"
                stroke="#ffd48a"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <rect
                x="116"
                y="178"
                width="54"
                height="24"
                rx="5"
                fill="#1c140e"
                stroke="#ff7518"
                strokeWidth="2"
              />
              <path d="M116 182l27 12 27-12" stroke="#ffd48a" strokeWidth="1.6" />
              <circle cx="143" cy="193" r="4.5" fill="#ff7518" />
            </>
          )}
        </svg>
        <span className="contact-art-caption">
          {isRaven ? '03 · Storm Raven · Urgent Notes' : '03 · Wise Owl · Discreet Script Review'}
        </span>
      </div>
    );
  }

  if (kind === 'eagle') {
    return (
      <div className="contact-art contact-art--eagle" aria-hidden="true">
        <div className="contact-art-halo" />
        <svg viewBox="0 0 280 280" fill="none" className="contact-art-svg">
          <defs>
            <radialGradient id="fl-eagle-glow" cx="50%" cy="42%" r="52%">
              <stop offset="0%" stopColor="#f3a44a" stopOpacity="0.34" />
              <stop offset="68%" stopColor="#ff7518" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#080706" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="140" cy="140" r="118" fill="url(#fl-eagle-glow)" />
          <path
            d="M42 104c42 4 74 22 98 48 24-26 56-44 98-48-24 38-58 58-98 62-40-4-74-24-98-62z"
            fill="rgba(243,164,74,0.1)"
            stroke="#ffd48a"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M140 84l14 26-14 14-14-14 14-26z"
            fill="#17120e"
            stroke="#f3a44a"
            strokeWidth="2"
          />
          {/* Glowing film canister */}
          <circle cx="140" cy="192" r="24" fill="#17120e" stroke="#ff7518" strokeWidth="2.2" />
          <circle cx="140" cy="192" r="8" stroke="#ffd48a" strokeWidth="1.8" />
          <circle cx="140" cy="176" r="3" fill="#ffd48a" />
          <circle cx="155" cy="192" r="3" fill="#ffd48a" />
          <circle cx="140" cy="208" r="3" fill="#ffd48a" />
          <circle cx="125" cy="192" r="3" fill="#ffd48a" />
        </svg>
        <span className="contact-art-caption">04 · Diving Eagle · High-Speed Transfer</span>
      </div>
    );
  }

  if (kind === 'sprout') {
    return (
      <div className="contact-art contact-art--sprout" aria-hidden="true">
        <div className="contact-art-halo" />
        <svg viewBox="0 0 220 220" fill="none" className="contact-art-svg">
          <circle cx="110" cy="118" r="54" fill="rgba(255,117,24,0.14)" stroke="#f3a44a" strokeWidth="2.2" />
          <circle cx="110" cy="118" r="16" stroke="#ffd48a" strokeWidth="2" />
          <circle cx="110" cy="84" r="7" fill="#17120e" stroke="#ffd48a" strokeWidth="1.8" />
          <circle cx="144" cy="118" r="7" fill="#17120e" stroke="#ffd48a" strokeWidth="1.8" />
          <circle cx="110" cy="152" r="7" fill="#17120e" stroke="#ffd48a" strokeWidth="1.8" />
          <circle cx="76" cy="118" r="7" fill="#17120e" stroke="#ffd48a" strokeWidth="1.8" />
          <path d="M110 64V34" stroke="#ff7518" strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M110 46c12-12 26-12 34-4-8 10-22 12-34 4zM110 52c-12-10-24-10-30-2 8 8 20 10 30 2z"
            fill="rgba(255,212,138,0.22)"
            stroke="#ffd48a"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className="contact-art contact-art--dragon" aria-hidden="true">
      <div className="contact-art-halo" />
      <svg viewBox="0 0 420 220" fill="none" className="contact-art-svg">
        <defs>
          <radialGradient id="fl-dragon-glow" cx="50%" cy="48%" r="55%">
            <stop offset="0%" stopColor="#ff7518" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#f3a44a" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#080706" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="210" cy="114" rx="188" ry="96" fill="url(#fl-dragon-glow)" />
        {/* Dragon wings */}
        <path
          d="M210 110C172 60 112 36 52 54c24 22 24 44 12 66 36-8 66-2 94 20M210 110c38-50 98-74 158-56-24 22-24 44-12 66-36-8-66-2-94 20"
          fill="rgba(255,117,24,0.1)"
          stroke="#f3a44a"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Dragon head & flame crest */}
        <path
          d="M210 46l18 32-18 28-18-28 18-32z"
          fill="#17120e"
          stroke="#ffd48a"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <circle cx="204" cy="76" r="2.4" fill="#ff7518" />
        <circle cx="216" cy="76" r="2.4" fill="#ff7518" />
        {/* Chest of film reels */}
        <rect
          x="164"
          y="136"
          width="92"
          height="42"
          rx="10"
          fill="#17120e"
          stroke="#ffd48a"
          strokeWidth="2"
        />
        <circle cx="192" cy="157" r="11" stroke="#ff7518" strokeWidth="1.8" />
        <circle cx="228" cy="157" r="11" stroke="#ff7518" strokeWidth="1.8" />
        <circle cx="192" cy="157" r="3" fill="#ffd48a" />
        <circle cx="228" cy="157" r="3" fill="#ffd48a" />
      </svg>
      <span className="contact-art-caption">05 · Dragon · Full Production Brief</span>
    </div>
  );
}

export default function Contact() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const afterRef = useRef<HTMLElement | null>(null);
  const eagleTimerRef = useRef<number | null>(null);

  const [progress, setProgress] = useState(0);
  const [isMobileLayout, setIsMobileLayout] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Messenger interaction state
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [scriptMood, setScriptMood] = useState<ScriptMood>('owl');
  const [activePanel, setActivePanel] = useState<MessengerPanel>(null);
  const [openFaq, setOpenFaq] = useState<number>(0);

  // Horse (Email) controlled form state
  const [horseName, setHorseName] = useState('');
  const [horseEmail, setHorseEmail] = useState('');
  const [horseTopic, setHorseTopic] = useState('General question');
  const [horseMessage, setHorseMessage] = useState('');
  const [horseSent, setHorseSent] = useState(false);
  const [horseError, setHorseError] = useState('');

  // Owl / Raven (Scripts) controlled form state
  const [owlTitle, setOwlTitle] = useState('');
  const [owlFormat, setOwlFormat] = useState('Ad film / TVC');
  const [owlStage, setOwlStage] = useState('Idea / logline');
  const [owlFileName, setOwlFileName] = useState('');
  const [owlFeedback, setOwlFeedback] = useState('');
  const [owlNda, setOwlNda] = useState(false);
  const [owlSent, setOwlSent] = useState(false);
  const [owlError, setOwlError] = useState('');

  // Eagle (File Transfer) controlled form state
  const [eagleFiles, setEagleFiles] = useState<string[]>([]);
  const [eagleRecipient, setEagleRecipient] = useState('My producer');
  const [eagleProjectCode, setEagleProjectCode] = useState('');
  const [eagleProgress, setEagleProgress] = useState<number>(-1);
  const [eagleDragActive, setEagleDragActive] = useState(false);

  // Dragon (Production Brief) controlled form state
  const [dragonName, setDragonName] = useState('');
  const [dragonEmail, setDragonEmail] = useState('');
  const [dragonCompany, setDragonCompany] = useState('');
  const [dragonPhone, setDragonPhone] = useState('');
  const [dragonTypes, setDragonTypes] = useState<Record<string, boolean>>({});
  const [dragonBudget, setDragonBudget] = useState('');
  const [dragonDelivery, setDragonDelivery] = useState('Within 4 weeks');
  const [dragonRole, setDragonRole] = useState('Advertising agency');
  const [dragonStory, setDragonStory] = useState('');
  const [dragonAttachments, setDragonAttachments] = useState<string[]>([]);
  const [dragonLink, setDragonLink] = useState('');
  const [dragonSource, setDragonSource] = useState('Referral');
  const [dragonNda, setDragonNda] = useState(false);
  const [dragonConsent, setDragonConsent] = useState(false);
  const [dragonSent, setDragonSent] = useState(false);
  const [dragonError, setDragonError] = useState('');

  // Detect mobile breakpoint and reduced-motion preference
  useEffect(() => {
    const mqMobile = window.matchMedia('(max-width: 900px)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setIsMobileLayout(mqMobile.matches);
      setPrefersReducedMotion(mqMotion.matches);
    };
    sync();
    mqMobile.addEventListener('change', sync);
    mqMotion.addEventListener('change', sync);
    return () => {
      mqMobile.removeEventListener('change', sync);
      mqMotion.removeEventListener('change', sync);
    };
  }, []);

  // Scroll-driven fly-through calculation on desktop
  useEffect(() => {
    if (isMobileLayout) return;
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const totalScrollable = Math.max(1, stage.offsetHeight - window.innerHeight);
      const raw = -rect.top / totalScrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isMobileLayout]);

  // Connect the existing site header "Start a Film" button to open the Dragon brief drawer cleanly
  useEffect(() => {
    const headerCta = document.getElementById('open-studio-modal');
    if (!headerCta) return;
    const handleHeaderCta = (event: Event) => {
      event.preventDefault();
      setActivePanel('dragon');
    };
    headerCta.addEventListener('click', handleHeaderCta);
    return () => headerCta.removeEventListener('click', handleHeaderCta);
  }, []);

  // Close drawer on Escape key and lock body scroll while open
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && activePanel) {
        setActivePanel(null);
      }
    };
    if (activePanel) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activePanel]);

  useEffect(() => {
    return () => {
      if (eagleTimerRef.current !== null) {
        window.clearInterval(eagleTimerRef.current);
      }
    };
  }, []);

  const pos = progress * 5;
  const activeScene = Math.max(0, Math.min(5, Math.round(pos)));

  const jumpToScene = useCallback(
    (index: number) => {
      if (isMobileLayout) {
        const el = document.getElementById(`contact-scene-${index}`);
        el?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
        return;
      }
      const stage = stageRef.current;
      if (!stage) return;
      const top = stage.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(1, stage.offsetHeight - window.innerHeight);
      const targetY = top + (index / 5) * scrollable;
      window.scrollTo({ top: targetY, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    },
    [isMobileLayout, prefersReducedMotion]
  );

  const skipJourney = useCallback(() => {
    afterRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }, [prefersReducedMotion]);

  const getSceneStyle = useCallback(
    (index: number): React.CSSProperties => {
      if (isMobileLayout) return {};
      const d = pos - index;
      let z = 0;
      let op = 1;
      let blur = 0;

      if (d < -1.1) {
        z = -1800;
        op = 0;
        blur = 8;
      } else if (d < -0.15) {
        const k = (-d - 0.15) / 0.95;
        z = -1800 * k * k;
        op = 1 - k;
        blur = k * 8;
      } else if (d <= 0.3) {
        z = 0;
        op = 1;
        blur = 0;
      } else if (d < 1) {
        const k = (d - 0.3) / 0.7;
        z = 900 * k * k;
        op = 1 - k;
        blur = k * 6;
      } else {
        z = 900;
        op = 0;
        blur = 6;
      }

      const live = op > 0.6;
      return {
        transform: prefersReducedMotion ? 'none' : `translate3d(0, 0, ${z.toFixed(0)}px)`,
        opacity: Number(op.toFixed(3)),
        filter: prefersReducedMotion ? 'none' : `blur(${blur.toFixed(1)}px)`,
        visibility: op < 0.01 ? 'hidden' : 'visible',
        pointerEvents: live ? 'auto' : 'none',
        zIndex: live ? 3 : 1,
      };
    },
    [isMobileLayout, pos, prefersReducedMotion]
  );

  const getCardStyle = useCallback(
    (index: number): React.CSSProperties => {
      if (isMobileLayout || prefersReducedMotion) return {};
      const d = Math.abs(pos - index);
      const o = Math.max(0, Math.min(1, 1 - (d - 0.15) / 0.3));
      return {
        opacity: Number(o.toFixed(3)),
        transform: `translateY(${((1 - o) * 28).toFixed(1)}px)`,
      };
    },
    [isMobileLayout, pos, prefersReducedMotion]
  );

  const handleCopyEmail = useCallback(() => {
    try {
      navigator.clipboard.writeText('info@firelightfilms.com');
    } catch {
      // Clipboard fallback ignored cleanly
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2600);
  }, []);

  const handleHorseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!horseName.trim() || !horseEmail.trim() || !horseMessage.trim()) {
      setHorseError('Please complete your name, email, and message.');
      return;
    }
    setHorseError('');
    setHorseSent(true);
  };

  const resetHorseForm = () => {
    setHorseName('');
    setHorseEmail('');
    setHorseTopic('General question');
    setHorseMessage('');
    setHorseError('');
    setHorseSent(false);
  };

  const handleOwlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!owlTitle.trim() || !owlFeedback.trim()) {
      setOwlError('Please share a working title and what kind of feedback you need.');
      return;
    }
    setOwlError('');
    setOwlSent(true);
  };

  const resetOwlForm = () => {
    setOwlTitle('');
    setOwlFormat('Ad film / TVC');
    setOwlStage('Idea / logline');
    setOwlFileName('');
    setOwlFeedback('');
    setOwlNda(false);
    setOwlError('');
    setOwlSent(false);
  };

  const handleEagleFilesChange = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setEagleFiles(Array.from(fileList).map((f) => `${f.name} (${Math.max(1, Math.round(f.size / 1024))} KB)`));
    if (eagleProgress === 100) {
      setEagleProgress(-1);
    }
  };

  const handleEagleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (eagleTimerRef.current !== null) {
      window.clearInterval(eagleTimerRef.current);
    }
    setEagleProgress(0);
    eagleTimerRef.current = window.setInterval(() => {
      setEagleProgress((prev) => {
        const next = Math.min(100, (prev < 0 ? 0 : prev) + 5);
        if (next >= 100 && eagleTimerRef.current !== null) {
          window.clearInterval(eagleTimerRef.current);
          eagleTimerRef.current = null;
        }
        return next;
      });
    }, 85);
  };

  const toggleDragonType = (label: string) => {
    setDragonTypes((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const handleDragonSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dragonName.trim() || !dragonEmail.trim() || !dragonCompany.trim() || !dragonStory.trim()) {
      setDragonError('Please fill in all required fields marked with *.');
      return;
    }
    if (!dragonConsent) {
      setDragonError('Please agree to your details being stored so a producer can reply.');
      return;
    }
    setDragonError('');
    setDragonSent(true);
  };

  const resetDragonForm = () => {
    setDragonName('');
    setDragonEmail('');
    setDragonCompany('');
    setDragonPhone('');
    setDragonTypes({});
    setDragonBudget('');
    setDragonDelivery('Within 4 weeks');
    setDragonRole('Advertising agency');
    setDragonStory('');
    setDragonAttachments([]);
    setDragonLink('');
    setDragonSource('Referral');
    setDragonNda(false);
    setDragonConsent(false);
    setDragonError('');
    setDragonSent(false);
  };

  const eagleStatusText = useMemo(() => {
    if (eagleProgress < 0) return 'Ready when you are.';
    if (eagleProgress < 100) return `Eagle in flight… ${eagleProgress}%`;
    return 'Delivered. Your producer has been notified.';
  }, [eagleProgress]);

  const isOwl = scriptMood === 'owl';

  return (
    <div className="contact-page" id="top">
      {/* FLY-THROUGH MESSENGERS STAGE */}
      <section
        className={`contact-stage ${isMobileLayout ? 'is-mobile-stack' : ''}`}
        ref={stageRef}
        aria-label="Choose your messenger"
      >
        <div className="contact-viewport">
          {/* Atmospheric depth layers */}
          <div className="contact-atmosphere" aria-hidden="true">
            <div
              className="contact-atmo-layer contact-atmo-layer--far"
              style={
                !isMobileLayout && !prefersReducedMotion
                  ? { transform: `scale(${(1 + progress * 0.25).toFixed(4)})` }
                  : undefined
              }
            />
            <div
              className="contact-atmo-layer contact-atmo-layer--mid"
              style={
                !isMobileLayout && !prefersReducedMotion
                  ? { transform: `scale(${(1 + progress * 0.55).toFixed(4)})` }
                  : undefined
              }
            />
            <div
              className="contact-atmo-layer contact-atmo-layer--near"
              style={
                !isMobileLayout && !prefersReducedMotion
                  ? { transform: `scale(${(1 + progress * 1.05).toFixed(4)})` }
                  : undefined
              }
            />
            {!prefersReducedMotion && (
              <div className="contact-embers">
                {EMBERS.map((ember, idx) => (
                  <span
                    key={idx}
                    className="contact-ember"
                    style={{
                      left: ember.left,
                      bottom: ember.bottom,
                      animationDelay: ember.delay,
                      animationDuration: ember.duration,
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* SCENE 0 — INTRO */}
          <div
            id="contact-scene-0"
            className="contact-scene contact-scene--intro"
            style={getSceneStyle(0)}
          >
            <div className="contact-intro-inner">
              <p className="route-kicker contact-kicker">Contact · Mumbai · Shooting worldwide</p>
              <h1 className="contact-hero-title">
                Send word.
                <br />
                <em>We&apos;ll light the fire.</em>
              </h1>
              <p className="contact-hero-lead">
                Five messengers wait in the forest. Scroll to fly in and meet them one by one, from
                a quick hello to a full production brief.
              </p>

              {/* Quick jump strip on mobile / direct desktop option */}
              <div className="contact-quick-jumps">
                <button
                  type="button"
                  className="cta-film-btn"
                  onClick={() => setActivePanel('dragon')}
                >
                  Send a production brief
                </button>
                <button
                  type="button"
                  className="studio-secondary-btn"
                  onClick={() => jumpToScene(1)}
                >
                  Meet the messengers
                </button>
              </div>

              {!isMobileLayout && (
                <button
                  type="button"
                  className="contact-scroll-cue"
                  onClick={() => jumpToScene(1)}
                  aria-label="Scroll to first messenger"
                >
                  <span>Scroll to fly in</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12l7 7 7-7" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* SCENE 1 — HOMING PIGEON · WHATSAPP */}
          <div
            id="contact-scene-1"
            className="contact-scene contact-scene--split"
            style={getSceneStyle(1)}
          >
            <div className="contact-visual-col contact-float">
              <MessengerArtwork kind="pigeon" />
            </div>
            <div className="contact-card" style={getCardStyle(1)}>
              <p className="contact-scene-tag">01 · Homing Pigeon · WhatsApp</p>
              <h2>Quick question? Send a pigeon.</h2>
              <p className="contact-card-copy">
                The fastest way to reach a producer: availability, rates, or a hello before a bigger
                conversation.
              </p>
              <div className="contact-chip-row" aria-label="Quick WhatsApp prompts">
                {WA_PROMPTS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-chip"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="contact-card-actions">
                <a
                  href={`${WA_BASE}${encodeURIComponent('Hi Fire Light Films, I would love to discuss a project.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-film-btn contact-btn-lg"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.5A8.4 8.4 0 1 1 21 11.5z" />
                  </svg>
                  Chat on WhatsApp
                </a>
                <span className="contact-meta-note">+91 98674 46301 · Mon–Sat, 10am–8pm IST</span>
              </div>
            </div>
          </div>

          {/* SCENE 2 — COURIER HORSE · EMAIL */}
          <div
            id="contact-scene-2"
            className="contact-scene contact-scene--split contact-scene--reverse"
            style={getSceneStyle(2)}
          >
            <div className="contact-visual-col contact-float">
              <MessengerArtwork kind="horse" />
            </div>
            <div className="contact-card contact-card--right" style={getCardStyle(2)}>
              <p className="contact-scene-tag">02 · Courier Horse · Email</p>
              <h2>Everyday questions ride by email.</h2>
              <p className="contact-card-copy">
                Scheduling, studio visits, partnerships and general correspondence. Steady and
                reliable.
              </p>
              <div className="contact-card-actions">
                <button
                  type="button"
                  className="cta-film-btn contact-btn-lg"
                  onClick={() => setActivePanel('horse')}
                >
                  Write to us
                </button>
                <button
                  type="button"
                  className="studio-secondary-btn contact-btn-lg"
                  onClick={handleCopyEmail}
                >
                  {copiedEmail ? 'Copied ✓' : 'Copy email address'}
                </button>
              </div>
              <p className="contact-meta-note">
                <a href="mailto:info@firelightfilms.com" className="contact-inline-link">
                  info@firelightfilms.com
                </a>{' '}
                · reply within one working day
              </p>
            </div>
          </div>

          {/* SCENE 3 — OWL & RAVEN · SCRIPTS */}
          <div
            id="contact-scene-3"
            className="contact-scene contact-scene--split"
            style={getSceneStyle(3)}
          >
            <div className="contact-visual-col contact-float">
              <MessengerArtwork kind="owl" mood={scriptMood} />
            </div>
            <div className="contact-card" style={getCardStyle(3)}>
              <p className="contact-scene-tag">03 · Owl &amp; Raven · Scripts</p>
              <h2>Scripts and creative feedback.</h2>
              <p className="contact-card-copy">
                Send a script, treatment or cut for notes. Choose your messenger:
              </p>
              <div className="contact-mood-grid" role="group" aria-label="Choose script messenger">
                <button
                  type="button"
                  aria-pressed={isOwl}
                  onClick={() => setScriptMood('owl')}
                  className={`contact-mood-btn ${isOwl ? 'is-selected' : ''}`}
                >
                  <strong>Owl</strong>
                  <span>Discreet, unhurried</span>
                </button>
                <button
                  type="button"
                  aria-pressed={!isOwl}
                  onClick={() => setScriptMood('raven')}
                  className={`contact-mood-btn ${!isOwl ? 'is-selected' : ''}`}
                >
                  <strong>Raven</strong>
                  <span>Urgent, high-stakes</span>
                </button>
              </div>
              <div className="contact-card-actions">
                <button
                  type="button"
                  className="cta-film-btn contact-btn-lg"
                  onClick={() => setActivePanel('owl')}
                >
                  {isOwl ? 'Release the owl' : 'Dispatch the raven'}
                </button>
              </div>
            </div>
          </div>

          {/* SCENE 4 — EAGLE · FILE TRANSFER */}
          <div
            id="contact-scene-4"
            className="contact-scene contact-scene--split contact-scene--reverse"
            style={getSceneStyle(4)}
          >
            <div className="contact-visual-col contact-float">
              <MessengerArtwork kind="eagle" />
            </div>
            <div className="contact-card contact-card--right" style={getCardStyle(4)}>
              <p className="contact-scene-tag">04 · Eagle · File Transfer</p>
              <h2>Urgent files, delivered at speed.</h2>
              <p className="contact-card-copy">
                For clients and crew already working with us: footage, brand assets, music, VO and
                approvals on a deadline.
              </p>
              <div className="contact-card-actions">
                <button
                  type="button"
                  className="cta-film-btn contact-btn-lg"
                  onClick={() => setActivePanel('eagle')}
                >
                  Open the file portal
                </button>
              </div>
            </div>
          </div>

          {/* SCENE 5 — DRAGON · PRODUCTION BRIEF */}
          <div
            id="contact-scene-5"
            className="contact-scene contact-scene--dragon"
            style={getSceneStyle(5)}
          >
            <div className="contact-dragon-art contact-float">
              <MessengerArtwork kind="dragon" />
            </div>
            <div className="contact-card contact-card--dragon" style={getCardStyle(5)}>
              <p className="contact-scene-tag">05 · Dragon · Production Brief</p>
              <h2>Big production? Summon the dragon.</h2>
              <p className="contact-card-copy">
                Commercials, brand films, campaigns and long-form. A producer replies in one working
                day, then a 20-minute call, then a treatment and estimate.
              </p>
              <div className="contact-card-actions contact-card-actions--center">
                <button
                  type="button"
                  className="cta-film-btn contact-btn-lg contact-btn-ember"
                  onClick={() => setActivePanel('dragon')}
                >
                  Send a production brief
                </button>
                <a
                  href="mailto:info@firelightfilms.com?subject=Book%20a%2020-minute%20discovery%20call"
                  className="studio-secondary-btn contact-btn-lg"
                >
                  Book a 20-min call
                </a>
              </div>
            </div>
          </div>

          {/* DESKTOP HUD + RAIL + SKIP */}
          {!isMobileLayout && (
            <>
              <div className="contact-hud" aria-live="polite">
                <div className="contact-hud-label">
                  <span className="contact-hud-num">{SCENES[activeScene].num}</span>
                  <span className="contact-hud-sep">/ 05 ·</span>
                  <span className="contact-hud-name">{SCENES[activeScene].label}</span>
                </div>
                <div className="contact-hud-track" aria-hidden="true">
                  <div
                    className="contact-hud-fill"
                    style={{ width: `${(progress * 100).toFixed(2)}%` }}
                  />
                </div>
              </div>

              <nav className="contact-rail" aria-label="Jump to messenger">
                {SCENES.map((scene, idx) => {
                  const isActive = activeScene === idx;
                  return (
                    <button
                      key={scene.num}
                      type="button"
                      className={`contact-rail-btn ${isActive ? 'is-active' : ''}`}
                      onClick={() => jumpToScene(idx)}
                      aria-label={`Jump to ${scene.num} ${scene.label}`}
                      aria-current={isActive ? 'step' : undefined}
                      title={scene.label}
                    >
                      {scene.num}
                    </button>
                  );
                })}
              </nav>

              <button type="button" className="contact-skip-btn" onClick={skipJourney}>
                Skip the journey
              </button>
            </>
          )}
        </div>
      </section>

      {/* AFTER THE JOURNEY: DESKS, STUDIO & FAQ, TRUSTED BY */}
      <section className="contact-after" ref={afterRef} aria-label="Studio desks and details">
        <div className="contact-after-inner">
          {/* Specialized Desks */}
          <div className="contact-desks-head">
            <p className="route-kicker">Direct Channels</p>
            <h2>Looking for someone else?</h2>
          </div>

          <div className="contact-desks-grid">
            {DESKS.map((desk) => (
              <article key={desk.tag} className="contact-desk-card">
                <p className="contact-desk-tag">{desk.tag}</p>
                <h3>{desk.title}</h3>
                <p className="contact-desk-desc">{desk.desc}</p>
                <a href={`mailto:${desk.email}`} className="contact-desk-email">
                  {desk.email}
                </a>
              </article>
            ))}
          </div>

          {/* Two-column Studio + FAQ */}
          <div className="contact-studio-faq">
            <div className="contact-studio-col">
              <p className="route-kicker">Visit the campfire</p>
              <h3>The studio, Mumbai</h3>
              <figure className="contact-studio-media">
                <img
                  src="/assets/services/hero-director.webp"
                  alt="Fire Light Films Mumbai studio and production space"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </figure>
              <address className="contact-address">
                Sunshine Building, 303, Lokhandwala Circle, SV Patel Nagar, Versova, Andheri West,
                Mumbai, Maharashtra 400053
              </address>
              <p className="contact-studio-hours">
                Mon–Sat, 10am–7pm IST ·{' '}
                <a href="tel:+919867446301" className="contact-inline-link">
                  +91 98674 46301
                </a>
                <br />
                Visits by appointment. We&apos;re often on set.
              </p>
              <div className="contact-card-actions">
                <a
                  href="https://maps.google.com/?q=Sunshine+Building+303+Lokhandwala+Circle+Versova+Andheri+West+Mumbai+400053"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-film-btn contact-btn-lg"
                >
                  Get directions
                </a>
                <a href="/services/" className="studio-secondary-btn contact-btn-lg">
                  Capabilities &amp; services
                </a>
              </div>
            </div>

            <div className="contact-faq-col">
              <p className="route-kicker">Before you send word</p>
              <div className="contact-faq-list">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q} className={`contact-faq-item ${isOpen ? 'is-open' : ''}`}>
                      <button
                        type="button"
                        className="contact-faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      >
                        <span>{item.q}</span>
                        <span className="contact-faq-plus" aria-hidden="true">
                          +
                        </span>
                      </button>
                      {isOpen && <p className="contact-faq-answer">{item.a}</p>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Trusted By Strip */}
          <div className="contact-trusted" aria-label="Selected clients">
            <p className="contact-trusted-label">Trusted by</p>
            <div className="contact-trusted-list">
              {TRUSTED_CLIENTS.map((client) => (
                <span key={client} className="contact-trusted-item">
                  {client}
                </span>
              ))}
            </div>
          </div>

          {/* Closing Spark Statement above the shared site footer */}
          <div className="contact-closing-spark">
            <p className="contact-spark-line">
              Every story starts with a <em>spark.</em>
            </p>
            <div className="contact-spark-actions">
              <a href="mailto:info@firelightfilms.com" className="contact-spark-email">
                info@firelightfilms.com
              </a>
              <button
                type="button"
                className="cta-film-btn contact-btn-lg"
                onClick={() => setActivePanel('dragon')}
              >
                Start a brief
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE-OVER DRAWER SCRIM */}
      <div
        className={`contact-drawer-scrim ${activePanel ? 'is-open' : ''}`}
        aria-hidden="true"
        onClick={() => setActivePanel(null)}
      />

      {/* SLIDE-OVER INTERACTIVE FORM DRAWER */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={activePanel ? PANEL_TAGS[activePanel] : 'Contact form'}
        aria-hidden={!activePanel}
        className={`contact-drawer ${activePanel ? 'is-open' : ''}`}
      >
        <div className="contact-drawer-head">
          <p className="contact-scene-tag">{activePanel ? PANEL_TAGS[activePanel] : ''}</p>
          <button
            type="button"
            className="contact-drawer-close"
            aria-label="Close panel"
            onClick={() => setActivePanel(null)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        {/* HORSE PANEL — EMAIL */}
        {activePanel === 'horse' && (
          <div className="contact-drawer-body">
            <h3>Send it by horse</h3>
            {!horseSent ? (
              <form className="studio-form" onSubmit={handleHorseSubmit} noValidate>
                <label className="studio-field" htmlFor="horse-name">
                  <span>Your name</span>
                  <input
                    id="horse-name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Alex Rivera"
                    value={horseName}
                    onChange={(e) => setHorseName(e.target.value)}
                  />
                </label>
                <label className="studio-field" htmlFor="horse-email">
                  <span>Email</span>
                  <input
                    id="horse-email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="alex@company.com"
                    value={horseEmail}
                    onChange={(e) => setHorseEmail(e.target.value)}
                  />
                </label>
                <label className="studio-field" htmlFor="horse-topic">
                  <span>Topic</span>
                  <select
                    id="horse-topic"
                    value={horseTopic}
                    onChange={(e) => setHorseTopic(e.target.value)}
                  >
                    <option value="General question">General question</option>
                    <option value="Schedule a meeting or studio visit">
                      Schedule a meeting or studio visit
                    </option>
                    <option value="Partnership or collaboration">
                      Partnership or collaboration
                    </option>
                    <option value="Vendor or supplier">Vendor or supplier</option>
                    <option value="Something else">Something else</option>
                  </select>
                </label>
                <label className="studio-field" htmlFor="horse-message">
                  <span>Message</span>
                  <textarea
                    id="horse-message"
                    rows={5}
                    required
                    placeholder="How can we help?"
                    value={horseMessage}
                    onChange={(e) => setHorseMessage(e.target.value)}
                  />
                </label>
                {horseError && (
                  <p className="contact-form-error" role="alert">
                    {horseError}
                  </p>
                )}
                <button type="submit" className="cta-film-btn contact-btn-full">
                  Saddle up and send
                </button>
                <p className="contact-form-foot">We reply within one working day.</p>
              </form>
            ) : (
              <div className="contact-success-card" role="status">
                <h4>The horse is on its way.</h4>
                <p>
                  Thank you, {horseName}. Your message on <strong>{horseTopic}</strong> has been
                  received — expect a reply at {horseEmail} within one working day.
                </p>
                <button
                  type="button"
                  className="studio-secondary-btn contact-btn-lg"
                  onClick={resetHorseForm}
                >
                  Send another message
                </button>
              </div>
            )}
          </div>
        )}

        {/* OWL / RAVEN PANEL — SCRIPTS */}
        {activePanel === 'owl' && (
          <div className="contact-drawer-body">
            <h3>{isOwl ? 'Release the owl' : 'Dispatch the raven'}</h3>
            {!owlSent ? (
              <form className="studio-form" onSubmit={handleOwlSubmit} noValidate>
                <label className="studio-field" htmlFor="owl-title">
                  <span>Working title</span>
                  <input
                    id="owl-title"
                    type="text"
                    required
                    placeholder="Untitled Autumn Campaign"
                    value={owlTitle}
                    onChange={(e) => setOwlTitle(e.target.value)}
                  />
                </label>
                <div className="contact-form-row">
                  <label className="studio-field" htmlFor="owl-format">
                    <span>Format</span>
                    <select
                      id="owl-format"
                      value={owlFormat}
                      onChange={(e) => setOwlFormat(e.target.value)}
                    >
                      <option value="Ad film / TVC">Ad film / TVC</option>
                      <option value="Brand film">Brand film</option>
                      <option value="Short film">Short film</option>
                      <option value="Feature">Feature</option>
                      <option value="Web series">Web series</option>
                      <option value="Music video">Music video</option>
                    </select>
                  </label>
                  <label className="studio-field" htmlFor="owl-stage">
                    <span>Stage</span>
                    <select
                      id="owl-stage"
                      value={owlStage}
                      onChange={(e) => setOwlStage(e.target.value)}
                    >
                      <option value="Idea / logline">Idea / logline</option>
                      <option value="First draft">First draft</option>
                      <option value="Shooting script">Shooting script</option>
                      <option value="Rough cut">Rough cut</option>
                    </select>
                  </label>
                </div>
                <label className="studio-field" htmlFor="owl-file">
                  <span>Script or cut (PDF, FDX, DOCX)</span>
                  <input
                    id="owl-file"
                    type="file"
                    accept=".pdf,.fdx,.docx,.doc,.txt"
                    className="contact-file-input"
                    onChange={(e) => setOwlFileName(e.target.files?.[0]?.name || '')}
                  />
                  {owlFileName && <small className="contact-file-note">Attached: {owlFileName}</small>}
                </label>
                <label className="studio-field" htmlFor="owl-feedback">
                  <span>What kind of feedback do you need?</span>
                  <textarea
                    id="owl-feedback"
                    rows={4}
                    required
                    placeholder="Pacing, treatment direction, feasibility, or production notes..."
                    value={owlFeedback}
                    onChange={(e) => setOwlFeedback(e.target.value)}
                  />
                </label>
                <label className="contact-checkbox">
                  <input
                    type="checkbox"
                    checked={owlNda}
                    onChange={(e) => setOwlNda(e.target.checked)}
                  />
                  <span>Send me an NDA before I share the full script</span>
                </label>
                {owlError && (
                  <p className="contact-form-error" role="alert">
                    {owlError}
                  </p>
                )}
                <button type="submit" className="cta-film-btn contact-btn-full">
                  {isOwl ? 'Release the owl' : 'Dispatch the raven'}
                </button>
              </form>
            ) : (
              <div className="contact-success-card" role="status">
                <h4>
                  {isOwl ? 'The owl has flown, quietly.' : 'The raven is on its way. Urgently.'}
                </h4>
                <p>
                  We have logged <strong>{owlTitle}</strong> ({owlFormat} · {owlStage}).
                  {owlNda
                    ? ' Our producer will send a mutual NDA before reviewing full attachments.'
                    : ' Our creative team will respond with notes promptly.'}
                </p>
                <button
                  type="button"
                  className="studio-secondary-btn contact-btn-lg"
                  onClick={resetOwlForm}
                >
                  Submit another script
                </button>
              </div>
            )}
          </div>
        )}

        {/* EAGLE PANEL — FILE TRANSFER */}
        {activePanel === 'eagle' && (
          <div className="contact-drawer-body">
            <h3>Eagle file transfer</h3>
            <p className="contact-drawer-intro">
              Direct delivery to our active production pipeline: footage, brand assets, music, VO
              and approvals on a deadline.
            </p>
            <form className="studio-form" onSubmit={handleEagleSubmit} noValidate>
              <label
                htmlFor="eagle-files"
                className={`contact-dropzone ${eagleDragActive ? 'is-dragging' : ''}`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setEagleDragActive(true);
                }}
                onDragLeave={() => setEagleDragActive(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setEagleDragActive(false);
                  handleEagleFilesChange(e.dataTransfer.files);
                }}
              >
                <input
                  id="eagle-files"
                  type="file"
                  multiple
                  className="contact-dropzone-input"
                  onChange={(e) => handleEagleFilesChange(e.target.files)}
                />
                <span className="contact-dropzone-title">
                  {eagleFiles.length > 0
                    ? `${eagleFiles.length} file${eagleFiles.length > 1 ? 's' : ''} queued`
                    : 'Drop files here or click to browse'}
                </span>
                <span className="contact-dropzone-sub">MOV, MP4, ProRes, WAV, ZIP</span>
              </label>

              {eagleFiles.length > 0 && (
                <ul className="contact-file-list">
                  {eagleFiles.map((file) => (
                    <li key={file}>{file}</li>
                  ))}
                </ul>
              )}

              <div className="contact-form-row">
                <label className="studio-field" htmlFor="eagle-recipient">
                  <span>Deliver to</span>
                  <select
                    id="eagle-recipient"
                    value={eagleRecipient}
                    onChange={(e) => setEagleRecipient(e.target.value)}
                  >
                    <option value="My producer">My producer</option>
                    <option value="Edit suite">Edit suite</option>
                    <option value="Colour grading">Colour grading</option>
                    <option value="Sound & music">Sound &amp; music</option>
                    <option value="VFX">VFX</option>
                  </select>
                </label>
                <label className="studio-field" htmlFor="eagle-code">
                  <span>Project code</span>
                  <input
                    id="eagle-code"
                    type="text"
                    placeholder="e.g. FL-2026-014"
                    value={eagleProjectCode}
                    onChange={(e) => setEagleProjectCode(e.target.value)}
                  />
                </label>
              </div>

              <button type="submit" className="cta-film-btn contact-btn-full">
                Launch the eagle
              </button>

              <div className="contact-eagle-progress" role="status" aria-live="polite">
                <div className="contact-eagle-track">
                  <div
                    className="contact-eagle-bar"
                    style={{ width: `${eagleProgress < 0 ? 0 : eagleProgress}%` }}
                  />
                </div>
                <p className="contact-eagle-status">{eagleStatusText}</p>
              </div>
            </form>
          </div>
        )}

        {/* DRAGON PANEL — PRODUCTION BRIEF */}
        {activePanel === 'dragon' && (
          <div className="contact-drawer-body">
            {!dragonSent ? (
              <>
                <h3>Summon the dragon</h3>
                <p className="contact-drawer-intro">
                  About two minutes. Decks and large attachments welcome.
                </p>

                <div className="contact-producer-card">
                  <img
                    src="/assets/about/priya-credentials.webp"
                    alt="Priya Kumar, Founder & Creative Director"
                    className="contact-producer-avatar"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <p className="contact-producer-name">Priya Kumar</p>
                    <p className="contact-producer-role">
                      Founder &amp; Executive Producer · reads every brief
                    </p>
                  </div>
                </div>

                <form className="studio-form" onSubmit={handleDragonSubmit} noValidate>
                  <div className="contact-form-row">
                    <label className="studio-field" htmlFor="dragon-name">
                      <span>Full name *</span>
                      <input
                        id="dragon-name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Priya Sharma"
                        value={dragonName}
                        onChange={(e) => setDragonName(e.target.value)}
                      />
                    </label>
                    <label className="studio-field" htmlFor="dragon-email">
                      <span>Work email *</span>
                      <input
                        id="dragon-email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="priya@brand.com"
                        value={dragonEmail}
                        onChange={(e) => setDragonEmail(e.target.value)}
                      />
                    </label>
                  </div>

                  <div className="contact-form-row">
                    <label className="studio-field" htmlFor="dragon-company">
                      <span>Company or brand *</span>
                      <input
                        id="dragon-company"
                        type="text"
                        required
                        autoComplete="organization"
                        placeholder="Studio or Brand Name"
                        value={dragonCompany}
                        onChange={(e) => setDragonCompany(e.target.value)}
                      />
                    </label>
                    <label className="studio-field" htmlFor="dragon-phone">
                      <span>Phone (optional)</span>
                      <input
                        id="dragon-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 98XXX XXXXX"
                        value={dragonPhone}
                        onChange={(e) => setDragonPhone(e.target.value)}
                      />
                    </label>
                  </div>

                  <fieldset className="contact-fieldset">
                    <legend>What are you making? (pick any)</legend>
                    <div className="contact-chip-row">
                      {PROJECT_TYPES.map((type) => {
                        const selected = !!dragonTypes[type];
                        return (
                          <button
                            key={type}
                            type="button"
                            aria-pressed={selected}
                            className={`contact-chip ${selected ? 'is-selected' : ''}`}
                            onClick={() => toggleDragonType(type)}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <fieldset className="contact-fieldset">
                    <legend>Production budget</legend>
                    <div className="contact-chip-row">
                      {BUDGET_RANGES.map((range) => {
                        const selected = dragonBudget === range;
                        return (
                          <button
                            key={range}
                            type="button"
                            aria-pressed={selected}
                            className={`contact-chip ${selected ? 'is-selected' : ''}`}
                            onClick={() => setDragonBudget(range)}
                          >
                            {range}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="contact-form-row">
                    <label className="studio-field" htmlFor="dragon-delivery">
                      <span>Delivery date</span>
                      <select
                        id="dragon-delivery"
                        value={dragonDelivery}
                        onChange={(e) => setDragonDelivery(e.target.value)}
                      >
                        <option value="Within 4 weeks">Within 4 weeks</option>
                        <option value="1–3 months">1–3 months</option>
                        <option value="3–6 months">3–6 months</option>
                        <option value="Flexible">Flexible</option>
                      </select>
                    </label>
                    <label className="studio-field" htmlFor="dragon-role">
                      <span>You are</span>
                      <select
                        id="dragon-role"
                        value={dragonRole}
                        onChange={(e) => setDragonRole(e.target.value)}
                      >
                        <option value="Advertising agency">Advertising agency</option>
                        <option value="Brand, direct">Brand, direct</option>
                        <option value="Studio or platform">Studio or platform</option>
                        <option value="Independent">Independent</option>
                      </select>
                    </label>
                  </div>

                  <label className="studio-field" htmlFor="dragon-story">
                    <span>The story: objective, audience, deliverables, where it runs *</span>
                    <textarea
                      id="dragon-story"
                      rows={5}
                      required
                      placeholder="Tell us about your film, campaign goals, target audience, and key milestones..."
                      value={dragonStory}
                      onChange={(e) => setDragonStory(e.target.value)}
                    />
                  </label>

                  <div className="contact-form-row">
                    <label className="studio-field" htmlFor="dragon-files">
                      <span>Attach brief or deck</span>
                      <input
                        id="dragon-files"
                        type="file"
                        multiple
                        accept=".pdf,.key,.pptx,.zip,.docx"
                        className="contact-file-input"
                        onChange={(e) =>
                          setDragonAttachments(
                            e.target.files ? Array.from(e.target.files).map((f) => f.name) : []
                          )
                        }
                      />
                      {dragonAttachments.length > 0 && (
                        <small className="contact-file-note">
                          {dragonAttachments.join(', ')}
                        </small>
                      )}
                    </label>
                    <label className="studio-field" htmlFor="dragon-link">
                      <span>Or paste a link</span>
                      <input
                        id="dragon-link"
                        type="url"
                        placeholder="https://..."
                        value={dragonLink}
                        onChange={(e) => setDragonLink(e.target.value)}
                      />
                    </label>
                  </div>

                  <label className="studio-field" htmlFor="dragon-source">
                    <span>How did you hear about us?</span>
                    <select
                      id="dragon-source"
                      value={dragonSource}
                      onChange={(e) => setDragonSource(e.target.value)}
                    >
                      <option value="Referral">Referral</option>
                      <option value="Saw our work">Saw our work</option>
                      <option value="Instagram / Vimeo">Instagram / Vimeo</option>
                      <option value="Search">Search</option>
                      <option value="Event or festival">Event or festival</option>
                      <option value="Other">Other</option>
                    </select>
                  </label>

                  <label className="contact-checkbox">
                    <input
                      type="checkbox"
                      checked={dragonNda}
                      onChange={(e) => setDragonNda(e.target.checked)}
                    />
                    <span>Confidential. Send me an NDA first.</span>
                  </label>

                  <label className="contact-checkbox">
                    <input
                      type="checkbox"
                      checked={dragonConsent}
                      onChange={(e) => setDragonConsent(e.target.checked)}
                    />
                    <span>I agree to my details being stored so Fire Light Films can reply.</span>
                  </label>

                  {dragonError && (
                    <p className="contact-form-error" role="alert">
                      {dragonError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="cta-film-btn contact-btn-full contact-btn-ember"
                  >
                    Send my brief
                  </button>
                  <p className="contact-form-foot">
                    No spam, ever. A producer replies within one working day.
                  </p>
                </form>
              </>
            ) : (
              <div className="contact-dragon-success" role="status">
                <MessengerArtwork kind="sprout" />
                <h3>The dragon has landed.</h3>
                <p>
                  Thank you, {dragonName} ({dragonCompany}). A producer will reply to{' '}
                  <strong>{dragonEmail}</strong> within one working day to book your discovery call.
                </p>
                <div className="contact-card-actions contact-card-actions--center">
                  <a href="/work/" className="cta-film-btn contact-btn-lg">
                    Watch our work
                  </a>
                  <button
                    type="button"
                    className="studio-secondary-btn contact-btn-lg"
                    onClick={resetDragonForm}
                  >
                    Send another brief
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
