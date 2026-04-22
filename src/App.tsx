import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  Heart,
  ListMusic, 
  Settings, 
  Plus, 
  Search, 
  RefreshCw,
  ExternalLink,
  ChevronRight,
  Monitor,
  History,
  Headphones,
  Trash2,
  Share2,
  FolderPlus
} from 'lucide-react';

// --- Types ---
interface Track {
  id: string;
  title: string;
  author: string;
  bvId: string;
  duration: string;
  currentProgress: string;
  thumbnail: string;
}

interface Playlist {
  id: string;
  name: string;
  count: number;
}

// --- Mock Data ---
const MOCK_TRACKS: Track[] = [
  {
    id: '1',
    title: '在百万级豪华录音棚试听周杰伦《兰亭序》【Hi-Res】',
    author: 'JLRS-jayfm',
    bvId: 'BV1KE411P76T',
    duration: '4:12',
    currentProgress: '4:11',
    thumbnail: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=150&auto=format&fit=crop'
  },
  {
    id: '2',
    title: '【4K修复】周杰伦 - 七里香 MV (最美不过七里香) HiRes顶级音质 爷青回！',
    author: '唯一—8090',
    bvId: 'BV1NM4Y117FZ',
    duration: '5:03',
    currentProgress: '5:00',
    thumbnail: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=150&auto=format&fit=crop'
  },
  {
    id: '3',
    title: '【4K顶级修复】周杰伦 - 忍者 MV HiRes无损音质封装 爷青回！',
    author: '唯一—8090',
    bvId: 'BV1MM411T72k',
    duration: '2:39',
    currentProgress: '1:42',
    thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=150&auto=format&fit=crop'
  }
];

const MOCK_PLAYLISTS: Playlist[] = [
  { id: 'fav', name: '我喜欢的音乐', count: 3 },
  { id: '123', name: '123', count: 0 }
];

