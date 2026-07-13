import { BookOpen, DollarSign, Target, Sparkles, Shield, Compass } from 'lucide-react';
import { motion } from 'motion/react';

export default function InstructionSection() {
  const steps = [
    {
      icon: Target,
      title: '1. Spot the Opportunity',
      color: 'text-brand-gold bg-brand-gold/10',
      description: 'Open Google Maps in your town. Search for "bakery," "gym," "mechanic," or "dentist." Look for established businesses with strong reviews but either a missing website, a broken mobile layout, or a simple Facebook page link.'
    },
    {
      icon: Sparkles,
      title: '2. Build a "Spec" Demo',
      color: 'text-brand-gold bg-brand-gold/10',
      description: 'Instead of cold-calling with nothing, spend a few hours building a premium, beautiful demo website. Use real menus, hours, and photos. Showing a live, interactive draft of their actual business builds instant, undeniable trust.'
    },
    {
      icon: Shield,
      title: '3. Pitch the Benefits',
      color: 'text-brand-gold bg-brand-gold/10',
      description: 'Contact the owner. Never pitch "React, hosting, or clean code." Pitch business metrics: "I built this to get you 15 new coffee orders/members a month on autopilot, capture Google searches, and save 5 hours of phone-booking time weekly."'
    },
    {
      icon: DollarSign,
      title: '4. Structure Your Revenue',
      color: 'text-brand-gold bg-brand-gold/10',
      description: 'Charge a flat upfront creation fee ($800 - $2,500) or offer "Website-as-a-Service" (e.g., $99/mo with zero down). Always secure a monthly Care Retainer ($49 - $149/mo) to handle tiny updates and hosting—generating stable, predictable passive income.'
    }
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl border border-brand-beige p-6 md:p-8 shadow-xs"
      id="how-it-works-section"
    >
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-brand-gold/10 text-brand-gold text-xs font-bold uppercase tracking-wider mb-4 border border-brand-gold/10">
          <BookOpen size={13} />
          <span>Freelancer Playbook</span>
        </div>
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-charcoal tracking-tight">
          How Developers Build Real Income Locally
        </h2>
        <p className="mt-2 text-brand-taupe leading-relaxed text-sm md:text-base font-light">
          This isn't imaginary coding. Local business owner outreach is the fastest way for self-taught developers, college students, and solo agency founders to transition into paid professional work. By building a high-fidelity "spec" mockup, you eliminate risk for the client and command high prices.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={idx}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="flex flex-col p-5 rounded-lg border border-brand-beige bg-brand-cream/20 hover:bg-white hover:shadow-md transition-all duration-200"
              id={`playbook-step-${idx}`}
            >
              <div className={`p-3 rounded-md w-fit ${step.color} mb-4`}>
                <Icon size={20} />
              </div>
              <h3 className="font-serif font-bold text-brand-charcoal text-base tracking-tight">
                {step.title}
              </h3>
              <p className="mt-2 text-brand-taupe text-xs leading-relaxed flex-grow">
                {step.description}
              </p>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-8 p-5 rounded-lg bg-brand-dark text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-brand-charcoal/20">
        <div className="flex gap-3 items-start">
          <div className="p-2 bg-brand-gold/20 rounded text-brand-gold mt-0.5 md:mt-0">
            <Compass size={18} />
          </div>
          <div>
            <h4 className="font-serif font-semibold text-white text-sm">Did you know?</h4>
            <p className="text-xs text-brand-beige/70 mt-0.5 font-light">
              Over 50% of active small businesses in the US and Europe still lack an independent, search-optimized website. Many rely entirely on unmaintained Facebook pages.
            </p>
          </div>
        </div>
        <div className="text-right whitespace-nowrap self-stretch md:self-auto flex items-center justify-end">
          <span className="text-[10px] uppercase tracking-wider font-bold text-brand-cream bg-brand-gold/40 px-3 py-1.5 rounded border border-brand-gold/30">
            Massive Untapped Market
          </span>
        </div>
      </div>
    </motion.section>
  );
}
