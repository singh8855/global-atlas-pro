import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Flag, Clock, Timer, Globe, Bell, X, Plus } from 'lucide-react';
import { Lap } from '../types';
import AdUnit from './AdUnit';

type Tab = 'STOPWATCH' | 'TIMER' | 'WORLD_CLOCK';

const TimeTools: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('STOPWATCH');

  return (
    <div className="flex flex-col h-full bg-gray-900 text-white p-6 overflow-hidden">
      {/* Header with Tabs */}
      <div className="mb-6 flex flex-col md:flex-row items-center justify-between gap-4 shrink-0">
        <h2 className="text-3xl font-bold flex items-center gap-3">
          {activeTab === 'STOPWATCH' && <><Clock className="text-blue-500 w-8 h-8" /> Stopwatch</>}
          {activeTab === 'TIMER' && <><Timer className="text-orange-500 w-8 h-8" /> Timer</>}
          {activeTab === 'WORLD_CLOCK' && <><Globe className="text-purple-500 w-8 h-8" /> World Clock</>}
        </h2>
        
        <div className="flex bg-gray-800 p-1 rounded-xl shadow-lg border border-gray-700">
          <button 
            onClick={() => setActiveTab('STOPWATCH')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${activeTab === 'STOPWATCH' ? 'bg-gray-700 text-white shadow ring-1 ring-gray-600' : 'text-gray-400 hover:text-white'}`}
          >
            <Clock className="w-4 h-4" /> Stopwatch
          </button>
          <button 
            onClick={() => setActiveTab('TIMER')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${activeTab === 'TIMER' ? 'bg-gray-700 text-white shadow ring-1 ring-gray-600' : 'text-gray-400 hover:text-white'}`}
          >
            <Timer className="w-4 h-4" /> Timer
          </button>
          <button 
            onClick={() => setActiveTab('WORLD_CLOCK')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${activeTab === 'WORLD_CLOCK' ? 'bg-gray-700 text-white shadow ring-1 ring-gray-600' : 'text-gray-400 hover:text-white'}`}
          >
            <Globe className="w-4 h-4" /> World Clock
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 w-full max-w-5xl mx-auto overflow-hidden flex flex-col">
        {activeTab === 'STOPWATCH' && <StopwatchView />}
        {activeTab === 'TIMER' && <TimerView />}
        {activeTab === 'WORLD_CLOCK' && <WorldClockView />}
      </div>
    </div>
  );
};

// --- Subcomponents ---

const StopwatchView: React.FC = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<Lap[]>([]);
  
  const intervalRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const previousTimeRef = useRef<number>(0);

  useEffect(() => {
    if (isRunning) {
      startTimeRef.current = Date.now() - previousTimeRef.current;
      intervalRef.current = window.setInterval(() => {
        setTime(Date.now() - startTimeRef.current);
      }, 10);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        previousTimeRef.current = time;
      }
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  const handleStartStop = () => setIsRunning(!isRunning);
  
  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
    previousTimeRef.current = 0;
    setLaps([]);
  };

  const handleLap = () => {
    const newLap: Lap = {
      id: laps.length + 1,
      time: time,
      split: time - (laps.length > 0 ? laps[0].time : 0)
    };
    setLaps([newLap, ...laps]);
  };

  const formatTime = (ms: number) => {
    const date = new Date(ms);
    const minutes = date.getUTCMinutes().toString().padStart(2, '0');
    const seconds = date.getUTCSeconds().toString().padStart(2, '0');
    const centiseconds = Math.floor(date.getUTCMilliseconds() / 10).toString().padStart(2, '0');
    return `${minutes}:${seconds}.${centiseconds}`;
  };

  return (
    <div className="flex flex-col items-center h-full">
      <div className="relative w-full aspect-square max-h-[300px] max-w-[300px] bg-gray-800 rounded-full flex items-center justify-center border-4 border-gray-700 shadow-2xl mb-8 shrink-0">
        <div className={`absolute inset-0 rounded-full border-4 ${isRunning ? 'border-blue-500/30 animate-pulse' : 'border-transparent'}`}></div>
        <span className="text-6xl font-mono font-bold tracking-wider tabular-nums text-blue-100">
          {formatTime(time)}
        </span>
      </div>

      <div className="flex gap-4 mb-8 shrink-0">
        <button
          onClick={handleStartStop}
          className={`flex items-center gap-2 px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 active:scale-95 ${
            isRunning 
              ? 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/30' 
              : 'bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-500/30'
          }`}
        >
          {isRunning ? <><Pause className="w-5 h-5" /> Stop</> : <><Play className="w-5 h-5" /> Start</>}
        </button>
        
        <button
          onClick={handleLap}
          disabled={!isRunning}
          className="flex items-center gap-2 px-6 py-4 bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-full font-bold transition-all"
        >
          <Flag className="w-5 h-5" /> Lap
        </button>

        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-6 py-4 bg-gray-700 hover:bg-gray-600 text-white rounded-full font-bold transition-all"
        >
          <RotateCcw className="w-5 h-5" /> Reset
        </button>
      </div>

      <div className="w-full bg-gray-800 rounded-xl overflow-hidden shadow-inner flex-1 border border-gray-700 flex flex-col min-h-0">
        <div className="overflow-y-auto custom-scrollbar flex-1">
            <table className="w-full text-left border-collapse">
            <thead className="bg-gray-800 text-gray-400 text-sm uppercase sticky top-0 shadow-sm z-10">
                <tr>
                <th className="p-4 font-semibold bg-gray-800">Lap #</th>
                <th className="p-4 font-semibold bg-gray-800">Split</th>
                <th className="p-4 font-semibold text-right bg-gray-800">Total Time</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
                {laps.map((lap) => (
                <tr key={lap.id} className="hover:bg-gray-700/50 transition-colors">
                    <td className="p-4 text-gray-300 font-mono">#{lap.id}</td>
                    <td className="p-4 text-gray-400 font-mono">+ {formatTime(lap.split)}</td>
                    <td className="p-4 text-white font-mono font-bold text-right">{formatTime(lap.time)}</td>
                </tr>
                ))}
            </tbody>
            </table>
            {laps.length === 0 && (
                <div className="p-8 text-center text-gray-500">No laps recorded yet</div>
            )}
        </div>
      </div>
    </div>
  );
};

const TimerView: React.FC = () => {
    const [hours, setHours] = useState(0);
    const [minutes, setMinutes] = useState(5);
    const [seconds, setSeconds] = useState(0);
    const [timeLeft, setTimeLeft] = useState(0); // in ms
    const [initialTime, setInitialTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [isFinished, setIsFinished] = useState(false);

    const intervalRef = useRef<number | null>(null);
    const endTimeRef = useRef<number>(0);

    const startTimer = () => {
        const totalMs = (hours * 3600 + minutes * 60 + seconds) * 1000;
        if (totalMs === 0) return;
        
        // If resuming or starting fresh
        const duration = timeLeft > 0 ? timeLeft : totalMs;
        
        if (timeLeft === 0) {
            setInitialTime(totalMs);
            setTimeLeft(totalMs);
            endTimeRef.current = Date.now() + totalMs;
        } else {
            endTimeRef.current = Date.now() + timeLeft;
        }

        setIsRunning(true);
        setIsFinished(false);
    };

    useEffect(() => {
        if (isRunning) {
            intervalRef.current = window.setInterval(() => {
                const now = Date.now();
                const remaining = Math.max(0, endTimeRef.current - now);
                setTimeLeft(remaining);

                if (remaining <= 0) {
                    setIsRunning(false);
                    setIsFinished(true);
                    if (intervalRef.current) clearInterval(intervalRef.current);
                }
            }, 50);
        }
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [isRunning]);

    const pauseTimer = () => {
        setIsRunning(false);
        // timeLeft state is already holding the current remaining time
    };

    const resetTimer = () => {
        setIsRunning(false);
        setIsFinished(false);
        setTimeLeft(0);
    };

    const formatTimer = (ms: number) => {
        const h = Math.floor(ms / 3600000);
        const m = Math.floor((ms % 3600000) / 60000);
        const s = Math.floor((ms % 60000) / 1000);
        return { h, m, s };
    };

    const { h, m, s } = formatTimer(timeLeft);
    const progress = initialTime > 0 ? (timeLeft / initialTime) * 283 : 283; // 283 is approx circumference of r=45

    const InputGroup = ({ val, setVal, max, label }: any) => (
        <div className="flex flex-col items-center">
            <input 
                type="number" 
                min="0" 
                max={max}
                value={val}
                onChange={(e) => setVal(Math.min(max, Math.max(0, parseInt(e.target.value) || 0)))}
                className="w-24 h-24 bg-gray-800 rounded-2xl text-4xl text-center font-bold text-white border-2 border-gray-700 focus:border-orange-500 focus:outline-none focus:ring-4 focus:ring-orange-500/20 transition-all"
            />
            <span className="mt-2 text-gray-500 uppercase text-xs font-bold tracking-widest">{label}</span>
        </div>
    );

    return (
        <div className="flex flex-col items-center h-full max-w-2xl mx-auto">
            {!isRunning && timeLeft === 0 && !isFinished ? (
                // Input Mode
                <div className="flex-1 flex flex-col items-center justify-center animate-in fade-in zoom-in duration-300">
                    <div className="flex gap-4 mb-12">
                         <InputGroup val={hours} setVal={setHours} max={99} label="Hours" />
                         <span className="text-4xl font-bold text-gray-700 mt-6">:</span>
                         <InputGroup val={minutes} setVal={setMinutes} max={59} label="Minutes" />
                         <span className="text-4xl font-bold text-gray-700 mt-6">:</span>
                         <InputGroup val={seconds} setVal={setSeconds} max={59} label="Seconds" />
                    </div>
                    
                    {/* Presets */}
                    <div className="flex gap-3 mb-10 flex-wrap justify-center">
                        {[1, 5, 10, 30].map(min => (
                            <button 
                                key={min}
                                onClick={() => { setHours(0); setMinutes(min); setSeconds(0); }}
                                className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg text-sm font-semibold transition-colors border border-gray-700"
                            >
                                + {min} min
                            </button>
                        ))}
                    </div>

                    <button
                        onClick={startTimer}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-12 py-5 rounded-full font-bold text-xl shadow-lg shadow-orange-500/30 flex items-center gap-3 transition-transform hover:scale-105 active:scale-95"
                    >
                        <Play className="fill-current" /> Start Timer
                    </button>
                </div>
            ) : (
                // Countdown Mode
                <div className="flex-1 flex flex-col items-center justify-center animate-in fade-in zoom-in duration-300">
                    <div className="relative w-[320px] h-[320px] flex items-center justify-center mb-10">
                         {/* Progress Ring */}
                         <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                             <circle cx="160" cy="160" r="140" stroke="#1f2937" strokeWidth="12" fill="none" />
                             <circle 
                                cx="160" cy="160" r="140" 
                                stroke={isFinished ? "#ef4444" : "#f97316"} 
                                strokeWidth="12" 
                                fill="none" 
                                strokeDasharray={880} // 2 * PI * 140
                                strokeDashoffset={880 - (timeLeft / initialTime) * 880}
                                strokeLinecap="round"
                                className="transition-all duration-75 ease-linear"
                             />
                         </svg>
                         
                         <div className="flex flex-col items-center z-10">
                            {isFinished ? (
                                <Bell className="w-20 h-20 text-red-500 animate-bounce mb-2" />
                            ) : (
                                <span className="text-6xl font-mono font-bold text-white tabular-nums">
                                    {h.toString().padStart(2,'0')}:{m.toString().padStart(2,'0')}:{s.toString().padStart(2,'0')}
                                </span>
                            )}
                            {isFinished && <span className="text-2xl font-bold text-red-500 mt-2">Time's Up!</span>}
                         </div>
                    </div>

                    <div className="flex gap-6">
                        {!isFinished ? (
                             isRunning ? (
                                <button onClick={pauseTimer} className="bg-gray-700 hover:bg-gray-600 p-6 rounded-full transition-colors">
                                    <Pause className="w-8 h-8 text-white" />
                                </button>
                             ) : (
                                <button onClick={startTimer} className="bg-green-500 hover:bg-green-600 p-6 rounded-full shadow-lg shadow-green-500/20 transition-colors">
                                    <Play className="w-8 h-8 text-white pl-1" />
                                </button>
                             )
                        ) : null}
                        
                        <button onClick={resetTimer} className="bg-gray-700 hover:bg-gray-600 p-6 rounded-full transition-colors group">
                            <X className={`w-8 h-8 text-white ${isFinished ? '' : 'group-hover:rotate-90 transition-transform'}`} />
                        </button>
                    </div>
                </div>
            )}
            
            <AdUnit size="banner" className="mt-auto opacity-50 hover:opacity-100 transition-opacity" />
        </div>
    );
};

const WorldClockView: React.FC = () => {
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const cities = [
        { name: 'New York', zone: 'America/New_York' },
        { name: 'London', zone: 'Europe/London' },
        { name: 'Paris', zone: 'Europe/Paris' },
        { name: 'Tokyo', zone: 'Asia/Tokyo' },
        { name: 'Sydney', zone: 'Australia/Sydney' },
        { name: 'Dubai', zone: 'Asia/Dubai' },
    ];

    const formatCityTime = (zone: string) => {
        try {
            return new Intl.DateTimeFormat('en-US', {
                hour: 'numeric',
                minute: 'numeric',
                hour12: true,
                timeZone: zone,
            }).format(currentTime);
        } catch (e) { return '--:--'; }
    };

    const getDayOffset = (zone: string) => {
        try {
            const now = new Date();
            const localString = new Date().toLocaleString('en-US', { timeZone: zone });
            const localDate = new Date(localString);
            
            const diff = localDate.getDate() - now.getDate();
            if (diff === 0) return 'Today';
            if (diff === 1 || diff === -30) return 'Tomorrow';
            if (diff === -1 || diff === 30) return 'Yesterday';
            return 'Today';
        } catch { return ''; }
    };

    return (
        <div className="h-full overflow-y-auto custom-scrollbar pb-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {cities.map(city => {
                    const timeStr = formatCityTime(city.zone);
                    const [time, period] = timeStr.split(' ');
                    const isNight = timeStr.includes('PM') && (parseInt(time) >= 6 && parseInt(time) !== 12) || (timeStr.includes('AM') && parseInt(time) < 6);

                    return (
                        <div key={city.name} className="bg-gray-800 border border-gray-700 p-6 rounded-2xl flex flex-col justify-between hover:border-gray-500 transition-colors group relative overflow-hidden">
                            <div className={`absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity`}>
                                <Globe className="w-24 h-24" />
                            </div>
                            
                            <div>
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xl font-bold text-gray-200">{city.name}</h3>
                                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${getDayOffset(city.zone) === 'Tomorrow' ? 'bg-purple-500/20 text-purple-300' : 'bg-gray-700 text-gray-400'}`}>
                                        {getDayOffset(city.zone)}
                                    </span>
                                </div>
                                <div className="text-sm text-gray-500">{city.zone.split('/')[1].replace('_', ' ')}</div>
                            </div>
                            
                            <div className="mt-6 flex items-baseline gap-2">
                                <span className="text-5xl font-bold text-white tracking-tight">{time}</span>
                                <span className="text-xl text-gray-400 font-medium">{period}</span>
                            </div>
                        </div>
                    );
                })}
                
                {/* Add New Placeholder */}
                <div className="bg-gray-800/50 border-2 border-dashed border-gray-700 p-6 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-gray-800 hover:border-gray-500 transition-all group min-h-[160px]">
                    <div className="w-12 h-12 rounded-full bg-gray-700 group-hover:bg-blue-600 flex items-center justify-center transition-colors mb-3">
                        <Plus className="w-6 h-6 text-gray-400 group-hover:text-white" />
                    </div>
                    <span className="text-gray-500 font-medium group-hover:text-gray-300">Add City</span>
                </div>
            </div>
            
            <div className="mt-8">
                 <AdUnit size="banner" className="w-full bg-gray-800" />
            </div>
        </div>
    );
};

export default TimeTools;