/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Sparkles, Coffee, Dumbbell, Flower, BookOpen, Compass, 
  ChevronRight, Laptop, Award, ShieldCheck, Mail, Target, Sliders
} from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_PROFILES } from './data';
import { BusinessProfile } from './types';
import PitchHub from './components/PitchHub';
import LiveWebsiteDemo from './components/LiveWebsiteDemo';
import InstructionSection from './components/InstructionSection';

export default function App() {
  // Maintain customizable copies of all business profiles in memory
  const [profiles, setProfiles] = useState<BusinessProfile[]>(BUSINESS_PROFILES);
  const [selectedId, setSelectedId] = useState<'cafe' | 'gym' | 'spa'>('cafe');
  const [mobileTab, setMobileTab] = useState<'pitch' | 'demo'>('demo');

  // Retrieve current active profile state
  const activeProfile = React.useMemo(() => {
    return profiles.find(p => p.id === selectedId) || profiles[0];
  }, [profiles, selectedId]);

  // Handle updates from customizer drawer
  const handleUpdateProfile = (updatedProfile: BusinessProfile) => {
    setProfiles(prev => prev.map(p => p.id === updatedProfile.id ? updatedProfile : p));
  };

  // Switch targets
  const handleSwitchTarget = (id: 'cafe' | 'gym' | 'spa') => {
    setSelectedId(id);
  };

  return (
    <div className="min-h-screen bg-brand-cream text-brand-charcoal font-sans selection:bg-brand-gold/30 selection:text-brand-charcoal antialiased flex flex-col" id="app-root-container">
      
      {/* Upper Universal Header */}
      <header className="border-b border-brand-beige bg-white/80 backdrop-blur-md px-6 py-4 sticky top-0 z-30 shadow-xs" id="main-header">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-gold flex items-center justify-center text-white font-serif text-2xl font-bold shadow-sm">
              L
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-serif font-bold text-brand-charcoal tracking-tight leading-none">
                  LocalBiz Pitch & Site Builder
                </h1>
                <span className="text-[9px] font-bold px-2.5 py-0.5 rounded bg-brand-gold/15 text-brand-gold border border-brand-gold/20 tracking-wider uppercase">
                  Freelance Academy
                </span>
              </div>
              <p className="text-brand-taupe text-xs mt-1">
                Build real local business mockups, practice client objections, and plan your development income.
              </p>
            </div>
          </div>

          {/* Quick Business Prospects Swapper */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-taupe">
              Prospect Targets:
            </span>
            <div className="flex items-center gap-1.5 p-1 bg-brand-beige/50 rounded-lg border border-brand-beige">
              {profiles.map((p) => {
                const Icon = p.id === 'cafe' ? Coffee : p.id === 'gym' ? Dumbbell : Flower;
                return (
                  <button
                    key={p.id}
                    onClick={() => handleSwitchTarget(p.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      selectedId === p.id
                        ? 'bg-brand-charcoal text-white shadow-sm'
                        : 'text-brand-taupe hover:text-brand-charcoal hover:bg-white'
                    }`}
                    id={`prospect-target-${p.id}`}
                  >
                    <Icon size={13} />
                    <span className="hidden md:inline">{p.name.split(' ')[0]}</span>
                    <span className="md:hidden capitalize">{p.id}</span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </header>

      {/* Main Operational Body */}
      <main className="flex-grow p-4 md:p-6 lg:p-8 max-w-7xl mx-auto w-full flex flex-col gap-8">
        
        {/* Playbook Stage Context Notice */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white p-6 rounded-xl border border-brand-beige shadow-xs" id="welcome-banner">
          <div className="space-y-2">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-gold"></div>
              <span className="text-[10px] text-brand-gold uppercase tracking-[0.2em] font-black">Step 1 • Prospect</span>
            </div>
            <h3 className="font-serif font-bold text-base text-brand-charcoal">Select a Niche Target</h3>
            <p className="text-brand-taupe text-xs leading-relaxed">
              We selected 3 hot business niches lacking modern web presence. Toggle targets at the top-right to customize different industries.
            </p>
          </div>

          <div className="space-y-2 md:border-l md:border-brand-beige md:pl-6">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-gold"></div>
              <span className="text-[10px] text-brand-gold uppercase tracking-[0.2em] font-black">Step 2 • Spec Work</span>
            </div>
            <h3 className="font-serif font-bold text-base text-brand-charcoal">Open the Client Customizer</h3>
            <p className="text-brand-taupe text-xs leading-relaxed">
              Edit services and text inside the mockup live preview. Showing immediate edits live is your best closing strategy!
            </p>
          </div>

          <div className="space-y-2 md:border-l md:border-brand-beige md:pl-6">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-gold"></div>
              <span className="text-[10px] text-brand-gold uppercase tracking-[0.2em] font-black">Step 3 • Pitching</span>
            </div>
            <h3 className="font-serif font-bold text-base text-brand-charcoal">Master the Sales Negotiation</h3>
            <p className="text-brand-taupe text-xs leading-relaxed">
              Generate cold emails, roleplay typical objections with {activeProfile.ownerName}, and present the perfect retainer breakdown math.
            </p>
          </div>
        </div>

        {/* MOBILE LAYOUT TABS (Visible only on medium/small viewports) */}
        <div className="lg:hidden flex border-b border-brand-beige text-xs font-bold uppercase tracking-wider">
          <button
            onClick={() => setMobileTab('demo')}
            className={`flex-1 py-3 text-center border-b-2 transition-all cursor-pointer ${
              mobileTab === 'demo'
                ? 'border-brand-gold text-brand-charcoal bg-white/50 font-black'
                : 'border-transparent text-brand-taupe hover:text-brand-charcoal'
            }`}
            id="mobile-tab-demo"
          >
            🌐 Client Website Preview
          </button>
          <button
            onClick={() => setMobileTab('pitch')}
            className={`flex-1 py-3 text-center border-b-2 transition-all cursor-pointer ${
              mobileTab === 'pitch'
                ? 'border-brand-gold text-brand-charcoal bg-white/50 font-black'
                : 'border-transparent text-brand-taupe hover:text-brand-charcoal'
            }`}
            id="mobile-tab-pitch"
          >
            🎯 Sales Outreach Coach
          </button>
        </div>

        {/* DUAL PANE WORKSPACE (Responsive Flex/Grid Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch flex-grow">
          
          {/* COLUMN 1: PITCH & OBJECTION TRAINER (Visible on desktop OR when mobile-tab active) */}
          <div className={`lg:col-span-5 flex flex-col h-full ${mobileTab !== 'pitch' ? 'hidden lg:flex' : 'flex'}`} id="left-workspace-pane">
            <PitchHub 
              selectedBusiness={activeProfile} 
              onChangeBusiness={handleSwitchTarget}
            />
          </div>

          {/* COLUMN 2: THE CURATED MOCKUP WEBSITE PREVIEW WITH LIVE EDITOR */}
          <div className={`lg:col-span-7 flex flex-col h-full ${mobileTab !== 'demo' ? 'hidden lg:flex' : 'flex'}`} id="right-workspace-pane">
            <LiveWebsiteDemo 
              business={activeProfile} 
              onUpdateBusiness={handleUpdateProfile}
            />
          </div>

          {/* Persistent Floating Decorative vertical accent for Desktop */}
          <div className="hidden xl:block fixed bottom-24 right-4 [writing-mode:vertical-rl] rotate-180 z-10 opacity-30 select-none pointer-events-none">
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-charcoal">
              Handcrafted • Sustainable • Professional
            </span>
          </div>

        </div>

        {/* Playbook Instruction Guidelines Section */}
        <InstructionSection />

      </main>

      {/* Persistent Academy Banner Footing */}
      <footer className="bg-brand-dark text-white border-t border-brand-beige py-8 px-6 text-xs mt-auto" id="main-footer">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-brand-beige/70">
            <ShieldCheck size={16} className="text-brand-gold" />
            <span className="uppercase tracking-wider text-[10px] font-bold">Interactive Demo Lab – Professional Local Outreach Playbook</span>
          </div>
          <p className="text-brand-beige/50 font-serif italic text-xs">
            Google AI Studio • Build, Pitch & Monetize Local Business Websites
          </p>
        </div>
      </footer>
    </div>
  );
}