export default function App() {
  const [activeTrack, setActiveTrack] = useState<Track | null>(MOCK_TRACKS[2]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentPlaylist, setCurrentPlaylist] = useState('fav');

  return (
    <div className="h-screen w-full bg-[#F5F7F9] text-slate-900 flex overflow-hidden font-sans selection:bg-pink-100 selection:text-pink-600">
      
      {/* Left Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col p-6 gap-8 overflow-y-auto">
        <header className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-[#fb7299] rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-pink-200">
            B
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight">我的音乐</h1>
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest leading-none mt-1">Audio Collection</p>
          </div>
        </header>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Library Mode</h2>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button className="bg-white border border-slate-200 rounded-lg py-2 text-xs font-bold text-slate-600 hover:border-pink-300 hover:text-pink-500 transition-all">音频模式</button>
            <button className="bg-white border border-slate-200 rounded-lg py-2 text-xs font-bold text-slate-600 hover:border-pink-300 hover:text-pink-500 transition-all">进度映射</button>
          </div>
          <button className="w-full bg-slate-50 text-slate-400 rounded-lg py-2.5 text-xs font-bold flex items-center justify-center gap-2 border border-slate-100 italic">
            本地歌单
          </button>
        </section>

        <section className="flex-1 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Playlists</h2>
            <button className="p-1.5 bg-pink-50 text-[#fb7299] rounded-md hover:bg-pink-100 transition-colors">
              <Plus size={14} />
            </button>
          </div>
          
          <div className="relative group">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-pink-400 transition-colors" />
            <input 
              type="text" 
              placeholder="搜索或新建歌单..." 
              className="w-full bg-slate-50 border-none rounded-xl pl-9 pr-4 py-2.5 text-xs focus:ring-2 focus:ring-pink-100 transition-all placeholder:text-slate-300 outline-none"
            />
          </div>

          <div className="space-y-2">
            {MOCK_PLAYLISTS.map(list => (
              <button 
                key={list.id}
                onClick={() => setCurrentPlaylist(list.id)}
                className={`w-full flex items-center justify-between p-3 rounded-xl transition-all relative group ${
                  currentPlaylist === list.id 
                  ? 'bg-white shadow-[0_4px_12px_rgba(0,0,0,0.05)] text-slate-900 border border-slate-100' 
                  : 'text-slate-500 hover:bg-slate-50 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3 text-left">
                  <div className={`p-2 rounded-lg transition-colors ${currentPlaylist === list.id ? 'bg-pink-50 text-pink-500' : 'bg-slate-100 group-hover:bg-slate-200'}`}>
                    <ListMusic size={16} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold truncate max-w-[120px]">{list.name}</span>
                    <span className="text-[10px] opacity-60 uppercase font-medium tracking-wider">{list.count} Tracks</span>
                  </div>
                </div>
                <ChevronRight size={14} className={`transition-all ${currentPlaylist === list.id ? 'opacity-40 translate-x-0' : 'opacity-0 -translate-x-2'}`} />
              </button>
            ))}
          </div>
        </section>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col bg-slate-50/30 overflow-hidden relative">
        <header className="h-20 px-8 flex items-center justify-between bg-white/50 backdrop-blur-md border-b border-slate-200 sticky top-0 z-10">
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-2 text-slate-400">
                <span className="text-sm font-bold text-slate-900">我喜欢的音乐</span>
                <span className="text-xs opacity-50">/ 3 首曲目</span>
             </div>
          </div>
          <div className="flex items-center gap-3">
             <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors"><RefreshCw size={18} /></button>
             <button className="bg-[#fb7299] text-white px-5 py-2 rounded-xl flex items-center gap-2 text-sm font-bold shadow-lg shadow-pink-100 hover:scale-105 active:scale-95 transition-all">
               <Play size={16} fill="white" /> 全部播放
             </button>
          </div>
        </header>

        <section className="flex-1 overflow-y-auto px-8 py-6">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] w-16">#</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Title / Audio Meta</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] w-32">Progress</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] w-24">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {MOCK_TRACKS.map((track, idx) => (
                  <tr 
                    key={track.id} 
                    onClick={() => setActiveTrack(track)}
                    className="group hover:bg-slate-50/80 transition-all cursor-pointer"
                  >
                    <td className="px-6 py-5">
                       <span className={`text-xs font-black group-hover:hidden ${activeTrack?.id === track.id ? 'text-pink-500' : 'text-slate-300'}`}>{String(idx + 1).padStart(2, '0')}</span>
                       <button className="hidden group-hover:flex text-pink-500"><Play size={14} fill="currentColor" /></button>
                    </td>
                    <td className="px-6 py-5">
                       <div className="flex items-center gap-4">
                          <img src={track.thumbnail} className="w-12 h-12 rounded-lg object-cover shadow-sm bg-slate-200" referrerPolicy="no-referrer" />
                          <div className="flex flex-col gap-0.5">
                             <h3 className={`text-sm font-bold line-clamp-1 group-hover:text-pink-600 transition-colors ${activeTrack?.id === track.id ? 'text-pink-500' : ''}`}>{track.title}</h3>
                             <div className="flex items-center gap-3">
                               <span className="text-xs text-slate-400 font-medium">{track.author}</span>
                               <span className="px-1.5 py-0.5 bg-slate-100 rounded text-[9px] font-bold text-slate-400 uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">
                                 {track.bvId}
                               </span>
                             </div>
                          </div>
                       </div>
                    </td>
                    <td className="px-6 py-5">
                       <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold text-slate-400 w-8">{track.currentProgress}</span>
                          <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
                             <div className="h-full bg-pink-300 rounded-full" style={{ width: `${(parseInt(track.currentProgress.split(':')[0]) * 60 + parseInt(track.currentProgress.split(':')[1])) / (parseInt(track.duration.split(':')[0]) * 60 + parseInt(track.duration.split(':')[1])) * 100}%` }} />
                          </div>
                       </div>
                    </td>
                    <td className="px-6 py-5 relative">
                       <span className="text-xs font-medium text-slate-400 group-hover:hidden">{track.duration}</span>
                       <div className="hidden group-hover:flex items-center gap-2">
                          <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-pink-500 hover:border-pink-100 transition-all shadow-sm"><FolderPlus size={14} /></button>
                          <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-red-500 hover:border-red-100 transition-all shadow-sm"><Trash2 size={14} /></button>
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Footer Player Bar */}
        <footer className="h-24 bg-white/80 backdrop-blur-xl border-t border-slate-200 p-6 flex items-center justify-between gap-8 z-20">
          <div className="w-1/3 flex items-center gap-4">
             <div className="relative group flex-shrink-0">
                <img src={activeTrack?.thumbnail} className="w-14 h-14 rounded-xl shadow-lg shadow-pink-100 object-cover" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 rounded-xl flex items-center justify-center transition-opacity cursor-pointer">
                   <ExternalLink size={16} className="text-white" />
                </div>
             </div>
             <div className="flex flex-col gap-1 overflow-hidden min-w-0">
                <h4 className="text-sm font-black truncate tracking-tight">{activeTrack?.title}</h4>
                <div className="flex items-center gap-2">
                   <span className="text-xs text-slate-400 font-bold truncate">{activeTrack?.author}</span>
                   <span className="flex-shrink-0 text-[10px] text-pink-400 bg-pink-50 px-1.5 py-0.5 rounded font-black tracking-tight uppercase whitespace-nowrap">{activeTrack?.bvId}</span>
                </div>
             </div>
             <button className="text-slate-300 hover:text-pink-500 transition-colors ml-2 flex-shrink-0"><Heart size={18} /></button>
          </div>

          <div className="flex-1 flex flex-col items-center gap-2 max-w-xl">
             <div className="flex items-center gap-8">
                <button className="text-slate-400 hover:text-slate-900 transition-colors"><SkipBack size={20} fill="currentColor" /></button>
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-xl shadow-slate-200"
                >
                  {isPlaying ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" className="ml-1" />}
                </button>
                <button className="text-slate-400 hover:text-slate-900 transition-colors"><SkipForward size={20} fill="currentColor" /></button>
             </div>
             <div className="w-full flex items-center gap-3">
                <span className="text-[10px] font-black text-slate-400 tabular-nums">1:42</span>
                <div className="flex-1 h-1.5 bg-slate-100 rounded-full relative group cursor-pointer">
                   <div className="absolute top-0 left-0 h-full w-[60%] bg-gradient-to-r from-pink-400 to-[#fb7299] rounded-full shadow-[0_0_8px_rgba(251,114,153,0.3)]" />
                   <div className="absolute left-[60%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-[#fb7299] rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <span className="text-[10px] font-black text-slate-400 tabular-nums">2:39</span>
             </div>
          </div>

          <div className="w-1/3 flex items-center justify-end gap-6 text-slate-400">
             <div className="flex items-center gap-2">
                <Monitor size={16} />
                <span className="text-[10px] uppercase font-black tracking-widest leading-none">Main Screen</span>
             </div>
             <div className="h-8 w-px bg-slate-200" />
             <div className="flex items-center gap-2">
                <RefreshCw size={16} />
                <button className="bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-widest hover:bg-slate-100 transition-colors active:scale-95">列表循环</button>
             </div>
          </div>
        </footer>
      </main>

      {/* Right Settings Panel */}
      <aside className="w-80 bg-white border-l border-slate-200 p-8 overflow-y-auto hidden lg:flex flex-col gap-8">
        <header className="flex items-center justify-between mb-2">
          <h2 className="font-black text-xs uppercase tracking-[0.3em] text-slate-400">Preferences</h2>
          <Settings size={18} className="text-slate-300" />
        </header>

        <div className="space-y-6">
          <div className="space-y-4">
             <div className="flex flex-col gap-1">
                <h3 className="text-sm font-bold">播放设置</h3>
                <p className="text-[10px] text-slate-400 line-height-relaxed">这些设置会保存在本地，并作用于全局</p>
             </div>

             <div className="space-y-3">
                <label className="group flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer border border-transparent hover:border-slate-100">
                  <div className="mt-1">
                    <input type="checkbox" defaultChecked className="rounded text-[#fb7299] focus:ring-[#fb7299]" />
                  </div>
                  <div className="flex flex-col gap-1">
                     <span className="text-xs font-bold leading-none">后台播放页</span>
                     <span className="text-[10px] text-slate-400 leading-tight">切歌时优先复用专用的后台窗口。</span>
                  </div>
                </label>

                <label className="group flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer border border-transparent hover:border-slate-100">
                  <div className="mt-1">
                    <input type="checkbox" className="rounded text-[#fb7299] focus:ring-[#fb7299]" />
                  </div>
                  <div className="flex flex-col gap-1">
                     <span className="text-xs font-bold leading-none">记住续播进度</span>
                     <span className="text-[10px] text-slate-400 leading-tight">自动保存每首曲目的最后位置。</span>
                  </div>
                </label>

                <label className="group flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer border border-transparent hover:border-slate-100">
                  <div className="mt-1">
                    <input type="checkbox" defaultChecked className="rounded text-[#fb7299] focus:ring-[#fb7299]" />
                  </div>
                  <div className="flex flex-col gap-1">
                     <span className="text-xs font-bold leading-none">默认仅音频</span>
                     <span className="text-[10px] text-slate-400 leading-tight">进入播放页后自动隐藏画面，节约资源。</span>
                  </div>
                </label>
             </div>
          </div>

          <div className="h-px bg-slate-100" />

          <div className="space-y-4">
             <div className="flex flex-col gap-1">
                <h3 className="text-sm font-bold">数据同步</h3>
             </div>
             <div className="grid grid-cols-2 gap-3">
                <button className="flex items-center justify-center gap-2 p-3 bg-white border border-slate-200 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:border-pink-200 hover:text-pink-500 transition-all shadow-sm">
                   <Share2 size={14} /> 导出歌单
                </button>
                <button className="flex items-center justify-center gap-2 p-3 bg-white border border-slate-200 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:border-pink-200 hover:text-pink-500 transition-all shadow-sm">
                   <FolderPlus size={14} /> 导入歌单
                </button>
             </div>
          </div>
        </div>

        <div className="mt-auto pt-8 border-t border-slate-50 flex flex-col gap-4 text-center">
           <div className="flex items-center justify-center gap-2 opacity-30 invert">
              <Headphones size={16} />
              <History size={16} />
           </div>
           <p className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-300">Aura Audio Plugin v1.2.4</p>
        </div>
      </aside>
    </div>
  );
}
