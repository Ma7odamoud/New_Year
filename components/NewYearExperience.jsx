'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  IconArrowUp,
  IconBackspace,
  IconChevronLeft,
  IconChevronRight,
  IconClock,
  IconClose,
  IconDownload,
  IconHeart,
  IconMoon,
  IconMusic,
  IconPause,
  IconPlay,
  IconRing,
  IconSend,
  IconShieldHeart,
  IconSparkles,
  IconStar,
} from './Icons';

const NADA_PIN = '300626';
const TEST_PIN = '000000';
// January 1, 2027 00:40:00 Africa/Cairo (UTC+2) === 2026-12-31T22:40:00Z
const TARGET_NEW_YEAR_UTC = Date.UTC(2026, 11, 31, 22, 40, 0);
// June 30, 2026 00:00:00 Africa/Cairo (UTC+2) === 2026-06-29T22:00:00Z
const BEGINNING_UTC = Date.UTC(2026, 5, 29, 22, 0, 0);
const WHATSAPP_NUMBER = '201027643232';

const CONFIRM_STEPS = [
  { icon: 'sparkles', text: 'جاهزه؟', btn: 'اه' },
  { icon: 'heart', text: 'متاكده ؟', btn: 'ااااااااه' },
  { icon: 'star', text: 'اكيييييييييد؟', btn: 'اااااااااااااااااه' },
  {
    icon: 'clock',
    text: 'شربتيها يا كروديا استني التايمر واياكي تخرجي من الويب سايت غير لما التايمر يخلص',
    btn: null,
  },
];

const SONG_LYRICS = [
  'ده انتي جنة تكفينا.. وكل يوم معاكي أحلى من اللي قبله',
  'معاكي الدنيا ليها طعم تاني.. وضحكتك بتنسيني كل حاجة',
  'إيدينا في إيد بعض ومكملين.. وعد موري ونوني',
  'أحلى ٦ شهور في عمري.. ولسه العمر كله قدامنا سوا',
];

const LOVE_LETTER_TEXT = `Happy New Year, my love
خلاص ناقص حبة صغيرين واخش السنه الجديده وانا معايا اجمل قرارين خدتهم في حياتي كلها وهما اني حبيتك واني رجعت.
الحقيقه مش عارف اقولك اي غير ان الايام جريت بسرعه مش متخيل ان عدا ٦ شهور واحنا سوا مدة تبان صغيره بس هي في الحقيقه كانت كبيره اوي بكل الي حصل فيها من اذي لينا احنا الاتنين والحمدلله بتنتهي السنه واحنا احلي اتنين في الدنيا ومقطقطين وعساسيل اوي ف ربنا يحفظنا يارب 
السنه خلصت اه بس احنا لسه قدامنا العمر كلو واحنا سوا يا حبيبتي وعُمر علاقتنا ما هتخلص ان شاء الله 
عايز اقولك اني بحبك اوي يا ندا وبجد مش علي قد كلمة بحبك انا بعشقك وقسما بالله يابت ف مش عايز دماغك تودي وتجيب غير في حاجه واحده وهي انك تعرفي اني انا هفضل اعمل كل الي اقدر اعملو والي فوق الي اقدر اعملو عشانك بس يا ندا عشان انتي بني ادمه نضيفه وتستاهلي احاول عشانك طول العمر وتستاهلي كل الحلو الي في الدنيا 
حقك عليا يا روحي لو في يوم زعلتكاو دايقتك في اي حاجه متزعليش مني عشان بيبقي غصب عني والله وبيبقي ناتج اني خايف عليكي اوي وغيران عليكي اوي عشان انا مقدرش يكون معايا القمر ده ومغيرش ولا اخاف عليه ب غباء كده 
طبيعي واحده بالحلاوه دي كلها اتحسد عليها والله عشان انتي كلك علي بعضك بني ادمه جميله اوي يا ندا بجد انا بعشق جمالك والله يا بنتي بحب افضل باصص في وشك كده بس وافضل اتامل في جمال خلقة ربنا 
في الاخر ف انا عايز اقولك تاني اني مبقتش قادر اعيش من غيرك في حياتي وعايزك دايما تكوني فيها وجنبي علطول عشان انتي بقيتي حياتي يا ندا مش هقولك جزء كمان بس لا انتي بقيتي حياتي كلها يا بنتي والله 
بجد انا بعشقك اوي يا ندا والله 
بجد انا بحبك اوي يا بنتي والله
في اخر حاجه في اليوم عايز اقولك انك احلي واجمل واطعم واجمد وآحده شافتها عيني والله 
ربنا يخليكي ليا يا احلي واجمل واطعم واجمد ما ليا في الدنيا دي كلها 
ربنا ميحرمنيش منك ابدا يا حبيبتي يارب
ربنا يخلينا لبعض وميحرمناش من بعض ابدا يا حبيبتي يارب 
عدا ٦ شهور كاملين بالظبط بينا سوا واحنا مع بعض وبجد حاسس اننا عملنا انجاز سوا ف عايزك تتخيلي معايا كده يا ندا ان جه اليوم الي انا أقرا فيه الفتحه واخش البيت من بابه خلاص 
متخيله الفرحه الي احنا هنكون فيها يا ندا؟؟؟؟؟
السنه انتهت بس احنا لسه مكملين يابتتتتتتتتتتتتتت`;

const PHOTOS = [
  { id: 1, w: 405, h: 720, tilt: -2.2, caption: 'أحلى ضحكة في الدنيا' },
  { id: 2, w: 405, h: 720, tilt: 1.8, caption: 'الونس كله معاكي' },
  { id: 3, w: 417, h: 720, tilt: -1.6, caption: 'قمر منور حياتي' },
  { id: 4, w: 417, h: 720, tilt: 2.3, caption: 'لحظة متتنسيش' },
  { id: 5, w: 417, h: 720, tilt: -2.0, caption: 'أجمل صدفة وأجمل قرار' },
  { id: 6, w: 416, h: 720, tilt: 1.5, caption: 'موري ونوني' },
  { id: 7, w: 405, h: 720, tilt: -1.8, caption: 'عيونك فيها أمان الدنيا' },
  { id: 8, w: 405, h: 720, tilt: 2.1, caption: 'أحلى اتنين في الدنيا' },
  { id: 9, w: 405, h: 720, tilt: -2.4, caption: 'ذكرياتنا اللي محفورة في قلبي' },
  { id: 10, w: 417, h: 720, tilt: 1.7, caption: 'ضحكتنا سوا بترد الروح' },
  { id: 11, w: 405, h: 720, tilt: -1.5, caption: 'وعد موري ونوني' },
  { id: 12, w: 405, h: 720, tilt: 2.0, caption: 'كل تفصيلة معاكي حلوة' },
  { id: 13, w: 540, h: 720, tilt: -2.1, caption: 'أطعم وأجمد واحدة' },
  { id: 14, w: 540, h: 720, tilt: 1.9, caption: 'ربنا يخليكي ليا يارب' },
  { id: 15, w: 417, h: 720, tilt: -1.7, caption: '٦ شهور من الجمال' },
  { id: 16, w: 541, h: 720, tilt: 2.2, caption: 'حكايتنا لسه بتبدأ' },
  { id: 17, w: 417, h: 720, tilt: -1.4, caption: 'مكملين في ٢٠٢٧ سوا' },
];

