import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Calendar as CalendarIcon, 
  StickyNote, 
  Sparkles, 
  Settings,
  ChevronRight,
  Search,
  Bell,
  Sun,
  Zap,
  Plus,
  Trash2
} from 'lucide-react';

/**
 * HELPER COMPONENTS
 */

const NavItem = ({ icon: Icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 ${
      active 
        ? 'bg-accent text-background font-bold shadow-lg shadow-accent/20' 
        : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
    }`}
  >
    <div className="flex items-center gap-3">
      <Icon size={20} />
      <span className="text-sm">{label}</span>
    </div>
    {active && <ChevronRight size={16} />}
  </button>
);

const TaskItem = ({ text, time, priority, done, onDelete }) => (
  <div className={`flex items-center justify-between p-3 rounded-xl border border-transparent transition ${done ? 'opacity-40 bg-slate-900/50' : 'bg-background/50 border-slate-800/50 hover:border-slate-700'}`}>
    <div className="flex items-center gap-3 flex-1">
      <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${done ? 'bg-accent border-accent' : 'border-slate-600'}`}>
        {done && <CheckSquare size={12} className="text-background" />}
      </div>
      <div>
        <p className={`text-sm font-medium transition-all ${done ? 'line-through text-slate-500' : 'text-slate-200'}`}>{text}</p>
        <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">{priority} Priority</p>
      </div>
    </div>
    <div className="flex items-center gap-3">
      <span className="text-xs text-slate-500 font-medium">{time}</span>
      {onDelete && (
        <button 
          onClick={(e) => { e.stopPropagation(); onDelete(); }} 
          className="text-slate-500 hover:text-red-400 p-1 rounded transition"
        >
          <Trash2 size={14} />
        </button>
      )}
    </div>
  </div>
);

/**
 * MAIN APPLICATION
 */
