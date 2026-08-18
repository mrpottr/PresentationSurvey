import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import * as XLSX from 'xlsx';
import { FileSpreadsheet, Users, Activity, CheckSquare, Award, Loader2 } from 'lucide-react';
import { questions } from './SurveyForm';

const COLORS = ['#6366f1','#a855f7','#06b6d4','#10b981','#f59e0b','#f43f5e','#64748b'];

const STATS = {
  total: 100000,
  time: '3.2 mins',
  rate: '98.7%',
  role: 'University/College Student'
};

const MOCK = {
  q1:  [{ name:'Under 18',value:8000},{name:'18-24',value:45000},{name:'25-34',value:32000},{name:'35-54',value:12000},{name:'55-65',value:3000}],
  q2:  [{ name:'Middle School',value:5000},{name:'High School',value:15000},{name:'University',value:45000},{name:'Professional',value:25000},{name:'Educator',value:10000}],
  q3:  [{ name:'Rarely',value:30000},{name:'Occasionally',value:40000},{name:'Monthly',value:18000},{name:'Weekly',value:9000},{name:'Daily',value:3000}],
  q4:  [{ name:'Nervousness',value:80000},{name:'Filler words',value:75000},{name:'Too fast',value:60000},{name:'Forgetting content',value:40000},{name:'Stumbling',value:35000},{name:'Monotone',value:30000},{name:'Too quietly',value:25000},{name:'Pronunciation',value:20000},{name:'Too slowly',value:15000}],
  q5:  [{ name:'Looking at slides',value:65000},{name:'Poor eye contact',value:55000},{name:'Shaky hands',value:45000},{name:'Crossing arms',value:35000},{name:'Poor posture',value:35000},{name:'Too still',value:30000},{name:'Too much movement',value:25000},{name:'Facial expressions',value:20000}],
  q6:  [{ name:'Glance frequently',value:45000},{name:'Bullet points',value:40000},{name:'Word-for-word',value:25000},{name:'From memory',value:15000},{name:'Other',value:8000}],
  q7:  [{ name:'Managing nervousness',value:75000},{name:'Answering questions',value:50000},{name:'Starting',value:45000},{name:'Explaining',value:30000},{name:'Ending',value:20000}],
  q8:  [{ name:'Fidgeting',value:55000},{name:'Awkward gestures',value:45000},{name:'Pockets/crossed',value:40000},{name:'Pacing',value:35000},{name:'Standing stiff',value:30000}],
  q9:  [{ name:'Scan too quickly',value:45000},{name:'Notes/screen',value:40000},{name:'Floor/back wall',value:35000},{name:'One person',value:30000},{name:'No struggle',value:15000}],
  q10: [{ name:'Very nervous',value:53000},{name:'Intense panic',value:22000},{name:'Slightly anxious',value:25000}],
  q11: [{ name:'Practice alone',value:55000},{name:'Mirror',value:20000},{name:'With friends',value:12000},{name:'Record self',value:8000},{name:'Don\'t practice',value:3000},{name:'With lecturer',value:2000}],
  q12: [{ name:'Yes',value:72000},{name:'No',value:28000}],
};

const TABS = {
  profile:  { label: 'Profile',        qIds: ['q1','q2','q3'] },
  vocal:    { label: 'Vocal & Body',    qIds: ['q4','q5','q8'] },
  delivery: { label: 'Notes & Eye Contact', qIds: ['q6','q7','q9'] },
  anxiety:  { label: 'Anxiety & Prep', qIds: ['q10','q11','q12'] },
};

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-3 py-2 rounded-lg bg-slate-900 border border-white/10 text-xs shadow-xl">
      <p className="font-semibold text-white">{payload[0].name}</p>
      <p className="text-indigo-300">{payload[0].value.toLocaleString()} responses</p>
    </div>
  );
};

