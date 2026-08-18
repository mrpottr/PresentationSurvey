import React, { useState, useEffect } from 'react';
import { Check, Mail, Sparkles, ArrowRight, RotateCcw, ChevronDown } from 'lucide-react';

/* ── Question definitions (exact text from PDF) ────────────── */
const SECTIONS = [
  {
    id: 'about',
    label: 'About You',
    color: '#818cf8',   // indigo
    bg: 'rgba(99,102,241,0.12)',
    questions: [
      {
        id: 'q1', num: 1,
        text: 'What is your age? *',
        type: 'single',
        image: 'q1.png',
        options: ['Under 18', '18-24', '25-34', '35-54', '55-65'],
        colors: ['#6366f1','#8b5cf6','#a855f7','#c084fc','#d946ef'],
      },
      {
        id: 'q2', num: 2,
        text: 'Which category best describes your current role? *',
        type: 'single',
        image: 'q2.png',
        options: [
          'Middle School Student',
          'High School Student',
          'University/College Student',
          'Working Professional (Business or Corporate)',
          'Educator',
        ],
        colors: ['#6366f1','#7c3aed','#9333ea','#a855f7','#c026d3'],
      },
    ],
  },
  {
    id: 'speaking',
    label: 'Speaking Habits',
    color: '#38bdf8',   // cyan
    bg: 'rgba(6,182,212,0.12)',
    questions: [
      {
        id: 'q3', num: 3,
        text: 'How often do you have to speak or present in front of a live audience? *',
        type: 'single',
        image: 'q3.png',
        options: [
          'Rarely (1-2 times a year)',
          'Occasionally (Every few months)',
          'Frequently (Monthly)',
          'Very Frequently (Weekly)',
          'Daily',
        ],
        colors: ['#0ea5e9','#06b6d4','#22d3ee','#67e8f9','#a5f3fc'],
      },
      {
        id: 'q4', num: 4,
        text: 'When speaking in front of a group, which of these vocal habits do you struggle with the MOST? *',
        hint: 'Select all that apply',
        type: 'multi',
        image: 'q4.png',
        options: [
          'Using filler words repeatedly ("um," "uh," "like," "you know")',
          'Speaking too fast',
          'Speaking too slowly',
          'Speaking in a monotone voice (lacking energy or emotion)',
          'Nervousness',
          'Poor pronunciation',
          'Forgetting content',
          'Speaking too quietly/ people have trouble hearing me',
          'Mumbling or stumbling over my words',
        ],
        colors: ['#0ea5e9','#0284c7','#0369a1','#075985','#0c4a6e','#06b6d4','#0891b2','#0e7490','#155e75'],
      },
    ],
  },
  {
    id: 'body',
    label: 'Body Language',
    color: '#34d399',   // emerald
    bg: 'rgba(16,185,129,0.12)',
    questions: [
      {
        id: 'q5', num: 5,
        text: 'Which body language issues do you experience? *',
        hint: 'Select all that apply',
        type: 'multi',
        image: 'q5.png',
        options: [
          'Poor eye contact',
          'Crossing arms',
          'Hands shaking / sweaty hands',
          'Standing too still',
          'Too much movement',
          'Poor posture',
          'Facial expressions',
          'Looking at slides too much',
        ],
        colors: ['#10b981','#059669','#047857','#065f46','#064e3b','#34d399','#6ee7b7','#a7f3d0'],
      },
      {
        id: 'q8', num: 8,
        text: 'What do you naturally tend to do with your hands and body while speaking? *',
        hint: 'Select all that apply',
        type: 'multi',
        image: 'q8.png',
        options: [
          'Fidgeting (playing with a pen, clothes, hair, or a ring)',
          'Keeping my hands stuffed in my pockets or crossed over my chest',
          'Standing completely stiff like a statue',
          'Pacing back and forth nervously',
          'Using awkward or repetitive hand gestures',
        ],
        colors: ['#10b981','#059669','#047857','#065f46','#064e3b'],
      },
      {
        id: 'q9', num: 9,
        text: 'What is your biggest struggle regarding eye contact while speaking? *',
        hint: 'Select all that apply',
        type: 'multi',
        options: [
          'I stare at my notes/screen and rarely look up.',
          'I look at the floor or the back wall to avoid looking at faces.',
          'I only make eye contact with one person (like the teacher or boss).',
          'I scan the room too quickly without actually connecting with anyone.',
          "I don't struggle with eye contact.",
        ],
        colors: ['#34d399','#10b981','#059669','#047857','#065f46'],
      },
    ],
  },
  {
    id: 'notes',
    label: 'Notes & Delivery',
    color: '#fbbf24',   // amber
    bg: 'rgba(245,158,11,0.12)',
    questions: [
      {
        id: 'q6', num: 6,
        text: 'When speaking, how heavily do you rely on written notes or scripts? *',
        hint: 'Select all that apply',
        type: 'multi',
        hasOther: true,
        image: 'q6.png',
        options: [
          'I read almost word-for-word from a script or my slides.',
          'I glance at detailed notes frequently to make sure I don\'t miss anything.',
          'I only use brief bullet points to jog my memory.',
          'I speak entirely from memory with no notes.',
        ],
        colors: ['#f59e0b','#d97706','#b45309','#92400e'],
      },
      {
        id: 'q7', num: 7,
        text: 'Which part of presentations is most difficult? *',
        hint: 'Select all that apply',
        type: 'multi',
        image: 'q7.png',
        options: [
          'Starting presentation',
          'Explaining concepts',
          'Answering questions',
          'Ending presentation',
          'Managing nervousness',
        ],
        colors: ['#fbbf24','#f59e0b','#d97706','#b45309','#92400e'],
      },
    ],
  },
  {
    id: 'anxiety',
    label: 'Anxiety & Preparation',
    color: '#f87171',   // rose
    bg: 'rgba(244,63,94,0.12)',
    questions: [
      {
        id: 'q10', num: 10,
        text: 'How do you physically feel in the 5 minutes right before you have to start speaking? *',
        type: 'single',
        options: [
          'Intense panic (heart racing, sweating, nausea)',
          'Very nervous (butterflies in stomach, shaky hands)',
          'Slightly anxious, but manageable',
        ],
        colors: ['#ef4444','#f97316','#22c55e'],
      },
      {
        id: 'q11', num: 11,
        text: 'How do you currently prepare? *',
        type: 'single',
        image: 'q11.png',
        options: [
          'Practice alone',
          'Practice in front of mirror',
          'Practice with friends',
          'Record myself',
          'Practice with lecturer',
          "Don't practice",
        ],
        colors: ['#f43f5e','#e11d48','#be123c','#9f1239','#881337','#4c0519'],
      },
      {
        id: 'q12', num: 12,
        text: 'Have you ever received feedback about your presentation?  *',
        type: 'single',
        image: 'q12.png',
        options: ['Yes', 'No'],
        colors: ['#10b981','#ef4444'],
      },
    ],
  },
];

