import { BusinessProfile, Objection, PitchTemplate } from './types';

export const BUSINESS_PROFILES: BusinessProfile[] = [
  {
    id: 'cafe',
    name: 'The Daily Grind Cafe',
    tagline: 'Artisanal Brews & Handcrafted Sourdough Baked Daily',
    description: 'A neighborhood sanctuary for specialty single-origin coffee, scratch-made pastries, and slow mornings.',
    ownerName: 'Thomas Davis',
    ownerRole: 'Founder & Head Baker',
    aboutStory: 'Founded in 2023, The Daily Grind started as a humble garage pop-up. Today, we are proud to serve our community with ethically sourced beans from small-holder farms and traditional sourdough fermented for 36 hours. Every cup and loaf is a labor of love, crafted to bring neighbors together.',
    heroImage: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80',
    themeColor: 'amber',
    contact: {
      address: '104 Maple Avenue, Historic Downtown',
      phone: '(555) 328-9842',
      email: 'hello@dailygrindcafe.com',
      hours: 'Mon - Fri: 6:30 AM - 4:00 PM | Sat - Sun: 7:30 AM - 5:00 PM'
    },
    services: [
      {
        id: 'c1',
        name: 'Single-Origin Pour Over',
        description: 'Meticulously brewed cup featuring weekly rotating micro-lot beans with distinct floral and fruity notes.',
        price: 5.50,
        category: 'Brews'
      },
      {
        id: 'c2',
        name: 'Sourdough Avocado Toast',
        description: 'Thick slice of house sourdough topped with organic smashed avocado, heirloom cherry tomatoes, sea salt, and micro-cilantro.',
        price: 11.50,
        category: 'Food'
      },
      {
        id: 'c3',
        name: 'Signature Cardamom Bun',
        description: 'Swedish-style twisted cardamom pastry, baked fresh at 5:00 AM, crispy on the edges and soft in the center.',
        price: 4.50,
        category: 'Bakery'
      },
      {
        id: 'c4',
        name: 'Lavender Oat Latte',
        description: 'Double shot of signature espresso, cold-infused lavender syrup, and premium organic oat milk.',
        price: 6.25,
        category: 'Brews'
      },
      {
        id: 'c5',
        name: 'The Commuter Breakfast Sandwich',
        description: 'Soft scrambled pasture eggs, aged cheddar, applewood smoked bacon, and chive aioli on a fresh brioche bun.',
        price: 9.75,
        category: 'Food'
      }
    ],
    testimonials: [
      {
        author: 'Elena R.',
        role: 'Local Resident',
        text: 'The sourdough is out of this world! I pick up a fresh loaf every Saturday. Thomas and his team make you feel like family the second you walk in.',
        rating: 5
      },
      {
        author: 'Marcus K.',
        role: 'Remote Software Developer',
        text: 'Their pour-over is easily the best in the city. The space is beautiful, the internet is fast, and the lavender latte keeps me coming back weekly.',
        rating: 5
      }
    ],
    painPoints: [
      'No web presence: The cafe is completely invisible on Google Maps and search results, losing customers searching for "coffee near me".',
      'No digital menu: Commuters cannot check prices or morning specials beforehand, causing them to choose commercial drive-thrus.',
      'No order-ahead facility: Misses out on high-volume rush-hour commuters who are in too much of a hurry to wait in line.'
    ],
    pitchAngles: [
      {
        title: 'Morning Rush Accelerator',
        benefit: 'Showcase a clean, fast-loading mobile menu on Google with a prominent "See Today\'s Pastries" button.',
        impact: 'Expected to capture an extra 12-18 high-margin commuter orders per day.'
      },
      {
        title: 'Google SEO Domination',
        benefit: 'Optimize the site for "pastries historic downtown" and "specialty coffee near me" search terms.',
        impact: 'Places the cafe in the coveted Google Map 3-Pack, driving consistent organic organic foot-traffic.'
      },
      {
        title: 'Social Proof Showcase',
        benefit: 'Display professional, high-resolution photography of their signature 36-hour sourdough and community vibe.',
        impact: 'Transforms average social media browsers into deliberate high-intent destination visitors.'
      }
    ],
    seo: {
      metaTitle: "The Daily Grind Cafe | Specialty Coffee & Handcrafted Sourdough",
      metaDescription: "Experience artisan coffee and 36-hour slow-fermented sourdough pastries in Historic Downtown. Cozy neighborhood vibe, ethically sourced pour-overs, and delicious breakfast sandwiches.",
      focusKeyword: "specialty coffee historic downtown",
      targetLocation: "Historic Downtown",
      keywords: [
        { keyword: "specialty coffee historic downtown", volume: "480/mo", difficulty: "Low", intent: "Transactional" },
        { keyword: "fresh sourdough bread near me", volume: "1,200/mo", difficulty: "Medium", intent: "Transactional" },
        { keyword: "artisan bakery downtown", volume: "350/mo", difficulty: "Low", intent: "Transactional" },
        { keyword: "lavender oat latte", volume: "150/mo", difficulty: "Low", intent: "Informational" },
        { keyword: "best breakfast sandwich historic downtown", volume: "220/mo", difficulty: "Low", intent: "Transactional" }
      ]
    }
  },
  {
    id: 'gym',
    name: 'Apex Strength & Conditioning',
    tagline: 'Where Grit Meets Growth — Professional Coaching & Recovery',
    description: 'A state-of-the-art conditioning space dedicated to functional strength, group fitness, and elite recovery.',
    ownerName: 'Marcus Vance',
    ownerRole: 'Head Coach & Co-Owner',
    aboutStory: 'Apex Gym was built from a simple observation: commercial gyms are lonely, and online fitness plans lack accountability. Marcus, a former collegiate athlete, created Apex to offer elite, coach-led conditioning in an environment that thrives on mutual support. We believe strength is the foundation of quality of life.',
    heroImage: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80',
    themeColor: 'emerald',
    contact: {
      address: '298 Industrial Parkway, Suite C',
      phone: '(555) 901-3829',
      email: 'info@apexperformance.com',
      hours: 'Mon - Fri: 5:00 AM - 9:00 PM | Sat: 7:00 AM - 4:00 PM | Sunday Closed'
    },
    services: [
      {
        id: 'g1',
        name: 'Foundations Monthly Pass',
        description: 'Unlimited access to the open training floor, customized initial movement assessment, and core program setup.',
        price: 95.00,
        category: 'Membership'
      },
      {
        id: 'g2',
        name: 'Semi-Private Strength Coaching',
        description: 'Small group training (max 4 people) focused on progressive overload, technical excellence, and customized nutrition.',
        price: 240.00,
        category: 'Coaching'
      },
      {
        id: 'g3',
        name: 'MetCon Athletic Group Pass',
        description: 'Access to high-energy, coach-led metabolic conditioning classes designed to incinerate fat and build mental toughness.',
        price: 145.00,
        category: 'Classes'
      },
      {
        id: 'g4',
        name: '1-on-1 Elite Athletic Prep',
        description: 'Fully customized training cycle for competitive athletes, including video analysis, sports nutrition, and weekly reviews.',
        price: 450.00,
        category: 'Coaching'
      },
      {
        id: 'g5',
        name: 'Contrast Therapy Cold & Sauna',
        description: 'Reinvigorate muscles in our premium Finnish wood sauna and custom 3°C cold-plunge recovery tubs.',
        price: 40.00,
        category: 'Recovery'
      }
    ],
    testimonials: [
      {
        author: 'Sarah Jenkins',
        role: 'Member since 2024',
        text: 'The semi-private coaching at Apex changed everything for me. I put 50 lbs on my squat and cured my chronic lower back pain. Marcus actually cares.',
        rating: 5
      },
      {
        author: 'David L.',
        role: 'Amateur Triathlete',
        text: 'Apex MetCon classes are brutal but incredibly rewarding. The community keeps you motivated when you want to quit. Best gym in town by a mile.',
        rating: 5
      }
    ],
    painPoints: [
      'Analog administration: No online signup. Interested members must physically walk in or call to register, causing massive drop-off.',
      'Unclear branding: Competitors with worse coaching but flashier websites steal the local market share of high-paying corporate clients.',
      'Schedule confusion: Group class timetables are hosted on a static, fuzzy PDF image on Facebook, which makes booking classes very frustrating.'
    ],
    pitchAngles: [
      {
        title: 'Seamless Digital Onboarding',
        benefit: 'Implement a gorgeous 1-page membership registration and waiver flow that allows signups in under 45 seconds.',
        impact: 'Reduces registration drop-offs and increases new member signups by an estimated 25-30%.'
      },
      {
        title: 'Interactive Class Schedule',
        benefit: 'An elegant, mobile-friendly live class calendar highlighting trainers, available spots, and high-intensity sessions.',
        impact: 'Minimizes administrative phone calls and increases class attendance rates by making schedules instantly readable.'
      },
      {
        title: 'Premium Brand Alignment',
        benefit: 'Establish a bold, modern website that showcases authentic coach credentials, member results, and elite equipment.',
        impact: 'Attracts high-value personal training clients willing to pay premium rates.'
      }
    ],
    seo: {
      metaTitle: "Apex Strength & Conditioning | Coach-Led Fitness & Recovery",
      metaDescription: "Achieve real fitness goals at Industrial Parkway. Offering elite semi-private strength coaching, athletic MetCon group classes, and premium cold plunge & sauna contrast therapy.",
      focusKeyword: "strength and conditioning near me",
      targetLocation: "Industrial Parkway",
      keywords: [
        { keyword: "strength and conditioning near me", volume: "1,800/mo", difficulty: "Medium", intent: "Transactional" },
        { keyword: "semi-private strength coaching", volume: "320/mo", difficulty: "Low", intent: "Transactional" },
        { keyword: "metcon group classes", volume: "180/mo", difficulty: "Low", intent: "Transactional" },
        { keyword: "athletic training facility", volume: "450/mo", difficulty: "Medium", intent: "Transactional" },
        { keyword: "contrast therapy cold plunge and sauna", volume: "290/mo", difficulty: "Low", intent: "Transactional" }
      ]
    }
  },
  {
    id: 'spa',
    name: 'Nirvana Holistic Wellness',
    tagline: 'A Sanctuary for Your Senses — Organic Skincare & Deep Release',
    description: 'Quiet your busy mind and restore your natural vitality with our tailored botanical facials and therapeutic massage.',
    ownerName: 'Sarah Lin',
    ownerRole: 'Medical Esthetician & Director',
    aboutStory: 'Nirvana Holistic Wellness was founded in 2021 as an escape from the hectic pace of modern life. Dr. Sarah Lin combined her medical background with her passion for natural herbs to create clinical-grade facial treatments that use exclusively organic, cruelty-free botanicals. We restore physical balance and mental serenity.',
    heroImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    themeColor: 'rose',
    contact: {
      address: '772 Serenity Lane, Whispering Pines Plaza',
      phone: '(555) 129-4592',
      email: 'bookings@nirvanawellness.com',
      hours: 'Tue - Sat: 9:00 AM - 7:00 PM | Sun: 10:00 AM - 4:00 PM | Monday Closed'
    },
    services: [
      {
        id: 's1',
        name: 'Custom Glow Botanical Facial',
        description: '60 minutes of deep herbal steam cleansing, organic honey enzyme exfoliation, and custom botanical serum infusion.',
        price: 110.00,
        category: 'Skincare'
      },
      {
        id: 's2',
        name: 'Deep-Tissue Release Massage',
        description: '75 minutes of customized acupressure, hot stone target-work, and aromatic magnesium oil to dissolve tension.',
        price: 135.00,
        category: 'Massage'
      },
      {
        id: 's3',
        name: 'Himalayan Salt Stone Ritual',
        description: '90 minutes of full-body alignment and deep energetic grounding using heated, organic hand-carved mineral crystals.',
        price: 165.00,
        category: 'Massage'
      },
      {
        id: 's4',
        name: 'Advanced Hydra-Glow Therapy',
        description: '75 minutes of clinical-grade non-invasive dermal resurfacing, peptide infusing, and medical LED light alignment.',
        price: 185.00,
        category: 'Skincare'
      },
      {
        id: 's5',
        name: 'Senses Aromatherapy Experience',
        description: '45 minutes of warm oil scalp massage and therapeutic essential oil breathing targeted to reduce anxiety.',
        price: 85.00,
        category: 'Rituals'
      }
    ],
    testimonials: [
      {
        author: 'Chloe Peterson',
        role: 'Client of 2 Years',
        text: 'Dr. Lin completely transformed my skin. I had severe adult acne and her organic facials did what expensive dermatologist prescriptions couldn\'t. Highly recommend!',
        rating: 5
      },
      {
        author: 'Liam Patterson',
        role: 'Frequent Visitor',
        text: 'The deep-tissue massage is therapeutic art. The atmosphere is quiet, warm, and smells like lavender wood. You walk in stressed and float out like a cloud.',
        rating: 5
      }
    ],
    painPoints: [
      'Phone booking dependency: Clients must call during open hours. Sarah misses 6-8 bookings a week because she is busy with clients.',
      'Zero visual trust: High-end services ($130+) require high-end presentation. The current lack of a website makes the spa look like a cheap nail salon.',
      'No catalog of services: Customers cannot read detailed descriptions of specialized facial procedures, making them hesitant to purchase.'
    ],
    pitchAngles: [
      {
        title: '24/7 Autopilot Bookings',
        benefit: 'Display a gorgeous, integrated "Book Session" call-to-action leading to an automated scheduling widget.',
        impact: 'Saves 5 hours of admin phone time weekly and secures appointments even when the spa is closed or busy.'
      },
      {
        title: 'High-End Aesthetic Trust',
        benefit: 'An ultra-clean, serene layout featuring calming typography, warm tones, and high-resolution spatial photos.',
        impact: 'Directly justifies premium $150+ pricing and differentiates Nirvana from discount competitors.'
      },
      {
        title: 'Detailed Treatment Guide',
        benefit: 'Clear, elegant interactive service cards explaining the precise ingredients, benefits, and steps of each facial.',
        impact: 'Pre-educates clients, resolving hesitation and boosting average cart value through higher-end treatments.'
      }
    ],
    seo: {
      metaTitle: "Nirvana Holistic Wellness | Organic Skincare & Deep Release Massage",
      metaDescription: "A serene escape in Whispering Pines. Revitalize your skin with custom organic botanical facials and melt away stress with clinical-grade deep-tissue release massages.",
      focusKeyword: "organic facials and skincare clinic",
      targetLocation: "Whispering Pines",
      keywords: [
        { keyword: "organic facials and skincare clinic", volume: "650/mo", difficulty: "Low", intent: "Transactional" },
        { keyword: "deep tissue release massage near me", volume: "2,400/mo", difficulty: "High", intent: "Transactional" },
        { keyword: "himalayan salt stone ritual", volume: "120/mo", difficulty: "Low", intent: "Transactional" },
        { keyword: "hydra glow skin therapy clinic", volume: "380/mo", difficulty: "Medium", intent: "Transactional" },
        { keyword: "holistic wellness aromatherapy spa", volume: "420/mo", difficulty: "Low", intent: "Transactional" }
      ]
    }
  }
];