const REASONS = [
  {
    num: '01',
    icon: 'heart-outline',
    title: 'قلبك النضيف',
    back: 'عشان انتي بني آدمة نضيفة أوي وتستاهلي أحاول عشانك طول العمر وتستاهلي كل الحلو اللي في الدنيا.',
  },
  {
    num: '02',
    icon: 'sparkles',
    title: 'جمالك اللي ملهوش زي',
    back: 'بحب أفضل باصص في وشك وأتأمل في جمال خلقة ربنا.. أحلى وأجمل وأطعم واحدة شافتها عيني.',
  },
  {
    num: '03',
    icon: 'heart',
    title: 'بقيتي حياتي كلها',
    back: 'مش جزء من حياتي وبس، لأ انتي بقيتي حياتي كلها يا ندى ومبقتش قادر أعيش من غيرك جنبي.',
  },
  {
    num: '04',
    icon: 'moon',
    title: 'خوفي وغيرتي عليكي',
    back: 'عشان مقدرش يكون معايا القمر ده وماغيرش عليه وماخافش عليه.. كل ده من كتر ما بعشقك والله.',
  },
  {
    num: '05',
    icon: 'promise',
    title: 'وعد موري ونوني',
    back: 'وعدنا اللي عمرنا ما نكسره.. هفضل أعمل كل اللي أقدر عليه وفوق اللي أقدر عليه عشانك بس يا نوني.',
  },
  {
    num: '06',
    icon: 'ring',
    title: 'حلمنا الجاي سوا',
    back: 'مستني اليوم اللي أقرأ فيه الفاتحة وأخش البيت من بابه ونفرح سوا فرحة العمر كله يا حبيبتي.',
  },
];

const AMBIENT_PARTICLES = [
  { shape: 'heart', left: '6%', size: 15, dur: 11, delay: 0, kind: 'rise' },
  { shape: 'sparkle', left: '14%', size: 13, dur: 9, delay: -3, kind: 'fall' },
  { shape: 'heart', left: '23%', size: 18, dur: 13, delay: -6, kind: 'rise' },
  { shape: 'star', left: '32%', size: 12, dur: 10, delay: -2, kind: 'fall' },
  { shape: 'heart', left: '41%', size: 14, dur: 12, delay: -8, kind: 'rise' },
  { shape: 'sparkle', left: '52%', size: 15, dur: 11, delay: -4, kind: 'fall' },
  { shape: 'heart', left: '61%', size: 16, dur: 14, delay: -1, kind: 'rise' },
  { shape: 'star', left: '70%', size: 12, dur: 9.5, delay: -5, kind: 'fall' },
  { shape: 'heart', left: '79%', size: 17, dur: 12.5, delay: -7, kind: 'rise' },
  { shape: 'sparkle', left: '88%', size: 13, dur: 10.5, delay: -3.5, kind: 'fall' },
  { shape: 'heart', left: '94%', size: 15, dur: 13.5, delay: -9, kind: 'rise' },
  { shape: 'star', left: '19%', size: 11, dur: 8.5, delay: -1.5, kind: 'fall' },
  { shape: 'sparkle', left: '47%', size: 12, dur: 9.2, delay: -6.5, kind: 'rise' },
  { shape: 'heart', left: '84%', size: 13, dur: 11.5, delay: -2.5, kind: 'fall' },
];

function renderReasonIcon(name) {
  switch (name) {
    case 'heart-outline':
      return <IconHeart filled={false} size={28} />;
    case 'sparkles':
      return <IconSparkles size={28} />;
    case 'heart':
      return <IconHeart filled size={28} />;
    case 'moon':
      return <IconMoon size={28} />;
    case 'promise':
      return <IconShieldHeart size={28} />;
    case 'ring':
      return <IconRing size={28} />;
    default:
      return <IconHeart filled size={28} />;
  }
}

function renderConfirmIcon(name) {
  switch (name) {
    case 'sparkles':
      return <IconSparkles size={36} />;
    case 'heart':
      return <IconHeart filled size={36} />;
    case 'star':
      return <IconStar size={34} />;
    case 'clock':
      return <IconClock size={36} />;
    default:
      return <IconSparkles size={36} />;
  }
}