const ALL_QUESTIONS = SECTIONS.flatMap(s => s.questions);
const isEmailValid = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

/* ── small helpers ── */
const QuestionNum = ({ num, color }) => (
  <span className="q-num" style={{ background: color + '22', color }}>
    {num}
  </span>
);

/* ── Radio pill group ── */
function RadioGroup({ q, answers, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 mt-1">
      {q.options.map((opt, i) => {
        const active = answers[q.id] === opt;
        const color  = (q.colors || [])[i] || '#6366f1';
        return (
          <label
            key={i}
            className={`radio-pill ${active ? 'active' : ''}`}
            style={active ? { background: color, borderColor: color } : {}}
          >
            <input
              type="radio"
              name={q.id}
              checked={active}
              onChange={() => onChange(q.id, opt)}
              className="sr-only"
            />
            <span className="pill-dot" style={active ? { background: '#fff' } : { background: color, opacity: 0.6 }} />
            {opt}
          </label>
        );
      })}
    </div>
  );
}

/* ── Checkbox chip group ── */
function CheckGroup({ q, answers, otherText, onToggle, onOtherChange }) {
  const sel = answers[q.id] || [];
  return (
    <div className="flex flex-wrap gap-2 mt-1">
      {q.options.map((opt, i) => {
        const active = sel.includes(opt);
        const color  = (q.colors || [])[i] || '#6366f1';
        return (
          <label
            key={i}
            className={`check-chip ${active ? 'active' : ''}`}
            style={active ? { background: color, borderColor: color } : {}}
          >
            <input type="checkbox" checked={active} onChange={() => onToggle(q.id, opt)} className="sr-only" />
            <span className="chip-check" style={active ? { background: 'rgba(255,255,255,0.3)', borderColor: 'transparent' } : {}}>
              {active && <Check className="w-2.5 h-2.5" />}
            </span>
            {opt}
          </label>
        );
      })}
      {q.hasOther && (
        <>
          <label
            className={`check-chip ${sel.includes('Other') ? 'active' : ''}`}
            style={sel.includes('Other') ? { background: '#6366f1', borderColor: '#6366f1' } : {}}
          >
            <input type="checkbox" checked={sel.includes('Other')} onChange={() => onToggle(q.id, 'Other')} className="sr-only" />
            <span className="chip-check" style={sel.includes('Other') ? { background: 'rgba(255,255,255,0.3)', borderColor: 'transparent' } : {}}>
              {sel.includes('Other') && <Check className="w-2.5 h-2.5" />}
            </span>
            Other
          </label>
          {sel.includes('Other') && (
            <input
              type="text"
              placeholder="Please specify…"
              value={otherText[q.id] || ''}
              onChange={e => onOtherChange(q.id, e.target.value)}
              className="form-input mt-1"
              style={{ maxWidth: 320 }}
            />
          )}
        </>
      )}
    </div>
  );
}