export const OBJECTIONS: Objection[] = [
  {
    id: 'social_media',
    question: "We already have an active Instagram and Facebook page where we post our menu and hours. Why should we spend money on a custom website when social media is free?",
    context: "The owner is proud of their 1,200 followers and is skeptical of paying a developer for information they believe is already online.",
    options: [
      {
        text: "Instagram and Facebook look highly amateur. Serious customers want a professional page, not a social feed where they have to scroll through random posts just to find your hours or location.",
        isCorrect: false,
        scoreDelta: 3,
        feedback: "Ouch! This response is a bit too combative. Insulting their social media page, which they have worked hard on, makes them defensive and instantly breaks rapport."
      },
      {
        text: "That's fantastic that you've built such an active following! Instagram is indeed perfect for sharing daily updates. However, a website serves a different, critical goal: it captures high-intent searches on Google (e.g., 'pastries downtown' or 'gym near me') which social media doesn't catch. Plus, you own the website entirely—social algorithms can change overnight, hiding your business from your own followers.",
        isCorrect: true,
        scoreDelta: 15,
        feedback: "Outstanding! This is the perfect sales response. First, you validate their existing social media success. Then, you clearly distinguish the two platforms: social media is for nurturing current fans, while a custom SEO-optimized website is for acquiring new searchers on Google. Best of all, you highlight 'ownership' as a security benefit!"
      },
      {
        text: "Websites are simply much better than social media pages. Websites let us integrate custom booking buttons, clean layouts, and static maps that social media platforms don't support, making it much more practical for you.",
        isCorrect: false,
        scoreDelta: 8,
        feedback: "Decent, but too focused on technical 'features' rather than business outcomes. The client cares about acquiring customers and preserving cash, not about whether maps are static or interactive."
      }
    ]
  },
  {
    id: 'price',
    question: "I really love the mockup website you showed me, but $1,200 is just way out of our budget as a local business. We have to keep our operating costs extremely low.",
    context: "The business owner is highly impressed with the design, but is experiencing genuine sticker shock.",
    options: [
      {
        text: "I understand. Since I really want to work with you, I can do it for $500 instead! I can start tonight if we agree on that.",
        isCorrect: false,
        scoreDelta: 2,
        feedback: "Uh-oh! Instantly dropping your price by more than 50% devalues your talent and signals desperation. The client might think, 'If it was worth $1,200, why can they do it for $500?' Keep your value intact."
      },
      {
        text: "I completely understand that overhead is critical. Let's look at this as an asset that pays for itself rather than an expense. If we agree on a $1,200 one-time fee, and your average customer spends $40, you only need exactly 30 customers over the entire lifetime of the website to break even. With SEO, if the site brings in just 3 new clients a month, you've paid off your investment in less than a year. Does that break-even math make it feel safer?",
        isCorrect: true,
        scoreDelta: 15,
        feedback: "Masterful! You reframe the price from an 'overhead expense' into an 'appreciating asset'. By dividing the lump sum into concrete business metrics (30 customers ever, or 3 a month), you make the $1,200 fee feel incredibly safe and simple to recover."
      },
      {
        text: "I completely get it. How about we spread the payments out? We can split it into a flexible payment plan of $300 upfront, $300 during draft review, $300 at launch, and the remaining $300 thirty days later, so it doesn't affect your cash flow.",
        isCorrect: true,
        scoreDelta: 12,
        feedback: "Excellent real-world tactic! Spreading the payments into milestones or offering a 'Website-as-a-Service' subscription (e.g. $99/month instead of a large upfront fee) is a fantastic way to overcome cash-flow objections."
      }
    ]
  },
  {
    id: 'time',
    question: "The website looks great, but I am already working 70 hours a week running this business. I don't have the time to learn how to manage a website, edit code, or upload menus every time we make a change.",
    context: "The owner is overwhelmed by day-to-day operations and views a website as an additional chore.",
    options: [
      {
        text: "Don't worry, the editing platform is incredibly easy! I will build it using a visual drag-and-drop builder, and I'll send you a series of 3 hours of video tutorials that you can watch in your spare time to learn how to edit it.",
        isCorrect: false,
        scoreDelta: 4,
        feedback: "This actually worsens their fear! Telling an exhausted owner who is already working 70 hours a week that they need to watch 3 hours of video tutorials and learn a new software tool is a major sales deterrent."
      },
      {
        text: "You shouldn't have to touch a single line of code! Your focus should be on serving your guests, not managing web servers. That's why I offer an active Care Plan for $79/month. Whenever your hours, menu, or prices change, you just shoot me a quick text message and I make the update for you within 2 hours. This keeps your site fresh while you focus on what you do best.",
        isCorrect: true,
        scoreDelta: 15,
        feedback: "Absolute genius! You solved their primary pain point (lack of time) and turned it into a highly lucrative, recurring monthly retainer fee ($79/mo Care Plan). This is how professional developers build stable recurring income."
      },
      {
        text: "To solve that, we can just make the website static. We'll set the menu and hours once, and since we don't expect them to change often, you'll never have to log in or update anything. It'll just sit there and run on autopilot.",
        isCorrect: false,
        scoreDelta: 8,
        feedback: "Functional, but misses a massive monetization opportunity. A completely static site prevents you from earning monthly recurring revenue and runs the risk of the client's site becoming outdated and incorrect over time."
      }
    ]
  },
  {
    id: 'no_need',
    question: "We've been in business here for over three years, and we get plenty of foot traffic and word of mouth. We don't really need online customers to survive.",
    context: "The owner is comfortable and doesn't see the urgency of establishing a digital footprint.",
    options: [
      {
        text: "Word of mouth is the absolute gold standard of marketing, and it proves how incredible your business is! However, when those happy customers recommend you to friends, the first thing those friends do is Google your name to check your location, menu, or hours. If nothing shows up, they might assume you closed down or choose a competitor who has a clear website. This website isn't about replacing your word of mouth—it's about capturing and locking it in.",
        isCorrect: true,
        scoreDelta: 15,
        feedback: "Remarkable sales technique! This is called 'pivoting'. You praise their strength (word of mouth) which builds rapport, and then show them how a lack of a website actually leaks and damages that very same word of mouth. You explain that a website acts as a safety net for referrals."
      },
      {
        text: "But you are leaving so much money on the table! Walk-ins are good, but what if a storm happens or street construction blocks your shop? Having a digital presence gives you a backup and helps you grow beyond just your block.",
        isCorrect: false,
        scoreDelta: 10,
        feedback: "Good logic—highlighting risk mitigation is a solid sales angle. However, it's a bit fear-driven and doesn't validate their existing success, which can make the owner feel criticized."
      },
      {
        text: "Even if you are doing fine now, the world is becoming fully digital. If you don't build a website today, newer modern competitors will move into the neighborhood next year and steal your market share because they look better online.",
        isCorrect: false,
        scoreDelta: 4,
        feedback: "Too alarmist and slightly condescending. Local business owners respond much better to growth, pride in their reputation, and concrete math rather than vague digital threats."
      }
    ]
  }
];

