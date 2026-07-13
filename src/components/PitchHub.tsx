import React, { useState, useMemo } from 'react';
import { 
  Mail, MessageSquare, Calculator, Copy, Check, RotateCcw, 
  TrendingUp, Sparkles, Award, AlertCircle, ThumbsUp, HelpCircle, 
  ChevronRight, Play, CheckCircle2, UserCheck,
  Search, Globe, Smartphone, Laptop, FileCode, CheckSquare, Plus, Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BusinessProfile, Objection, PitchTemplate } from '../types';
import { OBJECTIONS, PITCH_TEMPLATES } from '../data';

interface PitchHubProps {
  selectedBusiness: BusinessProfile;
  onChangeBusiness: (id: 'cafe' | 'gym' | 'spa') => void;
}

export default function PitchHub({ selectedBusiness, onChangeBusiness }: PitchHubProps) {
  const [activeTab, setActiveTab] = useState<'pitch' | 'objection' | 'calculator' | 'seo'>('pitch');

  // Pitch Email Generator state
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('email_warm');
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [copiedScript, setCopiedScript] = useState<boolean>(false);
  const [pitchTone, setPitchTone] = useState<'casual' | 'professional' | 'bold'>('professional');

  // Objection Simulator state
  const [simStarted, setSimStarted] = useState<boolean>(false);
  const [currentObjectionIdx, setCurrentObjectionIdx] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState<boolean>(false);
  const [simHistory, setSimHistory] = useState<Array<{ question: string; answer: string; feedback: string; delta: number }>>([]);

  // Calculator State
  const [upfrontFee, setUpfrontFee] = useState<number>(1200);
  const [monthlyRetainer, setMonthlyRetainer] = useState<number>(99);
  const [customAov, setCustomAov] = useState<number>(
    selectedBusiness.id === 'cafe' ? 8 : selectedBusiness.id === 'gym' ? 120 : 135
  );
  const [incomeGoal, setIncomeGoal] = useState<number>(5000);

  // Local SEO Suite State
  const [customKeywordsMap, setCustomKeywordsMap] = useState<Record<string, Array<{ keyword: string; volume: string; difficulty: 'Low' | 'Medium' | 'High'; intent: 'Transactional' | 'Informational' | 'Navigational' }>>>({
    cafe: [],
    gym: [],
    spa: []
  });
  const [newKwText, setNewKwText] = useState('');
  const [newKwVolume, setNewKwVolume] = useState('250/mo');
  const [newKwDifficulty, setNewKwDifficulty] = useState<'Low' | 'Medium' | 'High'>('Low');
  const [newKwIntent, setNewKwIntent] = useState<'Transactional' | 'Informational' | 'Navigational'>('Transactional');
  const [serpDevice, setSerpDevice] = useState<'desktop' | 'mobile'>('mobile');
  const [copiedSitemap, setCopiedSitemap] = useState(false);
  const [copiedSchema, setCopiedSchema] = useState(false);

  // Sync AOV when business changes
  React.useEffect(() => {
    setCustomAov(selectedBusiness.id === 'cafe' ? 8 : selectedBusiness.id === 'gym' ? 120 : 135);
  }, [selectedBusiness]);

  // Dynamic variable replacement helper for pitch emails/scripts
  const customizedPitch = useMemo(() => {
    const template = PITCH_TEMPLATES.find(t => t.id === selectedTemplateId) || PITCH_TEMPLATES[0];
    
    const featuredItem = selectedBusiness.id === 'cafe' 
      ? '36-hour fermented Cardamom Buns' 
      : selectedBusiness.id === 'gym' 
      ? 'Semi-Private Strength Coaching' 
      : 'Custom Glow Botanical Facial';

    const serviceKeyword = selectedBusiness.id === 'cafe' 
      ? 'specialty bakery and custom brews' 
      : selectedBusiness.id === 'gym' 
      ? 'strength coaching and premium recovery' 
      : 'holistic skin treatments and therapeutic massage';

    const replacer = (text: string) => {
      let result = text
        .replaceAll('{{businessName}}', selectedBusiness.name)
        .replaceAll('{{ownerName}}', selectedBusiness.ownerName)
        .replaceAll('{{featuredItem}}', featuredItem)
        .replaceAll('{{serviceKeyword}}', serviceKeyword);

      if (pitchTone === 'casual') {
        result = result
          .replace('Best regards,', 'Cheers,')
          .replace('Dear ', 'Hey ')
          .replace('Hi ', 'Hey ')
          .replace('Sincerely,', 'Talk soon,');
      } else if (pitchTone === 'bold') {
        result = result
          .replace('I noticed that', 'We discovered that')
          .replace('would you be open', 'are you ready to scale');
      }
      return result;
    };

    return {
      subject: replacer(template.subject),
      body: replacer(template.body),
      script: replacer(template.pitchScript)
    };
  }, [selectedBusiness, selectedTemplateId, pitchTone]);

  const handleCopy = (text: string, type: 'email' | 'script') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2000);
    }
  };

  // Objection simulator logic
  const activeObjection = OBJECTIONS[currentObjectionIdx];
  const maxScore = OBJECTIONS.length * 15;

  const handleAnswerSelect = (optionIdx: number) => {
    if (showFeedback) return;
    setSelectedOptionIdx(optionIdx);
    setShowFeedback(true);
    
    const option = activeObjection.options[optionIdx];
    setScore(prev => prev + option.scoreDelta);
    setSimHistory(prev => [
      ...prev,
      {
        question: activeObjection.question,
        answer: option.text,
        feedback: option.feedback,
        delta: option.scoreDelta
      }
    ]);
  };

  const handleNextObjection = () => {
    setSelectedOptionIdx(null);
    setShowFeedback(false);
    if (currentObjectionIdx < OBJECTIONS.length - 1) {
      setCurrentObjectionIdx(prev => prev + 1);
    } else {
      // Finished
      setCurrentObjectionIdx(OBJECTIONS.length);
    }
  };

  const resetSimulator = () => {
    setCurrentObjectionIdx(0);
    setScore(0);
    setSelectedOptionIdx(null);
    setShowFeedback(false);
    setSimHistory([]);
    setSimStarted(true);
  };

  // Calculator computations
  const upfrontBreakEvenQty = Math.ceil(upfrontFee / customAov);
  const retainerBreakEvenQty = Math.ceil(monthlyRetainer / customAov);
  const yearlyContractValue = upfrontFee + (monthlyRetainer * 12);
  
  const monthlyBuildsRequired = Math.ceil((incomeGoal * 0.5) / upfrontFee) || 1;
  const activeRetainerClientsRequired = Math.ceil((incomeGoal - (monthlyBuildsRequired * upfrontFee)) / monthlyRetainer) || 0;
  const pureRetainerClientsRequired = Math.ceil(incomeGoal / monthlyRetainer);

  // Dynamic Local SEO computations
  const activeKeywords = useMemo(() => {
    const base = selectedBusiness.seo?.keywords || [];
    const added = customKeywordsMap[selectedBusiness.id] || [];
    return [...base, ...added];
  }, [selectedBusiness, customKeywordsMap]);

  const generatedSitemapXml = useMemo(() => {
    const cleanName = selectedBusiness.name.toLowerCase().replace(/[^a-z0-9]/g, "") || "localbiz";
    const domain = `https://${cleanName}.com`;
    const currentDate = new Date().toISOString().split('T')[0];
    
    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
    
    // Homepage
    xml += `  <url>\n`;
    xml += `    <loc>${domain}/</loc>\n`;
    xml += `    <lastmod>${currentDate}</lastmod>\n`;
    xml += `    <changefreq>weekly</changefreq>\n`;
    xml += `    <priority>1.0</priority>\n`;
    xml += `  </url>\n`;
    
    // About Page
    xml += `  <url>\n`;
    xml += `    <loc>${domain}/about</loc>\n`;
    xml += `    <lastmod>${currentDate}</lastmod>\n`;
    xml += `    <changefreq>monthly</changefreq>\n`;
    xml += `    <priority>0.8</priority>\n`;
    xml += `  </url>\n`;
    
    // Services Section
    const categories = Array.from(new Set(selectedBusiness.services.map(s => s.category.toLowerCase())));
    categories.forEach(cat => {
      xml += `  <url>\n`;
      xml += `    <loc>${domain}/services/${cat}</loc>\n`;
      xml += `    <lastmod>${currentDate}</lastmod>\n`;
      xml += `    <changefreq>weekly</changefreq>\n`;
      xml += `    <priority>0.9</priority>\n`;
      xml += `  </url>\n`;
    });
    
    // Contact / Hours
    xml += `  <url>\n`;
    xml += `    <loc>${domain}/contact</loc>\n`;
    xml += `    <lastmod>${currentDate}</lastmod>\n`;
    xml += `    <changefreq>monthly</changefreq>\n`;
    xml += `    <priority>0.7</priority>\n`;
    xml += `  </url>\n`;
    
    xml += `</urlset>`;
    return xml;
  }, [selectedBusiness]);

  const generatedSchemaJson = useMemo(() => {
    const cleanName = selectedBusiness.name.toLowerCase().replace(/[^a-z0-9]/g, "") || "localbiz";
    const schema = {
      "@context": "https://schema.org",
      "@type": selectedBusiness.id === 'cafe' ? "Bakery" : selectedBusiness.id === 'gym' ? "ExerciseGym" : "BeautySalon",
      "name": selectedBusiness.name,
      "image": selectedBusiness.heroImage,
      "telephone": selectedBusiness.contact.phone,
      "email": selectedBusiness.contact.email,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": selectedBusiness.contact.address,
        "addressLocality": selectedBusiness.seo?.targetLocation || "Local City",
        "addressCountry": "US"
      },
      "url": `https://${cleanName}.com`,
      "priceRange": selectedBusiness.id === 'cafe' ? "$$" : "$$$",
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "07:00",
        "closes": "21:00"
      }
    };
    return JSON.stringify(schema, null, 2);
  }, [selectedBusiness]);

  const handleAddCustomKeyword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKwText.trim()) return;
    
    const newKw = {
      keyword: newKwText.trim(),
      volume: newKwVolume,
      difficulty: newKwDifficulty,
      intent: newKwIntent
    };
    
    setCustomKeywordsMap(prev => ({
      ...prev,
      [selectedBusiness.id]: [...(prev[selectedBusiness.id] || []), newKw]
    }));
    
    setNewKwText('');
  };

  const handleDeleteCustomKeyword = (idx: number) => {
    setCustomKeywordsMap(prev => {
      const list = [...(prev[selectedBusiness.id] || [])];
      list.splice(idx, 1);
      return {
        ...prev,
        [selectedBusiness.id]: list
      };
    });
  };

  return (
    <div className="bg-white rounded-xl border border-brand-beige p-6 shadow-xs h-full flex flex-col" id="pitch-hub-container">
      {/* Top Section & Target Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-brand-beige pb-5">
        <div>
          <h2 className="text-xl font-serif font-bold text-brand-charcoal tracking-tight flex items-center gap-2">
            <Sparkles className="text-brand-gold" size={20} />
            Freelancer Sales Hub
          </h2>
          <p className="text-brand-taupe text-xs mt-0.5 font-light">
            Learn sales psychology, craft outreach, and plan your development revenue.
          </p>
        </div>

        {/* Business Selector Sync */}
        <div className="flex items-center gap-1.5 bg-brand-cream/50 p-1 rounded border border-brand-beige self-start md:self-auto">
          {(['cafe', 'gym', 'spa'] as const).map((id) => (
            <button
              key={id}
              onClick={() => onChangeBusiness(id)}
              className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded transition-all cursor-pointer ${
                selectedBusiness.id === id
                  ? 'bg-brand-charcoal text-white shadow-xs'
                  : 'text-brand-taupe hover:text-brand-charcoal'
              }`}
              id={`sync-target-${id}`}
            >
              {id === 'cafe' ? '☕️ Cafe' : id === 'gym' ? '💪 Gym' : '🌸 Spa'}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-2 border-b border-brand-beige py-4 text-xs font-bold uppercase tracking-wider overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveTab('pitch')}
          className={`flex items-center gap-2 px-3 py-2 rounded transition-all shrink-0 cursor-pointer ${
            activeTab === 'pitch'
              ? 'bg-brand-gold/15 text-brand-charcoal font-black border border-brand-gold/25'
              : 'text-brand-taupe hover:text-brand-charcoal'
          }`}
          id="tab-pitch-generator"
        >
          <Mail size={14} />
          <span>Outreach Generator</span>
        </button>

        <button
          onClick={() => setActiveTab('objection')}
          className={`flex items-center gap-2 px-3 py-2 rounded transition-all shrink-0 cursor-pointer ${
            activeTab === 'objection'
              ? 'bg-brand-gold/15 text-brand-charcoal font-black border border-brand-gold/25'
              : 'text-brand-taupe hover:text-brand-charcoal'
          }`}
          id="tab-objection-simulator"
        >
          <MessageSquare size={14} />
          <span>Objection Roleplay</span>
          {simStarted && currentObjectionIdx < OBJECTIONS.length && (
            <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse"></span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('calculator')}
          className={`flex items-center gap-2 px-3 py-2 rounded transition-all shrink-0 cursor-pointer ${
            activeTab === 'calculator'
              ? 'bg-brand-gold/15 text-brand-charcoal font-black border border-brand-gold/25'
              : 'text-brand-taupe hover:text-brand-charcoal'
          }`}
          id="tab-roi-calculator"
        >
          <Calculator size={14} />
          <span>Pricing & ROI Calculator</span>
        </button>

        <button
          onClick={() => setActiveTab('seo')}
          className={`flex items-center gap-2 px-3 py-2 rounded transition-all shrink-0 cursor-pointer ${
            activeTab === 'seo'
              ? 'bg-brand-gold/15 text-brand-charcoal font-black border border-brand-gold/25'
              : 'text-brand-taupe hover:text-brand-charcoal'
          }`}
          id="tab-seo-suite"
        >
          <Search size={14} />
          <span>Local SEO Strategy</span>
        </button>
      </div>

      {/* Tab Contents */}
      <div className="flex-grow pt-5">
        <AnimatePresence mode="wait">
          {/* 1. OUTREACH GENERATOR */}
          {activeTab === 'pitch' && (
            <motion.div
              key="pitch"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
              id="pitch-tab-content"
            >
              {/* Context Notice */}
              <div className="p-4 rounded-lg bg-brand-cream border border-brand-beige flex gap-3">
                <AlertCircle className="text-brand-gold shrink-0 mt-0.5" size={18} />
                <div className="text-xs">
                  <h4 className="font-serif font-bold text-brand-charcoal">Target Pain Point Identified</h4>
                  <ul className="list-disc list-inside mt-1.5 text-brand-taupe space-y-1.5 font-light">
                    {selectedBusiness.painPoints.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Template Controls */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-brand-taupe uppercase tracking-widest mb-2">
                    Outreach Angle
                  </label>
                  <div className="space-y-2">
                    {PITCH_TEMPLATES.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setSelectedTemplateId(t.id)}
                        className={`w-full text-left p-3 rounded border text-xs transition-all flex items-center justify-between cursor-pointer ${
                          selectedTemplateId === t.id
                            ? 'border-brand-gold bg-brand-cream text-brand-charcoal font-bold'
                            : 'border-brand-beige hover:bg-brand-cream/30 text-brand-taupe'
                        }`}
                      >
                        <span>{t.name}</span>
                        {selectedTemplateId === t.id && <CheckCircle2 size={14} className="text-brand-gold" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-brand-taupe uppercase tracking-widest mb-2">
                    Email Tone Adaptation
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['casual', 'professional', 'bold'] as const).map((t) => (
                      <button
                        key={t}
                        onClick={() => setPitchTone(t)}
                        className={`py-2 px-3 text-xs capitalize rounded border text-center transition-all cursor-pointer ${
                          pitchTone === t
                            ? 'border-brand-gold bg-brand-cream text-brand-charcoal font-bold'
                            : 'border-brand-beige text-brand-taupe hover:bg-brand-cream/30'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  <p className="text-brand-taupe text-[10px] mt-3 leading-relaxed font-light">
                    Adjusting the tone dynamically restructures the opening, closing, and call to action to match your personal client communication style.
                  </p>
                </div>
              </div>

              {/* Cold Email Output Card */}
              <div className="border border-brand-beige rounded overflow-hidden bg-brand-cream/30">
                <div className="bg-brand-beige/45 px-4 py-2.5 border-b border-brand-beige flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-gold"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-taupe/30"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-beige"></span>
                    <span className="text-[10px] text-brand-taupe font-mono ml-2">Cold_Email_Pitch.eml</span>
                  </div>
                  <button
                    onClick={() => handleCopy(`Subject: ${customizedPitch.subject}\n\n${customizedPitch.body}`, 'email')}
                    className="flex items-center gap-1 px-3 py-1 text-xs rounded bg-white border border-brand-beige hover:bg-brand-cream text-brand-charcoal transition-all font-semibold uppercase tracking-wider text-[10px]"
                  >
                    {copiedEmail ? <Check size={12} className="text-green-600" /> : <Copy size={12} />}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div className="p-4 font-mono text-[11px] md:text-xs text-brand-charcoal space-y-3 overflow-y-auto max-h-[300px] leading-relaxed select-text bg-white">
                  <div className="pb-2 border-b border-brand-cream">
                    <span className="font-bold text-brand-taupe">Subject:</span> {customizedPitch.subject}
                  </div>
                  <div className="whitespace-pre-wrap">{customizedPitch.body}</div>
                </div>
              </div>

              {/* Elevator Pitch Speech Card */}
              <div className="border border-brand-beige rounded overflow-hidden bg-brand-cream/30">
                <div className="bg-brand-beige/45 px-4 py-2.5 border-b border-brand-beige flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <MessageSquare size={14} className="text-brand-gold" />
                    <span className="text-xs font-bold text-brand-charcoal uppercase tracking-wide">1-Minute Elevator Script (In-Person)</span>
                  </div>
                  <button
                    onClick={() => handleCopy(customizedPitch.script, 'script')}
                    className="flex items-center gap-1 px-3 py-1 text-xs rounded bg-white border border-brand-beige hover:bg-brand-cream text-brand-charcoal transition-all font-semibold uppercase tracking-wider text-[10px]"
                  >
                    {copiedScript ? <Check size={12} className="text-green-600" /> : <Copy size={12} />}
                    <span>{copiedScript ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div className="p-4 bg-white border-t border-brand-cream">
                  <p className="text-xs md:text-sm text-brand-charcoal italic leading-relaxed select-text font-serif">
                    "{customizedPitch.script}"
                  </p>
                  <div className="mt-3 flex items-center gap-2 text-[10px] text-brand-taupe">
                    <span className="font-bold text-brand-gold bg-brand-gold/10 px-2 py-0.5 rounded border border-brand-gold/10 uppercase tracking-widest text-[9px]">Pro-Tip</span>
                    <span>Speak slowly. Have the live mockup pulled up on your phone ready to slide across the counter.</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* 2. OBJECTION ROLEPLAY SIMULATOR */}
          {activeTab === 'objection' && (
            <motion.div
              key="objection"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
              id="objection-tab-content"
            >
              {!simStarted ? (
                <div className="text-center py-10 px-4 border border-brand-beige rounded bg-brand-cream/20">
                  <div className="w-16 h-16 mx-auto rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center mb-4">
                    <MessageSquare size={32} />
                  </div>
                  <h3 className="text-lg font-serif font-bold text-brand-charcoal">Client Objection Handling Practice</h3>
                  <p className="text-brand-taupe text-xs mt-2 max-w-md mx-auto leading-relaxed font-light">
                    Local business owners aren't tech buyers. They will throw heavy objections about budgets, social media, and time constraints. Learn how to address their underlying concerns like a world-class consultant.
                  </p>
                  <div className="mt-6 flex flex-col items-center justify-center gap-2">
                    <div className="text-[11px] text-brand-taupe mb-2 flex items-center gap-1">
                      <Award size={12} className="text-brand-gold" />
                      <span>Earn points to close the deal with <strong>{selectedBusiness.ownerName}</strong>!</span>
                    </div>
                    <button
                      onClick={resetSimulator}
                      className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded bg-brand-charcoal hover:bg-brand-gold text-white flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
                    >
                      <Play size={12} fill="white" />
                      <span>Begin Pitch Roleplay</span>
                    </button>
                  </div>
                </div>
              ) : currentObjectionIdx < OBJECTIONS.length ? (
                <div className="space-y-6">
                  {/* Progress Indicator */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-brand-taupe">
                      Prospecting: <strong className="text-brand-charcoal font-bold">{selectedBusiness.ownerName} ({selectedBusiness.ownerRole})</strong>
                    </span>
                    <span className="font-mono bg-brand-cream border border-brand-beige px-2 py-0.5 rounded text-brand-charcoal">
                      Objection {currentObjectionIdx + 1} of {OBJECTIONS.length}
                    </span>
                  </div>

                  <div className="h-1.5 w-full bg-brand-beige rounded overflow-hidden">
                    <div 
                      className="h-full bg-brand-gold transition-all duration-300"
                      style={{ width: `${((currentObjectionIdx) / OBJECTIONS.length) * 100}%` }}
                    ></div>
                  </div>

                  {/* Dialogue View */}
                  <div className="space-y-4">
                    {/* Owner Chat Bubble */}
                    <div className="flex gap-3 items-start max-w-[85%]">
                      <div className="w-9 h-9 rounded-full bg-brand-gold/15 flex items-center justify-center font-bold text-brand-gold border border-brand-gold/20 shrink-0 text-sm">
                        {selectedBusiness.ownerName.charAt(0)}
                      </div>
                      <div className="bg-brand-cream border border-brand-beige p-4 rounded-xl rounded-tl-none">
                        <div className="text-[9px] text-brand-gold font-bold mb-1 uppercase tracking-widest">
                          {selectedBusiness.name}
                        </div>
                        <p className="text-xs md:text-sm text-brand-charcoal leading-relaxed font-serif italic">
                          "{activeObjection.question}"
                        </p>
                      </div>
                    </div>

                    {/* Options Selection */}
                    {!showFeedback ? (
                      <div className="space-y-2.5 pl-12">
                        <h4 className="text-[10px] font-bold text-brand-taupe uppercase tracking-wider mb-2">Select Your Strategy:</h4>
                        {activeObjection.options.map((opt, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleAnswerSelect(idx)}
                            className="w-full text-left p-4 rounded border border-brand-beige bg-white hover:border-brand-gold hover:bg-brand-cream/20 text-xs text-brand-charcoal leading-relaxed transition-all flex items-start gap-3 group cursor-pointer"
                          >
                            <span className="w-5 h-5 rounded-full border border-brand-beige group-hover:border-brand-gold flex items-center justify-center text-[10px] shrink-0 font-bold font-mono group-hover:text-brand-gold text-brand-taupe bg-brand-cream/50">
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span>{opt.text}</span>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <motion.div 
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4 pl-12"
                      >
                        {/* Selected response */}
                        <div className="p-3.5 rounded bg-brand-cream/30 border border-brand-beige text-xs text-brand-taupe italic">
                          <strong className="text-brand-charcoal font-serif not-italic block mb-1">Your Response:</strong>
                          "{activeObjection.options[selectedOptionIdx!].text}"
                        </div>

                        {/* Feedback Box */}
                        <div className={`p-4 rounded border flex gap-3 ${
                          activeObjection.options[selectedOptionIdx!].isCorrect 
                            ? 'bg-green-50 border-green-200 text-green-900' 
                            : 'bg-rose-50 border-rose-200 text-rose-900'
                        }`}>
                          <div className="shrink-0 mt-0.5">
                            {activeObjection.options[selectedOptionIdx!].isCorrect ? (
                              <div className="p-1.5 bg-green-100 text-green-700 rounded">
                                <ThumbsUp size={16} />
                              </div>
                            ) : (
                              <div className="p-1.5 bg-rose-100 text-rose-700 rounded">
                                <AlertCircle size={16} />
                              </div>
                            )}
                          </div>
                          <div className="text-xs space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-serif font-bold">
                                {activeObjection.options[selectedOptionIdx!].isCorrect ? 'Excellent Pitching Strategy!' : 'Needs Adjustment'}
                              </span>
                              <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono font-bold ${
                                activeObjection.options[selectedOptionIdx!].isCorrect 
                                  ? 'bg-green-100 text-green-800' 
                                  : 'bg-rose-100 text-rose-800'
                              }`}>
                                +{activeObjection.options[selectedOptionIdx!].scoreDelta} Trust Points
                              </span>
                            </div>
                            <p className="leading-relaxed opacity-90 font-light">
                              {activeObjection.options[selectedOptionIdx!].feedback}
                            </p>
                          </div>
                        </div>

                        {/* Next Button */}
                        <button
                          onClick={handleNextObjection}
                          className="px-4 py-2 bg-brand-charcoal text-white rounded text-xs font-semibold hover:bg-brand-gold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
                        >
                          <span>{currentObjectionIdx === OBJECTIONS.length - 1 ? 'Finish Simulation' : 'Next Objection'}</span>
                          <ChevronRight size={14} />
                        </button>
                      </motion.div>
                    )}
                  </div>
                </div>
              ) : (
                /* Results View */
                <div className="text-center py-6 px-4 border border-brand-beige rounded bg-brand-cream/35">
                  <div className="w-16 h-16 mx-auto rounded-full bg-brand-cream border border-brand-beige text-brand-gold flex items-center justify-center mb-4 shadow-xs">
                    {score >= maxScore * 0.8 ? <UserCheck size={32} className="text-green-600" /> : <Award size={32} />}
                  </div>
                  <h3 className="text-lg font-serif font-bold text-brand-charcoal">Roleplay Evaluation Completed</h3>
                  
                  <div className="my-4 max-w-xs mx-auto">
                    <div className="flex justify-between text-xs text-brand-taupe mb-1">
                      <span>Deal Success Confidence:</span>
                      <span className="font-mono font-bold">{Math.round((score / maxScore) * 100)}%</span>
                    </div>
                    <div className="h-2 w-full bg-brand-beige rounded overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${score >= maxScore * 0.8 ? 'bg-green-600' : score >= maxScore * 0.5 ? 'bg-brand-gold' : 'bg-red-500'}`}
                        style={{ width: `${Math.min(100, (score / maxScore) * 100)}%` }}
                      ></div>
                    </div>
                    <div className="text-xs font-bold mt-2.5 text-brand-charcoal font-serif">
                      Total Pitch Score: {score} / {maxScore} pts
                    </div>
                  </div>

                  <p className="text-brand-taupe text-xs max-w-md mx-auto leading-relaxed mt-2 font-light">
                    {score >= maxScore * 0.8 
                      ? `Brilliant! You treated ${selectedBusiness.ownerName} with high respect, validated their successes, reframed their fears, and demonstrated concrete, risk-free ROI. The client is ready to write the deposit check!` 
                      : score >= maxScore * 0.5 
                      ? "Good attempt! You cleared the basic objections, but you hit a few rocky notes by trying to offer steep discounts or pushing features. Review the feedback and try again to achieve absolute mastery." 
                      : "The client was a bit overwhelmed and defensive. Remember: never discount immediately, avoid arguing, and always align your website to how it makes or saves them money."
                    }
                  </p>

                  {/* Detailed History Breakdown */}
                  <div className="mt-6 text-left border-t border-brand-beige pt-5 space-y-4 max-h-[220px] overflow-y-auto pr-1">
                    <h4 className="text-[10px] font-bold text-brand-taupe uppercase tracking-wider">Strategic Performance Log:</h4>
                    {simHistory.map((item, idx) => (
                      <div key={idx} className="p-3 bg-white border border-brand-beige rounded text-[11px] space-y-1">
                        <div className="flex justify-between font-bold text-brand-charcoal">
                          <span>Q{idx+1}: {item.question.substring(0, 45)}...</span>
                          <span className={item.delta > 10 ? 'text-green-600' : 'text-brand-gold'}>+{item.delta} pts</span>
                        </div>
                        <p className="text-brand-taupe italic font-serif">"Your answer: {item.answer.substring(0, 60)}..."</p>
                        <p className="text-brand-charcoal leading-relaxed mt-1 border-l-2 border-brand-gold pl-2 bg-brand-cream/20 py-1 rounded-r">{item.feedback}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6">
                    <button
                      onClick={resetSimulator}
                      className="px-4 py-2 text-xs font-bold uppercase tracking-wider rounded bg-brand-charcoal hover:bg-brand-gold text-white flex items-center gap-1.5 transition-all mx-auto shadow-xs cursor-pointer"
                    >
                      <RotateCcw size={12} />
                      <span>Retry Roleplay Simulator</span>
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* 3. MONETIZATION & ROI CALCULATOR */}
          {activeTab === 'calculator' && (
            <motion.div
              key="calculator"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
              id="calculator-tab-content"
            >
              {/* Introduction */}
              <div className="text-xs text-brand-taupe leading-relaxed font-light">
                Use this calculator to determine your pricing structure. When pitching, present this break-even math to the owner. Showing them they only need a tiny handful of orders to make their money back completely disarms pricing anxiety!
              </div>

              {/* Slider Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 border-b border-brand-beige pb-5">
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-brand-charcoal mb-1.5">
                      <span>One-Time Upfront Fee:</span>
                      <strong className="text-brand-gold font-serif text-sm">${upfrontFee}</strong>
                    </div>
                    <input 
                      type="range" 
                      min="400" 
                      max="3000" 
                      step="100" 
                      value={upfrontFee} 
                      onChange={(e) => setUpfrontFee(Number(e.target.value))}
                      className="w-full h-1.5 bg-brand-beige rounded-lg cursor-pointer accent-brand-gold"
                    />
                    <div className="flex justify-between text-[9px] text-brand-taupe font-mono mt-1">
                      <span>$400 (Entry)</span>
                      <span>$1,500 (Pro)</span>
                      <span>$3,000 (Elite)</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-brand-charcoal mb-1.5">
                      <span>Monthly Care Retainer:</span>
                      <strong className="text-brand-gold font-serif text-sm">${monthlyRetainer}/mo</strong>
                    </div>
                    <input 
                      type="range" 
                      min="29" 
                      max="299" 
                      step="10" 
                      value={monthlyRetainer} 
                      onChange={(e) => setMonthlyRetainer(Number(e.target.value))}
                      className="w-full h-1.5 bg-brand-beige rounded-lg cursor-pointer accent-brand-gold"
                    />
                    <div className="flex justify-between text-[9px] text-brand-taupe font-mono mt-1">
                      <span>$29 (Hosting)</span>
                      <span>$99 (SEO + Care)</span>
                      <span>$299 (Growth)</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-brand-charcoal mb-1.5">
                      <span>Client Average Sale (AOV):</span>
                      <strong className="text-brand-gold font-serif text-sm">${customAov}</strong>
                    </div>
                    <input 
                      type="range" 
                      min="5" 
                      max="250" 
                      step="5" 
                      value={customAov} 
                      onChange={(e) => setCustomAov(Number(e.target.value))}
                      className="w-full h-1.5 bg-brand-beige rounded-lg cursor-pointer accent-brand-gold"
                    />
                    <div className="flex justify-between text-[9px] text-brand-taupe font-mono mt-1">
                      <span>$5 (Coffee Cup)</span>
                      <span>$120 (Svc / Member)</span>
                      <span>$250 (Luxury)</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-brand-charcoal mb-1.5">
                      <span>Your Monthly Income Goal:</span>
                      <strong className="text-brand-gold font-serif text-sm">${incomeGoal}</strong>
                    </div>
                    <input 
                      type="range" 
                      min="1000" 
                      max="15000" 
                      step="500" 
                      value={incomeGoal} 
                      onChange={(e) => setIncomeGoal(Number(e.target.value))}
                      className="w-full h-1.5 bg-brand-beige rounded-lg cursor-pointer accent-brand-gold"
                    />
                    <div className="flex justify-between text-[9px] text-brand-taupe font-mono mt-1">
                      <span>$1k</span>
                      <span>$5k (Freelance)</span>
                      <span>$15k (Agency)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Outputs Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded border border-brand-beige bg-brand-cream/30 text-center">
                  <div className="text-[9px] text-brand-taupe font-bold uppercase tracking-widest mb-1">Yearly Contract Value</div>
                  <div className="text-xl font-serif font-bold text-brand-charcoal">${yearlyContractValue}</div>
                  <div className="text-[9px] text-brand-taupe mt-1">From 1 single website contract</div>
                </div>

                <div className="p-4 rounded border border-brand-beige bg-brand-cream/30 text-center">
                  <div className="text-[9px] text-brand-taupe font-bold uppercase tracking-widest mb-1">Upfront Break-Even</div>
                  <div className="text-xl font-serif font-bold text-brand-gold">{upfrontBreakEvenQty} sales</div>
                  <div className="text-[9px] text-brand-taupe mt-1">Extra transactions needed over site life</div>
                </div>

                <div className="p-4 rounded border border-brand-beige bg-brand-cream/30 text-center">
                  <div className="text-[9px] text-brand-gold font-bold uppercase tracking-widest mb-1">Retainer Break-Even</div>
                  <div className="text-xl font-serif font-bold text-brand-gold">{retainerBreakEvenQty} sales/mo</div>
                  <div className="text-[9px] text-brand-taupe mt-1">Extra orders per month to run site</div>
                </div>
              </div>

              {/* The "Killer Pitch Phrase" block */}
              <div className="p-5 rounded bg-brand-dark text-white border border-brand-charcoal flex items-start gap-3">
                <TrendingUp size={18} className="text-brand-gold shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed">
                  <h4 className="font-serif font-bold text-brand-gold text-sm">Real-World Sales Closer Technique:</h4>
                  <p className="mt-1 font-light">
                    When pitching, look {selectedBusiness.ownerName} in the eye and say: 
                    <strong className="text-brand-charcoal block bg-brand-cream p-3 rounded border border-brand-beige italic my-2.5 select-text font-serif text-xs leading-normal font-normal">
                      "Marcus, your recurring Care Plan is just ${monthlyRetainer} a month. Since your average client spends ${customAov}, you only need exactly {retainerBreakEvenQty} extra transaction{retainerBreakEvenQty > 1 ? 's' : ''} a month to make this website completely free. That is less than one client a {customAov < 20 ? 'day' : 'week'}! Everything after that is 100% pure profit for {selectedBusiness.name}."
                    </strong>
                    This reframes a technical ongoing cost into a highly attainable sales milestone. 90% of business owners say yes to this math.
                  </p>
                </div>
              </div>

              {/* Freelancer Target Breakdown */}
              <div className="p-5 rounded border border-brand-beige">
                <h4 className="text-[10px] font-bold text-brand-taupe uppercase tracking-widest mb-3 flex items-center gap-1.5">
                  <Award size={14} className="text-brand-gold" />
                  Your Path to ${incomeGoal}/Month
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1.5 p-3.5 rounded bg-brand-cream/25 border border-brand-beige">
                    <span className="font-serif font-bold text-brand-charcoal block">The Active Hustler Model (50% upfront, 50% recurring)</span>
                    <p className="text-brand-taupe leading-relaxed font-light">
                      Sell just <strong className="text-brand-charcoal font-bold">{monthlyBuildsRequired} new website{monthlyBuildsRequired > 1 ? 's' : ''} per month</strong> (making ${monthlyBuildsRequired * upfrontFee}) and build up to maintaining <strong className="text-brand-charcoal font-bold">{activeRetainerClientsRequired} active care retainer clients</strong> (making ${activeRetainerClientsRequired * monthlyRetainer}/mo).
                    </p>
                  </div>

                  <div className="space-y-1.5 p-3.5 rounded bg-brand-cream/25 border border-brand-beige">
                    <span className="font-serif font-bold text-brand-charcoal block">The Pure Passive Retainer Model (100% recurring)</span>
                    <p className="text-brand-taupe leading-relaxed font-light">
                      Scale your portfolio over 12-18 months to <strong className="text-brand-charcoal font-bold">{pureRetainerClientsRequired} ongoing care clients</strong>. At this point, you collect <strong className="text-brand-charcoal font-bold">${pureRetainerClientsRequired * monthlyRetainer}/mo</strong> purely on autopilot without needing to find any new clients.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* 4. LOCAL SEO SUITE */}
          {activeTab === 'seo' && (
            <motion.div
              key="seo"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Header card */}
              <div className="p-5 bg-brand-cream/40 rounded-xl border border-brand-beige space-y-3">
                <div className="flex items-center gap-2">
                  <Globe className="text-brand-gold" size={18} />
                  <h3 className="font-serif font-bold text-brand-charcoal text-sm">Local Search Optimization Strategy</h3>
                </div>
                <p className="text-xs text-brand-taupe leading-relaxed font-light">
                  Websites aren't just beautiful business cards — they are active customer acquisition pipelines. This engine simulates the local search environment, allowing you to build and demonstrate a pristine SEO strategy for <strong className="text-brand-charcoal font-bold">{selectedBusiness.name}</strong>.
                </p>
                <div className="text-[11px] bg-brand-gold/10 p-3 rounded border border-brand-gold/15 text-brand-charcoal leading-relaxed">
                  <strong className="font-bold text-brand-charcoal">Pitch Strategy:</strong> Show this SEO panel to {selectedBusiness.ownerName}. Point out how your site design incorporates their local neighborhood focus keyword in headings, menu schema, and meta-tags. Clients happily pay an ongoing <strong className="text-brand-gold font-bold">${monthlyRetainer}/mo</strong> retainer when they see exactly how you protect their local ranking!
                </div>
              </div>

              {/* Grid: Keywords & Google SERP Preview */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                
                {/* Panel A: Dynamic Keyword Strategy */}
                <div className="p-5 rounded-xl border border-brand-beige bg-white space-y-4">
                  <div className="flex justify-between items-center border-b border-brand-beige pb-2">
                    <div className="flex items-center gap-1.5">
                      <Search size={15} className="text-brand-gold" />
                      <h4 className="text-[11px] font-bold text-brand-charcoal uppercase tracking-wider">Identified Local Keywords</h4>
                    </div>
                    <span className="text-[10px] text-brand-taupe bg-brand-cream px-2 py-0.5 rounded font-mono">
                      {activeKeywords.length} targets
                    </span>
                  </div>

                  <p className="text-[11px] text-brand-taupe leading-relaxed font-light">
                    These are hyper-targeted local terms matching the client's service offerings in their neighborhood (<strong className="text-brand-charcoal font-bold">{selectedBusiness.seo?.targetLocation || "Local Area"}</strong>).
                  </p>

                  {/* Keyword list */}
                  <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                    {activeKeywords.map((kw, idx) => (
                      <div key={idx} className="flex items-center justify-between p-2.5 bg-brand-cream/15 border border-brand-beige rounded hover:bg-brand-cream/30 transition-all text-xs">
                        <div className="space-y-0.5">
                          <span className="font-bold text-brand-charcoal font-sans flex items-center gap-1">
                            {kw.keyword}
                            {selectedBusiness.seo?.focusKeyword === kw.keyword && (
                              <span className="bg-brand-gold/10 text-brand-gold text-[8px] font-mono uppercase tracking-widest px-1 py-0.2 rounded font-bold">Focus</span>
                            )}
                          </span>
                          <div className="flex items-center gap-2 text-[9px] text-brand-taupe font-mono">
                            <span>Vol: {kw.volume}</span>
                            <span>•</span>
                            <span className={kw.difficulty === 'Low' ? 'text-green-600 font-bold' : kw.difficulty === 'Medium' ? 'text-amber-600 font-bold' : 'text-red-600 font-bold'}>Diff: {kw.difficulty}</span>
                            <span>•</span>
                            <span>Intent: {kw.intent}</span>
                          </div>
                        </div>

                        {/* Delete button only for custom added keywords */}
                        {idx >= (selectedBusiness.seo?.keywords.length || 0) && (
                          <button
                            onClick={() => handleDeleteCustomKeyword(idx - (selectedBusiness.seo?.keywords.length || 0))}
                            className="p-1 text-red-600 hover:bg-red-50 rounded shrink-0 cursor-pointer"
                            title="Delete Keyword"
                          >
                            <Trash2 size={11} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Add keyword form */}
                  <form onSubmit={handleAddCustomKeyword} className="pt-2 border-t border-brand-beige flex gap-1.5">
                    <input
                      type="text"
                      placeholder="Add competitor keyword... (e.g. coffee shop near me)"
                      value={newKwText}
                      onChange={(e) => setNewKwText(e.target.value)}
                      className="flex-grow p-2 border border-brand-beige rounded text-xs bg-brand-cream/10 text-brand-charcoal focus:outline-none focus:border-brand-gold"
                    />
                    <button
                      type="submit"
                      className="p-2 bg-brand-gold hover:bg-brand-charcoal text-white rounded transition-colors cursor-pointer shrink-0"
                    >
                      <Plus size={14} />
                    </button>
                  </form>
                </div>

                {/* Panel B: Live Google SERP (Google Search Results) Simulator */}
                <div className="p-5 rounded-xl border border-brand-beige bg-white space-y-4">
                  <div className="flex justify-between items-center border-b border-brand-beige pb-2">
                    <div className="flex items-center gap-1.5">
                      <Smartphone size={15} className="text-brand-gold" />
                      <h4 className="text-[11px] font-bold text-brand-charcoal uppercase tracking-wider">Google SERP Snippet Preview</h4>
                    </div>

                    {/* Desktop/Mobile Device Switcher */}
                    <div className="flex items-center gap-1 bg-brand-cream p-0.5 rounded border border-brand-beige text-[9px] font-bold uppercase tracking-wider">
                      <button
                        type="button"
                        onClick={() => setSerpDevice('mobile')}
                        className={`p-1 px-1.5 rounded transition-all flex items-center gap-1 cursor-pointer ${serpDevice === 'mobile' ? 'bg-white text-brand-charcoal shadow-xs' : 'text-brand-taupe'}`}
                      >
                        <Smartphone size={10} />
                        <span>Mobile</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSerpDevice('desktop')}
                        className={`p-1 px-1.5 rounded transition-all flex items-center gap-1 cursor-pointer ${serpDevice === 'desktop' ? 'bg-white text-brand-charcoal shadow-xs' : 'text-brand-taupe'}`}
                      >
                        <Laptop size={10} />
                        <span>Desktop</span>
                      </button>
                    </div>
                  </div>

                  <p className="text-[11px] text-brand-taupe leading-relaxed font-light">
                    This is how the customized SEO Meta Title & Meta Description render inside Google Search results. (Edit these in the Client Customizer side panel!).
                  </p>

                  {/* SERP Wrapper */}
                  <div className="p-4 bg-[#f8f9fa] border border-neutral-200 rounded-lg space-y-1.5 select-text">
                    {serpDevice === 'mobile' ? (
                      // Google Mobile Preview
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-[10px] text-neutral-600">
                          <div className="w-4 h-4 bg-white border border-neutral-200 rounded-full flex items-center justify-center text-[8px] font-mono font-bold text-brand-gold shadow-xs">G</div>
                          <div className="truncate">
                            <span className="text-[#202124] block leading-none">https://{selectedBusiness.name.toLowerCase().replace(/[^a-z0-9]/g, "") || "localbiz"}.com</span>
                            <span className="text-neutral-500 text-[8px] block mt-0.5 leading-none">Google Search › Local Pack</span>
                          </div>
                        </div>
                        <h5 className="text-[15px] text-[#1a0dab] font-sans hover:underline leading-tight mt-1 cursor-pointer">
                          {selectedBusiness.seo?.metaTitle || `${selectedBusiness.name} | ${selectedBusiness.tagline}`}
                        </h5>
                        <p className="text-[12px] text-[#4d5156] font-sans leading-normal">
                          {selectedBusiness.seo?.metaDescription || selectedBusiness.description}
                        </p>
                      </div>
                    ) : (
                      // Google Desktop Preview
                      <div className="space-y-1 font-sans">
                        <div className="text-[11px] text-neutral-600 flex items-center gap-1">
                          <span>https://{selectedBusiness.name.toLowerCase().replace(/[^a-z0-9]/g, "") || "localbiz"}.com</span>
                          <span className="text-[9px]">▼</span>
                        </div>
                        <h5 className="text-[18px] text-[#1a0dab] font-sans hover:underline leading-tight cursor-pointer">
                          {selectedBusiness.seo?.metaTitle || `${selectedBusiness.name} | ${selectedBusiness.tagline}`}
                        </h5>
                        <p className="text-[13px] text-[#4d5156] leading-normal font-light">
                          {selectedBusiness.seo?.metaDescription || selectedBusiness.description}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Character Length Audit */}
                  <div className="grid grid-cols-2 gap-3 text-[10px] font-mono p-3 bg-brand-cream/15 border border-brand-beige rounded">
                    <div>
                      <span className="text-brand-taupe block font-bold">TITLE LENGTH</span>
                      <div className="flex items-center gap-1.5 mt-1">
                        <div className={`w-2 h-2 rounded-full ${
                          (selectedBusiness.seo?.metaTitle.length || 0) >= 45 && (selectedBusiness.seo?.metaTitle.length || 0) <= 65
                            ? 'bg-green-500' : 'bg-amber-500'
                        }`}></div>
                        <span className="text-brand-charcoal font-bold">{(selectedBusiness.seo?.metaTitle.length || 0)} chars</span>
                      </div>
                      <span className="text-[8px] text-brand-taupe block mt-0.5">Recommended: 50–60 characters.</span>
                    </div>

                    <div>
                      <span className="text-brand-taupe block font-bold">META DESC LENGTH</span>
                      <div className="flex items-center gap-1.5 mt-1">
                        <div className={`w-2 h-2 rounded-full ${
                          (selectedBusiness.seo?.metaDescription.length || 0) >= 110 && (selectedBusiness.seo?.metaDescription.length || 0) <= 165
                            ? 'bg-green-500' : 'bg-amber-500'
                        }`}></div>
                        <span className="text-brand-charcoal font-bold">{(selectedBusiness.seo?.metaDescription.length || 0)} chars</span>
                      </div>
                      <span className="text-[8px] text-brand-taupe block mt-0.5">Recommended: 120–160 characters.</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Sitemap & Structured Data JSON-LD Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                
                {/* Panel C: Professional Dynamic Sitemap.xml */}
                <div className="p-5 rounded-xl border border-brand-beige bg-white space-y-3 flex flex-col">
                  <div className="flex justify-between items-center border-b border-brand-beige pb-2">
                    <div className="flex items-center gap-1.5">
                      <FileCode size={15} className="text-brand-gold" />
                      <h4 className="text-[11px] font-bold text-brand-charcoal uppercase tracking-wider">XML Sitemap Generator</h4>
                    </div>
                    
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(generatedSitemapXml);
                        setCopiedSitemap(true);
                        setTimeout(() => setCopiedSitemap(false), 2000);
                      }}
                      className="text-[9px] font-bold uppercase tracking-wider bg-brand-cream border border-brand-beige p-1 px-2.5 rounded hover:bg-brand-charcoal hover:text-white transition-all cursor-pointer flex items-center gap-1 outline-none"
                    >
                      {copiedSitemap ? <Check size={10} className="text-green-500" /> : <Copy size={10} />}
                      <span>{copiedSitemap ? 'Copied' : 'Copy XML'}</span>
                    </button>
                  </div>

                  <p className="text-[11px] text-brand-taupe leading-relaxed font-light">
                    Sitemaps map out the structure of your website, guiding crawler bots so that your services are fully indexed. This sitemap updates in real-time as you add service categories!
                  </p>

                  <div className="bg-brand-dark p-3.5 rounded-lg border border-brand-charcoal flex-grow min-h-[180px] max-h-64 overflow-y-auto font-mono text-[9px] text-green-400 leading-normal select-all">
                    <pre className="whitespace-pre-wrap">{generatedSitemapXml}</pre>
                  </div>
                </div>

                {/* Panel D: Local Business Schema (JSON-LD) Markup */}
                <div className="p-5 rounded-xl border border-brand-beige bg-white space-y-3 flex flex-col">
                  <div className="flex justify-between items-center border-b border-brand-beige pb-2">
                    <div className="flex items-center gap-1.5">
                      <FileCode size={15} className="text-brand-gold" />
                      <h4 className="text-[11px] font-bold text-brand-charcoal uppercase tracking-wider">JSON-LD Local Schema</h4>
                    </div>
                    
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(generatedSchemaJson);
                        setCopiedSchema(true);
                        setTimeout(() => setCopiedSchema(false), 2000);
                      }}
                      className="text-[9px] font-bold uppercase tracking-wider bg-brand-cream border border-brand-beige p-1 px-2.5 rounded hover:bg-brand-charcoal hover:text-white transition-all cursor-pointer flex items-center gap-1 outline-none"
                    >
                      {copiedSchema ? <Check size={10} className="text-green-500" /> : <Copy size={10} />}
                      <span>{copiedSchema ? 'Copied' : 'Copy JSON'}</span>
                    </button>
                  </div>

                  <p className="text-[11px] text-brand-taupe leading-relaxed font-light">
                    Structured Schema markup feeds search engines direct data regarding operating hours, price index, location coordinates, and reviews, powering Google's Rich Snippet visual cards.
                  </p>

                  <div className="bg-brand-dark p-3.5 rounded-lg border border-brand-charcoal flex-grow min-h-[180px] max-h-64 overflow-y-auto font-mono text-[9px] text-amber-300 leading-normal select-all">
                    <pre className="whitespace-pre-wrap">{generatedSchemaJson}</pre>
                  </div>
                </div>

              </div>

              {/* Panel E: Local Mobile Compatibility & Core Web Vitals Checker */}
              <div className="p-5 rounded-xl border border-brand-beige bg-white space-y-4">
                <div className="flex items-center gap-1.5 border-b border-brand-beige pb-2">
                  <CheckSquare size={15} className="text-brand-gold" />
                  <h4 className="text-[11px] font-bold text-brand-charcoal uppercase tracking-wider">Mobile-Friendliness & Speed Compliance Checklist</h4>
                </div>

                <p className="text-[11px] text-brand-taupe leading-relaxed font-light">
                  Google prioritizes **Mobile-First Indexing**. An un-responsive or slow layout will never rank in the Top 3 map pack, regardless of its content depth.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 bg-green-500/5 p-2 rounded border border-green-500/15">
                      <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center text-white text-[9px] font-bold shrink-0">✓</div>
                      <div>
                        <span className="font-bold text-brand-charcoal block text-[11px]">Viewport Tag Present</span>
                        <span className="text-[9px] text-brand-taupe block">Ensures appropriate styling width match across standard screens.</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 bg-green-500/5 p-2 rounded border border-green-500/15">
                      <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center text-[#3b82f6] text-[9px] font-bold shrink-0">✓</div>
                      <div>
                        <span className="font-bold text-brand-charcoal block text-[11px]">Desktop & Mobile Fluidity</span>
                        <span className="text-[9px] text-brand-taupe block">Layout resizes smoothly down to 320px with custom flex/grid structures.</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 bg-green-500/5 p-2 rounded border border-green-500/15">
                      <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center text-white text-[9px] font-bold shrink-0">✓</div>
                      <div>
                        <span className="font-bold text-brand-charcoal block text-[11px]">Minimum Touch Target Area (&ge;44px)</span>
                        <span className="text-[9px] text-brand-taupe block">Ensures fingers can tap buttons cleanly without overlap errors.</span>
                      </div>
                    </div>
                  </div>

                  {/* Core Web Vitals Visual Meter */}
                  <div className="p-4 bg-brand-cream/25 border border-brand-beige rounded-xl flex items-center justify-between gap-4">
                    <div className="space-y-1">
                      <span className="font-serif font-bold text-brand-charcoal text-xs block">Simulated Core Web Vitals</span>
                      <p className="text-[10px] text-brand-taupe leading-normal">
                        Your compiled site achieves a pristine Lighthouse speed compliance rating!
                      </p>
                      <div className="flex gap-3 text-[10px] font-mono text-brand-taupe">
                        <div>
                          <span className="block text-[8px] text-brand-taupe/75">LCP (Speed)</span>
                          <span className="text-green-600 font-bold">1.1s (Good)</span>
                        </div>
                        <div>
                          <span className="block text-[8px] text-brand-taupe/75">CLS (Shift)</span>
                          <span className="text-green-600 font-bold">0.01 (Good)</span>
                        </div>
                        <div>
                          <span className="block text-[8px] text-brand-taupe/75">TBT (Block)</span>
                          <span className="text-green-600 font-bold">45ms (Good)</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-center justify-center shrink-0 w-16 h-16 rounded-full border-4 border-green-500 bg-white shadow-xs">
                      <span className="text-lg font-bold text-green-600 leading-none">99</span>
                      <span className="text-[7px] uppercase tracking-widest text-brand-taupe mt-0.5 leading-none font-mono">Performance</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
