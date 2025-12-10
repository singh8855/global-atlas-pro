import React, { useState } from 'react';
import { Search, Globe, MapPin, Users, Coins, Languages, Info, TrendingUp, Phone, Wifi } from 'lucide-react';
import { fetchCountryDetails, suggestCountries } from '../services/geminiService';
import { CountryData } from '../types';
import AdUnit from './AdUnit';

const CountryExplorer: React.FC = () => {
  const [query, setQuery] = useState('');
  const [data, setData] = useState<CountryData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setData(null);

    try {
      const result = await fetchCountryDetails(query);
      setData(result);
    } catch (err) {
      setError("Failed to fetch country data. Please check the name or your connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleQuickSelect = (country: string) => {
    setQuery(country);
    // Automatically trigger search logic via a mock event or direct call
    setLoading(true);
    setError(null);
    setData(null);
    fetchCountryDetails(country).then(setData).catch(() => setError("Failed")).finally(() => setLoading(false));
  };

  const featuredCountries = ["Japan", "Brazil", "France", "Canada", "Australia", "Egypt"];

  return (
    <div className="h-full overflow-y-auto p-6 md:p-8 bg-gray-900 text-gray-100">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
            <Globe className="w-10 h-10 text-blue-500" />
            Global Explorer
          </h1>
          <p className="text-gray-400 text-lg">AI-Powered encyclopedia for every nation on Earth.</p>
        </header>

        {/* Search Section */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-xl mb-8 border border-gray-700">
          <form onSubmit={handleSearch} className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter a country name (e.g., 'Switzerland')..."
                className="w-full bg-gray-900 border border-gray-700 text-white rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder-gray-500"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition-colors disabled:opacity-50"
            >
              {loading ? 'Exploring...' : 'Explore'}
            </button>
          </form>
          
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-sm text-gray-500 py-1">Popular:</span>
            {featuredCountries.map(c => (
              <button
                key={c}
                onClick={() => handleQuickSelect(c)}
                className="text-sm bg-gray-700 hover:bg-gray-600 text-gray-300 px-3 py-1 rounded-full transition-colors"
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Loading / Error States */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-gray-400 animate-pulse">Consulting the global archives...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-6 rounded-xl text-center">
            {error}
          </div>
        )}

        {/* Content Display */}
        {data && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Main Info */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Hero Card */}
              <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-lg border border-gray-700 relative">
                <div className="h-48 w-full bg-gradient-to-r from-blue-900 to-indigo-900 relative">
                   {/* Placeholder for dynamic country image if we had a valid source, using gradient/pattern for now */}
                   <img 
                      src={`https://picsum.photos/seed/${data.name}/800/400`} 
                      alt={data.name}
                      className="w-full h-full object-cover opacity-60 mix-blend-overlay"
                   />
                   <div className="absolute bottom-0 left-0 p-6 bg-gradient-to-t from-gray-900 to-transparent w-full">
                     <h2 className="text-5xl font-bold text-white mb-1">{data.name}</h2>
                     <div className="flex items-center gap-2 text-blue-200">
                       <MapPin className="w-4 h-4" />
                       <span className="text-lg">{data.region}</span>
                     </div>
                   </div>
                </div>
                
                <div className="p-6">
                  <p className="text-gray-300 text-lg leading-relaxed mb-6 italic border-l-4 border-blue-500 pl-4">
                    {data.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <InfoCard icon={<Users className="text-purple-400"/>} label="Population" value={data.population} />
                     <InfoCard icon={<MapPin className="text-red-400"/>} label="Capital" value={data.capital} />
                     <InfoCard icon={<Coins className="text-yellow-400"/>} label="Currency" value={data.currency} />
                     <InfoCard icon={<Languages className="text-green-400"/>} label="Language" value={data.officialLanguage} />
                     <InfoCard icon={<TrendingUp className="text-emerald-400"/>} label="GDP" value={data.gdp} />
                     <InfoCard icon={<Wifi className="text-cyan-400"/>} label="Domain" value={data.internetDomain} />
                  </div>
                </div>
              </div>

              {/* Exports & Facts Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                       <TrendingUp className="w-5 h-5 text-emerald-500" /> Major Exports
                    </h3>
                    <ul className="space-y-2">
                      {data.majorExports.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-gray-300">
                           <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                           {item}
                        </li>
                      ))}
                    </ul>
                 </div>

                 <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                       <Info className="w-5 h-5 text-blue-500" /> Did You Know?
                    </h3>
                    <ul className="space-y-3">
                      {data.funFacts.map((fact, idx) => (
                        <li key={idx} className="text-sm text-gray-300 bg-gray-700/50 p-3 rounded-lg border border-gray-600">
                           "{fact}"
                        </li>
                      ))}
                    </ul>
                 </div>
              </div>

              {/* Inline Ad */}
              <AdUnit size="banner" className="w-full" />
            </div>

            {/* Right Column: Sidebar & Ads */}
            <div className="flex flex-col gap-6">
               <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700">
                 <h3 className="text-lg font-bold mb-4 text-gray-200">Quick Stats</h3>
                 <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-gray-700 pb-2">
                       <span className="text-gray-400 text-sm">Calling Code</span>
                       <span className="text-white font-mono">{data.callingCode}</span>
                    </div>
                    {/* Placeholder for more generated micro-stats */}
                 </div>
               </div>

               <AdUnit size="square" className="mx-auto" />
               <AdUnit size="sidebar" className="hidden lg:flex" />
            </div>
          </div>
        )}
        
        {!data && !loading && (
           <div className="mt-12 text-center text-gray-600">
             <Globe className="w-24 h-24 mx-auto mb-4 opacity-20" />
             <p className="text-xl">Select a country to view its full dossier.</p>
           </div>
        )}
      </div>
    </div>
  );
};

const InfoCard: React.FC<{ icon: React.ReactNode, label: string, value: string }> = ({ icon, label, value }) => (
  <div className="bg-gray-900/50 p-4 rounded-xl flex items-center gap-4 hover:bg-gray-700/50 transition-colors">
     <div className="p-2 bg-gray-800 rounded-lg">{icon}</div>
     <div>
        <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">{label}</p>
        <p className="text-white font-medium">{value}</p>
     </div>
  </div>
);

export default CountryExplorer;