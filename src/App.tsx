/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Youtube, 
  Target, 
  Users, 
  TrendingUp, 
  Search, 
  MousePointer2, 
  FileText, 
  BarChart3, 
  MessageSquare, 
  DollarSign, 
  Video,
  Loader2,
  ChevronRight,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import Markdown from 'react-markdown';
import { generateYouTubeStrategy } from './services/gemini';
import { cn } from './lib/utils';

type TabType = 'positioning' | 'research' | 'ctr' | 'script' | 'seo' | 'community' | 'monetization' | 'blueprint';

const TABS: { id: TabType; label: string; icon: React.ElementType }[] = [
  { id: 'positioning', label: 'Positioning', icon: Target },
  { id: 'research', label: 'Research', icon: Search },
  { id: 'ctr', label: 'CTR & Titles', icon: MousePointer2 },
  { id: 'script', label: 'Script', icon: FileText },
  { id: 'seo', label: 'SEO', icon: BarChart3 },
  { id: 'community', label: 'Community', icon: MessageSquare },
  { id: 'monetization', label: 'Monetization', icon: DollarSign },
  { id: 'blueprint', label: 'Video Blueprint', icon: Video },
];

export default function App() {
  const [niche, setNiche] = useState('');
  const [audience, setAudience] = useState('');
  const [goals, setGoals] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [strategy, setStrategy] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('positioning');
  const [loadingMessage, setLoadingMessage] = useState('Analyzing your niche...');

  const loadingMessages = [
    'Analyzing your niche...',
    'Researching trending topics...',
    'Optimizing for the algorithm...',
    'Writing viral hooks...',
    'Designing monetization paths...',
    'Building your production blueprint...',
    'Almost ready for takeoff...'
  ];

  useEffect(() => {
    if (isLoading) {
      let i = 0;
      const interval = setInterval(() => {
        setLoadingMessage(loadingMessages[i % loadingMessages.length]);
        i++;
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isLoading]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!niche || !audience || !goals) return;

    setIsLoading(true);
    try {
      const result = await generateYouTubeStrategy(niche, audience, goals);
      setStrategy(result);
    } catch (error) {
      console.error('Generation failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getSectionContent = (tabId: TabType) => {
    if (!strategy) return '';
    
    const keywords: Record<TabType, string[]> = {
      positioning: ['Channel Positioning', 'Content Strategy'],
      research: ['Content Research', 'Video Ideas', '20 high-potential'],
      ctr: ['Click-Through Rate', 'CTR', 'Titles', 'Thumbnail'],
      script: ['Video Scriptwriting', 'Complete Video Script'],
      seo: ['SEO Optimization', 'SEO'],
      community: ['Community Strategy', 'Engagement'],
      monetization: ['Monetization Plan', 'Revenue'],
      blueprint: ['Ready-to-Use Video Blueprint', 'Blueprint']
    };

    const lines = strategy.split('\n');
    let currentSection: TabType | null = null;
    const contentMap: Record<TabType, string[]> = {
      positioning: [], research: [], ctr: [], script: [], seo: [], community: [], monetization: [], blueprint: []
    };

    lines.forEach(line => {
      // Look for headers like # 1. **Title** or ## 1. Title or ### Title
      const headerMatch = line.match(/^(?:#+)\s*(?:\d+\.\s*)?(?:\*\*)?(.*?)(?:\*\*)?$/);
      if (headerMatch) {
        const headerText = headerMatch[1].toLowerCase().trim();
        let found = false;
        for (const [key, words] of Object.entries(keywords)) {
          if (words.some(word => headerText.includes(word.toLowerCase()))) {
            currentSection = key as TabType;
            found = true;
            break;
          }
        }
        // If it's a header but doesn't match our keywords, we might still be in the same section
        // or it's a sub-header. We only switch currentSection if we find a primary keyword.
      } else if (currentSection) {
        contentMap[currentSection].push(line);
      }
    });

    const content = contentMap[tabId].join('\n').trim();
    return content || "Section content not found. Try viewing the full strategy.";
  };

  return (
    <div className="min-h-screen bg-bg selection:bg-accent selection:text-white">
      {/* Header */}
      <header className="border-b border-line bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-white">
              <Youtube size={20} />
            </div>
            <span className="font-serif text-xl font-bold tracking-tight">YT Growth Strategist</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-xs font-mono uppercase tracking-widest text-muted">
            <span>Algorithm-Ready</span>
            <span>•</span>
            <span>Content-First</span>
            <span>•</span>
            <span>Growth-Driven</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {!strategy ? (
          <div className="max-w-3xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-[0.9]">
                Your Channel, <br />
                <span className="text-accent italic">Accelerated.</span>
              </h1>
              <p className="text-muted text-lg max-w-xl mx-auto">
                The ultimate AI-powered strategist for YouTube creators. Get a complete roadmap from positioning to production.
              </p>
            </motion.div>

            <motion.form 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              onSubmit={handleGenerate}
              className="bg-white p-8 rounded-3xl border border-line shadow-xl shadow-black/5 space-y-8"
            >
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-widest text-muted flex items-center gap-2">
                    <TrendingUp size={14} /> Your Niche
                  </label>
                  <input 
                    type="text"
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    placeholder="e.g., AI Productivity Tools, Minimalist Travel, Solo Dev Logs"
                    className="w-full bg-bg border border-line rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-widest text-muted flex items-center gap-2">
                    <Users size={14} /> Target Audience
                  </label>
                  <input 
                    type="text"
                    value={audience}
                    onChange={(e) => setAudience(e.target.value)}
                    placeholder="e.g., Tech-savvy entrepreneurs, Budget-conscious travelers"
                    className="w-full bg-bg border border-line rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-widest text-muted flex items-center gap-2">
                    <Target size={14} /> Content Goals
                  </label>
                  <textarea 
                    value={goals}
                    onChange={(e) => setGoals(e.target.value)}
                    placeholder="e.g., Reach 1,000 subs in 3 months, build a loyal community, monetize via digital products"
                    className="w-full bg-bg border border-line rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all min-h-[120px]"
                    required
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={isLoading}
                className="w-full bg-ink text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    <span>{loadingMessage}</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={20} />
                    <span>Generate Growth Strategy</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </motion.form>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8 lg:gap-12 items-start">
            {/* Sidebar Navigation */}
            <aside className="md:sticky md:top-28 space-y-1">
              <div className="px-4 py-2 mb-2">
                <h3 className="text-xs font-mono uppercase tracking-widest text-muted">Strategy Map</h3>
              </div>
              <div className="flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible pb-4 md:pb-0 gap-1 no-scrollbar">
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex-shrink-0 flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium whitespace-nowrap",
                      activeTab === tab.id 
                        ? "bg-ink text-white shadow-lg shadow-black/10" 
                        : "text-muted hover:bg-white hover:text-ink"
                    )}
                  >
                    <tab.icon size={18} />
                    <span className={cn(activeTab === tab.id ? "block" : "hidden md:block")}>{tab.label}</span>
                    {activeTab === tab.id && (
                      <motion.div layoutId="activeTab" className="ml-auto hidden md:block">
                        <ChevronRight size={14} />
                      </motion.div>
                    )}
                  </button>
                ))}
              </div>
              
              <div className="pt-4 md:pt-8 px-4">
                <button 
                  onClick={() => {
                    setStrategy(null);
                    setNiche('');
                    setAudience('');
                    setGoals('');
                  }}
                  className="text-xs font-mono uppercase tracking-widest text-accent hover:underline flex items-center gap-2"
                >
                  <TrendingUp size={12} /> New Strategy
                </button>
              </div>
            </aside>

            {/* Content Area */}
            <div className="min-w-0 bg-white rounded-3xl border border-line shadow-xl shadow-black/5 overflow-hidden min-h-[600px]">
              <div className="p-8 border-b border-line bg-bg/30 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-ink text-white rounded-xl flex items-center justify-center">
                    {React.createElement(TABS.find(t => t.id === activeTab)?.icon || Target, { size: 20 })}
                  </div>
                  <div>
                    <h2 className="text-2xl font-serif font-bold">{TABS.find(t => t.id === activeTab)?.label}</h2>
                    <p className="text-xs font-mono text-muted uppercase tracking-wider">Section {TABS.findIndex(t => t.id === activeTab) + 1} of 8</p>
                  </div>
                </div>
              </div>

              <div className="p-8 md:p-12">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="markdown-body"
                  >
                    <Markdown>{getSectionContent(activeTab)}</Markdown>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-line py-12 mt-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 opacity-50">
            <Youtube size={16} />
            <span className="font-serif font-bold">YT Growth Strategist</span>
          </div>
          <p className="text-xs font-mono text-muted uppercase tracking-widest">
            Built for creators who mean business.
          </p>
        </div>
      </footer>
    </div>
  );
}