/* ── Image display / placeholder ── */
function ImageSlot({ src, alt }) {
  const [err, setErr] = useState(false);
  if (!src) return null;
  if (!err) return (
    <div className="mt-4 overflow-hidden rounded-xl border border-white/[0.07] aspect-video bg-black/20">
      <img src={`/images/${src}`} alt={alt} onError={() => setErr(true)}
        className="w-full h-full object-cover" />
    </div>
  );
  return (
    <div className="img-slot mt-4">
      <svg className="w-6 h-6 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
      <p className="text-xs font-semibold text-slate-500">Developer: place <code className="text-indigo-400 font-mono">{src}</code> in <code className="font-mono text-slate-400">images/</code></p>
    </div>
  );
}

/* ── Question block ── */
function QuestionBlock({ q, sectionColor, answers, otherText, onChange, onToggle, onOtherChange }) {
  return (
    <div
      id={`q-${q.id}`}
      className="glass-sm p-5 md:p-6"
      style={{ borderColor: sectionColor + '20' }}
    >
      {/* label row */}
      <div className="field-label">
        <QuestionNum num={q.num} color={sectionColor} />
        <span style={{ flex: 1 }}>{q.text}</span>
        {q.hint && <span className="hint">{q.hint}</span>}
      </div>

      {/* options */}
      {q.type === 'single'
        ? <RadioGroup q={q} answers={answers} onChange={onChange} />
        : <CheckGroup q={q} answers={answers} otherText={otherText} onToggle={onToggle} onOtherChange={onOtherChange} />
      }

      {/* optional image */}
      <ImageSlot src={q.image} alt={`Question ${q.num} illustration`} />
    </div>
  );
}

/* ── Thank-you screen ── */
function ThanksScreen({ email }) {
  return (
    <div className="max-w-lg mx-auto mt-16 text-center animate-in">
      <div className="glass p-10 space-y-5">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/25 mx-auto mb-2">
          <Check className="w-6 h-6 text-emerald-400" />
        </div>
        <h2 className="text-2xl font-extrabold gradient-text">Submitted Successfully!</h2>
        <p className="text-sm text-slate-400 leading-relaxed">
          Your response has been recorded under <span className="text-indigo-300 font-semibold">{email}</span>.
          Thank you for contributing to this academic research.
        </p>
        <div className="text-xs text-slate-600 border border-white/[0.05] rounded-lg p-3">
          You may close this window or switch to the Research Dashboard.
        </div>
      </div>
    </div>
  );
}

/* ── Main survey form component ────────────────────────────── */
export const questions = [{ id: 'email', type: 'email' }, ...ALL_QUESTIONS];

