import React, { useState } from 'react';
import { 
  Video, 
  Palette, 
  Sparkles, 
  Camera, 
  Image, 
  Clapperboard, 
  Layers, 
  Tv, 
  ArrowUpRight,
  Search,
  Check
} from 'lucide-react';
import { CATEGORIES } from '../data/mockData';

const iconMap = {
  Video: Video,
  Palette: Palette,
  Sparkles: Sparkles,
  Camera: Camera,
  Image: Image,
  Clapperboard: Clapperboard,
  Layers: Layers,
  Tv: Tv,
};

export default function Categories({ onSelectCategory }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');

  const allTags = ['All', 'Video Editing', 'Design', 'Animation', '3D', 'Photography'];

  const filteredCategories = CATEGORIES.filter(cat => {
    const matchesSearch = cat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          cat.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          cat.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    if (selectedTag === 'All') return matchesSearch;
    if (selectedTag === 'Video Editing') return matchesSearch && (cat.id === 'video-editing' || cat.id === 'motion-graphics');
    if (selectedTag === 'Design') return matchesSearch && (cat.id === 'graphic-design' || cat.id === 'poster-designers');
    if (selectedTag === 'Animation') return matchesSearch && (cat.id === 'animation' || cat.id === 'motion-graphics');
    if (selectedTag === 'Photography') return matchesSearch && (cat.id === 'photography' || cat.id === 'cinematography');
    return matchesSearch;
  });

  return (
    <section id="categories" className="py-24 relative overflow-hidden bg-[#090D16]">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-semibold uppercase tracking-wider mb-3 border border-purple-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              Creative Specialties
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
              Explore Creative Categories
            </h2>
            <p className="text-slate-400 mt-2 text-base max-w-xl">
              From viral video edits to high-art poster key visuals, find specialized young creative talent tailored for your project needs.
            </p>
          </div>

          {/* Search & Quick Filter */}
          <div className="w-full md:w-auto flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search editor, animator..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white/[0.05] border border-white/10 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-purple-500/60 focus:bg-white/[0.08] transition-all"
              />
            </div>
          </div>
        </div>

        {/* Tag Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                selectedTag === tag
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/30'
                  : 'bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] hover:text-white border border-white/5'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCategories.map((category) => {
            const IconComponent = iconMap[category.iconName] || Video;

            return (
              <div
                key={category.id}
                onClick={() => onSelectCategory(category)}
                className="group relative rounded-2xl bg-white/[0.03] border border-white/10 p-6 backdrop-blur-xl hover:bg-white/[0.07] hover:border-purple-500/40 transition-all duration-300 cursor-pointer flex flex-col justify-between hover:-translate-y-1.5 shadow-xl hover:shadow-purple-950/30"
              >
                {/* Top Row: Icon + Badge */}
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.gradient} border border-white/10 flex items-center justify-center ${category.accentColor} group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10 group-hover:border-purple-500/30 transition-colors">
                      {category.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold font-display text-white group-hover:text-purple-300 transition-colors flex items-center justify-between">
                    {category.title}
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-purple-400" />
                  </h3>
                  <p className="text-sm text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                    {category.description}
                  </p>
                </div>

                {/* Bottom Row: Tags + Talent Count */}
                <div className="mt-6 pt-4 border-t border-white/[0.06]">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {category.tags.slice(0, 3).map((tag, idx) => (
                      <span key={idx} className="text-[10px] bg-white/[0.04] text-slate-300 px-2 py-0.5 rounded-md border border-white/[0.05]">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-xs font-semibold text-purple-400">
                    <span>{category.count}</span>
                    <span className="text-slate-500 text-[11px] group-hover:text-slate-300 transition-colors">View Gigs &rarr;</span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {filteredCategories.length === 0 && (
          <div className="text-center py-12 text-slate-400">
            No categories matching "{searchQuery}". Try searching for video, animation, or poster.
          </div>
        )}

      </div>
    </section>
  );
}
