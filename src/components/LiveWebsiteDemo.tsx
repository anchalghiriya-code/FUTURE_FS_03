import React, { useState, useMemo } from 'react';
import { 
  MapPin, Phone, Clock, Mail, Plus, Trash2, Edit2, Settings, 
  X, ChevronRight, Star, CheckCircle, Calendar, Sparkles, 
  Coffee, Dumbbell, Flower, Sliders, ChevronDown, Check, User, CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BusinessProfile, ServiceItem } from '../types';

interface LiveWebsiteDemoProps {
  business: BusinessProfile;
  onUpdateBusiness: (updated: BusinessProfile) => void;
}

export default function LiveWebsiteDemo({ business, onUpdateBusiness }: LiveWebsiteDemoProps) {
  const [editorOpen, setEditorOpen] = useState<boolean>(false);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  
  // Customizer local edits
  const [editName, setEditName] = useState(business.name);
  const [editTagline, setEditTagline] = useState(business.tagline);
  const [editDescription, setEditDescription] = useState(business.description);
  const [editStory, setEditStory] = useState(business.aboutStory);
  const [editAddress, setEditAddress] = useState(business.contact.address);
  const [editPhone, setEditPhone] = useState(business.contact.phone);
  const [editEmail, setEditEmail] = useState(business.contact.email);
  const [editHours, setEditHours] = useState(business.contact.hours);

  // SEO configuration states
  const [editSeoTitle, setEditSeoTitle] = useState(business.seo?.metaTitle || "");
  const [editSeoDesc, setEditSeoDesc] = useState(business.seo?.metaDescription || "");
  const [editSeoFocus, setEditSeoFocus] = useState(business.seo?.focusKeyword || "");
  const [editSeoLocation, setEditSeoLocation] = useState(business.seo?.targetLocation || "");

  // New service item fields
  const [newServiceName, setNewServiceName] = useState('');
  const [newServiceDesc, setNewServiceDesc] = useState('');
  const [newServicePrice, setNewServicePrice] = useState<number>(10);
  const [newServiceCat, setNewServiceCat] = useState('');

  // Interactive booking/checkout modal state
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);
  const [selectedBookingItem, setSelectedBookingItem] = useState<ServiceItem | null>(null);
  const [simulatedComplete, setSimulatedComplete] = useState<boolean>(false);
  const [bookingName, setBookingName] = useState<string>('');
  const [bookingContact, setBookingContact] = useState<string>('');
  const [bookingNotes, setBookingNotes] = useState<string>('');

  // Synchronize state when the business profile is swapped
  React.useEffect(() => {
    setEditName(business.name);
    setEditTagline(business.tagline);
    setEditDescription(business.description);
    setEditStory(business.aboutStory);
    setEditAddress(business.contact.address);
    setEditPhone(business.contact.phone);
    setEditEmail(business.contact.email);
    setEditHours(business.contact.hours);
    
    // SEO syncing
    setEditSeoTitle(business.seo?.metaTitle || "");
    setEditSeoDesc(business.seo?.metaDescription || "");
    setEditSeoFocus(business.seo?.focusKeyword || "");
    setEditSeoLocation(business.seo?.targetLocation || "");

    setActiveCategory('All');
    setBookingModalOpen(false);
    setSimulatedComplete(false);
  }, [business]);

  // Dynamically update document title to simulate true head tag SEO behavior!
  React.useEffect(() => {
    if (editSeoTitle) {
      document.title = editSeoTitle;
    } else if (business.seo?.metaTitle) {
      document.title = business.seo.metaTitle;
    }
  }, [editSeoTitle, business]);

  // Determine available categories from the business services
  const categories = useMemo(() => {
    const cats = new Set(business.services.map(s => s.category));
    return ['All', ...Array.from(cats)];
  }, [business.services]);

  // Apply basic color schemes based on themeColor property
  const themeStyles = useMemo(() => {
    switch (business.themeColor) {
      case 'amber': // Cozy warm cafe
        return {
          bg: 'bg-[#faf8f5]',
          primaryText: 'text-brand-charcoal',
          accentBg: 'bg-brand-gold',
          accentText: 'text-brand-gold',
          badgeBg: 'bg-brand-gold/10 text-brand-gold border-brand-gold/20',
          gradient: 'from-[#2D2926]/90 to-[#1A1816]/95',
          buttonClass: 'bg-brand-gold hover:bg-brand-charcoal text-white font-bold uppercase tracking-widest text-[10px] py-3 px-6 rounded-none',
          buttonOutline: 'border-brand-gold text-brand-gold hover:bg-brand-gold/5 font-bold uppercase tracking-widest text-[10px] py-3 px-6 rounded-none',
          navBg: 'bg-white/95 border-brand-beige',
          cardBg: 'bg-white border-brand-beige shadow-xs'
        };
      case 'emerald': // Bold gym
        return {
          bg: 'bg-[#f4f7f5]',
          primaryText: 'text-[#142d1b]',
          accentBg: 'bg-emerald-700',
          accentText: 'text-emerald-700',
          badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-150',
          gradient: 'from-[#142d1b]/95 to-[#050b07]/98',
          buttonClass: 'bg-emerald-700 hover:bg-[#142d1b] text-white font-bold uppercase tracking-wider text-[10px] py-3 px-6 rounded',
          buttonOutline: 'border-emerald-700 text-emerald-700 hover:bg-emerald-750/5 font-bold uppercase tracking-wider text-[10px] py-3 px-6 rounded',
          navBg: 'bg-white/95 border-emerald-100',
          cardBg: 'bg-white border-emerald-100 shadow-xs'
        };
      case 'rose': // Tranquil spa
        return {
          bg: 'bg-[#faf6f6]',
          primaryText: 'text-[#4c3535]',
          accentBg: 'bg-[#a37070]',
          accentText: 'text-[#a37070]',
          badgeBg: 'bg-[#a37070]/10 text-[#a37070] border-[#a37070]/20',
          gradient: 'from-[#4c3535]/90 to-[#1d1212]/95',
          buttonClass: 'bg-[#a37070] hover:bg-[#8f5d5d] text-white font-bold uppercase tracking-wider text-[10px] py-3 px-6 rounded-full',
          buttonOutline: 'border-[#a37070] text-[#a37070] hover:bg-[#a37070]/5 font-bold uppercase tracking-wider text-[10px] py-3 px-6 rounded-full',
          navBg: 'bg-white/95 border-[#f5ecec]',
          cardBg: 'bg-white border-[#f5ecec]'
        };
      default:
        return {
          bg: 'bg-neutral-50',
          primaryText: 'text-neutral-900',
          accentBg: 'bg-indigo-600',
          accentText: 'text-indigo-600',
          badgeBg: 'bg-indigo-50 text-indigo-800 border-indigo-205',
          gradient: 'from-neutral-900 to-neutral-950',
          buttonClass: 'bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6',
          buttonOutline: 'border-indigo-600 text-indigo-600 font-bold py-3 px-6',
          navBg: 'bg-white',
          cardBg: 'bg-white border-neutral-200'
        };
    }
  }, [business.themeColor]);

  // Handle saving primary textual customizer edits
  const handleSaveTextChanges = () => {
    onUpdateBusiness({
      ...business,
      name: editName,
      tagline: editTagline,
      description: editDescription,
      aboutStory: editStory,
      contact: {
        address: editAddress,
        phone: editPhone,
        email: editEmail,
        hours: editHours
      },
      seo: {
        ...business.seo,
        metaTitle: editSeoTitle,
        metaDescription: editSeoDesc,
        focusKeyword: editSeoFocus,
        targetLocation: editSeoLocation
      }
    });
  };

  // Add a new service item
  const handleAddService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newServiceName || !newServicePrice) return;

    const newItem: ServiceItem = {
      id: 'custom_' + Date.now(),
      name: newServiceName,
      description: newServiceDesc || 'No description provided.',
      price: Number(newServicePrice),
      category: newServiceCat || 'Other'
    };

    onUpdateBusiness({
      ...business,
      services: [...business.services, newItem]
    });

    setNewServiceName('');
    setNewServiceDesc('');
    setNewServicePrice(10);
    setNewServiceCat('');
  };

  // Delete a service item
  const handleDeleteService = (id: string) => {
    onUpdateBusiness({
      ...business,
      services: business.services.filter(s => s.id !== id)
    });
  };

  // Filtered services
  const filteredServices = useMemo(() => {
    if (activeCategory === 'All') return business.services;
    return business.services.filter(s => s.category === activeCategory);
  }, [business.services, activeCategory]);

  // Open booking modal
  const openBooking = (item: ServiceItem) => {
    setSelectedBookingItem(item);
    setBookingModalOpen(true);
    setSimulatedComplete(false);
    setBookingName('');
    setBookingContact('');
    setBookingNotes('');
  };

  // Submit Simulated Action Form
  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setSimulatedComplete(true);
  };

  // Live Operating Status Calculator (Realism detail!)
  const isCurrentlyOpen = useMemo(() => {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday, 1 = Mon, etc.
    const hour = now.getHours();

    if (business.id === 'cafe') {
      // Mon-Fri: 6:30 - 16:00, Sat-Sun: 7:30 - 17:00
      if (day >= 1 && day <= 5) {
        return hour >= 6.5 && hour < 16;
      } else {
        return hour >= 7.5 && hour < 17;
      }
    } else if (business.id === 'gym') {
      // Mon-Fri: 5:00 - 21:00, Sat: 7:00 - 16:00, Sunday Closed
      if (day === 0) return false;
      if (day >= 1 && day <= 5) {
        return hour >= 5 && hour < 21;
      }
      return hour >= 7 && hour < 16;
    } else {
      // Spa: Tue-Sat: 9:00 - 19:00, Sun: 10:00 - 16:00, Monday Closed
      if (day === 1) return false;
      if (day === 0) {
        return hour >= 10 && hour < 16;
      }
      return hour >= 9 && hour < 19;
    }
  }, [business.id]);

  return (
    <div className={`relative rounded-xl border border-brand-beige overflow-hidden shadow-sm ${themeStyles.bg} flex flex-col h-full`} id="live-website-demo-root">
      
      {/* Dynamic Demo Top Bar (Always Visible) */}
      <div className="bg-brand-dark text-white px-4 py-3 flex items-center justify-between border-b border-brand-charcoal/30">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse"></span>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-beige">Live Client Mockup Preview</span>
          <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-brand-charcoal text-[9px] font-mono border border-brand-gold/20 text-brand-beige">
            {business.themeColor === 'amber' ? 'Aesthetic-Warm' : business.themeColor === 'emerald' ? 'Iron-Grit' : 'Pure-Serenity'}
          </span>
        </div>

        {/* Customizer Slider Button */}
        <button
          onClick={() => setEditorOpen(!editorOpen)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-brand-gold hover:bg-white hover:text-brand-charcoal text-white font-bold text-[10px] uppercase tracking-wider transition-all shadow-xs cursor-pointer"
          id="toggle-customizer-panel"
        >
          <Sliders size={12} />
          <span>{editorOpen ? 'Hide Live Editor' : 'Open Live Editor'}</span>
        </button>
      </div>

      {/* Main Container: Website Content + Editor Slider Side-By-Side */}
      <div className="flex flex-grow relative overflow-hidden">
        
        {/* Rendered Mockup Website */}
        <div className="flex-grow overflow-y-auto max-h-[800px] scrollbar-thin select-none">
          
          {/* Mockup Header Navigation */}
          <nav className={`sticky top-0 z-10 ${themeStyles.navBg} backdrop-blur-md px-6 py-4 border-b flex items-center justify-between shadow-xs transition-all`}>
            <div className="flex items-center gap-2">
              <div className={`p-1.5 rounded-none ${themeStyles.accentBg} text-white`}>
                {business.id === 'cafe' ? <Coffee size={18} /> : business.id === 'gym' ? <Dumbbell size={18} /> : <Flower size={18} />}
              </div>
              <span className={`font-serif font-bold text-base tracking-tight ${themeStyles.primaryText}`}>
                {business.name}
              </span>
            </div>

            <div className="hidden md:flex items-center gap-6 text-[10px] uppercase tracking-widest font-bold text-[#5c554e]">
              <a href="#services-view" className="hover:text-brand-gold transition-colors">Services</a>
              <a href="#story-view" className="hover:text-brand-gold transition-colors">Our Story</a>
              <a href="#location-view" className="hover:text-brand-gold transition-colors">Location</a>
            </div>

            {/* Simulated Live Action Button */}
            <button
              onClick={() => {
                if (business.services.length > 0) {
                  openBooking(business.services[0]);
                } else {
                  setBookingModalOpen(true);
                }
              }}
              className={`px-4 py-2 rounded-none text-[10px] uppercase tracking-widest font-bold transition-all shadow-xs cursor-pointer ${themeStyles.buttonClass}`}
            >
              {business.id === 'cafe' ? 'Order Ahead' : business.id === 'gym' ? 'Register Online' : 'Secure Booking'}
            </button>
          </nav>

          {/* Hero Section */}
          <header className="relative bg-brand-dark text-white overflow-hidden py-16 md:py-24">
            {/* Absolute visual Unsplash Background */}
            <div className="absolute inset-0 opacity-40 mix-blend-multiply">
              <img 
                src={business.heroImage} 
                alt="Business Backdrop" 
                className="w-full h-full object-cover object-center scale-105 filter blur-[0.5px]"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="relative max-w-4xl mx-auto px-6 text-center space-y-6">
              {/* Special live calculated open indicator */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-none bg-[#1A1816]/90 backdrop-blur border border-white/10 text-[10px] font-bold uppercase tracking-wider mx-auto">
                <span className={`w-1.5 h-1.5 rounded-full ${isCurrentlyOpen ? 'bg-green-500' : 'bg-red-500 animate-pulse'}`}></span>
                <span className="text-brand-beige">
                  {isCurrentlyOpen ? '🟢 OPEN RIGHT NOW' : '🔴 CLOSED FOR THE DAY'}
                </span>
                <span className="text-white/30">|</span>
                <span className="text-brand-beige font-mono text-[10px] font-normal">{business.contact.hours.split('|')[0]}</span>
              </div>

              <h1 className="text-3xl md:text-5xl font-serif font-bold tracking-tight leading-tight text-white">
                {business.name}
              </h1>
              
              <p className="text-brand-beige/95 text-sm md:text-lg max-w-xl mx-auto font-serif italic font-light leading-relaxed">
                "{business.tagline}"
              </p>

              <p className="text-brand-beige/70 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed font-light">
                {business.description}
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={() => {
                    const el = document.getElementById('services-view');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`px-6 py-3 rounded-none text-[10px] uppercase tracking-widest font-bold w-full sm:w-auto transition-all cursor-pointer ${themeStyles.buttonClass}`}
                >
                  Explore Offerings
                </button>
                <a
                  href="#location-view"
                  className="px-6 py-3 rounded-none text-[10px] uppercase tracking-widest font-bold w-full sm:w-auto text-white border border-white/20 hover:bg-white/10 text-center transition-all bg-[#1A1816]/45"
                >
                  Contact & Location
                </a>
              </div>
            </div>
          </header>

          {/* Offerings Showcase Grid */}
          <section className="py-12 px-6 max-w-6xl mx-auto space-y-8" id="services-view">
            <div className="text-center max-w-xl mx-auto space-y-3">
              <span className={`text-[10px] font-bold tracking-widest uppercase ${themeStyles.accentText}`}>Our Curated Offerings</span>
              <h2 className={`text-2xl md:text-3xl font-serif font-bold tracking-tight ${themeStyles.primaryText}`}>
                {business.id === 'cafe' ? 'Fresh Brews & Daily Bakery' : business.id === 'gym' ? 'High-Performance Programs' : 'Tailored Therapeutic Treatments'}
              </h2>
              <p className="text-brand-taupe text-xs leading-relaxed font-light">
                Customized, high-quality, and crafted with professional expertise. Select any item to test our interactive checkout booking simulator!
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center justify-center gap-1.5 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 text-[10px] uppercase tracking-wider font-bold rounded transition-all cursor-pointer ${
                    activeCategory === cat
                      ? `${themeStyles.accentBg} text-white shadow-xs`
                      : 'border border-brand-beige bg-white text-brand-taupe hover:text-brand-charcoal'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Service Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {filteredServices.map((service) => (
                <motion.div
                  layout
                  key={service.id}
                  onClick={() => openBooking(service)}
                  className={`p-5 rounded-none border flex flex-col justify-between hover:shadow-md transition-all duration-200 cursor-pointer ${themeStyles.cardBg}`}
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-4">
                      <h3 className={`font-serif font-bold text-sm md:text-base ${themeStyles.primaryText}`}>
                        {service.name}
                      </h3>
                      <span className="font-serif font-bold text-sm text-brand-charcoal bg-brand-cream border border-brand-beige px-2 py-0.5 rounded-none shrink-0">
                        ${service.price.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-brand-taupe text-xs leading-relaxed font-light">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-4 flex items-center justify-between border-t border-dashed border-brand-beige mt-4 text-[10px] text-brand-taupe">
                    <span className={`px-2 py-0.5 rounded-none font-bold text-[9px] uppercase tracking-wider ${themeStyles.badgeBg}`}>
                      {service.category}
                    </span>
                    <span className={`font-bold flex items-center gap-1 group-hover:underline uppercase tracking-widest text-[9px] ${themeStyles.accentText}`}>
                      {business.id === 'cafe' ? 'Add Order' : business.id === 'gym' ? 'Choose Plan' : 'Book Session'}
                      <ChevronRight size={10} />
                    </span>
                  </div>
                </motion.div>
              ))}

              {filteredServices.length === 0 && (
                <div className="col-span-2 text-center py-12 text-brand-taupe text-xs italic font-light">
                  No services found in this category. Click "Open Live Editor" to add some!
                </div>
              )}
            </div>
          </section>

          {/* Owner Story / About Section */}
          <section className="bg-brand-cream/50 border-y border-brand-beige py-12 px-6" id="story-view">
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              {/* Owner Avatar Graphic */}
              <div className="md:col-span-4 flex flex-col items-center text-center space-y-3">
                <div className="w-32 h-32 rounded-none border border-brand-beige bg-white flex items-center justify-center font-serif font-bold text-brand-gold text-3xl shadow-sm overflow-hidden relative">
                  <div className="absolute inset-0 bg-brand-dark flex items-center justify-center text-white font-serif font-bold">
                    {business.ownerName.charAt(0)}
                  </div>
                </div>
                <div>
                  <h4 className={`font-serif font-bold text-sm ${themeStyles.primaryText}`}>{business.ownerName}</h4>
                  <p className="text-[9px] text-brand-taupe uppercase tracking-widest font-bold">{business.ownerRole}</p>
                </div>
              </div>

              {/* Backstory Copy */}
              <div className="md:col-span-8 space-y-4">
                <span className={`text-[10px] font-bold tracking-widest uppercase ${themeStyles.accentText}`}>The Backstory</span>
                <h3 className={`text-xl md:text-2xl font-serif font-bold tracking-tight ${themeStyles.primaryText}`}>
                  Behind the Vision
                </h3>
                <p className="text-brand-taupe text-xs md:text-sm leading-relaxed whitespace-pre-line font-light">
                  {business.aboutStory}
                </p>
                <div className="p-3 bg-white rounded border border-brand-beige text-xs flex items-center gap-2">
                  <Sparkles size={14} className="text-brand-gold shrink-0" />
                  <span className="text-brand-taupe font-serif italic">Proudly serving fresh quality to locals since 2021.</span>
                </div>
              </div>

            </div>
          </section>

          {/* Social Testimonials */}
          <section className="py-12 px-6 max-w-5xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <span className={`text-[10px] font-bold tracking-widest uppercase ${themeStyles.accentText}`}>Community Love</span>
              <h3 className={`text-2xl font-serif font-bold tracking-tight ${themeStyles.primaryText}`}>Trusted Locally</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {business.testimonials.map((t, idx) => (
                <div key={idx} className={`p-5 rounded-none border ${themeStyles.cardBg}`}>
                  <div className="flex gap-1 mb-2">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={12} className="fill-brand-gold text-brand-gold" />
                    ))}
                  </div>
                  <p className="text-xs text-brand-taupe italic font-serif leading-relaxed mb-4">
                    "{t.text}"
                  </p>
                  <div>
                    <h5 className={`font-serif font-bold text-xs ${themeStyles.primaryText}`}>{t.author}</h5>
                    <p className="text-[9px] text-brand-taupe uppercase tracking-wider">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Location, Contact Info & Active Map Placeholder */}
          <section className="py-12 px-6 bg-brand-dark text-white border-t border-brand-charcoal" id="location-view">
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              
              {/* Contact Details */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-serif font-bold tracking-tight mb-2">Visit Us Today</h3>
                  <p className="text-brand-beige/70 text-xs max-w-md font-light">
                    Stop by our physical storefront or get in touch for custom events, reservations, or program inquiries.
                  </p>
                </div>

                <div className="space-y-4 text-xs text-brand-beige/90">
                  <div className="flex gap-3 items-start">
                    <MapPin size={16} className={`${themeStyles.accentText} shrink-0 mt-0.5`} />
                    <div>
                      <h5 className="font-serif font-bold text-white">Address</h5>
                      <p className="mt-0.5 text-brand-beige/60 font-light">{business.contact.address}</p>
                    </div>
                  </div>

                  <div className="flex gap-3 items-start">
                    <Phone size={16} className={`${themeStyles.accentText} shrink-0 mt-0.5`} />
                    <div>
                      <h5 className="font-serif font-bold text-white">Phone</h5>
                      <p className="mt-0.5 text-brand-beige/60 font-light">{business.contact.phone}</p>
                    </div>
                  </div>

                  <div className="flex gap-3 items-start">
                    <Mail size={16} className={`${themeStyles.accentText} shrink-0 mt-0.5`} />
                    <div>
                      <h5 className="font-serif font-bold text-white">Email</h5>
                      <p className="mt-0.5 text-brand-beige/60 font-light">{business.contact.email}</p>
                    </div>
                  </div>

                  <div className="flex gap-3 items-start">
                    <Clock size={16} className={`${themeStyles.accentText} shrink-0 mt-0.5`} />
                    <div>
                      <h5 className="font-serif font-bold text-white">Operating Hours</h5>
                      <p className="mt-0.5 text-brand-beige/60 font-light">{business.contact.hours}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic Simulated Map */}
              <div className="h-60 rounded-none bg-brand-charcoal border border-[#333] overflow-hidden relative group">
                <div className="absolute inset-0 bg-[radial-gradient(#444_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>
                
                {/* Visual map pin centering */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                  <div className="relative animate-bounce">
                    <div className="w-10 h-10 rounded-none bg-brand-gold/15 flex items-center justify-center border border-brand-gold/30">
                      <div className="p-2 bg-brand-gold text-white shadow-md">
                        {business.id === 'cafe' ? <Coffee size={16} /> : business.id === 'gym' ? <Dumbbell size={16} /> : <Flower size={16} />}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-white mt-3 bg-brand-dark/95 px-2.5 py-1 border border-brand-gold/20">
                    {business.name}
                  </span>
                  <span className="text-[10px] text-brand-beige/60 mt-1 max-w-xs text-center leading-normal font-light">
                    {business.contact.address}
                  </span>
                </div>

                {/* Satellite overlay effect */}
                <div className="absolute bottom-3 right-3 bg-black/90 border border-brand-charcoal text-[8px] font-mono px-2 py-0.5 text-brand-gold/80 uppercase tracking-widest">
                  Google Maps Connected
                </div>
              </div>

            </div>
          </section>

          {/* Footing */}
          <footer className="bg-black text-brand-beige/30 text-[9px] uppercase tracking-widest text-center py-6 border-t border-[#111]">
            <p>© 2026 {business.name}. All Rights Reserved. Created professionally via LocalBiz Suite.</p>
          </footer>

        </div>

        {/* -------------------- EDITOR DRAWER / CUSTOMIZER PANEL (SIDE PANEL) -------------------- */}
        <AnimatePresence>
          {editorOpen && (
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 350, damping: 35 }}
              className="absolute right-0 top-0 bottom-0 w-full sm:w-[350px] bg-white border-l border-brand-beige shadow-2xl z-20 flex flex-col"
              id="customizer-editor-panel"
            >
              {/* Header */}
              <div className="bg-brand-cream px-4 py-3 border-b border-brand-beige flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-brand-charcoal font-serif font-bold text-xs">
                  <Settings size={14} className="text-brand-gold" />
                  <span>Client Customizer</span>
                </div>
                <button
                  onClick={() => setEditorOpen(false)}
                  className="p-1 hover:bg-brand-beige rounded text-brand-taupe cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>

              {/* Scrollable Form Content */}
              <div className="flex-grow overflow-y-auto p-4 space-y-5 text-xs">
                
                {/* Sales highlight note */}
                <div className="p-3 bg-brand-gold/10 rounded border border-brand-gold/25 text-brand-charcoal leading-relaxed">
                  <strong className="font-bold">Freelance Selling Tip:</strong> Open this editor during your pitch and say: <em>"Look how easy it is to update your menu or prices. You don't need to pay me a fee or edit any code yourself later!"</em> This completely eliminates the fear of high ongoing maintenance costs.
                </div>

                {/* Section A: Business Branding */}
                <div className="space-y-3">
                  <h4 className="font-serif font-bold text-brand-charcoal border-b border-brand-beige pb-1">Branding Details</h4>
                  
                  <div>
                    <label className="block text-brand-taupe font-bold uppercase tracking-wider text-[9px] mb-1">Business Name</label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => { setEditName(e.target.value); handleSaveTextChanges(); }}
                      onBlur={handleSaveTextChanges}
                      className="w-full p-2 border border-brand-beige rounded bg-brand-cream/30 text-brand-charcoal focus:outline-none focus:border-brand-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-brand-taupe font-bold uppercase tracking-wider text-[9px] mb-1">Slogan Tagline</label>
                    <input
                      type="text"
                      value={editTagline}
                      onChange={(e) => { setEditTagline(e.target.value); handleSaveTextChanges(); }}
                      onBlur={handleSaveTextChanges}
                      className="w-full p-2 border border-brand-beige rounded bg-brand-cream/30 text-brand-charcoal focus:outline-none focus:border-brand-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-brand-taupe font-bold uppercase tracking-wider text-[9px] mb-1">Headline Description</label>
                    <textarea
                      value={editDescription}
                      onChange={(e) => { setEditDescription(e.target.value); handleSaveTextChanges(); }}
                      onBlur={handleSaveTextChanges}
                      rows={2}
                      className="w-full p-2 border border-brand-beige rounded bg-brand-cream/30 text-brand-charcoal resize-none focus:outline-none focus:border-brand-gold"
                    />
                  </div>
                </div>

                {/* Section B: Service Items Manager */}
                <div className="space-y-3">
                  <h4 className="font-serif font-bold text-brand-charcoal border-b border-brand-beige pb-1">Manage Catalog & Services</h4>
                  
                  {/* Current Services List */}
                  <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                    {business.services.map((s) => (
                      <div key={s.id} className="flex items-center justify-between p-2 bg-brand-cream/15 rounded border border-brand-beige">
                        <div className="truncate pr-2">
                          <span className="font-bold text-brand-charcoal">{s.name}</span>
                          <span className="text-brand-taupe font-mono text-[9px] block">${s.price.toFixed(2)} | {s.category}</span>
                        </div>
                        <button
                          onClick={() => handleDeleteService(s.id)}
                          className="p-1 text-red-600 hover:bg-red-50 rounded shrink-0 cursor-pointer"
                          title="Delete Service"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Add New Service Form */}
                  <form onSubmit={handleAddService} className="p-3 bg-brand-cream rounded space-y-2 border border-brand-beige">
                    <span className="font-bold text-brand-charcoal block text-[9px] uppercase tracking-wider">Add New Offering</span>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Name (e.g. Latte)"
                        value={newServiceName}
                        onChange={(e) => setNewServiceName(e.target.value)}
                        className="p-1.5 border border-brand-beige rounded text-xs bg-white text-brand-charcoal focus:outline-none"
                        required
                      />
                      <input
                        type="number"
                        placeholder="Price"
                        step="0.01"
                        value={newServicePrice}
                        onChange={(e) => setNewServicePrice(Number(e.target.value))}
                        className="p-1.5 border border-brand-beige rounded text-xs bg-white text-brand-charcoal focus:outline-none"
                        required
                      />
                    </div>

                    <input
                      type="text"
                      placeholder="Category (e.g. Brews, Classes)"
                      value={newServiceCat}
                      onChange={(e) => setNewServiceCat(e.target.value)}
                      className="w-full p-1.5 border border-brand-beige rounded text-xs bg-white text-brand-charcoal focus:outline-none"
                    />

                    <input
                      type="text"
                      placeholder="Short description..."
                      value={newServiceDesc}
                      onChange={(e) => setNewServiceDesc(e.target.value)}
                      className="w-full p-1.5 border border-brand-beige rounded text-xs bg-white text-brand-charcoal focus:outline-none"
                    />

                    <button
                      type="submit"
                      className="w-full py-2 bg-brand-gold hover:bg-brand-charcoal text-white font-bold text-[9px] uppercase tracking-wider rounded transition-all flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Plus size={11} />
                      <span>Insert Item</span>
                    </button>
                  </form>
                </div>

                {/* Section C: Store Contact details */}
                <div className="space-y-3">
                  <h4 className="font-serif font-bold text-brand-charcoal border-b border-brand-beige pb-1">Contact & Hours</h4>
                  
                  <div>
                    <label className="block text-brand-taupe font-bold uppercase tracking-wider text-[9px] mb-1">Physical Address</label>
                    <input
                      type="text"
                      value={editAddress}
                      onChange={(e) => { setEditAddress(e.target.value); handleSaveTextChanges(); }}
                      onBlur={handleSaveTextChanges}
                      className="w-full p-2 border border-brand-beige rounded bg-brand-cream/30 text-brand-charcoal focus:outline-none focus:border-brand-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-brand-taupe font-bold uppercase tracking-wider text-[9px] mb-1">Operating Hours String</label>
                    <input
                      type="text"
                      value={editHours}
                      onChange={(e) => { setEditHours(e.target.value); handleSaveTextChanges(); }}
                      onBlur={handleSaveTextChanges}
                      className="w-full p-2 border border-brand-beige rounded bg-brand-cream/30 text-brand-charcoal focus:outline-none focus:border-brand-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-brand-taupe font-bold uppercase tracking-wider text-[9px] mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={editPhone}
                      onChange={(e) => { setEditPhone(e.target.value); handleSaveTextChanges(); }}
                      onBlur={handleSaveTextChanges}
                      className="w-full p-2 border border-brand-beige rounded bg-brand-cream/30 text-brand-charcoal focus:outline-none focus:border-brand-gold"
                    />
                  </div>
                </div>

                {/* Section D: Backstory */}
                <div className="space-y-3 pb-6">
                  <h4 className="font-serif font-bold text-brand-charcoal border-b border-brand-beige pb-1">Our Story</h4>
                  <textarea
                    value={editStory}
                    onChange={(e) => { setEditStory(e.target.value); handleSaveTextChanges(); }}
                    onBlur={handleSaveTextChanges}
                    rows={4}
                    className="w-full p-2 border border-brand-beige rounded bg-brand-cream/30 text-brand-charcoal resize-none focus:outline-none focus:border-brand-gold"
                  />
                </div>

                {/* Section E: SEO Configuration */}
                <div className="space-y-3 pb-6">
                  <h4 className="font-serif font-bold text-brand-charcoal border-b border-brand-beige pb-1 flex items-center gap-1">
                    <Sparkles size={12} className="text-brand-gold" />
                    <span>SEO Meta Configuration</span>
                  </h4>
                  <p className="text-[10px] text-brand-taupe leading-relaxed font-light">
                    These hidden tags dictate how search engines like Google read, rank, and present your local business to searchers.
                  </p>
                  
                  <div>
                    <label className="block text-brand-taupe font-bold uppercase tracking-wider text-[9px] mb-1">SEO Page Title</label>
                    <input
                      type="text"
                      value={editSeoTitle}
                      onChange={(e) => { setEditSeoTitle(e.target.value); }}
                      onBlur={handleSaveTextChanges}
                      placeholder="e.g. Best Pizza Downtown | Tony's"
                      className="w-full p-2 border border-brand-beige rounded bg-brand-cream/30 text-brand-charcoal focus:outline-none focus:border-brand-gold text-[11px]"
                    />
                    <span className="text-[9px] text-brand-taupe/70 mt-0.5 block">
                      Recommended: 50-60 characters. Current: {editSeoTitle.length}
                    </span>
                  </div>

                  <div>
                    <label className="block text-brand-taupe font-bold uppercase tracking-wider text-[9px] mb-1">Meta Description</label>
                    <textarea
                      value={editSeoDesc}
                      onChange={(e) => { setEditSeoDesc(e.target.value); }}
                      onBlur={handleSaveTextChanges}
                      rows={3}
                      placeholder="e.g. Stop by for the crispiest wood-fired pizza..."
                      className="w-full p-2 border border-brand-beige rounded bg-brand-cream/30 text-brand-charcoal resize-none focus:outline-none focus:border-brand-gold text-[11px]"
                    />
                    <span className="text-[9px] text-brand-taupe/70 mt-0.5 block">
                      Recommended: 120-160 characters. Current: {editSeoDesc.length}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-brand-taupe font-bold uppercase tracking-wider text-[9px] mb-1">Focus Keyword</label>
                      <input
                        type="text"
                        value={editSeoFocus}
                        onChange={(e) => { setEditSeoFocus(e.target.value); }}
                        onBlur={handleSaveTextChanges}
                        placeholder="e.g. pizza near me"
                        className="w-full p-1.5 border border-brand-beige rounded bg-brand-cream/30 text-brand-charcoal focus:outline-none focus:border-brand-gold text-[10px]"
                      />
                    </div>
                    <div>
                      <label className="block text-brand-taupe font-bold uppercase tracking-wider text-[9px] mb-1">Target Neighborhood</label>
                      <input
                        type="text"
                        value={editSeoLocation}
                        onChange={(e) => { setEditSeoLocation(e.target.value); }}
                        onBlur={handleSaveTextChanges}
                        placeholder="e.g. Downtown"
                        className="w-full p-1.5 border border-brand-beige rounded bg-brand-cream/30 text-brand-charcoal focus:outline-none focus:border-brand-gold text-[10px]"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleSaveTextChanges}
                    className="w-full py-2 bg-brand-charcoal text-white font-bold text-[9px] uppercase tracking-wider rounded hover:bg-brand-gold transition-colors cursor-pointer"
                  >
                    Save SEO Meta Config
                  </button>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* -------------------- INTERACTIVE INTERFACE MODAL (SIMULATOR FOR ACTION) -------------------- */}
      <AnimatePresence>
        {bookingModalOpen && (
          <div className="absolute inset-0 bg-brand-dark/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-none max-w-md w-full border border-brand-beige shadow-2xl overflow-hidden flex flex-col"
              id="booking-interactive-modal"
            >
              {/* Header */}
              <div className="px-5 py-4 bg-brand-cream border-b border-brand-beige flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1 rounded bg-brand-gold/15 text-brand-gold">
                    <Calendar size={14} />
                  </div>
                  <h4 className="font-serif font-bold text-brand-charcoal text-xs md:text-sm">
                    {business.id === 'cafe' ? 'Simulated Order-Ahead Desk' : business.id === 'gym' ? 'Online Sign-up Waiver' : 'Tranquility Appointment Scheduler'}
                  </h4>
                </div>
                <button
                  onClick={() => setBookingModalOpen(false)}
                  className="p-1 hover:bg-brand-cream rounded text-brand-taupe cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>

              {/* Body */}
              <div className="p-5 overflow-y-auto space-y-4">
                {!simulatedComplete ? (
                  <form onSubmit={handleSubmitBooking} className="space-y-4 text-xs">
                    
                    {/* Item highlight */}
                    {selectedBookingItem && (
                      <div className="p-3 bg-brand-cream border border-brand-beige rounded-none flex justify-between items-center">
                        <div>
                          <span className="font-serif font-bold text-brand-charcoal block">{selectedBookingItem.name}</span>
                          <span className="text-[9px] uppercase tracking-wider text-brand-taupe">{selectedBookingItem.category} Offering</span>
                        </div>
                        <span className="font-serif font-bold text-brand-gold text-sm">
                          ${selectedBookingItem.price.toFixed(2)}
                        </span>
                      </div>
                    )}

                    <div className="space-y-3">
                      <div>
                        <label className="block text-brand-taupe font-bold uppercase tracking-wider text-[9px] mb-1">Customer Name</label>
                        <input
                          type="text"
                          required
                          value={bookingName}
                          onChange={(e) => setBookingName(e.target.value)}
                          placeholder="Your Name (e.g. John Doe)"
                          className="w-full p-2.5 border border-brand-beige rounded-none bg-brand-cream/10 text-brand-charcoal text-xs focus:outline-none focus:border-brand-gold"
                        />
                      </div>

                      <div>
                        <label className="block text-brand-taupe font-bold uppercase tracking-wider text-[9px] mb-1">Phone or Email for Confirmation</label>
                        <input
                          type="text"
                          required
                          value={bookingContact}
                          onChange={(e) => setBookingContact(e.target.value)}
                          placeholder="Email or cell phone number"
                          className="w-full p-2.5 border border-brand-beige rounded-none bg-brand-cream/10 text-brand-charcoal text-xs focus:outline-none focus:border-brand-gold"
                        />
                      </div>

                      <div>
                        <label className="block text-brand-taupe font-bold uppercase tracking-wider text-[9px] mb-1">Special Notes / Requests</label>
                        <textarea
                          value={bookingNotes}
                          onChange={(e) => setBookingNotes(e.target.value)}
                          placeholder="Any preferences or instructions..."
                          rows={2}
                          className="w-full p-2.5 border border-brand-beige rounded-none bg-brand-cream/10 text-brand-charcoal text-xs resize-none focus:outline-none focus:border-brand-gold"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className={`w-full py-3 rounded-none font-bold text-[10px] uppercase tracking-widest transition-all shadow-xs cursor-pointer ${themeStyles.buttonClass}`}
                    >
                      {business.id === 'cafe' ? 'Confirm Simulated Checkout' : business.id === 'gym' ? 'Submit Waiver & Register' : 'Submit Booking Request'}
                    </button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-6 space-y-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center mx-auto border border-green-200">
                      <CheckCircle2 size={24} />
                    </div>
                    
                    <div className="space-y-1">
                      <h5 className="font-serif font-bold text-brand-charcoal text-sm">Interactive Demo Complete!</h5>
                      <p className="text-brand-taupe text-[11px] leading-relaxed max-w-xs mx-auto font-light">
                        This action has simulated a real local client order notification flow successfully!
                      </p>
                    </div>

                    {/* Show what the owner gets */}
                    <div className="p-3.5 bg-green-50 text-green-900 border border-green-150 rounded-none text-left text-xs leading-relaxed space-y-1.5 font-light">
                      <strong className="block font-serif font-bold text-green-950">What the Owner ({business.ownerName}) Receives:</strong>
                      <div className="font-mono text-[10px] space-y-1 text-brand-charcoal bg-white p-2 border border-brand-beige">
                        <div><strong>From:</strong> {bookingName} ({bookingContact})</div>
                        <div><strong>Item:</strong> {selectedBookingItem?.name} - ${selectedBookingItem?.price.toFixed(2)}</div>
                        <div><strong>Notes:</strong> {bookingNotes || 'None'}</div>
                      </div>
                      <p className="text-[10px] text-green-800">
                        *This immediate notification capability completely replaces complex expensive booking software for small physical shops. Show this screen to {business.ownerName} to prove value immediately!
                      </p>
                    </div>

                    <button
                      onClick={() => setBookingModalOpen(false)}
                      className="px-4 py-2 bg-brand-charcoal hover:bg-brand-gold text-white text-[10px] font-bold uppercase tracking-widest rounded-none transition-all cursor-pointer"
                    >
                      Return to Website
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