function pad2(n) {
  return String(Math.max(0, Math.floor(n))).padStart(2, '0');
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export default function NewYearExperience() {
  // Stage state machine: 'gate' | 'confirm' | 'countdown' | 'main'
  const [stage, setStage] = useState('gate');

  // Step 1: PIN state
  const [pinValue, setPinValue] = useState('');
  const [pinLocked, setPinLocked] = useState(false);
  const [pinShake, setPinShake] = useState(false);
  const [pinFeedback, setPinFeedback] = useState({ text: '', isSuccess: false });
  const pinInputRef = useRef(null);

  // Step 2: Confirm state
  const [confirmIndex, setConfirmIndex] = useState(0);
  const [confirmProgress, setConfirmProgress] = useState(0);

  // Step 3: Countdown & Anti-Clock-Tampering Time Sync
  const timeAnchorRef = useRef({ serverBaseMs: Date.now(), perfBase: 0 });
  const [syncStatus, setSyncStatus] = useState('جاري مزامنة توقيت القاهرة...');
  const [countdown, setCountdown] = useState({ days: '00', hours: '00', minutes: '00', seconds: '00' });

  // Step 4: Main Experience state
  const [beginning, setBeginning] = useState({ days: '0', hours: '00', minutes: '00', seconds: '00' });
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [letterVisible, setLetterVisible] = useState(false);
  const [flippedCards, setFlippedCards] = useState({});
  const [secretOpen, setSecretOpen] = useState(false);
  const [wishText, setWishText] = useState('');
  const [wishFeedback, setWishFeedback] = useState('');

  // Music & Floating Scroll Controls state
  const audioRef = useRef(null);
  const musicSectionRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showMiniPlayer, setShowMiniPlayer] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [posterSrc, setPosterSrc] = useState('/assets/optimized/song_poster.webp');
  const [audioCurrent, setAudioCurrent] = useState('0:00');
  const [audioDuration, setAudioDuration] = useState('0:00');
  const [seekPercent, setSeekPercent] = useState(0);
  const [lyricIndex, setLyricIndex] = useState(0);
  const [audioHint, setAudioHint] = useState('دوسي تشغيل واسمعي أغنيتنا وانتي بتقرئي ♥');

  // Lightbox state
  const [lbOpen, setLbOpen] = useState(false);
  const [lbIndex, setLbIndex] = useState(0);
  const [lbZoomed, setLbZoomed] = useState(false);
  const lbTouchStartX = useRef(0);

  // Canvas & touch hearts refs
  const celebrationCanvasRef = useRef(null);
  const touchHeartsLayerRef = useRef(null);
  const activeTouchHeartsRef = useRef(0);
  const keepsakeCanvasRef = useRef(null);

  /* =========================================================
     ANTI-CLOCK-TAMPERING SERVER TIME SYNC
     ========================================================= */
  const getSyncedNow = useCallback(() => {
    const { serverBaseMs, perfBase } = timeAnchorRef.current;
    const nowPerf = typeof performance !== 'undefined' ? performance.now() : 0;
    return serverBaseMs + (nowPerf - perfBase);
  }, []);

  const syncServerTime = useCallback(async () => {
    const fetchWithTimeout = async (url, timeoutMs = 3000) => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        return await fetch(url, { cache: 'no-store', signal: controller.signal });
      } finally {
        clearTimeout(timer);
      }
    };

    try {
      const t0 = performance.now();
      const res = await fetchWithTimeout('/api/time', 3000);
      if (res.ok) {
        const data = await res.json();
        if (typeof data.utcMs === 'number' && Number.isFinite(data.utcMs)) {
          const rttHalf = (performance.now() - t0) / 2;
          timeAnchorRef.current = {
            serverBaseMs: data.utcMs + rttHalf,
            perfBase: performance.now(),
          };
          setSyncStatus('متزامن مع توقيت القاهرة (السيرفر)');
          return true;
        }
      }
    } catch (_) {
      // Fall through to public time API
    }

    try {
      const t0 = performance.now();
      const res = await fetchWithTimeout(
        'https://timeapi.io/api/time/current/zone?timeZone=Africa/Cairo',
        3500
      );
      if (res.ok) {
        const data = await res.json();
        if (data && data.dateTime) {
          const parsedUtc = Date.parse(`${data.dateTime}+02:00`);
          if (!Number.isNaN(parsedUtc)) {
            const rttHalf = (performance.now() - t0) / 2;
            timeAnchorRef.current = {
              serverBaseMs: parsedUtc + rttHalf,
              perfBase: performance.now(),
            };
            setSyncStatus('متزامن مع توقيت القاهرة');
            return true;
          }
        }
      }
    } catch (_) {
      // Offline fallback — keep monotonic performance.now() anchor
    }

    setSyncStatus('توقيت القاهرة (وضع عدم الاتصال)');
    return false;
  }, []);

  useEffect(() => {
    timeAnchorRef.current = {
      serverBaseMs: Date.now(),
      perfBase: performance.now(),
    };
    syncServerTime();
    const interval = setInterval(syncServerTime, 60000);
    const onVis = () => {
      if (document.visibilityState === 'visible') syncServerTime();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [syncServerTime]);

  /* =========================================================
     LIGHTWEIGHT 60FPS CELEBRATION BURST
     ========================================================= */
  const launchCelebrationBurst = useCallback(() => {
    const canvas = celebrationCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ['#ff8fb0', '#f3c98b', '#ffe6bc', '#f06d91', '#fff3e6'];
    const count = width < 600 ? 44 : 68;
    const particles = Array.from({ length: count }, (_, i) => {
      const isHeart = i % 2 === 0;
      return {
        isHeart,
        x: width * (0.1 + Math.random() * 0.8),
        y: height * (0.45 + Math.random() * 0.45),
        vx: (Math.random() - 0.5) * 2.2,
        vy: -(1.8 + Math.random() * 3.2),
        size: isHeart ? 11 + Math.random() * 11 : 2.5 + Math.random() * 4,
        rot: (Math.random() - 0.5) * 0.8,
        vRot: (Math.random() - 0.5) * 0.04,
        color: colors[i % colors.length],
        life: 0,
        maxLife: 130 + Math.random() * 90,
      };
    });

    const drawHeart = (x, y, size, rot, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      const s = size * 0.5;
      ctx.moveTo(0, s * 0.4);
      ctx.bezierCurveTo(s, -s * 0.6, s * 1.4, s * 0.7, 0, s * 1.5);
      ctx.bezierCurveTo(-s * 1.4, s * 0.7, -s, -s * 0.6, 0, s * 0.4);
      ctx.fill();
      ctx.restore();
    };

    let rafId = null;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      let alive = 0;

      for (const p of particles) {
        p.life += 1;
        if (p.life >= p.maxLife) continue;
        alive += 1;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.025;
        p.rot += p.vRot;
        const fade = 1 - p.life / p.maxLife;
        const alpha = Math.max(0, Math.min(1, fade * 1.35));

        if (p.isHeart) {
          drawHeart(p.x, p.y, p.size, p.rot, p.color, alpha);
        } else {
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      if (alive > 0) {
        rafId = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, width, height);
        cancelAnimationFrame(rafId);
      }
    };

    rafId = requestAnimationFrame(render);
  }, []);

  const unlockMainExperience = useCallback(
    (withCelebration = true) => {
      setStage('main');
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (withCelebration) {
        setTimeout(() => launchCelebrationBurst(), 60);
      }
    },
    [launchCelebrationBurst]
  );

  const enterCountdownOrUnlock = useCallback(() => {
    const remaining = TARGET_NEW_YEAR_UTC - getSyncedNow();
    if (remaining <= 0) {
      unlockMainExperience(true);
      return;
    }
    setStage('countdown');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [getSyncedNow, unlockMainExperience]);

  /* =========================================================
     SOFT TOUCH FLOATING HEARTS
     ========================================================= */
  const spawnTouchHeart = useCallback((x, y, count = 1) => {
    const layer = touchHeartsLayerRef.current;
    if (!layer) return;
    const colors = ['#ff8fb0', '#f3c98b', '#f06d91', '#ffe4b8'];
    for (let i = 0; i < count; i++) {
      if (activeTouchHeartsRef.current >= 18) return;
      activeTouchHeartsRef.current += 1;

      const el = document.createElement('span');
      el.className = 'floating-touch-heart';
      const isHeart = Math.random() > 0.25;
      el.innerHTML = isHeart
        ? '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 20.6l-1.45-1.32C5.4 14.62 2 11.54 2 7.75 2 4.67 4.42 2.25 7.5 2.25c1.74 0 3.41.81 4.5 2.09 1.09-1.28 2.76-2.09 4.5-2.09 3.08 0 5.5 2.42 5.5 5.5 0 3.79-3.4 6.87-8.55 11.54L12 20.6z"/></svg>'
        : '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.1 6.1L20.2 10l-6.1 1.9L12 18l-2.1-6.1L3.8 10l6.1-1.9L12 2z"/></svg>';
      const offsetX = (Math.random() - 0.5) * 26;
      const offsetY = (Math.random() - 0.5) * 14;
      el.style.left = `${x + offsetX}px`;
      el.style.top = `${y + offsetY}px`;
      el.style.setProperty('--heart-size', `${16 + Math.random() * 14}px`);
      el.style.setProperty('--heart-color', colors[Math.floor(Math.random() * colors.length)]);
      el.style.setProperty('--drift-x', `${(Math.random() - 0.5) * 44}px`);
      el.style.setProperty('--rot', `${(Math.random() - 0.5) * 26}deg`);
      el.style.setProperty('--heart-dur', `${1.4 + Math.random() * 0.7}s`);

      el.addEventListener(
        'animationend',
        () => {
          el.remove();
          activeTouchHeartsRef.current = Math.max(0, activeTouchHeartsRef.current - 1);
        },
        { once: true }
      );
      layer.appendChild(el);
    }
  }, []);

  useEffect(() => {
    if (stage !== 'main') return;
    const onPointerDown = (e) => {
      if (lbOpen) return;
      if (e.target.closest('input, textarea, .audio-seek, .mini-player')) return;
      spawnTouchHeart(e.clientX, e.clientY, 1);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [stage, lbOpen, spawnTouchHeart]);

  /* =========================================================
     STEP 1: 6-DIGIT PASSWORD GATE (300626 = Nada, 000000 = Test)
     ========================================================= */
  const validatePin = useCallback(
    (code) => {
      if (code === NADA_PIN) {
        setPinLocked(true);
        setPinFeedback({ text: 'أهلاً بيكي يا نوني ♥', isSuccess: true });
        setTimeout(() => {
          setPinLocked(false);
          setPinFeedback({ text: '', isSuccess: false });
          setConfirmIndex(0);
          setConfirmProgress(0);
          setStage('confirm');
          window.scrollTo({ top: 0, behavior: 'instant' });
        }, 420);
      } else if (code === TEST_PIN) {
        setPinLocked(true);
        setPinFeedback({ text: 'أهلاً يا موري ♥', isSuccess: true });
        setTimeout(() => {
          setPinLocked(false);
          setPinFeedback({ text: '', isSuccess: false });
          unlockMainExperience(true);
        }, 380);
      } else {
        setPinLocked(true);
        setPinFeedback({ text: 'الرقم غلط يا نوني.. حاولي تاني ♥', isSuccess: false });
        setPinShake(true);
        setTimeout(() => {
          setPinShake(false);
          setPinValue('');
          setPinLocked(false);
        }, 650);
      }
    },
    [unlockMainExperience]
  );

  const handlePinDigit = useCallback(
    (digit) => {
      if (pinLocked) return;
      setPinFeedback({ text: '', isSuccess: false });
      setPinValue((prev) => {
        if (prev.length >= 6) return prev;
        const next = prev + digit;
        if (next.length === 6) {
          setTimeout(() => validatePin(next), 0);
        }
        return next;
      });
    },
    [pinLocked, validatePin]
  );

  const handlePinBackspace = useCallback(() => {
    if (pinLocked) return;
    setPinFeedback({ text: '', isSuccess: false });
    setPinValue((prev) => prev.slice(0, -1));
  }, [pinLocked]);

  const handlePinClear = useCallback(() => {
    if (pinLocked) return;
    setPinFeedback({ text: '', isSuccess: false });
    setPinValue('');
  }, [pinLocked]);

  useEffect(() => {
    if (stage !== 'gate') return;
    const onKeyDown = (e) => {
      if (e.key >= '0' && e.key <= '9') {
        handlePinDigit(e.key);
      } else if (e.key === 'Backspace') {
        handlePinBackspace();
      } else if (e.key === 'Escape') {
        handlePinClear();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [stage, handlePinDigit, handlePinBackspace, handlePinClear]);

  /* =========================================================
     STEP 2: AUTO-TRANSITION ON FINAL TEASING MESSAGE
     ========================================================= */
  useEffect(() => {
    if (stage !== 'confirm' || confirmIndex !== CONFIRM_STEPS.length - 1) return;
    const totalMs = 3600;
    const start = performance.now();
    setConfirmProgress(0);
    const id = setInterval(() => {
      const pct = Math.min(100, ((performance.now() - start) / totalMs) * 100);
      setConfirmProgress(pct);
      if (pct >= 100) {
        clearInterval(id);
        enterCountdownOrUnlock();
      }
    }, 50);
    return () => clearInterval(id);
  }, [stage, confirmIndex, enterCountdownOrUnlock]);

  /* =========================================================
     STEP 3: LIVE CAIRO COUNTDOWN & SEAMLESS AUTO-UNLOCK
     ========================================================= */
  useEffect(() => {
    if (stage !== 'countdown') return;
    let rafId = null;

    const tick = () => {
      const remaining = TARGET_NEW_YEAR_UTC - getSyncedNow();
      if (remaining <= 0) {
        setCountdown({ days: '00', hours: '00', minutes: '00', seconds: '00' });
        unlockMainExperience(true);
        return;
      }
      const totalSeconds = Math.ceil(remaining / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      setCountdown({
        days: pad2(days),
        hours: pad2(hours),
        minutes: pad2(minutes),
        seconds: pad2(seconds),
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [stage, getSyncedNow, unlockMainExperience]);

  /* =========================================================
     STEP 4: OUR BEGINNING COUNTER & MINI PLAYER OBSERVER
     ========================================================= */
  useEffect(() => {
    if (stage !== 'main') return;
    const updateBeginning = () => {
      const elapsed = Math.max(0, getSyncedNow() - BEGINNING_UTC);
      const totalSec = Math.floor(elapsed / 1000);
      const days = Math.floor(totalSec / 86400);
      const hours = Math.floor((totalSec % 86400) / 3600);
      const minutes = Math.floor((totalSec % 3600) / 60);
      const seconds = totalSec % 60;
      setBeginning({
        days: String(days),
        hours: pad2(hours),
        minutes: pad2(minutes),
        seconds: pad2(seconds),
      });
    };
    updateBeginning();
    const id = setInterval(updateBeginning, 1000);
    return () => clearInterval(id);
  }, [stage, getSyncedNow]);

  useEffect(() => {
    if (stage !== 'main') return;

    const handleScroll = () => {
      const musicEl = musicSectionRef.current;
      if (musicEl) {
        const rect = musicEl.getBoundingClientRect();
        // Show mini-player ONLY after scrolling below the music section
        setShowMiniPlayer(rect.bottom < 20);
      }
      setShowBackToTop(window.scrollY > 300);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    // Scroll-reveal observer for smooth entrance animations
    let revealObserver = null;
    if ('IntersectionObserver' in window) {
      const nodes = document.querySelectorAll('#stage-main .reveal');
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );
      nodes.forEach((el) => revealObserver.observe(el));
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (revealObserver) revealObserver.disconnect();
    };
  }, [stage]);

  /* =========================================================
     MUSIC PLAYER CONTROLS
     ========================================================= */
  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
        setAudioHint('شغالة دلوقتي.. جنة تكفينا ♥');
      } catch (_) {
        setAudioHint('دوسي تاني لتشغيل الأغنية ♥');
      }
    } else {
      audio.pause();
      setIsPlaying(false);
      setAudioHint('دوسي تشغيل واسمعي أغنيتنا وانتي بتقرئي ♥');
    }
  };

  const skipAudio = (delta) => {
    const audio = audioRef.current;
    if (!audio) return;
    const dur = Number.isFinite(audio.duration) ? audio.duration : audio.currentTime + Math.max(0, delta);
    audio.currentTime = Math.max(0, Math.min(dur, audio.currentTime + delta));
  };

  /* =========================================================
     DOWNLOADABLE KEEPSAKE CARD (HTML5 CANVAS)
     ========================================================= */
  const drawKeepsake = useCallback(() => {
    const canvas = keepsakeCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;

    const bgGrad = ctx.createRadialGradient(W * 0.5, H * 0.28, 60, W * 0.5, H * 0.5, H * 0.85);
    bgGrad.addColorStop(0, '#4d1026');
    bgGrad.addColorStop(0.55, '#250713');
    bgGrad.addColorStop(1, '#13030a');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    const addGlow = (x, y, r, color) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, color);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };
    addGlow(W * 0.2, H * 0.18, 280, 'rgba(240, 109, 145, 0.22)');
    addGlow(W * 0.82, H * 0.78, 320, 'rgba(243, 201, 139, 0.18)');

    const starCoords = [
      [140, 170, 3], [240, 290, 2], [900, 190, 3.5], [820, 340, 2.2],
      [170, 960, 2.5], [910, 940, 3], [260, 1140, 2], [810, 1120, 2.5],
      [540, 145, 3], [360, 190, 2], [720, 210, 2],
    ];
    ctx.fillStyle = 'rgba(255, 232, 196, 0.75)';
    starCoords.forEach(([sx, sy, sr]) => {
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.strokeStyle = 'rgba(243, 201, 139, 0.62)';
    ctx.lineWidth = 4;
    ctx.strokeRect(46, 46, W - 92, H - 92);

    ctx.strokeStyle = 'rgba(243, 201, 139, 0.28)';
    ctx.lineWidth = 2;
    ctx.strokeRect(66, 66, W - 132, H - 132);

    ctx.textAlign = 'center';
    ctx.direction = 'rtl';
    ctx.fillStyle = '#f3c98b';
    ctx.font = '600 34px Cairo, sans-serif';
    ctx.fillText('✦   ذكرى السنة الجديدة   ✦', W / 2, 185);

    const goldGrad = ctx.createLinearGradient(0, 230, 0, 390);
    goldGrad.addColorStop(0, '#fff8ec');
    goldGrad.addColorStop(1, '#e8b66c');
    ctx.fillStyle = goldGrad;
    ctx.direction = 'ltr';
    ctx.font = '800 156px Cairo, sans-serif';
    ctx.fillText('2027', W / 2, 365);

    ctx.strokeStyle = 'rgba(243, 201, 139, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(240, 445);
    ctx.lineTo(485, 445);
    ctx.moveTo(595, 445);
    ctx.lineTo(840, 445);
    ctx.stroke();

    ctx.fillStyle = '#ff8fb0';
    ctx.font = '700 44px Cairo, sans-serif';
    ctx.fillText('♥', W / 2, 460);

    ctx.direction = 'rtl';
    ctx.fillStyle = '#fffaf4';
    ctx.font = '700 112px "Aref Ruqaa", Amiri, serif';
    ctx.fillText('موري ♥ نوني', W / 2, 620);

    const pillW = 540;
    const pillH = 92;
    const pillX = (W - pillW) / 2;
    const pillY = 695;
    ctx.fillStyle = 'rgba(243, 201, 139, 0.14)';
    ctx.strokeStyle = 'rgba(243, 201, 139, 0.65)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, pillW, pillH, 46);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffe5ba';
    ctx.font = '700 44px Cairo, sans-serif';
    ctx.fillText('وعد موري ونوني', W / 2, pillY + 60);

    ctx.fillStyle = 'rgba(253, 242, 238, 0.9)';
    ctx.font = '600 38px Cairo, sans-serif';
    ctx.fillText('السنة خلصت.. بس إحنا لسه مكملين', W / 2, 895);
    ctx.fillStyle = 'rgba(253, 242, 238, 0.75)';
    ctx.font = '500 32px Cairo, sans-serif';
    ctx.fillText('وعدنا عمره ما يتكسر.. وبإذن الله العمر كله سوا', W / 2, 960);

    ctx.fillStyle = '#f3c98b';
    ctx.font = '700 36px Cairo, sans-serif';
    ctx.fillText('بدايتنا: 30/6/2026', W / 2, 1085);

    ctx.fillStyle = 'rgba(255, 195, 212, 0.85)';
    ctx.font = '600 30px Cairo, sans-serif';
    ctx.fillText('إلى أحلى ندى في الدنيا — من حبيبك موري ♥', W / 2, 1210);
  }, []);

  useEffect(() => {
    if (stage !== 'main') return;
    drawKeepsake();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => drawKeepsake()).catch(() => {});
    }
  }, [stage, drawKeepsake]);

  const handleDownloadKeepsake = () => {
    drawKeepsake();
    const canvas = keepsakeCanvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'Mory-and-Nony-2027.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  /* =========================================================
     LIGHTBOX NAVIGATION & KEYBOARD
     ========================================================= */
  const openLightbox = (index) => {
    setLbIndex((index + PHOTOS.length) % PHOTOS.length);
    setLbZoomed(false);
    setLbOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = useCallback(() => {
    setLbOpen(false);
    setLbZoomed(false);
    document.body.style.overflow = '';
  }, []);

  useEffect(() => {
    if (!lbOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') setLbIndex((i) => (i - 1 + PHOTOS.length) % PHOTOS.length);
      else if (e.key === 'ArrowRight') setLbIndex((i) => (i + 1) % PHOTOS.length);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lbOpen, closeLightbox]);

  /* =========================================================
     WHATSAPP WISH SEND
     ========================================================= */
  const handleSendWish = () => {
    const msg = wishText.trim();
    if (!msg) {
      setWishFeedback('اكتبي أمنيتك الأول يا نوني عشان أبعتها لـ موري ♥');
      return;
    }
    setWishFeedback('');
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const activeConfirmStep = CONFIRM_STEPS[confirmIndex];
  const activePhoto = PHOTOS[lbIndex];
  const activePhotoNum = String(activePhoto.id).padStart(2, '0');

  return (
    <>
      {/* Ambient Starlight, Bokeh & Floating Romantic Particles Layer */}
      <div className="ambient-bg" aria-hidden="true">
        <div className="bokeh bokeh-1" />
        <div className="bokeh bokeh-2" />
        <div className="bokeh bokeh-3" />
        <div className="stars-layer" />
        <div className="ambient-particles">
          {AMBIENT_PARTICLES.map((p, idx) => (
            <span
              key={idx}
              className={`ambient-particle ${p.kind}`}
              style={{
                left: p.left,
                animationDuration: `${p.dur}s`,
                animationDelay: `${p.delay}s`,
              }}
            >
              {p.shape === 'heart' ? (
                <IconHeart filled size={p.size} />
              ) : p.shape === 'sparkle' ? (
                <IconSparkles size={p.size} />
              ) : (
                <IconStar size={p.size} />
              )}
            </span>
          ))}
        </div>
      </div>

      {/* Celebration Canvas */}
      <canvas ref={celebrationCanvasRef} id="celebration-canvas" className="celebration-canvas" aria-hidden="true" />

      {/* Soft Touch Floating Hearts Container */}
      <div ref={touchHeartsLayerRef} id="touch-hearts-layer" className="touch-hearts-layer" aria-hidden="true" />

      {/* ========================================================= */}
      {/* STEP 1: 6-DIGIT PASSWORD GATE                             */}
      {/* ========================================================= */}
      {stage === 'gate' && (
        <section id="stage-gate" className="stage stage-fullscreen stage-fade-in" aria-label="بوابة الدخول">
          <div className="glass-panel gate-card float-gentle">
            <div className="crest-badge">
              <span className="crest-heart pulse-heart" aria-hidden="true">
                <IconHeart filled size={15} />
              </span>
              <span className="crest-names">موري ونوني</span>
            </div>

            <h1 className="gate-title">أهلاً يا نوني</h1>
            <p className="gate-subtitle">اكتبي الرقم السري بتاعنا عشان ندخل سوا</p>

            <div
              id="pin-boxes"
              className={`pin-boxes${pinShake ? ' shake' : ''}`}
              dir="ltr"
              role="group"
              aria-label="الرقم السري المكون من 6 أرقام"
              onClick={() => pinInputRef.current?.focus()}
            >
              {[0, 1, 2, 3, 4, 5].map((idx) => {
                const filled = Boolean(pinValue[idx]);
                const isActive = idx === pinValue.length && !pinLocked;
                return (
                  <div
                    key={idx}
                    className={`pin-slot${filled ? ' filled' : ''}${isActive ? ' active-slot' : ''}`}
                  >
                    <span>{filled ? <IconHeart filled size={18} /> : ''}</span>
                  </div>
                );
              })}
            </div>

            <input
              ref={pinInputRef}
              id="pin-input"
              type="tel"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              aria-label="أدخلي الرقم السري"
              className="sr-only-input"
              value=""
              onChange={(e) => {
                const cleaned = e.target.value.replace(/\D/g, '').slice(0, 6);
                for (const ch of cleaned) handlePinDigit(ch);
              }}
            />

            <p
              id="pin-feedback"
              className={`pin-feedback${pinFeedback.isSuccess ? ' is-success' : ''}`}
              role="alert"
              aria-live="polite"
            >
              {pinFeedback.text}
            </p>

            <div className="keypad" dir="ltr" aria-label="لوحة الأرقام">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                <button
                  key={digit}
                  type="button"
                  className="key-btn"
                  onClick={() => handlePinDigit(digit)}
                >
                  {digit}
                </button>
              ))}
              <button type="button" className="key-btn key-action" onClick={handlePinClear} aria-label="مسح الكل">
                مسح
              </button>
              <button type="button" className="key-btn" onClick={() => handlePinDigit('0')}>
                0
              </button>
              <button type="button" className="key-btn key-action" onClick={handlePinBackspace} aria-label="حذف رقم">
                <IconBackspace size={20} />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ========================================================= */}
      {/* STEP 2: PLAYFUL INTERACTIVE CONFIRMATION FLOW             */}
      {/* ========================================================= */}
      {stage === 'confirm' && (
        <section id="stage-confirm" className="stage stage-fullscreen stage-fade-in" aria-label="تأكيد الدخول">
          <div className="glass-panel confirm-card float-gentle">
            <div className="confirm-progress" aria-hidden="true">
              {CONFIRM_STEPS.map((_, idx) => (
                <span key={idx} className={`dot${idx <= confirmIndex ? ' active' : ''}`} />
              ))}
            </div>

            <div className="confirm-emoji confirm-icon-wrap" aria-hidden="true">
              {renderConfirmIcon(activeConfirmStep.icon)}
            </div>
            <h2 className={`confirm-text${activeConfirmStep.btn === null ? ' is-long' : ''}`}>
              {activeConfirmStep.text}
            </h2>

            {activeConfirmStep.btn ? (
              <div className="confirm-actions">
                <button
                  type="button"
                  id="confirm-btn"
                  className="btn-romantic"
                  onClick={() => setConfirmIndex((i) => Math.min(CONFIRM_STEPS.length - 1, i + 1))}
                >
                  {activeConfirmStep.btn}
                </button>
              </div>
            ) : (
              <div className="confirm-transition-wrap">
                <div className="mini-progress-bar">
                  <div className="mini-progress-fill" style={{ width: `${confirmProgress}%` }} />
                </div>
                <button type="button" className="btn-ghost-small" onClick={enterCountdownOrUnlock}>
                  يلا نشوف التايمر
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ========================================================= */}
      {/* STEP 3: TAMPER-RESISTANT NEW YEAR COUNTDOWN LOCK          */}
      {/* ========================================================= */}
      {stage === 'countdown' && (
        <section id="stage-countdown" className="stage stage-fullscreen stage-fade-in" aria-label="العد التنازلي للسنة الجديدة">
          <div className="glass-panel countdown-card float-gentle">
            <h2 className="countdown-heading">السنة الجديدة ٢٠٢٧ قربت يا نوني</h2>
            <p className="countdown-sub">الموقع هيفتح لوحده أول ما الساعة تيجي ١٢:٤٠ بتوقيت القاهرة</p>

            <div className="countdown-grid" dir="ltr" aria-live="off">
              <div className="time-tile float-tile" style={{ '--tile-delay': '0s' }}>
                <span className="time-value" id="cd-days">{countdown.days}</span>
                <span className="time-label">يوم</span>
              </div>
              <div className="time-tile float-tile" style={{ '--tile-delay': '0.35s' }}>
                <span className="time-value" id="cd-hours">{countdown.hours}</span>
                <span className="time-label">ساعة</span>
              </div>
              <div className="time-tile float-tile" style={{ '--tile-delay': '0.7s' }}>
                <span className="time-value" id="cd-minutes">{countdown.minutes}</span>
                <span className="time-label">دقيقة</span>
              </div>
              <div className="time-tile time-tile-accent float-tile" style={{ '--tile-delay': '1.05s' }}>
                <span className="time-value" id="cd-seconds">{countdown.seconds}</span>
                <span className="time-label">ثانية</span>
              </div>
            </div>

            <div className="sync-status">
              <span className="sync-dot" />
              <span id="sync-status-text">{syncStatus}</span>
            </div>

            <p className="countdown-note">
              استني هنا يا حبيبتي.. أول ما التايمر يخلص المفاجأة هتفتح قدامك على طول{' '}
              <IconSparkles size={15} className="inline-icon" />
            </p>
          </div>
        </section>
      )}

      {/* ========================================================= */}
      {/* FIXED FLOATING CONTROLS (OUTSIDE <main> FOR TRUE FIXED)   */}
      {/* ========================================================= */}
      {stage === 'main' && (
        <>
          {/* Persistent Floating Heart Trigger — Always visible while scrolling */}
          <button
            type="button"
            id="floating-heart-btn"
            className="floating-heart-btn"
            aria-label="انشري قلوب"
            onClick={(e) => {
              e.stopPropagation();
              const rect = e.currentTarget.getBoundingClientRect();
              spawnTouchHeart(rect.left + rect.width / 2, rect.top, 5);
            }}
          >
            <IconHeart filled size={24} />
          </button>

          {/* Floating Back-to-Top Button — Appears after scrolling down */}
          <button
            type="button"
            id="back-to-top-btn"
            className={`back-to-top-btn${showBackToTop ? ' is-shown' : ''}`}
            aria-label="الرجوع لأول الصفحة"
            onClick={(e) => {
              e.stopPropagation();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <IconArrowUp size={21} />
          </button>

          {/* Persistent Compact Mini Music Bar — Appears ONLY after scrolling below the song section */}
          <div
            id="mini-player"
            className={`mini-player${showMiniPlayer ? ' is-shown' : ''}`}
            aria-label="مشغل الأغنية المصغر"
            aria-hidden={!showMiniPlayer}
          >
            <img
              src={posterSrc}
              alt="جنة تكفينا"
              className={`mini-poster${isPlaying ? ' spinning' : ''}`}
              width={40}
              height={40}
              onError={() => setPosterSrc('/song/song_poster.jpg')}
            />
            <div className="mini-meta">
              <span className="mini-title">جنة تكفينا</span>
              <span className="mini-artist">محمود العسيلي</span>
            </div>
            <button
              type="button"
              className="mini-play-btn"
              aria-label="تشغيل أو إيقاف الأغنية"
              onClick={(e) => {
                e.stopPropagation();
                toggleAudio();
              }}
            >
              {isPlaying ? <IconPause size={16} /> : <IconPlay size={16} />}
            </button>
          </div>
        </>
      )}

      {/* ========================================================= */}
      {/* STEP 4: MAIN UNLOCKED WEBSITE                             */}
      {/* ========================================================= */}
      {stage === 'main' && (
        <main id="stage-main" className="stage main-experience" aria-label="هدية السنة الجديدة">
          {/* HERO SECTION */}
          <header className="hero-section">
            <div className="container hero-inner">
              <h1 className="hero-title hero-shimmer">كل سنة وانتي معايا يا روح قلبي</h1>
              <p className="hero-subtitle">
                داخلين ٢٠٢٧ وإيدينا في إيد بعض.. من موري لأجمل وأحن ندى في الدنيا
              </p>
              <div className="hero-ornament" aria-hidden="true">
                <span />
                <i className="pulse-heart">
                  <IconHeart filled size={18} />
                </i>
                <span />
              </div>
            </div>
          </header>

          {/* INTERACTIVE SEALED ENVELOPE & LOVE LETTER */}
          <section className="section letter-section reveal" id="letter-section">
            <div className="container">
              <div className="section-head">
                <span className="section-kicker">رسالة من قلبي ليكي</span>
                <h2 className="section-title">افتحي الجواب يا نوني</h2>
              </div>

              <div className="envelope-stage">
                <button
                  type="button"
                  id="envelope-trigger"
                  className={`envelope-wrapper${envelopeOpen ? ' is-open' : ' float-envelope'}`}
                  aria-expanded={envelopeOpen}
                  aria-controls="love-letter-paper"
                  onClick={(e) => {
                    const next = !envelopeOpen;
                    setEnvelopeOpen(next);
                    if (next) {
                      const rect = e.currentTarget.getBoundingClientRect();
                      setTimeout(() => {
                        setLetterVisible(true);
                        spawnTouchHeart(rect.left + rect.width / 2, rect.top + 40, 5);
                      }, 320);
                    } else {
                      setLetterVisible(false);
                    }
                  }}
                >
                  <div className="envelope-body">
                    <div className="envelope-back" />
                    <div className="envelope-letter-peek">
                      <span>
                        Happy New Year, my love{' '}
                        <IconHeart filled size={14} className="inline-icon" />
                      </span>
                    </div>
                    <div className="envelope-front" />
                    <div className="envelope-flap" />
                    <div className="wax-seal pulse-seal" aria-hidden="true">
                      <IconHeart filled size={24} />
                    </div>
                  </div>
                  <div className="envelope-address">
                    <span className="env-to">إلى: ندى (نوني)</span>
                    <span className="env-from">
                      من: موري <IconHeart filled size={13} className="inline-icon accent-rose" />
                    </span>
                  </div>
                  <span className="envelope-cta">
                    {envelopeOpen ? 'اقفلي الجواب' : 'دوسي على الختم عشان تفتحي الجواب'}
                  </span>
                </button>

                {letterVisible && (
                  <article id="love-letter-paper" className="letter-paper" aria-label="رسالة الحب">
                    <div className="letter-top-ornament" aria-hidden="true">
                      <IconSparkles size={16} />
                      <IconHeart filled size={16} />
                      <IconSparkles size={16} />
                    </div>
                    <div className="letter-content">{LOVE_LETTER_TEXT}</div>
                    <div className="letter-sign">
                      <span className="inline-flex-center">
                        حبيبك موري <IconHeart filled size={17} className="inline-icon" />
                      </span>
                    </div>
                  </article>
                )}
              </div>
            </div>
          </section>

          {/* MUSIC PLAYER SECTION */}
          <section className="section music-section reveal" id="music-section" ref={musicSectionRef}>
            <div className="container">
              <div className="glass-panel music-card glow-card">
                <div className="music-visual">
                  <div className={`vinyl-ring float-gentle${isPlaying ? ' playing' : ''}`}>
                    <img
                      src={posterSrc}
                      alt="بوستر أغنية جنة تكفينا"
                      className="song-poster"
                      width={160}
                      height={160}
                      decoding="async"
                      onError={() => setPosterSrc('/song/song_poster.jpg')}
                    />
                  </div>
                </div>

                <div className="music-info">
                  <div className="music-header">
                    <span className="music-badge inline-flex-center">
                      <IconMusic size={14} className="inline-icon" /> أغنيتنا
                    </span>
                    <h2 className="music-title">جنة تكفينا</h2>
                    <p className="music-artist">محمود العسيلي</p>
                  </div>

                  <div className="lyric-snippet">
                    <span className="lyric-quote">❝</span>
                    <p>{SONG_LYRICS[lyricIndex]}</p>
                  </div>

                  <div className="audio-controls">
                    <div className="seek-row" dir="ltr">
                      <span className="audio-time">{audioCurrent}</span>
                      <input
                        type="range"
                        className="audio-seek"
                        min={0}
                        max={100}
                        value={seekPercent}
                        step={0.1}
                        aria-label="تقديم أو تأخير الأغنية"
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setSeekPercent(val);
                          const audio = audioRef.current;
                          if (audio && Number.isFinite(audio.duration) && audio.duration > 0) {
                            audio.currentTime = (val / 100) * audio.duration;
                          }
                        }}
                      />
                      <span className="audio-time">{audioDuration}</span>
                    </div>

                    <div className="player-buttons" dir="ltr">
                      <button type="button" className="ctrl-btn" onClick={() => skipAudio(-10)} aria-label="رجوع 10 ثواني">
                        −10s
                      </button>
                      <button
                        type="button"
                        id="btn-play-main"
                        className="ctrl-btn ctrl-play"
                        onClick={toggleAudio}
                        aria-label="تشغيل الأغنية"
                      >
                        {isPlaying ? <IconPause size={22} /> : <IconPlay size={22} />}
                      </button>
                      <button type="button" className="ctrl-btn" onClick={() => skipAudio(10)} aria-label="تقديم 10 ثواني">
                        +10s
                      </button>
                    </div>
                    <p className="audio-hint">{audioHint}</p>
                  </div>
                </div>
              </div>

              <audio
                ref={audioRef}
                id="bg-audio"
                preload="metadata"
                playsInline
                onLoadedMetadata={(e) => setAudioDuration(formatTime(e.currentTarget.duration))}
                onTimeUpdate={(e) => {
                  const audio = e.currentTarget;
                  if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
                  setAudioCurrent(formatTime(audio.currentTime));
                  setSeekPercent((audio.currentTime / audio.duration) * 100);
                  setLyricIndex(Math.floor(audio.currentTime / 14) % SONG_LYRICS.length);
                }}
                onEnded={() => {
                  setIsPlaying(false);
                  setSeekPercent(0);
                  setAudioCurrent('0:00');
                  setAudioHint('دوسي تشغيل واسمعي أغنيتنا وانتي بتقرئي');
                }}
              >
                <source src="/song/Ganna%20Tekfena.mp3" type="audio/mpeg" />
              </audio>
            </div>
          </section>

          {/* OUR BEGINNING COUNTER */}
          <section className="section counter-section reveal" id="counter-section">
            <div className="container">
              <div className="glass-panel counter-card glow-card">
                <div className="section-head compact">
                  <span className="section-kicker">من يوم 30/6/2026</span>
                  <h2 className="section-title">بدايتنا</h2>
                  <p className="section-desc">كل ثانية بتعدي وإحنا سوا هي أحلى نعمة في حياتي</p>
                </div>

                <div className="beginning-grid" dir="ltr">
                  <div className="time-tile float-tile" style={{ '--tile-delay': '0s' }}>
                    <span className="time-value" id="beg-days">{beginning.days}</span>
                    <span className="time-label">يوم</span>
                  </div>
                  <div className="time-tile float-tile" style={{ '--tile-delay': '0.35s' }}>
                    <span className="time-value" id="beg-hours">{beginning.hours}</span>
                    <span className="time-label">ساعة</span>
                  </div>
                  <div className="time-tile float-tile" style={{ '--tile-delay': '0.7s' }}>
                    <span className="time-value" id="beg-minutes">{beginning.minutes}</span>
                    <span className="time-label">دقيقة</span>
                  </div>
                  <div className="time-tile time-tile-accent float-tile" style={{ '--tile-delay': '1.05s' }}>
                    <span className="time-value" id="beg-seconds">{beginning.seconds}</span>
                    <span className="time-label">ثانية</span>
                  </div>
                </div>

                <p className="counter-caption">
                  ٦ شهور عدوا في لمح البصر.. ولسه قدامنا العمر كله سوا{' '}
                  <IconHeart filled size={14} className="inline-icon accent-rose" />
                </p>
              </div>
            </div>
          </section>

          {/* 6-MONTH RELATIONSHIP TIMELINE */}
          <section className="section timeline-section reveal" id="timeline-section">
            <div className="container">
              <div className="section-head">
                <span className="section-kicker">رحلتنا سوا</span>
                <h2 className="section-title">حكايتنا في ٦ شهور</h2>
              </div>

              <ol className="timeline">
                <li className="timeline-item reveal reveal-slide" style={{ '--delay': '0.05s' }}>
                  <div className="timeline-dot" aria-hidden="true">
                    <IconHeart filled size={13} />
                  </div>
                  <div className="glass-panel timeline-card">
                    <span className="timeline-date">30 / 6 / 2026</span>
                    <h3>بدايتنا وأجمل قرار</h3>
                    <p>اليوم اللي اختارت فيه قلبي.. أجمل قرارين خدتهم في حياتي كلها إني حبيتك وإني رجعت.</p>
                  </div>
                </li>

                <li className="timeline-item reveal reveal-slide" style={{ '--delay': '0.12s' }}>
                  <div className="timeline-dot" aria-hidden="true">
                    <IconSparkles size={14} />
                  </div>
                  <div className="glass-panel timeline-card">
                    <span className="timeline-date">أيام التحدي</span>
                    <h3>عدينا الصعب سوا وأقوى من الأول</h3>
                    <p>كل الأذى والأيام التقيلة اللي عدت علينا ما قدرتش تفرقنا.. بالعكس خلتنا نتمسك ببعض أكتر.</p>
                  </div>
                </li>

                <li className="timeline-item reveal reveal-slide" style={{ '--delay': '0.19s' }}>
                  <div className="timeline-dot" aria-hidden="true">
                    <IconHeart filled size={13} />
                  </div>
                  <div className="glass-panel timeline-card">
                    <span className="timeline-date">٦ شهور كاملين</span>
                    <h3>نص سنة من الضحك والونس</h3>
                    <p>٦ شهور كاملين بالظبط بينا سوا، وإحنا أحلى اتنين في الدنيا ومقطقطين وعساسيل أوي.</p>
                  </div>
                </li>

                <li className="timeline-item reveal reveal-slide" style={{ '--delay': '0.26s' }}>
                  <div className="timeline-dot" aria-hidden="true">
                    <IconStar size={13} />
                  </div>
                  <div className="glass-panel timeline-card">
                    <span className="timeline-date">1 / 1 / 2027</span>
                    <h3>سنة جديدة بـ وعد موري ونوني</h3>
                    <p>داخلين السنة الجديدة على وعدنا اللي عمرنا ما نكسره.. مكملين مع بعض ومفيش نهاية لحكايتنا.</p>
                  </div>
                </li>

                <li className="timeline-item timeline-item-future reveal reveal-slide" style={{ '--delay': '0.33s' }}>
                  <div className="timeline-dot" aria-hidden="true">
                    <IconRing size={15} />
                  </div>
                  <div className="glass-panel timeline-card">
                    <span className="timeline-date">حلمنا اللي جاي</span>
                    <h3>يوم قراية الفاتحة</h3>
                    <p>اليوم اللي أقرأ فيه الفاتحة وأخش البيت من بابه ونفرح سوا الفرحة اللي مستنيينها من كل قلبنا.</p>
                  </div>
                </li>
              </ol>
            </div>
          </section>

          {/* POLAROID MEMORY ALBUM GALLERY */}
          <section className="section gallery-section reveal" id="gallery-section">
            <div className="container">
              <div className="section-head">
                <span className="section-kicker">كل صورة فيها حكاية</span>
                <h2 className="section-title">ألبوم ذكرياتنا</h2>
                <p className="section-desc">دوسي على أي صورة عشان تشوفيها كاملة</p>
              </div>

              <div id="polaroid-grid" className="polaroid-grid" aria-label="معرض الصور">
                {PHOTOS.map((photo, idx) => {
                  const numStr = String(photo.id).padStart(2, '0');
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      className="polaroid-card reveal reveal-pop"
                      style={{
                        '--tilt': `${photo.tilt}deg`,
                        '--delay': `${(idx % 3) * 0.08}s`,
                      }}
                      aria-label={`فتح الصورة ${photo.id}: ${photo.caption}`}
                      onClick={() => openLightbox(idx)}
                    >
                      <span className="polaroid-pin" aria-hidden="true">
                        <IconHeart filled size={12} />
                      </span>
                      <div className="polaroid-frame">
                        <img
                          src={`/assets/optimized/photo-${numStr}.webp`}
                          alt={photo.caption}
                          width={photo.w}
                          height={photo.h}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <p className="polaroid-caption">{photo.caption}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* INTERACTIVE "REASONS I LOVE YOU" FLIP CARDS */}
          <section className="section reasons-section reveal" id="reasons-section">
            <div className="container">
              <div className="section-head">
                <span className="section-kicker">اقلبي كل كارت</span>
                <h2 className="section-title">ليه بحبك يا نوني</h2>
              </div>

              <div className="flip-grid">
                {REASONS.map((card, idx) => {
                  const isFlipped = Boolean(flippedCards[idx]);
                  return (
                    <div
                      key={card.num}
                      className="reveal reveal-pop"
                      style={{ '--delay': `${idx * 0.07}s` }}
                    >
                      <button
                        type="button"
                        className={`flip-card${isFlipped ? ' is-flipped' : ''}`}
                        aria-pressed={isFlipped}
                        onClick={() =>
                          setFlippedCards((prev) => (prev[idx] ? {} : { [idx]: true }))
                        }
                      >
                        <div className="flip-card-inner">
                          <div className="flip-face flip-front">
                            <span className="flip-num">{card.num}</span>
                            <span className="flip-icon float-icon" aria-hidden="true">
                              {renderReasonIcon(card.icon)}
                            </span>
                            <h3>{card.title}</h3>
                            <span className="flip-hint">دوسي هنا</span>
                          </div>
                          <div className="flip-face flip-back">
                            <p>{card.back}</p>
                          </div>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* DOWNLOADABLE KEEPSAKE CARD */}
          <section className="section keepsake-section reveal" id="keepsake-section">
            <div className="container">
              <div className="glass-panel keepsake-card-box glow-card">
                <div className="section-head compact">
                  <span className="section-kicker">احتفظي بيها على موبايلك</span>
                  <h2 className="section-title">كارت ذكرى ٢٠٢٧</h2>
                  <p className="section-desc">كارت معمول مخصوص عشانك تحفظيه في الجاليري ذكرى لأول سنة جديدة سوا</p>
                </div>

                <div className="keepsake-preview-wrap float-gentle">
                  <canvas
                    ref={keepsakeCanvasRef}
                    id="keepsake-canvas"
                    width={1080}
                    height={1350}
                    aria-label="معاينة كارت الذكرى موري ونوني 2027"
                  />
                </div>

                <button
                  type="button"
                  id="download-keepsake-btn"
                  className="btn-romantic"
                  onClick={handleDownloadKeepsake}
                >
                  <IconDownload size={19} />
                  <span>تحميل الكارت على موبايلك</span>
                </button>
              </div>
            </div>
          </section>

          {/* BOTTOM SECRET MESSAGE */}
          <section className="section secret-section reveal" id="secret-section">
            <div className="container">
              <div className="section-head compact">
                <span className="section-kicker">حاجة صغيرة في الآخر</span>
                <h2 className="section-title">رسالة سرية ليكي</h2>
              </div>

              <button
                type="button"
                id="secret-envelope"
                className={`secret-envelope${secretOpen ? ' is-open' : ' float-envelope'}`}
                aria-expanded={secretOpen}
                onClick={(e) => {
                  const next = !secretOpen;
                  setSecretOpen(next);
                  if (next) {
                    const rect = e.currentTarget.getBoundingClientRect();
                    spawnTouchHeart(rect.left + rect.width / 2, rect.top + rect.height / 2, 5);
                  }
                }}
              >
                <div className="secret-envelope-inner">
                  <div className="secret-front">
                    <span className="secret-wax pulse-seal" aria-hidden="true">
                      <IconHeart filled size={22} />
                    </span>
                    <span className="secret-label">افتحيني يا نوني</span>
                  </div>
                  <div className="secret-back">
                    <span className="secret-sparkle" aria-hidden="true">
                      <IconSparkles size={16} />
                      <IconHeart filled size={16} className="accent-rose" />
                      <IconSparkles size={16} />
                    </span>
                    <p className="secret-message">بعشقك يا نووووونييييييييي</p>
                    <span className="secret-sub">— موري</span>
                  </div>
                </div>
              </button>
            </div>
          </section>

          {/* NEW YEAR WISH BOX (WHATSAPP SEND) */}
          <section className="section wish-section reveal" id="wish-section">
            <div className="container">
              <div className="glass-panel wish-card glow-card">
                <div className="section-head compact">
                  <span className="section-kicker">دورك دلوقتي يا حبيبتي</span>
                  <h2 className="section-title">اكتبي أمنيتك للسنة الجديدة</h2>
                  <p className="section-desc">اكتبي أي حاجة في قلبك لـ موري وابعتيها على طول على واتساب</p>
                </div>

                <label htmlFor="wish-input" className="sr-only">
                  رسالتك وأمنيتك للسنة الجديدة
                </label>
                <textarea
                  id="wish-input"
                  className="wish-textarea"
                  rows={4}
                  placeholder="اكتبي هنا يا نوني أمنيتك للسنة الجديدة أو أي كلام نفسك تقوليه لـ موري..."
                  value={wishText}
                  onChange={(e) => {
                    setWishText(e.target.value);
                    if (wishFeedback) setWishFeedback('');
                  }}
                />
                <p id="wish-feedback" className="wish-feedback" role="alert" aria-live="polite">
                  {wishFeedback}
                </p>

                <button
                  type="button"
                  id="wish-send-btn"
                  className="btn-romantic btn-whatsapp"
                  onClick={handleSendWish}
                >
                  <IconSend size={18} />
                  <span>ابعتيها لـ موري على واتساب</span>
                </button>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* FULL-SCREEN PHOTO LIGHTBOX */}
      {lbOpen && (
        <div
          id="lightbox"
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="عرض الصورة"
          onClick={closeLightbox}
          onTouchStart={(e) => {
            lbTouchStartX.current = e.changedTouches[0]?.clientX || 0;
          }}
          onTouchEnd={(e) => {
            const endX = e.changedTouches[0]?.clientX || 0;
            const diff = endX - lbTouchStartX.current;
            if (Math.abs(diff) > 45) {
              setLbZoomed(false);
              setLbIndex((i) => (diff > 0 ? (i - 1 + PHOTOS.length) % PHOTOS.length : (i + 1) % PHOTOS.length));
            }
          }}
        >
          <button type="button" className="lb-btn lb-close" onClick={closeLightbox} aria-label="إغلاق">
            <IconClose size={20} />
          </button>
          <button
            type="button"
            className="lb-btn lb-nav lb-prev"
            aria-label="الصورة السابقة"
            onClick={(e) => {
              e.stopPropagation();
              setLbZoomed(false);
              setLbIndex((i) => (i - 1 + PHOTOS.length) % PHOTOS.length);
            }}
          >
            <IconChevronLeft size={22} />
          </button>
          <div className="lb-stage" onClick={(e) => e.stopPropagation()}>
            <img
              src={`/assets/optimized/photo-${activePhotoNum}-full.webp`}
              alt={activePhoto.caption}
              className={`lb-img${lbZoomed ? ' zoomed' : ''}`}
              onClick={() => setLbZoomed((z) => !z)}
            />
            <div className="lb-meta">
              <p className="lb-caption">{activePhoto.caption}</p>
              <span className="lb-counter" dir="ltr">
                {lbIndex + 1} / {PHOTOS.length}
              </span>
            </div>
          </div>
          <button
            type="button"
            className="lb-btn lb-nav lb-next"
            aria-label="الصورة التالية"
            onClick={(e) => {
              e.stopPropagation();
              setLbZoomed(false);
              setLbIndex((i) => (i + 1) % PHOTOS.length);
            }}
          >
            <IconChevronRight size={22} />
          </button>
        </div>
      )}
    </>
  );
}
