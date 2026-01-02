import React, { useState } from 'react';
import { Dna, User, Upload, Search, Edit2, TrendingUp, Activity, Brain, AlertCircle, Flame, Coffee, Utensils, Eye, Droplet, Heart, Zap, Moon, Sun, Wind, Shield, Target, BarChart3, PieChart, Download, Share2, Bell, Settings, ChevronRight, Star, Award, Calendar, Clock, Filter, ArrowUpRight, ArrowDownRight, Minus, CheckCircle, XCircle, Info, MessageCircle, Sparkles } from 'lucide-react';

const GeneVaultProfile = () => {
  const [activeTab, setActiveTab] = useState('genetic-traits');
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedTrait, setSelectedTrait] = useState<any>(null);
  const [viewMode, setViewMode] = useState('cards');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showComparison, setShowComparison] = useState(false);

  const traits = [
    { id: 1, name: 'Acne Potential', category: 'body', icon: Droplet, level: 'Normal', score: 65, reports: 1, multiplier: 'Normal', trend: 'stable', lastUpdated: '2 days ago', description: 'Your genetic predisposition to acne development' },
    { id: 2, name: 'Alcohol Metabolism', category: 'metabolism', icon: Activity, level: 'Normal', score: 72, reports: 1, multiplier: 'Normal', trend: 'stable', lastUpdated: '2 days ago', description: 'How efficiently your body processes alcohol' },
    { id: 3, name: 'Appetite Control', category: 'metabolism', icon: Utensils, level: 'High', score: 85, reports: 1, multiplier: 'High', trend: 'up', lastUpdated: '2 days ago', description: 'Your genetic tendency for appetite regulation' },
    { id: 4, name: 'Attention Span', category: 'personality', icon: Eye, level: 'Low', score: 45, reports: 1, multiplier: 'Low', trend: 'down', lastUpdated: '2 days ago', description: 'Genetic factors affecting focus and concentration' },
    { id: 5, name: 'Basal Metabolism', category: 'metabolism', icon: Flame, level: 'Normal', score: 68, reports: 1, multiplier: 'Normal', trend: 'stable', lastUpdated: '2 days ago', description: 'Your resting metabolic rate predisposition' },
    { id: 6, name: 'Caffeine Metabolism', category: 'metabolism', icon: Coffee, level: 'High', score: 88, reports: 1, multiplier: 'High', trend: 'up', lastUpdated: '2 days ago', description: 'How quickly you metabolize caffeine' },
    { id: 7, name: 'Calorie Absorption', category: 'metabolism', icon: TrendingUp, level: 'Normal', score: 70, reports: 1, multiplier: 'Normal', trend: 'stable', lastUpdated: '2 days ago', description: 'Efficiency of calorie absorption from food' },
    { id: 8, name: 'Sleep Quality', category: 'body', icon: Moon, level: 'High', score: 82, reports: 1, multiplier: 'High', trend: 'up', lastUpdated: '3 days ago', description: 'Genetic factors affecting sleep patterns' },
    { id: 9, name: 'Stress Response', category: 'personality', icon: Shield, level: 'Normal', score: 75, reports: 1, multiplier: 'Normal', trend: 'stable', lastUpdated: '3 days ago', description: 'Your genetic stress resilience' },
    { id: 10, name: 'Muscle Building', category: 'body', icon: Zap, level: 'High', score: 90, reports: 1, multiplier: 'High', trend: 'up', lastUpdated: '1 week ago', description: 'Capacity for muscle development' },
  ];

  const stats = {
    totalTraits: traits.length,
    reportsUploaded: 1,
    lastUpdate: '2 days ago',
    completion: 75,
    normalTraits: traits.filter(t => t.level === 'Normal').length,
    highTraits: traits.filter(t => t.level === 'High').length,
    lowTraits: traits.filter(t => t.level === 'Low').length,
  };

  const filteredTraits = activeFilter === 'all' 
    ? traits 
    : traits.filter(t => t.category === activeFilter.toLowerCase());

  const getLevelColor = (level: string) => {
    if (level === 'High') return 'text-amber-600 bg-amber-50 border-amber-200';
    if (level === 'Low') return 'text-rose-600 bg-rose-50 border-rose-200';
    return 'text-emerald-600 bg-emerald-50 border-emerald-200';
  };

  const getTrendIcon = (trend: string) => {
    if (trend === 'up') return <ArrowUpRight className="w-4 h-4 text-emerald-500" />;
    if (trend === 'down') return <ArrowDownRight className="w-4 h-4 text-rose-500" />;
    return <Minus className="w-4 h-4 text-slate-400" />;
  };

  const recommendations = {
    products: [
      { name: 'MetaBoost Pro', category: 'Supplement', price: '$49.99', rating: 4.5, match: 92 },
      { name: 'GeneticFit Plan', category: 'Program', price: '$29.99/mo', rating: 4.8, match: 88 },
      { name: 'DNA Nutrition Guide', category: 'eBook', price: '$19.99', rating: 4.3, match: 85 },
    ],
    services: [
      { name: 'Genetic Counseling', category: 'Consultation', price: '$149', rating: 4.9, match: 95 },
      { name: 'Personalized Meal Plan', category: 'Nutrition', price: '$79/mo', rating: 4.7, match: 90 },
      { name: 'DNA Fitness Training', category: 'Fitness', price: '$99/mo', rating: 4.6, match: 87 },
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-cyan-50">
      {/* Enhanced Header */}
      <header className="bg-white/90 backdrop-blur-xl border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg">
                <Dna className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                  Gene Vault
                  <Award className="w-5 h-5 text-amber-500" />
                </h1>
                <p className="text-xs text-slate-500">Bio Profile Dashboard • Premium Member</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button className="p-2 hover:bg-slate-100 rounded-lg transition relative">
                <Bell className="w-5 h-5 text-slate-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              
              <button 
                onClick={() => setShowComparison(!showComparison)}
                className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition flex items-center space-x-2"
              >
                <BarChart3 className="w-4 h-4" />
                <span className="text-sm font-medium">Compare</span>
              </button>
              
              <button className="px-4 py-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-lg hover:from-teal-600 hover:to-cyan-600 transition flex items-center space-x-2 shadow-lg">
                <Upload className="w-4 h-4" />
                <span className="text-sm font-medium">Upload DNA Report</span>
              </button>
              
              <button className="p-2 hover:bg-slate-100 rounded-lg transition">
                <Settings className="w-5 h-5 text-slate-600" />
              </button>
              
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg cursor-pointer hover:scale-105 transition">
                HC
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-[1600px] mx-auto px-6 py-6">
        {/* Quick Stats Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 shadow-lg border border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-teal-600" />
              </div>
              <span className="text-xs text-emerald-600 font-semibold">+12%</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">{stats.totalTraits}</p>
            <p className="text-xs text-slate-500">Total Traits</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-lg border border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
              </div>
              <span className="text-xs text-emerald-600 font-semibold">{stats.normalTraits}</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">Normal</p>
            <p className="text-xs text-slate-500">Healthy Range</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-lg border border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-amber-600" />
              </div>
              <span className="text-xs text-amber-600 font-semibold">{stats.highTraits}</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">Enhanced</p>
            <p className="text-xs text-slate-500">Above Average</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-lg border border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-rose-100 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-rose-600" />
              </div>
              <span className="text-xs text-rose-600 font-semibold">{stats.lowTraits}</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">Watch</p>
            <p className="text-xs text-slate-500">Needs Attention</p>
          </div>

          <div className="bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl p-4 shadow-lg text-white">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <PieChart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xs font-semibold">{stats.completion}%</span>
            </div>
            <p className="text-2xl font-bold">Complete</p>
            <p className="text-xs opacity-90">Profile Analysis</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex space-x-2">
            <button
              onClick={() => setActiveTab('genetic-traits')}
              className={`px-6 py-3 rounded-xl font-medium transition ${
                activeTab === 'genetic-traits'
                  ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-lg'
                  : 'bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              Genetic Traits
            </button>
            <button
              onClick={() => setActiveTab('dna-story')}
              className={`px-6 py-3 rounded-xl font-medium transition ${
                activeTab === 'dna-story'
                  ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-lg'
                  : 'bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              Your DNA Story
            </button>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setViewMode('cards')}
              className={`px-4 py-2 rounded-lg transition ${
                viewMode === 'cards' ? 'bg-teal-100 text-teal-700' : 'bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`px-4 py-2 rounded-lg transition ${
                viewMode === 'table' ? 'bg-teal-100 text-teal-700' : 'bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Filter className="w-4 h-4" />
            </button>
            <button className="px-4 py-2 bg-white rounded-lg hover:bg-slate-50 transition flex items-center space-x-2">
              <Download className="w-4 h-4 text-slate-600" />
              <span className="text-sm font-medium text-slate-600">Export</span>
            </button>
            <button className="px-4 py-2 bg-white rounded-lg hover:bg-slate-50 transition flex items-center space-x-2">
              <Share2 className="w-4 h-4 text-slate-600" />
              <span className="text-sm font-medium text-slate-600">Share</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - 3D Visualization & Analytics */}
          <div className="lg:col-span-1 space-y-4">
            {/* 3D Body Map */}
            <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl p-6 sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-slate-800">Body Map</h3>
                <button className="text-teal-600 text-xs font-medium hover:underline">3D View</button>
              </div>
              
              <div className="relative aspect-[3/4] bg-gradient-to-br from-teal-50 via-cyan-50 to-emerald-50 rounded-xl overflow-hidden mb-4">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="w-32 h-32 bg-gradient-to-br from-teal-400/30 to-cyan-400/30 rounded-full blur-3xl absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
                    <User className="w-28 h-28 text-teal-600/50 relative z-10" />
                    
                    {/* Interactive Hotspots */}
                    <div className="absolute top-8 left-1/2 w-3 h-3 bg-amber-400 rounded-full animate-ping"></div>
                    <div className="absolute top-16 right-6 w-3 h-3 bg-emerald-400 rounded-full animate-ping"></div>
                    <div className="absolute bottom-20 left-6 w-3 h-3 bg-rose-400 rounded-full animate-ping"></div>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full text-xs font-bold text-slate-700 shadow-lg">
                  {traits.length} Active
                </div>
              </div>

              {/* Quick Distribution */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-600">Analysis Progress</span>
                  <span className="text-xs font-bold text-teal-600">{stats.completion}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full transition-all duration-500" style={{ width: `${stats.completion}%` }}></div>
                </div>
              </div>

              {/* Category Breakdown */}
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg border border-emerald-100">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <span className="text-sm text-slate-700">Normal</span>
                  </div>
                  <span className="text-sm font-bold text-emerald-600">{stats.normalTraits}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-amber-50 rounded-lg border border-amber-100">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                    <span className="text-sm text-slate-700">Enhanced</span>
                  </div>
                  <span className="text-sm font-bold text-amber-600">{stats.highTraits}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-rose-50 rounded-lg border border-rose-100">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-rose-500 rounded-full"></div>
                    <span className="text-sm text-slate-700">Watch</span>
                  </div>
                  <span className="text-sm font-bold text-rose-600">{stats.lowTraits}</span>
                </div>
              </div>

              {/* Last Update */}
              <div className="mt-4 pt-4 border-t border-slate-100">
                <div className="flex items-center space-x-2 text-xs text-slate-500">
                  <Clock className="w-3 h-3" />
                  <span>Last updated {stats.lastUpdate}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content - Traits */}
          <div className="lg:col-span-3 space-y-6">
            {/* Filter & Search Bar */}
            <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl p-6">
              <div className="flex flex-col lg:flex-row gap-4 mb-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search your DNA traits..."
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {['All', 'Body', 'Metabolism', 'Personality', 'Risk'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter.toLowerCase())}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                      activeFilter === filter.toLowerCase()
                        ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-lg'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {filter}
                    <span className="ml-2 text-xs opacity-75">
                      ({filter === 'All' ? traits.length : traits.filter(t => t.category === filter.toLowerCase()).length})
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Traits Display - Cards or Table */}
            {viewMode === 'cards' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredTraits.map((trait) => {
                  const Icon = trait.icon;
                  return (
                    <div
                      key={trait.id}
                      onClick={() => setSelectedTrait(trait)}
                      className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer p-6 border-2 ${
                        selectedTrait?.id === trait.id ? 'border-teal-500 ring-4 ring-teal-100' : 'border-transparent hover:border-teal-200'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${
                            trait.level === 'High' ? 'from-amber-400 to-amber-600' :
                            trait.level === 'Low' ? 'from-rose-400 to-rose-600' :
                            'from-emerald-400 to-emerald-600'
                          } flex items-center justify-center shadow-lg`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h4 className="text-base font-bold text-slate-800">{trait.name}</h4>
                            <p className="text-xs text-slate-500">{trait.category}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {getTrendIcon(trait.trend)}
                          <button className="text-slate-400 hover:text-teal-500 transition">
                            <Edit2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      
                      <p className="text-xs text-slate-600 mb-4">{trait.description}</p>
                      
                      <div className="flex items-center justify-between mb-3">
                        <span className={`px-3 py-1.5 rounded-full text-xs font-bold border ${getLevelColor(trait.level)}`}>
                          {trait.multiplier}
                        </span>
                        <div className="flex items-center space-x-4 text-xs text-slate-500">
                          <span className="flex items-center space-x-1">
                            <Upload className="w-3 h-3" />
                            <span>{trait.reports} report</span>
                          </span>
                          <span>{trait.lastUpdated}</span>
                        </div>
                      </div>
                      
                      {/* Enhanced Progress Bar */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-600 font-medium">Genetic Score</span>
                          <span className="text-slate-800 font-bold">{trait.score}/100</span>
                        </div>
                        <div className="relative h-3 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={`absolute top-0 left-0 h-full rounded-full transition-all duration-700 ${
                              trait.level === 'High' ? 'bg-gradient-to-r from-amber-400 to-amber-600' :
                              trait.level === 'Low' ? 'bg-gradient-to-r from-rose-400 to-rose-600' :
                              'bg-gradient-to-r from-emerald-400 to-emerald-600'
                            }`}
                            style={{ width: `${trait.score}%` }}
                          >
                            <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* Table View */
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="text-left px-6 py-4 text-xs font-bold text-slate-600 uppercase">Trait</th>
                      <th className="text-left px-6 py-4 text-xs font-bold text-slate-600 uppercase">Reports</th>
                      <th className="text-left px-6 py-4 text-xs font-bold text-slate-600 uppercase">Multiplier</th>
                      <th className="text-left px-6 py-4 text-xs font-bold text-slate-600 uppercase">Score</th>
                      <th className="text-left px-6 py-4 text-xs font-bold text-slate-600 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTraits.map((trait, index) => {
                      const Icon = trait.icon;
                      return (
                        <tr 
                          key={trait.id}
                          className={`border-b border-slate-100 hover:bg-teal-50/50 transition cursor-pointer ${
                            index % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'
                          }`}
                          onClick={() => setSelectedTrait(trait)}
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-3">
                              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${
                                trait.level === 'High' ? 'from-amber-400 to-amber-600' :
                                trait.level === 'Low' ? 'from-rose-400 to-rose-600' :
                                'from-emerald-400 to-emerald-600'
                              } flex items-center justify-center`}>
                                <Icon className="w-5 h-5 text-white" />
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-slate-800">{trait.name}</p>
                                <p className="text-xs text-slate-500">{trait.category}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-sm text-slate-700">{trait.reports}</span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getLevelColor(trait.multiplier)}`}>
                              {trait.multiplier}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-3">
                              <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden max-w-[100px]">
                                <div 
                                  className={`h-full rounded-full ${
                                    trait.level === 'High' ? 'bg-amber-500' :
                                    trait.level === 'Low' ? 'bg-rose-500' :
                                    'bg-emerald-500'
                                  }`}
                                  style={{ width: `${trait.score}%` }}
                                ></div>
                              </div>
                              <span className="text-sm font-semibold text-slate-700">{trait.score}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <button className="text-slate-400 hover:text-teal-500 transition">
                              <Edit2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* Detailed Trait View */}
            {selectedTrait && (
              <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-teal-100">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-800 mb-2">{selectedTrait.name}</h3>
                    <p className="text-slate-600">{selectedTrait.description}</p>
                  </div>
                  <button 
                    onClick={() => setSelectedTrait(null)}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    <XCircle className="w-6 h-6" />
                  </button>
                </div>

                {/* Recommendations Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Products */}
                  <div>
                    <h4 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                      <Star className="w-5 h-5 text-amber-500 mr-2" />
                      Recommended Products
                    </h4>
                    <div className="space-y-3">
                      {recommendations.products.map((product, idx) => (
                        <div key={idx} className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-4 border border-slate-200 hover:border-teal-300 transition">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <h5 className="font-semibold text-slate-800 text-sm">{product.name}</h5>
                              <p className="text-xs text-slate-500">{product.category}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-teal-600 text-sm">{product.price}</p>
                              <div className="flex items-center space-x-1 mt-1">
                                <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                                <span className="text-xs text-slate-600">{product.rating}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex-1 bg-white rounded-full h-2 overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-teal-400 to-emerald-500"
                                style={{ width: `${product.match}%` }}
                              ></div>
                            </div>
                            <span className="text-xs font-bold text-teal-600 ml-3">{product.match}% match</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Services */}
                  <div>
                    <h4 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                      <Heart className="w-5 h-5 text-rose-500 mr-2" />
                      Recommended Services
                    </h4>
                    <div className="space-y-3">
                      {recommendations.services.map((service, idx) => (
                        <div key={idx} className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-4 border border-slate-200 hover:border-teal-300 transition">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <h5 className="font-semibold text-slate-800 text-sm">{service.name}</h5>
                              <p className="text-xs text-slate-500">{service.category}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-teal-600 text-sm">{service.price}</p>
                              <div className="flex items-center space-x-1 mt-1">
                                <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                                <span className="text-xs text-slate-600">{service.rating}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex-1 bg-white rounded-full h-2 overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-teal-400 to-emerald-500"
                                style={{ width: `${service.match}%` }}
                              ></div>
                            </div>
                            <span className="text-xs font-bold text-teal-600 ml-3">{service.match}% match</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button className="flex-1 px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-semibold hover:from-teal-600 hover:to-cyan-600 transition shadow-lg">
                    View All Recommendations
                  </button>
                  <button className="px-6 py-3 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition">
                    Learn More
                  </button>
                </div>
              </div>
            )}

            {/* Click Prompt */}
            {!selectedTrait && (
              <div className="bg-gradient-to-br from-teal-50 via-cyan-50 to-emerald-50 rounded-2xl p-12 text-center border-2 border-dashed border-teal-300">
                <div className="w-20 h-20 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Info className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Discover Your Genetic Insights</h3>
                <p className="text-slate-600 max-w-md mx-auto">Click on any trait card to see personalized recommendations, detailed analysis, and actionable insights based on your DNA profile.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Enhanced Chat Widget */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="bg-white rounded-2xl shadow-2xl p-4 mb-3 max-w-xs border border-slate-200">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-full flex items-center justify-center flex-shrink-0">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800 mb-1">I&apos;m Genie</p>
              <p className="text-xs text-slate-600">How can I help you understand your genetic profile today?</p>
            </div>
          </div>
        </div>
        <button className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-full shadow-2xl flex items-center justify-center ml-auto hover:scale-110 transition group">
          <MessageCircle className="w-8 h-8 text-white group-hover:scale-110 transition" />
        </button>
      </div>
    </div>
  );
};

export default GeneVaultProfile;