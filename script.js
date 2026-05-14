/* The Orators' Society — interactivity */

(() => {
  'use strict';

  /* =========================================================
     0.  DATA
     ========================================================= */

  const TOPICS = [
    { text: "Social media has done more harm than good.",                 difficulty: "easy",   cat: "society" },
    { text: "AI will replace creative jobs within the next decade.",      difficulty: "medium", cat: "tech" },
    { text: "Homework should be banned in schools.",                      difficulty: "easy",   cat: "education" },
    { text: "Public speaking should be a graduation requirement.",        difficulty: "easy",   cat: "education" },
    { text: "Capitalism is the best economic system humanity has built.", difficulty: "hard",   cat: "society" },
    { text: "Cryptocurrency will replace traditional banking.",           difficulty: "medium", cat: "tech" },
    { text: "Single-use plastics should be globally banned.",             difficulty: "easy",   cat: "society" },
    { text: "Working from home is the future of work.",                   difficulty: "easy",   cat: "society" },
    { text: "Standardized testing accurately measures intelligence.",     difficulty: "medium", cat: "education" },
    { text: "Failure teaches more than success.",                         difficulty: "easy",   cat: "ethics" },
    { text: "Free speech should have no exceptions.",                     difficulty: "hard",   cat: "ethics" },
    { text: "Influencers are the role models of our generation.",         difficulty: "medium", cat: "culture" },
    { text: "Online dating is the most honest way to find love.",         difficulty: "medium", cat: "culture" },
    { text: "Universal basic income is necessary in an AI economy.",      difficulty: "hard",   cat: "society" },
    { text: "Tradition is more valuable than progress.",                  difficulty: "hard",   cat: "ethics" },
    { text: "Esports deserve the same recognition as physical sports.",   difficulty: "easy",   cat: "culture" },
    { text: "Privacy is dead in the digital age — and we're fine with it.", difficulty: "hard", cat: "tech" },
    { text: "School uniforms strengthen identity, not erase it.",         difficulty: "easy",   cat: "education" },
    { text: "Space exploration is worth the cost.",                       difficulty: "medium", cat: "tech" },
    { text: "Books are still better than their film adaptations.",        difficulty: "easy",   cat: "culture" },
    { text: "Voting should be made compulsory.",                          difficulty: "medium", cat: "society" },
    { text: "Animals deserve the same legal rights as humans.",           difficulty: "hard",   cat: "ethics" },
    { text: "AI-generated art is real art.",                              difficulty: "medium", cat: "culture" },
    { text: "College education is overrated in the AI era.",              difficulty: "hard",   cat: "education" },
    { text: "We should colonize Mars within this century.",               difficulty: "medium", cat: "tech" },
  ];

  // Each event also carries a date for .ics + countdown
  const EVENTS = {
    turncoat: {
      cat:  "Flagship",
      title:"TurnCoat '26",
      desc: "One speaker. One topic. Two sides. Our signature debate format where every speaker must argue both sides of the same motion — on the spot, in front of judges. Expect velocity, wit, and a few flips of the coat.",
      meta: ["1 April · 5:00 PM", "Venue: TBA", "Single-speaker format", "Judges: faculty + alumni"],
      art:  "turncoat",
      // Year set at runtime to current/next April 1st
      date: { month: 3, day: 1, hour: 17, minute: 0 }, // 0-indexed month: 3 = April
      duration: 180, // minutes
    },
    openmic: {
      cat:  "All welcome",
      title:"Freshers' Open Mic",
      desc: "The friendliest stage on campus. Five-minute slots — speech, story, slam poetry or stand-up. Sign-ups open the week before. Bring nerves, leave with a community.",
      meta: ["12 July", "Auditorium", "5-min slots", "No experience required"],
      art:  "openmic",
      date: { month: 6, day: 12, hour: 18, minute: 0 },
      duration: 120,
    },
    forum: {
      cat:  "Keynote",
      title:"Speakers' Forum",
      desc: "An invited-talks evening with industry voices, alumni and faculty. Followed by a live audience Q&A and informal mixer. Always a packed room.",
      meta: ["21 September", "Black Box", "Live Q&A", "Mixer to follow"],
      art:  "forum",
      date: { month: 8, day: 21, hour: 18, minute: 30 },
      duration: 150,
    },
    jam: {
      cat:  "Inter-house",
      title:"JAM Championship",
      desc: "Just-A-Minute. One topic. Sixty seconds. Zero hesitation, repetition or deviation. The fastest mind on campus walks away with the trophy.",
      meta: ["8 November", "Open Lawn", "60-second rounds", "Inter-house tournament"],
      art:  "jam",
      date: { month: 10, day: 8, hour: 17, minute: 0 },
      duration: 180,
    },
    story: {
      cat:  "Mic night",
      title:"Storytelling Night",
      desc: "Fireside-format personal narratives, slam poetry and short readings. Curated theme each year. Lights low, mics warm.",
      meta: ["14 February", "Cafeteria stage", "Curated theme", "Open to all years"],
      art:  "story",
      date: { month: 1, day: 14, hour: 19, minute: 0 },
      duration: 120,
    },
    intercoll: {
      cat:  "Open",
      title:"Inter-College Debate",
      desc: "We host visiting societies for a marathon weekend of parliamentary debate. Spectator-friendly, judged across multiple rounds, with a public final.",
      meta: ["10–11 May", "Main Auditorium", "Parliamentary format", "Public final"],
      art:  "intercoll",
      date: { month: 4, day: 10, hour: 10, minute: 0 },
      duration: 540,
    },
  };

  const TOOLKIT = {
    structure: {
      tag: "Foundation",
      title: "Speech Structure 101",
      html: `
        <p>Every clear speech wears the same skeleton underneath. Once you can see it, you'll never lose your place mid-sentence again.</p>
        <h4>The shape</h4>
        <ol>
          <li><strong>Hook</strong> — a question, statistic, story or contrarian line that earns the next 30 seconds.</li>
          <li><strong>Signpost</strong> — tell the room exactly what you'll cover. "Three reasons. Two stories. One ask."</li>
          <li><strong>Three points</strong> — each one followed by a single concrete example. Three is the magic number; the audience can hold it.</li>
          <li><strong>Callback close</strong> — return to the hook. Same image, new meaning. Land on a sentence you've memorised.</li>
        </ol>
        <h4>Drill</h4>
        <p>Pick any topic. Write the four beats in fifteen words each. If you can't, the structure is wrong, not the content.</p>
      `
    },
    rebuttal: {
      tag: "Debate",
      title: "The Rebuttal Ladder",
      html: `
        <p>Most speakers attack a point head-on and lose. The ladder gives you a way to dismantle an argument <em>without</em> sounding aggressive.</p>
        <h4>Four rungs</h4>
        <ol>
          <li><strong>Frame</strong> — name what they actually said in one neutral sentence. Now neither of you can drift.</li>
          <li><strong>Concede</strong> — give them something. "They're right that…" buys you the audience.</li>
          <li><strong>Pivot</strong> — "But the question isn't X, it's Y." This is where you win the floor.</li>
          <li><strong>Counter</strong> — your strongest point, delivered as one clean line. Stop. Sit down.</li>
        </ol>
        <p>Train it: reply to every news headline this week using all four rungs in under thirty seconds.</p>
      `
    },
    turncoat: {
      tag: "Format",
      title: "TurnCoat Strategy",
      html: `
        <p>Arguing both sides of the same motion sounds harder than it is. The trick is not to "find" arguments — it's to <em>steal</em> them from the other side before you start.</p>
        <h4>Pre-flip checklist</h4>
        <ul>
          <li>Write the motion as a <em>question</em>, not a statement. Both sides answer the same question.</li>
          <li>List the three strongest points your opponent <em>would</em> make. Those are the three you must rebut when you flip.</li>
          <li>Keep one neutral fact in your back pocket. Either side can use it.</li>
        </ul>
        <h4>On stage</h4>
        <p>Don't apologise for switching. The judges already know you're flipping — drawing attention to it kills the spell. Just say "On the other side&hellip;" and start fresh.</p>
        <p><strong>The trap:</strong> contradicting yourself. Beat it by arguing <em>different parts</em> of the issue on each side — never the same point with opposite verdicts.</p>
      `
    },
    voice: {
      tag: "Voice",
      title: "Voice & Pace Drills",
      html: `
        <p>Most "I went blank" moments aren't memory failures — they're breath failures. Fix the breath, fix the speech.</p>
        <h4>Five-minute pre-stage drill</h4>
        <ol>
          <li><strong>Box breathing</strong> — 4 in, 4 hold, 4 out, 4 hold. Two minutes.</li>
          <li><strong>Lip trills</strong> — "brrrr" up and down a scale. Loosens jaw and warms pitch range.</li>
          <li><strong>Tongue twisters</strong> — pick one, slow first, then fast. ("Red leather, yellow leather" never lets you down.)</li>
          <li><strong>Pace drill</strong> — read 60 words at three speeds: slow, normal, urgent. Stage you is usually 20% too fast.</li>
        </ol>
        <h4>The deliberate pause</h4>
        <p>A two-second silence before your strongest line is worth more than any adjective. Practise saying nothing.</p>
      `
    },
    presence: {
      tag: "Presence",
      title: "Stage Presence Guide",
      html: `
        <p>Confidence isn't a feeling — it's a posture. Borrow these and the audience will believe you before you believe yourself.</p>
        <h4>Eyes, feet, hands — in that order</h4>
        <ol>
          <li><strong>Eyes</strong> — pick three points in the room (left, centre, right). Rotate. Never read the floor. Never lock onto one face.</li>
          <li><strong>Feet</strong> — shoulder-width apart, planted. Walk only with intent — when you switch points, not when you're nervous.</li>
          <li><strong>Hands</strong> — start in "ready position" (palms loosely facing each other at hip height). Gesture from there. Don't grip the podium.</li>
        </ol>
        <h4>The opener</h4>
        <p>Walk to the centre. Stop. Count <em>one… two…</em> in your head before you speak. The room will get quiet on its own.</p>
      `
    },
    jam: {
      tag: "Speed",
      title: "JAM Mastery",
      html: `
        <p>JAM (Just-A-Minute) tests one thing: whether you can keep speaking while your brain catches up. The patterns below buy you that headroom.</p>
        <h4>Structural rescues</h4>
        <ul>
          <li><strong>Story spine</strong> — "Once upon a time… every day… until one day… because of that…" — works for any topic.</li>
          <li><strong>Three-angle rule</strong> — every topic has personal, social, and future angles. Pivot between them when stuck.</li>
          <li><strong>Definition deflection</strong> — "What do we even mean by X?" buys ten seconds and makes you sound thoughtful.</li>
        </ul>
        <h4>What to drill</h4>
        <p>One topic, three runs back-to-back. By round three you'll find a structure that works — that's the one to remember.</p>
        <p><strong>The cardinal rule:</strong> do not stop. Slowing down is fine. Repeating yourself is fine in casual speech. <em>Silence is not.</em></p>
      `
    },
  };

  /* =========================================================
     1.  YEAR
     ========================================================= */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* =========================================================
     2.  STICKY NAV + SCROLL PROGRESS + SPY + BACK-TO-TOP + MOBILE BAR
     ========================================================= */
  const nav        = document.getElementById('nav');
  const navLinks   = document.querySelectorAll('.nav__links a[data-spy]');
  const sections   = Array.from(document.querySelectorAll('section[id]'));
  const toTop      = document.getElementById('toTop');
  const progressEl = document.getElementById('scrollProgress');
  const mobileBar  = document.getElementById('mobileBar');

  const onScroll = () => {
    const y = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docH > 0 ? Math.min(y / docH, 1) : 0;

    if (nav)        nav.classList.toggle('is-stuck', y > 30);
    if (toTop)      toTop.classList.toggle('is-visible', y > 600);
    if (progressEl) progressEl.style.width = (progress * 100).toFixed(2) + '%';
    if (mobileBar)  mobileBar.classList.toggle('is-visible', y > window.innerHeight * 0.6);

    // Scroll-spy
    const offset = (nav?.offsetHeight || 72) + 24;
    let active = null;
    for (const s of sections) {
      const top = s.getBoundingClientRect().top;
      if (top - offset <= 0) active = s.id;
    }
    navLinks.forEach(a => {
      const isActive = a.getAttribute('data-spy') === active;
      a.classList.toggle('is-active', isActive);
      if (isActive) a.setAttribute('aria-current', 'location');
      else          a.removeAttribute('aria-current');
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* =========================================================
     3.  MOBILE BURGER (with focus management)
     ========================================================= */
  const burger    = document.getElementById('navBurger');
  const linksWrap = document.getElementById('navLinks');
  const closeMenu = () => {
    if (!burger || !linksWrap) return;
    burger.classList.remove('is-open');
    linksWrap.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  };
  if (burger && linksWrap) {
    burger.addEventListener('click', () => {
      const open = burger.classList.toggle('is-open');
      linksWrap.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      if (open) {
        const firstLink = linksWrap.querySelector('a');
        firstLink?.focus();
      }
    });
    linksWrap.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  }

  /* =========================================================
     4.  REVEAL ANIMATIONS
     ========================================================= */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* =========================================================
     5.  STAT COUNTERS
     ========================================================= */
  const counters = document.querySelectorAll('.stats__num');
  if ('IntersectionObserver' in window && counters.length) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animateCount = (el) => {
      const target = parseInt(el.dataset.count, 10) || 0;
      if (reduceMotion) { el.textContent = target + (target >= 100 ? '+' : ''); return; }
      const duration = 1400;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(target * eased).toString();
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target.toString() + (target >= 100 ? '+' : '');
      };
      requestAnimationFrame(tick);
    };
    const cio = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { animateCount(entry.target); cio.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => cio.observe(el));
  }

  /* =========================================================
     6.  COUNTDOWN to TurnCoat
     ========================================================= */
  const ticketCount = document.getElementById('ticketCount');
  const turncoatNextDate = () => {
    const now = new Date();
    const e = EVENTS.turncoat.date;
    let target = new Date(now.getFullYear(), e.month, e.day, e.hour, e.minute, 0);
    if (target < now) target.setFullYear(now.getFullYear() + 1);
    return target;
  };
  if (ticketCount) {
    const target = turncoatNextDate();
    const update = () => {
      const diff = target - new Date();
      if (diff <= 0) {
        ticketCount.textContent = "Live now!";
        ticketCount.classList.add('is-passed');
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      ticketCount.textContent = `${d}d : ${String(h).padStart(2,'0')}h : ${String(m).padStart(2,'0')}m`;
    };
    update();
    setInterval(update, 30 * 1000);
  }

  /* =========================================================
     7.  TOPIC GENERATOR (Flip + Practice timer + Shortcuts)
     ========================================================= */
  const genCard   = document.getElementById('genCard');
  const genTopic  = document.getElementById('genTopic');
  const genPrompt = document.getElementById('genPrompt');
  const genNew    = document.getElementById('genNew');
  const genFlip   = document.getElementById('genFlip');
  const genCopy   = document.getElementById('genCopy');
  const genTimer  = document.getElementById('genTimer');
  const sideToggle  = document.querySelector('.sideToggle');
  const sideButtons = document.querySelectorAll('.sideToggle__btn');

  const timerEl     = document.getElementById('timer');
  const timerFill   = document.getElementById('timerFill');
  const timerTime   = document.getElementById('timerTime');
  const timerCancel = document.getElementById('timerCancel');

  let currentTopicIdx = -1;
  let currentSide = 'for';
  let timerHandle = null;
  let timerStarted = 0;

  const promptText = (side) => side === 'for'
    ? `Your stance: <strong>defend the motion.</strong> Make the strongest case in 90 seconds.`
    : `Your stance: <strong>oppose the motion.</strong> Now find the cracks. Argue against your own case.`;

  const setSide = (side, animate=false) => {
    currentSide = side;
    if (sideToggle) sideToggle.classList.toggle('is-against', side === 'against');
    sideButtons.forEach(b => {
      const isMatch = b.dataset.side === side;
      b.classList.toggle('is-active', isMatch);
      b.setAttribute('aria-selected', String(isMatch));
    });
    if (genPrompt) genPrompt.innerHTML = promptText(side);

    if (animate && genCard) {
      genCard.classList.remove('is-flipping-in', 'is-flipping-out');
      genCard.classList.add('is-flipping-out');
      setTimeout(() => {
        genCard.classList.remove('is-flipping-out');
        genCard.classList.add('is-flipping-in');
        setTimeout(() => genCard.classList.remove('is-flipping-in'), 360);
      }, 220);
    }
  };

  const pickRandomTopic = () => {
    if (TOPICS.length === 0) return;
    let i;
    do { i = Math.floor(Math.random() * TOPICS.length); }
    while (i === currentTopicIdx && TOPICS.length > 1);
    currentTopicIdx = i;
    if (genTopic) genTopic.textContent = TOPICS[i].text;
    if (genCard) {
      genCard.classList.remove('is-changing');
      void genCard.offsetWidth;
      genCard.classList.add('is-changing');
    }
  };

  // Practice timer
  const stopTimer = () => {
    if (timerHandle) cancelAnimationFrame(timerHandle);
    timerHandle = null;
    if (timerEl) timerEl.hidden = true;
    if (genTimer) genTimer.textContent = '▶ 90s Practice';
  };
  const runTimer = () => {
    const total = 90 * 1000;
    timerStarted = performance.now();
    if (timerEl)   timerEl.hidden = false;
    if (genTimer)  genTimer.textContent = '⏸ Stop Practice';
    const tick = (now) => {
      const elapsed = now - timerStarted;
      const remaining = Math.max(0, total - elapsed);
      const pct = (remaining / total) * 100;
      if (timerFill) timerFill.style.width = pct + '%';
      if (timerTime) timerTime.textContent = (remaining / 1000).toFixed(1) + 's';
      if (remaining > 0) {
        timerHandle = requestAnimationFrame(tick);
      } else {
        if (timerTime) timerTime.textContent = "Time!";
        timerHandle = null;
        if (genTimer) genTimer.textContent = '▶ Run again';
      }
    };
    timerHandle = requestAnimationFrame(tick);
  };

  if (genNew)  genNew.addEventListener('click', pickRandomTopic);
  if (genFlip) genFlip.addEventListener('click', () => setSide(currentSide === 'for' ? 'against' : 'for', true));
  if (genCopy) genCopy.addEventListener('click', async () => {
    if (currentTopicIdx < 0) return;
    const text = TOPICS[currentTopicIdx].text;
    try { await navigator.clipboard.writeText(text); } catch (e) {}
    genCopy.classList.add('is-copied');
    genCopy.textContent = genCopy.dataset.copied;
    setTimeout(() => {
      genCopy.classList.remove('is-copied');
      genCopy.textContent = genCopy.dataset.default;
    }, 1500);
  });
  if (genTimer) genTimer.addEventListener('click', () => {
    if (timerHandle !== null) stopTimer();
    else                      runTimer();
  });
  if (timerCancel) timerCancel.addEventListener('click', stopTimer);

  sideButtons.forEach(b => b.addEventListener('click', () => setSide(b.dataset.side, true)));

  // Keyboard shortcuts within format section: T/F/C
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea, select')) return;
    if (modal?.classList.contains('is-open') || lightbox?.classList.contains('is-open')) return;
    const k = e.key.toLowerCase();
    if (k === 't') { pickRandomTopic(); }
    if (k === 'f') { setSide(currentSide === 'for' ? 'against' : 'for', true); }
    if (k === 'c') { genCopy?.click(); }
  });

  // Auto-pick when generator scrolls into view
  const generatorEl = document.querySelector('.generator');
  if (generatorEl && 'IntersectionObserver' in window) {
    const gio = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && currentTopicIdx === -1) {
          pickRandomTopic();
          gio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    gio.observe(generatorEl);
  }

  /* =========================================================
     8.  TOPIC BANK (search + filters + copy)
     ========================================================= */
  const topicGrid   = document.getElementById('topicGrid');
  const topicSearch = document.getElementById('topicSearch');
  const topicEmpty  = document.getElementById('topicEmpty');
  const diffChips   = document.querySelectorAll('.topics__filters [data-filter]');
  const catChips    = document.querySelectorAll('.topics__filters [data-cat]');

  let currentDiff = 'all';
  let currentCat  = 'all';
  let currentSearch = '';

  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, c => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[c]));

  const renderTopics = () => {
    if (!topicGrid) return;
    const q = currentSearch.toLowerCase();
    const filtered = TOPICS.filter(t => {
      if (currentDiff !== 'all' && t.difficulty !== currentDiff) return false;
      if (currentCat  !== 'all' && t.cat        !== currentCat ) return false;
      if (q && !t.text.toLowerCase().includes(q)) return false;
      return true;
    });
    topicGrid.innerHTML = filtered.map(t => `
      <article class="topicCard">
        <div class="topicCard__top">
          <span class="topicCard__diff topicCard__diff--${t.difficulty}">${t.difficulty}</span>
          <span class="topicCard__cat">${t.cat}</span>
        </div>
        <p class="topicCard__text">${escapeHtml(t.text)}</p>
        <div class="topicCard__row">
          <button class="topicCard__copy" type="button" data-text="${escapeHtml(t.text)}">Copy</button>
        </div>
      </article>
    `).join('');
    if (topicEmpty) topicEmpty.hidden = filtered.length > 0;

    topicGrid.querySelectorAll('.topicCard__copy').forEach(btn => {
      btn.addEventListener('click', async () => {
        const text = btn.getAttribute('data-text');
        try { await navigator.clipboard.writeText(text); } catch (e) {}
        btn.classList.add('is-copied');
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.classList.remove('is-copied'); btn.textContent = 'Copy'; }, 1500);
      });
    });
  };

  if (topicSearch) topicSearch.addEventListener('input', (e) => { currentSearch = e.target.value; renderTopics(); });
  diffChips.forEach(c => c.addEventListener('click', () => {
    diffChips.forEach(x => x.classList.remove('is-active'));
    c.classList.add('is-active');
    currentDiff = c.dataset.filter;
    renderTopics();
  }));
  catChips.forEach(c => c.addEventListener('click', () => {
    catChips.forEach(x => x.classList.remove('is-active'));
    c.classList.add('is-active');
    currentCat = c.dataset.cat;
    renderTopics();
  }));
  renderTopics();

  /* =========================================================
     9.  MODAL FRAMEWORK (focus trap, scroll lock, escape)
     ========================================================= */
  let scrollLockY = 0;
  const lockBody = () => {
    scrollLockY = window.scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top      = -scrollLockY + 'px';
    document.body.style.left     = '0';
    document.body.style.right    = '0';
    document.body.style.width    = '100%';
    document.body.classList.add('is-locked');
  };
  const unlockBody = () => {
    document.body.classList.remove('is-locked');
    document.body.style.position = '';
    document.body.style.top      = '';
    document.body.style.left     = '';
    document.body.style.right    = '';
    document.body.style.width    = '';
    window.scrollTo({ top: scrollLockY, left: 0, behavior: 'instant' });
  };

  const focusableSel = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])';
  const trapFocus = (container, e) => {
    if (e.key !== 'Tab') return;
    const items = container.querySelectorAll(focusableSel);
    if (items.length === 0) return;
    const first = items[0];
    const last  = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  /* =========================================================
     10. EVENT MODAL
     ========================================================= */
  const modal      = document.getElementById('eventModal');
  const modalArt   = document.getElementById('modalArt');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc  = document.getElementById('modalDesc');
  const modalCat   = document.getElementById('modalCat');
  const modalMeta  = document.getElementById('modalMeta');
  const modalIcs   = document.getElementById('modalIcs');
  let modalLastFocus = null;
  let currentEventKey = null;

  const openEventModal = (key) => {
    if (!modal || !EVENTS[key]) return;
    const e = EVENTS[key];
    currentEventKey = key;
    modalTitle.textContent = e.title;
    modalDesc.textContent  = e.desc;
    modalCat.textContent   = e.cat;
    modalMeta.innerHTML = e.meta.map(m => `<span class="pill">${escapeHtml(m)}</span>`).join('');
    modalArt.className = 'modal__art modal__art--' + e.art;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    modalLastFocus = document.activeElement;
    lockBody();
    setTimeout(() => modal.querySelector('.modal__close')?.focus(), 50);
  };
  const closeEventModal = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    unlockBody();
    if (modalLastFocus) modalLastFocus.focus();
  };
  if (modal) {
    modal.querySelectorAll('[data-modal-close]').forEach(el => el.addEventListener('click', closeEventModal));
    modal.addEventListener('keydown', (e) => trapFocus(modal.querySelector('.modal__panel'), e));
  }
  document.querySelectorAll('[data-event]').forEach(el => {
    el.addEventListener('click', () => {
      const key = el.getAttribute('data-event');
      if (key) openEventModal(key);
    });
  });

  // Add to Calendar (.ics)
  const pad2 = (n) => String(n).padStart(2, '0');
  const fmtIcsDate = (d) => `${d.getUTCFullYear()}${pad2(d.getUTCMonth()+1)}${pad2(d.getUTCDate())}T${pad2(d.getUTCHours())}${pad2(d.getUTCMinutes())}00Z`;
  const downloadIcs = (key) => {
    const ev = EVENTS[key];
    if (!ev) return;
    const now = new Date();
    let start = new Date(now.getFullYear(), ev.date.month, ev.date.day, ev.date.hour, ev.date.minute, 0);
    if (start < now) start.setFullYear(now.getFullYear() + 1);
    const end = new Date(start.getTime() + (ev.duration || 120) * 60 * 1000);

    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//The Orators' Society//EN",
      "BEGIN:VEVENT",
      "UID:" + Date.now() + "-" + key + "@orators.scaler",
      "DTSTAMP:" + fmtIcsDate(new Date()),
      "DTSTART:"  + fmtIcsDate(start),
      "DTEND:"    + fmtIcsDate(end),
      "SUMMARY:"  + ev.title,
      "DESCRIPTION:" + ev.desc.replace(/\n/g, '\\n'),
      "LOCATION:Scaler School of Technology",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: 'text/calendar' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url; a.download = key + ".ics";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  };
  if (modalIcs) modalIcs.addEventListener('click', () => { if (currentEventKey) downloadIcs(currentEventKey); });

  /* =========================================================
     11. TOOLKIT MODAL
     ========================================================= */
  const tkModal       = document.getElementById('toolkitModal');
  const tkModalTitle  = document.getElementById('tkModalTitle');
  const tkModalTag    = document.getElementById('tkModalTag');
  const tkModalContent= document.getElementById('tkModalContent');
  let tkLastFocus = null;
  const openToolkitModal = (key) => {
    if (!tkModal || !TOOLKIT[key]) return;
    const t = TOOLKIT[key];
    tkModalTitle.textContent = t.title;
    tkModalTag.textContent   = t.tag;
    tkModalContent.innerHTML = t.html;
    tkModal.classList.add('is-open');
    tkModal.setAttribute('aria-hidden', 'false');
    tkLastFocus = document.activeElement;
    lockBody();
    setTimeout(() => tkModal.querySelector('.modal__close')?.focus(), 50);
  };
  const closeToolkitModal = () => {
    if (!tkModal) return;
    tkModal.classList.remove('is-open');
    tkModal.setAttribute('aria-hidden', 'true');
    unlockBody();
    if (tkLastFocus) tkLastFocus.focus();
  };
  if (tkModal) {
    tkModal.querySelectorAll('[data-modal-close]').forEach(el => el.addEventListener('click', closeToolkitModal));
    tkModal.addEventListener('keydown', (e) => trapFocus(tkModal.querySelector('.modal__panel'), e));
  }
  document.querySelectorAll('[data-toolkit]').forEach(el => {
    el.addEventListener('click', () => openToolkitModal(el.getAttribute('data-toolkit')));
  });

  /* =========================================================
     12. GALLERY LIGHTBOX
     ========================================================= */
  const lightbox    = document.getElementById('lightbox');
  const lightboxStg = document.getElementById('lightboxStage');
  const lightboxCap = document.getElementById('lightboxCap');
  const galleryBtns = Array.from(document.querySelectorAll('.galleryGrid .g'));
  let lbIndex = 0;
  let lbLastFocus = null;

  const showLB = (i) => {
    if (!lightbox || !lightboxStg || galleryBtns.length === 0) return;
    lbIndex = (i + galleryBtns.length) % galleryBtns.length;
    const btn = galleryBtns[lbIndex];
    const cap = btn.getAttribute('data-cap') || '';
    const cs = getComputedStyle(btn);
    lightboxStg.style.background = cs.background;
    lightboxStg.style.backgroundSize = cs.backgroundSize;
    if (lightboxCap) lightboxCap.textContent = cap;
  };
  const openLB = (i) => {
    if (!lightbox) return;
    showLB(i);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    lbLastFocus = document.activeElement;
    lockBody();
    setTimeout(() => lightbox.querySelector('[data-lb-close]')?.focus(), 50);
  };
  const closeLB = () => {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    unlockBody();
    if (lbLastFocus) lbLastFocus.focus();
  };

  galleryBtns.forEach((btn, i) => btn.addEventListener('click', () => openLB(i)));
  if (lightbox) {
    lightbox.querySelectorAll('[data-lb-close]').forEach(el => el.addEventListener('click', closeLB));
    lightbox.querySelector('[data-lb-prev]')?.addEventListener('click', () => showLB(lbIndex - 1));
    lightbox.querySelector('[data-lb-next]')?.addEventListener('click', () => showLB(lbIndex + 1));
    lightbox.addEventListener('keydown', (e) => trapFocus(lightbox, e));
  }

  /* =========================================================
     13. GLOBAL KEYBOARD
     ========================================================= */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal?.classList.contains('is-open'))    closeEventModal();
      if (tkModal?.classList.contains('is-open'))  closeToolkitModal();
      if (lightbox?.classList.contains('is-open')) closeLB();
    }
    if (lightbox?.classList.contains('is-open')) {
      if (e.key === 'ArrowLeft')  showLB(lbIndex - 1);
      if (e.key === 'ArrowRight') showLB(lbIndex + 1);
    }
  });

  /* =========================================================
     14. JOIN FORM (aria-invalid + aria-describedby)
     ========================================================= */
  const form    = document.getElementById('joinForm');
  const success = document.getElementById('joinSuccess');

  const validateField = (input) => {
    const field = input.closest('.field');
    if (!field) return true;
    let valid = true;
    if (input.required && !String(input.value).trim()) valid = false;
    if (input.type === 'email' && input.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) valid = false;
    field.classList.toggle('is-invalid', !valid);
    input.setAttribute('aria-invalid', valid ? 'false' : 'true');
    return valid;
  };

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const inputs = form.querySelectorAll('input, select, textarea');
      let allValid = true;
      inputs.forEach(input => {
        if (input.hasAttribute('required') || input.type === 'email') {
          if (!validateField(input)) allValid = false;
        }
      });
      if (!allValid) {
        const firstInvalid = form.querySelector('.field.is-invalid input, .field.is-invalid select');
        firstInvalid?.focus();
        return;
      }

      const data = Object.fromEntries(new FormData(form).entries());
      try {
        const list = JSON.parse(localStorage.getItem('orators_applications') || '[]');
        list.push({ ...data, ts: Date.now() });
        localStorage.setItem('orators_applications', JSON.stringify(list));
      } catch (err) {}

      console.log('[Orators] Application submitted:', data);
      form.reset();
      if (success) {
        success.hidden = false;
        success.classList.add('is-shown');
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => { success.classList.remove('is-shown'); success.hidden = true; }, 6000);
      }
    });

    form.querySelectorAll('input, select, textarea').forEach(el => {
      el.addEventListener('blur',  () => validateField(el));
      el.addEventListener('input', () => {
        if (el.closest('.field')?.classList.contains('is-invalid')) validateField(el);
      });
      el.addEventListener('change', () => validateField(el));
    });
  }

  /* =========================================================
     15. HERO PARALLAX + FEATURED CARD TILT
     ========================================================= */
  const sLeft  = document.querySelector('.hero__silhouette--left');
  const sRight = document.querySelector('.hero__silhouette--right');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (sLeft && sRight && !reduceMotion) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 600);
        sLeft.style.transform  = `translateY(${y * 0.12}px)`;
        sRight.style.transform = `translateY(${y * 0.12}px)`;
        ticking = false;
      });
    }, { passive: true });
  }

  // Featured card tilt
  const featured = document.getElementById('featuredCard');
  if (featured && !reduceMotion && window.matchMedia('(hover: hover)').matches) {
    featured.addEventListener('mousemove', (e) => {
      const r = featured.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top)  / r.height;
      const ry = (px - 0.5) * 6;
      const rx = (0.5 - py) * 4;
      featured.style.setProperty('--rx', rx + 'deg');
      featured.style.setProperty('--ry', ry + 'deg');
      featured.classList.add('is-tilting');
    });
    featured.addEventListener('mouseleave', () => {
      featured.style.setProperty('--rx', '0deg');
      featured.style.setProperty('--ry', '0deg');
      featured.classList.remove('is-tilting');
    });
  }
})();