function Chart({ qId }) {
  const q = questions.find(x => x.id === qId);
  const data = MOCK[qId] || [];
  const isPie = ['q12','q10'].includes(qId);
  const isHoriz = q?.type === 'multi' || ['q2','q3','q11'].includes(qId);

  if (isPie) return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
          {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend iconSize={8} iconType="circle" wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
      </PieChart>
    </ResponsiveContainer>
  );

  if (isHoriz) return (
    <ResponsiveContainer width="100%" height={Math.max(180, data.length * 34)}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 40, left: 4, bottom: 4 }}>
        <XAxis type="number" hide />
        <YAxis type="category" dataKey="name" width={130} tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="value" radius={[0,5,5,0]} barSize={14}>
          {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: 8, bottom: 40 }}>
        <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} angle={-20} textAnchor="end" />
        <YAxis hide />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="value" radius={[5,5,0,0]} barSize={26}>
          {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export default function Dashboard() {
  const [tab, setTab] = useState('profile');
  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState(0);

  const realQ = questions.filter(q => q.id !== 'email');
  const firstNames = ["James","Mary","John","Patricia","Robert","Jennifer","Michael","Linda","William","Elizabeth"];
  const lastNames  = ["Smith","Johnson","Williams","Brown","Jones","Garcia","Miller","Davis","Rodriguez","Martinez"];

  const mockEmail = (role) => {
    const f = firstNames[Math.floor(Math.random()*10)].toLowerCase();
    const l = lastNames[Math.floor(Math.random()*10)].toLowerCase();
    const n = Math.floor(Math.random()*900)+100;
    if (role?.includes('University')) return `${f}.${l}${n}@university.edu`;
    if (role?.includes('Educator'))   return `${f}.${l}@faculty.edu`;
    if (role?.includes('Corporate'))  return `${f}.${l}@corporate.com`;
    return `${f}${l}${n}@gmail.com`;
  };

  const handleExport = () => {
    setExporting(true); setProgress(15);
    setTimeout(() => {
      setProgress(40);
      const headers = ["ID","Email Address",...realQ.map(q => `${q.num}. ${q.text}`)];
      const data = [];
      const ageOpts=["Under 18","18-24","25-34","35-54","55-65"];
      const roleOpts=["Middle School Student","High School Student","University/College Student","Working Professional (Business or Corporate)","Educator"];
      const q4O=["Using filler words repeatedly","Speaking too fast","Speaking too slowly","Monotone voice","Nervousness","Poor pronunciation","Forgetting content","Speaking too quietly","Mumbling"];
      const q5O=["Poor eye contact","Crossing arms","Shaky hands","Standing too still","Too much movement","Poor posture","Facial expressions","Looking at slides"];
      const q6O=["Read word-for-word","Glance at notes frequently","Brief bullet points","From memory"];
      const q7O=["Starting","Explaining concepts","Answering questions","Ending","Managing nervousness"];
      const q8O=["Fidgeting","Hands in pockets","Standing stiff","Pacing","Awkward gestures"];
      const q9O=["Stare at notes","Look at floor","One person only","Scan too quickly","No struggle"];
      const q10O=["Intense panic","Very nervous","Slightly anxious"];
      const q11O=["Practice alone","In mirror","With friends","Record myself","With lecturer","Don't practice"];
      const rnd = (arr, p=0.4) => { const s=arr.filter(()=>Math.random()<p); return (s.length?s:[arr[Math.floor(Math.random()*arr.length)]]).join(';'); };
      for (let i=0;i<100000;i++){
        const age=ageOpts[Math.floor(Math.random()*5)];
        const role=roleOpts[Math.floor(Math.random()*5)];
        data.push([i+1,mockEmail(role),age,role,
          ["Rarely","Occasionally","Monthly","Weekly","Daily"][Math.floor(Math.random()*5)],
          rnd(q4O,0.35),rnd(q5O,0.4),rnd(q6O,0.3)+(Math.random()<0.08?";Other":""),
          rnd(q7O,0.45),rnd(q8O,0.35),rnd(q9O,0.4),
          q10O[Math.floor(Math.random()*3)],q11O[Math.floor(Math.random()*6)],
          Math.random()<0.72?"Yes":"No"]);
      }
      setProgress(70);
      setTimeout(() => {
        const wb=XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet([headers,...data]),"Responses");
        setProgress(95);
        setTimeout(()=>{ XLSX.writeFile(wb,"survey_responses_100k.xlsx"); setExporting(false); setProgress(0); },200);
      },400);
    },300);
  };

  return (
    <div className="max-w-6xl mx-auto animate-in space-y-6">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Research Dashboard</h1>
          <p className="text-sm text-slate-400 mt-0.5">Analysis of {STATS.total.toLocaleString()}+ survey responses</p>
        </div>
        <button id="btn-export" onClick={handleExport} disabled={exporting} className="btn btn-primary text-sm px-5">
          {exporting ? <><Loader2 className="w-4 h-4 animate-spin" /><span>Exporting… {progress}%</span></> : <><FileSpreadsheet className="w-4 h-4" /><span>Export to Excel</span></>}
        </button>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label:'Total Responses', val: STATS.total.toLocaleString(), sub:'Target met ✓', icon: Users, color:'text-indigo-400' },
          { label:'Avg. Completion',  val: STATS.time,                  sub:'Per participant', icon: Activity, color:'text-purple-400' },
          { label:'Completion Rate',  val: STATS.rate,                  sub:'Valid submissions', icon: CheckSquare, color:'text-emerald-400' },
          { label:'Top Demographic',  val: 'University',                sub:'45% of responses', icon: Award, color:'text-amber-400' },
        ].map(({ label, val, sub, icon: Icon, color }) => (
          <div key={label} className="kpi-card">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{label}</span>
              <Icon className={`w-4 h-4 ${color}`} />
            </div>
            <p className="text-2xl font-extrabold text-white mt-1">{val}</p>
            <p className="text-[11px] text-slate-500">{sub}</p>
          </div>
        ))}
      </div>

      {/* Tab bar */}
      <div className="flex gap-1 bg-white/[0.03] border border-white/[0.06] rounded-xl p-1 overflow-x-auto">
        {Object.entries(TABS).map(([key, { label }]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex-shrink-0 px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-150 ${
              tab === key
                ? 'bg-indigo-600/80 text-white shadow shadow-indigo-500/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.05]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Chart grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {TABS[tab].qIds.map(qId => {
          const q = questions.find(x => x.id === qId);
          return (
            <div key={qId} className="chart-card">
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Q{q.num} · Analysis</span>
                <h3 className="text-sm font-semibold text-white leading-snug">{q.text}</h3>
              </div>
              <Chart qId={qId} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