export default function App() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  
  // State for Dynamic Stats
  const [focusScore, setFocusScore] = useState(88);
  const [temp, setTemp] = useState(24);

 // Tasks State with memory
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('nexus_tasks');
    return saved ? JSON.parse(saved) : [
      { id: 1, text: "Record capstone demo video", time: "2:00 PM", priority: "High", done: false },
      { id: 2, text: "Update project README", time: "4:30 PM", priority: "Medium", done: false },
      { id: 3, text: "Final UI Polish", time: "Done", priority: "Low", done: true },
    ];
  });

  const [typing, setTyping] = useState("");

  // Notes State with memory
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('nexus_notes');
    return saved ? JSON.parse(saved) : [
      { id: 1, title: "Capstone Ideas", content: "AI SaaS dashboard using React and Tailwind. Focus on dynamic data simulation.", date: "May 5" },
      { id: 2, title: "Meeting Notes", content: "Review dashboard UI colors. Change panel background to catppuccin colors.", date: "May 4" }
    ];
  });

  const [newNoteTitle, setNewNoteTitle] = useState("");
  const [newNoteContent, setNewNoteContent] = useState("");

  // Save to memory whenever things change
  useEffect(() => {
    localStorage.setItem('nexus_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('nexus_notes', JSON.stringify(notes));
  }, [notes]);

  // AI Search State
  const [aiResponse, setAiResponse] = useState("");
  const [isAiThinking, setIsAiThinking] = useState(false);

  // Live Stats Update
  useEffect(() => {
    const interval = setInterval(() => {
      setFocusScore(prev => Math.min(100, Math.max(70, prev + (Math.random() > 0.5 ? 1 : -1))));
      setTemp(prev => Math.min(45, Math.max(15, prev + (Math.random() > 0.8 ? 1 : -1))));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Task Functions
  const addTask = (e) => {
    e.preventDefault();
    if (!typing.trim()) return;
    const newTask = {
      id: Date.now(),
      text: typing,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      priority: "Medium",
      done: false
    };
    setTasks([newTask, ...tasks]);
    setTyping("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // Note Functions
  const addNote = (e) => {
    e.preventDefault();
    if (!newNoteTitle.trim() || !newNoteContent.trim()) return;
    const newNote = {
      id: Date.now(),
      title: newNoteTitle,
      content: newNoteContent,
      date: "Today"
    };
    setNotes([newNote, ...notes]);
    setNewNoteTitle("");
    setNewNoteContent("");
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  // AI Search Function
  const handleAiSearch = (e) => {
    if (e.key === 'Enter') {
      const query = e.target.value;
      if (!query) return;
      setIsAiThinking(true);
      setTimeout(() => {
        const responses = [
          "You're on fire! You'll finish your tasks by 5:30 PM at this rate.",
          "I suggest taking a 15-minute break. Your focus score is dipping.",
          "High priority tasks should be your main focus right now.",
          "Everything looks optimized. No schedule conflicts detected."
        ];
        setAiResponse(responses[Math.floor(Math.random() * responses.length)]);
        setIsAiThinking(false);
        e.target.value = ""; 
      }, 1200);
    }
  };

  return (
    <div className="flex h-screen w-full bg-background text-slate-200 overflow-hidden font-sans">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-panel border-r border-slate-800 p-6 flex flex-col shrink-0">
        <div className="flex items-center gap-2 mb-10 px-2">
          <div className="bg-accent p-1.5 rounded-lg">
            <Sparkles size={20} className="text-background" />
          </div>
          <span className="text-xl font-bold text-white italic tracking-tight">Nexus AI</span>
        </div>

        <nav className="flex-1 space-y-2">
          <NavItem icon={LayoutDashboard} label="Dashboard" active={activeTab === 'Dashboard'} onClick={() => setActiveTab('Dashboard')} />
          <NavItem icon={CheckSquare} label="Tasks" active={activeTab === 'Tasks'} onClick={() => setActiveTab('Tasks')} />
          <NavItem icon={CalendarIcon} label="Calendar" active={activeTab === 'Calendar'} onClick={() => setActiveTab('Calendar')} />
          <NavItem icon={StickyNote} label="Notes" active={activeTab === 'Notes'} onClick={() => setActiveTab('Notes')} />
        </nav>

        <div className="pt-6 border-t border-slate-800">
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-800/50 cursor-pointer transition">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-accent to-secondary flex items-center justify-center text-background font-bold">SA</div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium text-white truncate">Sameer Ansari</p>
              <p className="text-xs text-slate-500 truncate">Pro Account</p>
            </div>
            <Settings size={16} className="text-slate-500" />
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 relative overflow-y-auto">
        <div className="p-8 max-w-5xl mx-auto">
          
          <header className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-3xl font-bold text-white">Good afternoon, Sameer</h1>
              <p className="text-slate-400 mt-1">AI Engine processed {tasks.filter(t => t.done).length} updates today.</p>
            </div>
            <div className="flex items-center gap-4">
               <div className="relative hidden md:block">
                  <Search size={16} className="absolute left-3 top-3 text-slate-500" />
                  <input 
                    onKeyDown={handleAiSearch}
                    className="bg-panel border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm w-64 focus:outline-none focus:border-accent" 
                    placeholder={isAiThinking ? "AI is thinking..." : "Ask AI anything..."} 
                  />
               </div>
               <button className="p-2.5 bg-panel border border-slate-800 rounded-xl text-slate-400 hover:text-white relative">
                  <Bell size={20} />
                  <div className="absolute top-2 right-2.5 w-2 h-2 bg-accent rounded-full border-2 border-panel"></div>
               </button>
            </div>
          </header>

          {/* DYNAMIC TAB RENDERING */}
          {activeTab === 'Dashboard' && (
            <>
              {/* AI Banner */}
              <div className="relative group mb-10">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-accent to-secondary rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                <div className="relative bg-panel border border-white/10 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="bg-accent/10 p-3 rounded-2xl hidden sm:block">
                      <Sparkles className="text-accent" size={24} />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-white">Smart Optimization Available</h2>
                      <p className="text-slate-400 text-sm max-w-md mt-1">You have {tasks.filter(t => !t.done).length} active tasks left today. Should I schedule your deep work sessions?</p>
                    </div>
                  </div>
                  <div className="flex gap-3 shrink-0">
                    <button className="px-5 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800">Ignore</button>
                    <button className="px-5 py-2.5 rounded-lg text-sm font-bold bg-accent text-background shadow-lg shadow-accent/20">Schedule Now</button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12 lg:col-span-7 bg-panel border border-slate-800 rounded-2xl p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <CheckSquare size={18} className="text-secondary" /> Focus Tasks
                    </h3>
                  </div>
                  <form onSubmit={addTask} className="mb-6 flex gap-2">
                    <input 
                      type="text" 
                      value={typing}
                      onChange={(e) => setTyping(e.target.value)}
                      placeholder="Ask AI to add a task..." 
                      className="flex-1 bg-background border border-slate-800 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-accent"
                    />
                    <button type="submit" className="bg-accent text-background font-bold px-4 py-2 rounded-xl text-sm hover:opacity-90 transition">Add</button>
                  </form>
                  <div className="space-y-3">
                    {tasks.slice(0, 3).map(task => (
                      <div key={task.id} onClick={() => toggleTask(task.id)} className="cursor-pointer">
                        <TaskItem text={task.text} time={task.time} priority={task.priority} done={task.done} onDelete={() => deleteTask(task.id)} />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
                   <div className="bg-panel border border-slate-800 rounded-2xl p-6 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Weather</p>
                        <h4 className="text-2xl font-bold mt-1 text-white">{temp}°C</h4>
                        <p className="text-sm text-slate-400">Sunny in Delhi</p>
                      </div>
                      <Sun size={40} className="text-yellow-500 animate-spin-slow" />
                   </div>
                   <div className="bg-panel border border-slate-800 rounded-2xl p-6 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Focus Score</p>
                        <h4 className="text-2xl font-bold mt-1 text-white">{focusScore}%</h4>
                        <p className="text-sm text-slate-400 transition-all duration-1000">
                            {focusScore > 85 ? "Optimal State" : "Taking a breather"}
                        </p>
                      </div>
                      <div className="p-3 bg-secondary/10 rounded-2xl">
                        <Zap size={24} className="text-secondary animate-pulse" />
                      </div>
                   </div>
                </div>
              </div>
            </>
          )}

          {/* TASKS VIEW */}
          {activeTab === 'Tasks' && (
            <div className="bg-panel border border-slate-800 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <CheckSquare size={22} className="text-accent" /> Complete Task Manager
              </h2>
              <form onSubmit={addTask} className="mb-6 flex gap-2">
                <input 
                  type="text" 
                  value={typing}
                  onChange={(e) => setTyping(e.target.value)}
                  placeholder="Create a new task..." 
                  className="flex-1 bg-background border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent"
                />
                <button type="submit" className="bg-accent text-background font-bold px-6 py-2.5 rounded-xl text-sm hover:opacity-90 transition">Add</button>
              </form>
              <div className="space-y-3">
                {tasks.map(task => (
                  <div key={task.id} onClick={() => toggleTask(task.id)} className="cursor-pointer">
                    <TaskItem text={task.text} time={task.time} priority={task.priority} done={task.done} onDelete={() => deleteTask(task.id)} />
                  </div>
                ))}
                {tasks.length === 0 && (
                  <p className="text-center text-slate-500 py-12">No tasks yet! Add some above.</p>
                )}
              </div>
            </div>
          )}

          {/* CALENDAR VIEW */}
          {activeTab === 'Calendar' && (
            <div className="bg-panel border border-slate-800 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <CalendarIcon size={22} className="text-secondary" /> Daily Schedule
              </h2>
              <div className="grid grid-cols-7 gap-2 mb-4 text-center">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                  <span key={d} className="text-xs font-bold text-slate-500 uppercase">{d}</span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-2 text-center mb-8">
                {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
                  <div 
                    key={day} 
                    className={`p-3 rounded-xl text-sm font-medium transition cursor-pointer ${
                      day === 5 
                        ? 'bg-accent text-background font-bold shadow-lg shadow-accent/20' 
                        : 'bg-background/50 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {day}
                  </div>
                ))}
              </div>
              <div className="border-t border-slate-800 pt-6">
                <h3 className="text-sm font-bold text-slate-400 mb-4 uppercase tracking-widest">Today's Schedule (May 5)</h3>
                <div className="space-y-3">
                  <div className="p-4 bg-background/50 border border-slate-800 rounded-xl flex justify-between items-center">
                    <div>
                      <p className="text-sm font-bold text-white">Daily Standup meeting</p>
                      <p className="text-xs text-slate-500">Google Meet</p>
                    </div>
                    <span className="text-xs text-secondary font-bold">10:00 AM</span>
                  </div>
                  <div className="p-4 bg-background/50 border border-slate-800 rounded-xl flex justify-between items-center">
                    <div>
                      <p className="text-sm font-bold text-white">Deep Work block (AI auto-scheduled)</p>
                      <p className="text-xs text-slate-500">Do Not Disturb</p>
                    </div>
                    <span className="text-xs text-accent font-bold">2:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* NOTES VIEW */}
          {activeTab === 'Notes' && (
            <div className="space-y-6">
              <div className="bg-panel border border-slate-800 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <StickyNote size={22} className="text-secondary" /> Smart Workspace Notes
                </h2>
                <form onSubmit={addNote} className="space-y-3">
                  <input 
                    type="text" 
                    value={newNoteTitle} 
                    onChange={(e) => setNewNoteTitle(e.target.value)} 
                    placeholder="Note Title" 
                    className="w-full bg-background border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent"
                  />
                  <textarea 
                    value={newNoteContent} 
                    onChange={(e) => setNewNoteContent(e.target.value)} 
                    placeholder="Write down details..." 
                    rows={3} 
                    className="w-full bg-background border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent resize-none"
                  />
                  <button type="submit" className="bg-accent text-background font-bold px-4 py-2 rounded-xl text-sm flex items-center gap-2 hover:opacity-90 ml-auto transition">
                    <Plus size={16} /> Save Note
                  </button>
                </form>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {notes.map(note => (
                  <div key={note.id} className="bg-panel border border-slate-800 p-5 rounded-2xl relative group hover:border-slate-700 transition">
                    <button 
                      onClick={() => deleteNote(note.id)} 
                      className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition"
                    >
                      <Trash2 size={16} />
                    </button>
                    <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">{note.date}</span>
                    <h3 className="font-bold text-white mt-1 mb-2">{note.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{note.content}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </main>

      {/* AI Floating Insight Notification */}
      {aiResponse && (
        <div className="fixed bottom-8 right-8 max-w-xs bg-accent text-background p-4 rounded-2xl shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="flex justify-between items-start mb-1">
            <span className="font-bold text-[10px] uppercase tracking-tighter flex items-center gap-1">
              <Sparkles size={10} /> AI Insight
            </span>
            <button onClick={() => setAiResponse("")} className="text-background font-bold leading-none px-1">×</button>
          </div>
          <p className="text-sm font-bold leading-tight">{aiResponse}</p>
        </div>
      )}

    </div>
  );
}