export const PITCH_TEMPLATES: PitchTemplate[] = [
  {
    id: 'email_warm',
    name: 'The Friendly Audit (Cold Email)',
    subject: 'Enhancing the digital presence for {{businessName}} ☕️',
    body: `Hi {{ownerName}},

My name is [Your Name], and I'm a local software developer and a huge fan of {{businessName}}! (I absolute love your {{featuredItem}}).

I was searching for you on Google the other day to check your operating hours, and I noticed that you don't have an official website yet. When local businesses aren't showing up on search, customers often get confused or end up going to commercial chains instead.

I actually spent some time sketching out a modern, super fast-loading website concept tailored for {{businessName}}. I designed it to solve a few specific things:
1. Show your delicious menu items clearly to morning commuters.
2. Put {{businessName}} at the top of Google searches for our local area.
3. Be 100% mobile-friendly so customers can instantly find your address and click to call.

You can preview the live interactive concept I built for you here:
[Insert Live Preview Link]

I'd love to gift this domain and layout concept to you! If you have 5 minutes this week, I'd love to swing by the shop or hop on a quick call to show you how easy it is to manage. No pushy sales pitch—just want to support my favorite local spot.

What do you think?

Best regards,
[Your Name]
[Your Phone Number]`,
    pitchScript: `Hi {{ownerName}}! My name is [Your Name], I'm a local developer. I'm actually a regular here and absolutely love your {{featuredItem}}. 

I noticed that when folks search for you on Google, there isn't an official website showing your menu or hours—just a few outdated third-party reviews. 

I actually designed a custom, ultra-fast website concept for you that lists your exact services, location, and hours in a way that looks beautiful on phones. 

It makes it incredibly easy for new customers to find you and drives up your average order size. I have the live preview on my phone right here—would you like to take a 60-second look?`
  },
  {
    id: 'email_bold',
    name: 'The Growth Pitch (ROI Focus)',
    subject: 'Capturing lost Google searches for {{businessName}} 📈',
    body: `Hi {{ownerName}},

Did you know that over 1,500 people search for specialty services in our city every single month, but {{businessName}} is currently missing out on this search traffic?

I'm a freelance web developer, and I noticed that while your physical reputation is outstanding, your digital footprint is silent. When people search for "{{serviceKeyword}} near me", your local competitors are capturing those high-paying clients simply because they have a functional website.

To show you what's possible, I went ahead and built a custom interactive website mockup for {{businessName}}:
[Insert Live Preview Link]

This design is focused entirely on driving business growth:
- **SEO Ready**: Programmed to rank at the top of Google so customers find you first.
- **Conversion Focused**: Prominent booking/ordering buttons to turn web visitors into paying customers on autopilot.
- **Speed Optimized**: Loads in under 1 second on mobile devices.

I'd love to hand over this high-performing digital asset to you. If we can secure just 4-5 new clients per month through this site, it completely pays for itself. 

Would you be open to a brief 5-minute chat this Thursday at 2 PM to look at the mock and talk about growth?

Warmly,
[Your Name]
[Your Website/Portfolio]`,
    pitchScript: `Hello {{ownerName}}! My name is [Your Name], and I help local businesses in our area grow their revenue through custom search-optimization. 

I did a quick audit and found that over 1,200 people search for local {{serviceKeyword}} providers every month, but since {{businessName}} lacks a custom website, that traffic is being routed straight to your competitors.

I built a custom website demo specifically for {{businessName}} that features clear booking tools and is fully optimized for local Google search. 

If this site brings in just three new clients a month, it pays for itself. I have the interactive demo on my tablet here—would you be open to a quick look to see how we can capture that lost search traffic?`
  }
];