export default function SurveyForm({ onFormSubmit }) {
  const [answers, setAnswers]       = useState({});
  const [otherText, setOtherText]   = useState({});
  const [completed, setCompleted]   = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [scrollPct, setScrollPct]   = useState(0);
  const [errors, setErrors]         = useState({});

  /* track scroll for top progress bar */
  useEffect(() => {
    const onScroll = () => {
      const el   = document.documentElement;
      const pct  = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
      setScrollPct(Math.min(100, Math.max(0, pct)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const setAnswer   = (id, val)  => setAnswers(p => ({ ...p, [id]: val }));
  const toggleMulti = (id, val)  => setAnswers(p => {
    const cur = p[id] || [];
    return { ...p, [id]: cur.includes(val) ? cur.filter(x => x !== val) : [...cur, val] };
  });
  const setOther    = (id, val)  => setOtherText(p => ({ ...p, [id]: val }));

  const validate = () => {
    const errs = {};
    // email
    if (!isEmailValid(answers.email || '')) errs.email = 'Please enter a valid email.';
    // all questions
    ALL_QUESTIONS.forEach(q => {
      if (q.type === 'single') {
        if (!answers[q.id]) errs[q.id] = 'Please select an option.';
      } else {
        const sel = answers[q.id] || [];
        if (sel.length === 0) errs[q.id] = 'Please select at least one option.';
        if (sel.includes('Other') && !(otherText[q.id] || '').trim())
          errs[q.id] = 'Please specify the "Other" option.';
      }
    });
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!validate()) {
      // scroll to first error
      const firstErr = Object.keys(errors)[0] || 'email';
      document.getElementById(`q-${firstErr}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setCompleted(true);
      if (onFormSubmit) {
        const out = { Email: answers.email };
        ALL_QUESTIONS.forEach(q => {
          let a = answers[q.id];
          if (q.type === 'multi') {
            if (q.hasOther && a?.includes('Other'))
              a = [...(a || []).filter(x => x !== 'Other'), `Other: ${otherText[q.id]}`];
            out[`${q.num}. ${q.text}`] = (a || []).join('; ');
          } else {
            out[`${q.num}. ${q.text}`] = a || '';
          }
        });
        onFormSubmit(out);
      }
    }, 1400);
  };

  const handleReset = () => {
    setAnswers({});
    setOtherText({});
    setErrors({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (completed) return <ThanksScreen email={answers.email} />;

  const emailVal   = answers.email || '';
  const emailClass = emailVal ? (isEmailValid(emailVal) ? 'valid' : 'invalid') : '';

  return (
    <>
      {/* Sticky top progress line */}
      <div className="sticky-progress">
        <div className="sticky-progress-fill" style={{ width: `${scrollPct}%` }} />
      </div>

      <div className="max-w-2xl mx-auto animate-in pt-2 pb-20">

        {/* ── Hero header ── */}
        <div className="text-center mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold tracking-widest uppercase mb-1">
            <Sparkles className="w-3 h-3" /> Academic Research · 2024
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold leading-tight gradient-text">
            Beyond Words
          </h1>
          <p className="text-base text-slate-400 font-medium">
            Investigating Presentation Communication Experiences
          </p>
          <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto">
            This questionnaire is conducted for academic research. All responses are anonymous and confidential. Please answer honestly — it takes ~3 minutes.
          </p>
          <div className="flex items-center justify-center gap-2 text-xs text-slate-600 pt-1">
            <span>12 Questions</span>
            <span>·</span>
            <span>~3 minutes</span>
            <span>·</span>
            <span>Anonymous</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {/* ── Email field ── */}
          <div id="q-email" className="glass p-5 md:p-6 mb-4">
            <div className="field-label">
              <span className="q-num" style={{ background: 'rgba(6,182,212,0.15)', color: '#38bdf8' }}>
                <Mail className="w-3 h-3" />
              </span>
              Your Email Address *
            </div>
            <p className="text-xs text-slate-500 mb-3">Your email links your response. It is stored securely and not shared.</p>
            <div className="relative">
              <input
                id="email-input"
                type="email"
                placeholder="yourname@example.com"
                value={emailVal}
                onChange={e => setAnswer('email', e.target.value)}
                className={`form-input ${emailClass}`}
              />
              {emailVal && isEmailValid(emailVal) && (
                <Check className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-400 pointer-events-none" />
              )}
            </div>
            {errors.email && <p className="text-xs text-rose-400 mt-1.5">{errors.email}</p>}
          </div>

          {/* ── Sections ── */}
          {SECTIONS.map(sec => (
            <div key={sec.id} className="mb-2">
              {/* section bar */}
              <div className="section-bar">
                <span className="section-label text-xs" style={{ background: sec.bg, color: sec.color }}>
                  {sec.label}
                </span>
              </div>

              {/* questions in this section */}
              <div className="space-y-3">
                {sec.questions.map(q => (
                  <div key={q.id}>
                    <QuestionBlock
                      q={q}
                      sectionColor={sec.color}
                      answers={answers}
                      otherText={otherText}
                      onChange={setAnswer}
                      onToggle={toggleMulti}
                      onOtherChange={setOther}
                    />
                    {errors[q.id] && (
                      <p className="text-xs text-rose-400 mt-1 ml-2">{errors[q.id]}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* ── Submit row ── */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 glass p-5">
            <p className="text-xs text-slate-500 text-center sm:text-left">
              All fields marked <span className="text-rose-400 font-bold">*</span> are required.
            </p>
            <div className="flex gap-3">
              <button type="button" onClick={handleReset}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-12 text-sm font-semibold text-slate-400 hover:text-slate-200 bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.08] rounded-xl transition-all">
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
              <button type="submit" disabled={submitting} className="submit-btn">
                {submitting ? 'Saving…' : 'Submit Survey'}
                {!submitting && <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
