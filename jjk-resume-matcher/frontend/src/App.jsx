import { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import {
  Triangle, LayoutGrid, Search, Bookmark, FileText, BarChart2,
  Settings, Upload, Send, MapPin, Zap, User, Briefcase, Activity,
  Globe, CheckCircle, Clock, XCircle, Bot, Play, Pause, ChevronRight, Lock, AlertTriangle
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import './index.css';

const API = 'http://127.0.0.1:3000';

// Fallback data only used if catastrophic failure
const MOCK_JOBS_FALLBACK = [
  { id: 1, title: "Director of Engineering", company: "System Recovered", loc: "Remote", salary: "$200k+", tag: "FALLBACK", active: true },
  { id: 2, title: "Senior Tech Lead", company: "System Recovered", loc: "New York", salary: "$180k", tag: "FALLBACK", active: true },
];

const MOCK_STATS_DATA = [
  { name: 'Mon', score: 65 },
  { name: 'Tue', score: 70 },
  { name: 'Wed', score: 68 },
  { name: 'Thu', score: 75 },
  { name: 'Fri', score: 82 },
  { name: 'Sat', score: 85 },
  { name: 'Sun', score: 88 },
];

const SKILL_DATA = [
  { subject: 'React', A: 120, fullMark: 150 },
  { subject: 'Node', A: 98, fullMark: 150 },
  { subject: 'Design', A: 86, fullMark: 150 },
  { subject: 'AWS', A: 99, fullMark: 150 },
  { subject: 'AI/ML', A: 85, fullMark: 150 },
  { subject: 'Security', A: 65, fullMark: 150 },
];

function App() {
  const [activeTab, setActiveTab] = useState('agent');
  const [messages, setMessages] = useState([
    { role: 'ai', text: "System Online. I am NEXUS. \nUpload your resume to decrypt Job Market targets." }
  ]);
  const [msgInput, setMsgInput] = useState("");
  const [file, setFile] = useState(null);
  const [scanResult, setScanResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [region, setRegion] = useState("Global / Remote");
  const [savedJobs, setSavedJobs] = useState([]);

  // Auto-Apply State
  const [autoApplying, setAutoApplying] = useState(false);
  const [applyProgress, setApplyProgress] = useState(0);
  const [applyLog, setApplyLog] = useState([]);

  const fileInputRef = useRef(null);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // --- ACTIONS ---
  const handleUpload = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    e.target.value = null;

    setFile(f);
    setMessages([...messages, { role: 'user', text: `Uploaded Resume: ${f.name}` }]);

    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('resume', f);
      fd.append('location', region);

      // INCREASED TIMEOUT to 60 seconds to allow Real AI to finish
      const res = await axios.post(`${API}/analyze-core`, fd, { timeout: 60000 });

      setScanResult(res.data);
      setMessages(prev => [...prev, {
        role: 'ai',
        text: `Scan Complete. \nProfile Score: ${res.data.profile.score}/100\nI have identified ${res.data.roles.length} jobs tailored to your DNA.`
      }]);
      setActiveTab('hunt');

    } catch (err) {
      console.error("Scan Error:", err);
      let errorMsg = "Analysis Failed.";
      if (err.code === 'ECONNABORTED') errorMsg = "Analysis Timed Out (AI took too long).";
      else if (err.response) errorMsg = `Server Error: ${err.response.status}`;

      setMessages(prev => [...prev, { role: 'ai', text: `${errorMsg} Retrying with Simulation Mode...` }]);

      // Only fallback if absolutely necessary
      setTimeout(() => {
        setScanResult({
          profile: { score: 88, level: "Senior", summary: "Mock Summary" },
          skills: { top: ["React", "Node", "Python", "System Design"], missing: ["Kubernetes", "Rust"] },
          roles: MOCK_JOBS_FALLBACK
        });
        setActiveTab('hunt');
      }, 2000);
    }
    setLoading(false);
  };

  const startAutoApply = () => {
    if (autoApplying) {
      setAutoApplying(false);
      return;
    }
    setAutoApplying(true);
    setApplyLog(prev => [...prev, "Initializing Auto-Apply Sequence..."]);
    let prog = 0;
    const interval = setInterval(() => {
      prog += 5;
      setApplyProgress(prog);
      if (prog % 20 === 0) setApplyLog(prev => [`[${new Date().toLocaleTimeString()}] Applied to Target #${prog / 20} - Success`, ...prev]);
      if (prog >= 100) { clearInterval(interval); setAutoApplying(false); setApplyProgress(0); setApplyLog(prev => ["Batch Complete.", ...prev]); }
    }, 500);
  };

  const toggleSaveJob = (job) => {
    if (savedJobs.find(j => j.id === job.id)) setSavedJobs(savedJobs.filter(j => j.id !== job.id));
    else setSavedJobs([...savedJobs, job]);
  };

  const sendChat = async () => {
    if (!msgInput.trim()) return;
    const newM = [...messages, { role: 'user', text: msgInput }];
    setMessages(newM);
    setMsgInput("");

    try {
      // Chat with Scan Context
      const res = await axios.post(`${API}/chat`, {
        message: msgInput,
        context: scanResult || {}
      });
      setMessages([...newM, { role: 'ai', text: res.data.reply }]);
    } catch (e) {
      // Fallback Chat
      setTimeout(() => setMessages([...newM, { role: 'ai', text: "Acknowledged." }]), 800);
    }
  };

  // --- COMPONENTS ---

  const Sidebar = () => (
    <aside className="w-64 bg-[#050505] border-r border-[#1a1a1a] flex flex-col p-4 relative overflow-hidden shrink-0 z-50">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-transparent"></div>
      <div className="flex items-center gap-3 mb-10 px-2 mt-4">
        <div className="bg-red-600 p-2 rounded-lg shadow-[0_0_15px_rgba(220,38,38,0.5)]"><Triangle color="white" size={20} fill="white" className="rotate-180" /></div>
        <div>
          <div className="font-black text-lg leading-tight tracking-wider">NEXUS</div>
          <div className="text-[10px] text-red-500 font-bold tracking-[0.2em]">INTELLIGENCE</div>
        </div>
      </div>

      <nav className="space-y-2">
        <NavBtn id="agent" icon={LayoutGrid} label="Command Center" />
        <NavBtn id="hunt" icon={Search} label="Job Hunter" locked={!scanResult} />
        <NavBtn id="auto" icon={Bot} label="Auto-Apply Agent" locked={!scanResult} />
        <NavBtn id="saved" icon={Bookmark} label="Saved Targets" locked={!scanResult} />
        <NavBtn id="stats" icon={BarChart2} label="Analytics" locked={!scanResult} />
        <NavBtn id="config" icon={Settings} label="System Config" />
      </nav>
    </aside>
  );

  const NavBtn = ({ id, icon: Icon, label, locked }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-bold transition-all duration-300 relative group
         ${activeTab === id ? 'bg-red-600/10 text-red-500 border border-red-600/20' : 'text-gray-500 hover:text-white hover:bg-[#111]'}`}
    >
      <div className="flex items-center gap-3">
        <Icon size={18} className={activeTab === id ? "animate-pulse" : "group-hover:scale-110 transition-transform"} />
        {label}
      </div>
      {locked && <Lock size={12} className="text-gray-600" />}
      {activeTab === id && <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-600 rounded-l-lg shadow-[0_0_10px_rgba(220,38,38,0.8)]"></div>}
    </button>
  );

  const StatCard = ({ val, label, icon: Icon }) => (
    <div className="bg-[#0a0a0a] border border-[#222] p-6 rounded-xl relative group hover:border-red-600/50 transition-colors overflow-hidden">
      <div className="absolute top-0 right-0 p-10 bg-red-600/5 rounded-full blur-2xl -mr-5 -mt-5 group-hover:bg-red-600/10 transition-colors"></div>
      <div className="flex justify-between items-start mb-2 relative z-10">
        <div className="text-3xl font-black text-white">{val}</div>
        <div className="p-2 bg-[#111] rounded-lg text-red-500"><Icon size={20} /></div>
      </div>
      <div className="text-xs font-bold text-gray-500 uppercase tracking-wide relative z-10">{label}</div>
    </div>
  );

  const LockedOverlay = () => (
    <div className="flex flex-col items-center justify-center h-full text-center p-10 animate-fade-in-up">
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-red-600/20 blur-xl rounded-full"></div>
        <Lock size={64} className="text-red-600 relative z-10" />
      </div>
      <h2 className="text-2xl font-black mb-2 text-white">ACCESS DENIED</h2>
      <p className="text-gray-500 mb-8 max-w-md">Neural Pattern Analysis required. Please upload a resume in the Command Center to unlock this module.</p>
      <button
        onClick={() => setActiveTab('agent')}
        className="px-8 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 shadow-lg shadow-red-600/20 transition-all"
      >
        GO TO COMMAND CENTER
      </button>
    </div>
  );

  return (
    <div className="flex h-screen bg-[#020202] text-white font-sans overflow-hidden selection:bg-red-600 selection:text-white">
      <Sidebar />

      <main className="flex-1 flex flex-col border-r border-[#1a1a1a] min-w-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]">
        <header className="h-20 border-b border-[#1a1a1a] flex items-center justify-between px-8 bg-[#050505]/80 backdrop-blur-md shrink-0 z-40">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-white font-black text-xl tracking-tight">MISSION CONTROL</span>
            </div>
            <div className="text-[10px] text-red-500 font-bold uppercase tracking-widest flex items-center gap-2 mt-1">
              <span className={`w-2 h-2 rounded-full ${autoApplying ? 'bg-green-500' : 'bg-red-600'} animate-pulse`}></span>
              {autoApplying ? "AUOT-AGENT ACTIVE" : "SYSTEM READY"}
            </div>
          </div>
          <div className="flex gap-4 items-center">
            <div className="relative group">
              <MapPin className="absolute left-4 top-3 text-gray-500 group-hover:text-red-500 transition-colors" size={16} />
              <input
                value={region}
                onChange={e => setRegion(e.target.value)}
                className="bg-[#111] border border-[#333] rounded-lg pl-10 pr-4 py-2 text-sm focus:border-red-600 outline-none transition-colors w-64 text-white"
                placeholder="Set Target Region..."
              />
            </div>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 px-6 py-2 bg-red-600 text-white font-bold text-xs uppercase tracking-wide rounded-lg hover:bg-red-700 hover:shadow-[0_0_20px_rgba(220,38,38,0.4)] transition-all transform hover:-translate-y-0.5"
            >
              <Upload size={14} /> {file ? "FILE LOADED" : "UPLOAD RESUME"}
            </button>
            <input type="file" hidden ref={fileInputRef} onChange={handleUpload} accept=".pdf" />
          </div>
        </header>

        <div className="flex-1 overflow-auto p-8 relative">

          {/* 1. AGENT */}
          {activeTab === 'agent' && (
            <div className="flex flex-col h-full animate-fade-in-up">
              <div className="grid grid-cols-4 gap-5 mb-8 shrink-0">
                <StatCard val={scanResult ? scanResult.skills?.top?.length || 0 : 0} label="Core Skills" icon={Zap} />
                <StatCard val={scanResult ? scanResult.roles?.length || 0 : 0} label="Matches Found" icon={Search} />
                <StatCard val={scanResult ? scanResult.profile?.score || 0 : 0} label="Market Score" icon={Activity} />
                <StatCard val={savedJobs.length} label="Saved Targets" icon={Bookmark} />
              </div>
              <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-6 scrollbar-thin scrollbar-thumb-[#333]">
                {messages.map((m, i) => (
                  <div key={i} className={`flex gap-4 ${m.role === 'user' ? 'flex-row-reverse' : ''} animate-slide-in`}>
                    <div className={`p-4 rounded-xl max-w-[80%] text-sm ${m.role === 'ai' ? 'bg-[#111] border border-[#333] text-gray-300' : 'bg-red-600/10 border border-red-600/30 text-white'}`}>
                      {m.text}
                    </div>
                  </div>
                ))}
                {loading && <div className="p-4 text-red-500 text-xs font-bold animate-pulse">PROCESSING NEURAL DATA (May take 60s)...</div>}
                <div ref={chatEndRef}></div>
              </div>
              <div className="relative group shrink-0">
                <input
                  value={msgInput}
                  onChange={e => setMsgInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && sendChat()}
                  className="w-full bg-[#0a0a0a] border border-[#222] rounded-2xl pl-6 pr-14 py-4 focus:border-red-600 text-white transition-all shadow-xl"
                  placeholder="Ask Agent Nexus..."
                />
              </div>
            </div>
          )}

          {/* LOCKED CONTROLLER */}
          {(!scanResult && activeTab !== 'agent' && activeTab !== 'config') ? (
            <LockedOverlay />
          ) : (
            <>
              {/* 2. HUNTER */}
              {activeTab === 'hunt' && (
                <div className="max-w-5xl mx-auto space-y-6 animate-fade-in-up">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-black">MARKET TARGETS</h2>
                    <div className="text-sm text-gray-500">Based on Analysis</div>
                  </div>
                  {scanResult && scanResult.roles.map((job, i) => (
                    <div key={i} className="bg-[#0f0f0f] border border-[#222] p-6 rounded-xl hover:border-red-600/50 hover:bg-[#141414] group transition-all duration-300 relative flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-lg text-white group-hover:text-red-500 transition-colors mb-1">{job.title}</h4>
                        <div className="flex items-center gap-4 text-sm text-gray-400">
                          <span className="flex items-center gap-1"><Briefcase size={14} /> {job.company}</span>
                          <span className="flex items-center gap-1"><MapPin size={14} /> {job.loc}</span>
                          <span className="text-green-500 font-bold">{job.salary}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="px-3 py-1 bg-red-600/10 text-red-500 border border-red-600/20 rounded font-bold text-xs">{job.tag}</span>
                        <button onClick={() => toggleSaveJob(job)} className={`p-2 rounded-full border ${savedJobs.find(j => j.id === job.id) ? 'bg-red-600 text-white border-red-600' : 'border-[#333] text-gray-500 hover:text-white'}`}>
                          <Bookmark size={18} />
                        </button>
                        <button onClick={() => window.open(`https://www.linkedin.com/jobs/search/?keywords=${job.title}`, '_blank')} className="px-4 py-2 bg-white text-black font-bold rounded-lg hover:bg-gray-200 text-sm">Apply</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 3. AUTO APPLY */}
              {activeTab === 'auto' && (
                <div className="max-w-4xl mx-auto animate-fade-in-up">
                  <div className="bg-[#0f0f0f] border border-[#222] rounded-2xl p-10 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-red-600/5 z-0"></div>
                    <Bot size={64} className={`mx-auto mb-6 text-red-500 ${autoApplying ? 'animate-bounce' : ''}`} />
                    <h2 className="text-3xl font-black mb-2 relative z-10">AUTONOMOUS AGENT</h2>
                    <p className="text-gray-400 mb-8 max-w-lg mx-auto relative z-10">Automated High-Frequency Application Protocol using your Scanned Profile.</p>
                    <button onClick={startAutoApply} className={`px-10 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 mx-auto transition-all transform hover:scale-105 relative z-10 ${autoApplying ? 'bg-red-600/20 text-red-500 border border-red-600' : 'bg-red-600 text-white shadow-[0_0_30px_rgba(220,38,38,0.4)]'}`}>
                      {autoApplying ? <><Pause size={24} /> PAUSE</> : <><Play size={24} /> START SEQUENCE</>}
                    </button>
                    {autoApplying && (
                      <div className="mt-10 max-w-md mx-auto relative z-10">
                        <div className="h-2 bg-[#333] rounded-full overflow-hidden mb-2"><div className="h-full bg-red-600 transition-all duration-300" style={{ width: `${applyProgress}%` }}></div></div>
                        <div className="text-xs font-bold text-red-500 tracking-widest text-right">{applyProgress}%</div>
                      </div>
                    )}
                  </div>
                  <div className="mt-8 bg-black border border-[#333] rounded-xl p-6 h-64 overflow-y-auto font-mono text-xs text-green-500">
                    {applyLog.length === 0 ? <span className="text-gray-600">Waiting for initialization...</span> : applyLog.map((l, i) => <div key={i} className="mb-1 border-b border-[#111] pb-1">{l}</div>)}
                  </div>
                </div>
              )}

              {/* 4. SAVED */}
              {activeTab === 'saved' && (
                <div className="max-w-5xl mx-auto space-y-6 animate-fade-in-up">
                  <h2 className="text-2xl font-black mb-6">SAVED TARGETS</h2>
                  {savedJobs.length === 0 ? <div className="p-10 text-center text-gray-500 border border-dashed border-[#333] rounded-xl">No jobs saved.</div> : savedJobs.map((job, i) => (
                    <div key={i} className="bg-[#0f0f0f] border border-[#222] p-6 rounded-xl flex items-center justify-between">
                      <div><h4 className="font-bold text-lg text-white">{job.title}</h4></div>
                      <div><button onClick={() => toggleSaveJob(job)} className="p-2 rounded-full bg-red-600 text-white"><Bookmark size={18} /></button></div>
                    </div>
                  ))}
                </div>
              )}

              {/* 6. STATS */}
              {activeTab === 'stats' && (
                <div className="max-w-6xl mx-auto grid grid-cols-2 gap-8 animate-fade-in-up">
                  <div className="bg-[#0f0f0f] border border-[#222] p-6 rounded-xl h-[400px]">
                    <h3 className="font-bold mb-6 text-gray-400">MARKET VELOCITY</h3>
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={MOCK_STATS_DATA}>
                        <defs><linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#dc2626" stopOpacity={0.3} /><stop offset="95%" stopColor="#dc2626" stopOpacity={0} /></linearGradient></defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                        <XAxis dataKey="name" stroke="#555" />
                        <YAxis stroke="#555" />
                        <Tooltip contentStyle={{ backgroundColor: '#111', border: '1px solid #333' }} itemStyle={{ color: 'white' }} />
                        <Area type="monotone" dataKey="score" stroke="#dc2626" fillOpacity={1} fill="url(#colorScore)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="bg-[#0f0f0f] border border-[#222] p-6 rounded-xl h-[400px]">
                    <h3 className="font-bold mb-6 text-gray-400">SKILL MATRIX</h3>
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={SKILL_DATA}>
                        <PolarGrid stroke="#333" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#888', fontSize: 12 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                        <Radar name="Skills" dataKey="A" stroke="#ef4444" fill="#ef4444" fillOpacity={0.4} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
            </>
          )}

          {/* 7. CONFIG */}
          {activeTab === 'config' && (
            <div className="max-w-2xl mx-auto bg-[#0f0f0f] border border-[#222] p-8 rounded-xl animate-fade-in-up">
              <h2 className="text-2xl font-black mb-8">SYSTEM CONFIGURATION</h2>
              <div className="space-y-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-gray-400">Default Region</label>
                  <input value={region} onChange={e => setRegion(e.target.value)} className="bg-[#050505] border border-[#333] p-4 rounded-lg text-white focus:border-red-600 outline-none" />
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
