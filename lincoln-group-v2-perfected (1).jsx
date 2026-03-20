import { useState, useEffect, useCallback, useRef } from "react";

// ─── DESIGN TOKENS ───────────────────────────────────────────────────────────
const T = {
  ink: "#070706",
  inkDeep: "#040403",
  inkMid: "#0c0c0a",
  inkSurf: "#111110",
  ivory: "#ede8df",
  ivoryDim: "rgba(237,232,223,0.55)",
  ivoryFaint: "rgba(237,232,223,0.12)",
  ivoryBorder: "rgba(237,232,223,0.07)",
  gold: "#c9a84c",
  goldDim: "rgba(201,168,76,0.3)",
  goldFaint: "rgba(201,168,76,0.07)",
  serif: "'Cormorant Garamond', 'Palatino Linotype', Georgia, serif",
  sans: "'Neue Haas Grotesk Display Pro', 'Helvetica Neue', Arial, sans-serif",
  mono: "'JetBrains Mono', monospace",
  ease: "cubic-bezier(0.76, 0, 0.24, 1)",
  easeOut: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
};

// ─── BRAND DATA ───────────────────────────────────────────────────────────────
const SITE = {
  name: "The Lincoln Group",
  tagline: "The Living That Inspires",
  phone: "+971 4 554 7133",
  phoneRaw: "tel:+97145547133",
  whatsapp: "https://wa.me/97145547133",
  email: "info@thelincolngroups.com",
  address: "Office 602, A.B Center Building\nAl Barsha 1, Sheikh Zayed Road\nDubai, UAE",
  maps: "https://maps.app.goo.gl/5qYTBFKByN9m9Br57",
  social: {
    youtube: "https://www.youtube.com/@thelincolngroups",
    linkedin: "https://www.linkedin.com/company/thelincolngroups",
    instagram: "https://www.instagram.com/thelincolngroups",
    facebook: "https://www.facebook.com/thelincolngroups",
  },
  logo: "https://thelincolngroups.com/wp-content/uploads/2025/11/White-Logo-scaled-1.png",
};

const PROJECTS = [
  {
    slug: "lincoln-star-residence",
    name: "Lincoln Star Residence",
    romanNumeral: "I",
    location: "Dubai South",
    area: "Dubai South, UAE",
    status: "Ready to Move",
    badge: null,
    price: "AED 450,000",
    priceLabel: "From AED 450K",
    units: "Studio — 3 Bedroom",
    completion: "Q4 2025",
    roi: "8 – 12%",
    paymentPlan: "60 / 40  ·  36-Month Post-Handover",
    coverImage: "https://thelincolngroups.com/wp-content/uploads/2025/07/Lincoln-Res-A-1-scaled.jpg",
    heroImage: "https://thelincolngroups.com/wp-content/uploads/2025/07/Lincoln-Res-A-1-scaled.jpg",
    tagline: "The Original Address.",
    shortDescription: "The inaugural chapter in Lincoln's Dubai South story — a residence where timing met vision.",
    longDescription: "Lincoln Star Residence marks the opening move in our long-term commitment to Dubai South. Every facade angle, every material selection, every lobby proportion was debated, refined, and resolved with a single question: does this endure?\n\nThe result is a residence that feels inevitable — not trendy. A building designed for those who understand that the right address compounds in value the same way a considered investment does.",
    amenities: ["Rooftop Infinity Pool","Sky Lounge & Library","Gymnasium","24/7 Concierge","Smart Home Integration","Landscaped Gardens","EV Charging Stations","Children's Play Area"],
    investmentHighlights: ["Freehold ownership — 100% foreign eligible","Zero rental income tax","No capital gains tax on exit","36-month post-handover payment plan","Dubai South projected +40–60% appreciation by 2030","Adjacent to Al Maktoum International Airport"],
    nearbyLandmarks: [
      {name:"Dubai World Central (DWC)",time:"5 min"},
      {name:"Expo City Dubai",time:"8 min"},
      {name:"Al Maktoum Airport",time:"10 min"},
      {name:"Dubai Marina",time:"25 min"},
      {name:"Downtown Dubai",time:"30 min"},
    ],
    faqs: [
      {q:"Can non-UAE nationals purchase?",a:"Yes. Dubai South is a designated freehold zone, permitting 100% foreign ownership with full title rights."},
      {q:"What taxes apply to my rental income?",a:"None. The UAE levies no income tax, no rental tax, and no capital gains tax. Every dirham earned is yours to keep."},
      {q:"Is the post-handover plan interest-free?",a:"Yes. Our 36-month post-handover schedule carries no interest. It is a developer commitment, not a bank product."},
    ],
  },
  {
    slug: "lincoln-star-residence-ii",
    name: "Lincoln Star Residence II",
    romanNumeral: "II",
    location: "Dubai South",
    area: "Dubai South, UAE",
    status: "Under Construction",
    badge: null,
    price: "AED 525,000",
    priceLabel: "From AED 525K",
    units: "Studio — 3 Bedroom",
    completion: "Q2 2026",
    roi: "9 – 13%",
    paymentPlan: "50 / 50  ·  36-Month Post-Handover",
    coverImage: "https://thelincolngroups.com/wp-content/uploads/2025/07/Front-LSR-II.jpg",
    heroImage: "https://thelincolngroups.com/wp-content/uploads/2025/07/Front-LSR-II.jpg",
    tagline: "The Second Chapter. Elevated.",
    shortDescription: "Building on the promise of its predecessor, every detail has been refined — wider terraces, higher ceilings, a more intimate community.",
    longDescription: "Lincoln Star Residence II was not designed to replicate its predecessor. It was designed to surpass it.\n\nWider terraces. Higher floor-to-ceiling heights. A more considered material palette. And a community scale that fosters genuine neighbourhood — without sacrificing privacy. The second chapter of the Lincoln story carries every lesson learned from the first.",
    amenities: ["Lap Pool & Sun Deck","Co-working Lounge","Kids' Club & Play Zone","EV Charging Bay","Yoga & Meditation Deck","Retail Podium","Concierge & Bell Service","Valet Parking"],
    investmentHighlights: ["Freehold ownership — 100% foreign eligible","Zero tax jurisdiction","High-yield rental corridor","50/50 payment structure","Completion Q2 2026","Prime Dubai South position"],
    nearbyLandmarks: [
      {name:"Dubai World Central (DWC)",time:"5 min"},
      {name:"Expo City Dubai",time:"8 min"},
      {name:"Al Maktoum Airport",time:"10 min"},
      {name:"Dubai Marina",time:"25 min"},
      {name:"Downtown Dubai",time:"30 min"},
    ],
    faqs: [
      {q:"What is the current construction status?",a:"Lincoln Star Residence II is actively under construction, with milestone updates published quarterly to registered investors."},
      {q:"How does the 50/50 plan work?",a:"50% is paid during construction at agreed milestones. The remaining 50% is paid across 36 months post-handover — interest-free."},
    ],
  },
  {
    slug: "lincoln-star-residence-iii",
    name: "Lincoln Star Residence III",
    romanNumeral: "III",
    location: "Dubai South · Central Park",
    area: "Dubai South, Central Park",
    status: "Launching Now",
    badge: "Flagship",
    price: "AED 650,000",
    priceLabel: "From AED 650K",
    units: "Studio — 2 Bedroom",
    completion: "Q1 2027",
    roi: "10 – 14%",
    paymentPlan: "40 / 60  ·  36-Month Post-Handover",
    coverImage: "https://thelincolngroups.com/wp-content/uploads/2026/02/Front-with-Lut-Copy-copy.webp",
    heroImage: "https://thelincolngroups.com/wp-content/uploads/2026/02/Front-with-Lut-Copy-copy.webp",
    tagline: "The Pinnacle.",
    shortDescription: "Overlooking Central Park — Lincoln's most architecturally ambitious project. Park-facing residences, curated interiors, world-class lifestyle.",
    longDescription: "Lincoln Star Residence III is where architecture meets aspiration.\n\nPark-facing residences with floor-to-ceiling glazing. Curated interiors drawing from Milan and Tokyo. A lifestyle programme that rivals the world's finest branded residences — concierge, bellhop, valet, airport transfer, travel desk, and co-working lounge, all integrated seamlessly.\n\nThis is not a residence for everyone. It is a residence for those who have already chosen excellence as a standard.",
    amenities: ["Park-Facing Infinity Pool","Private Cinema Lounge","Spa & Hammam Suite","Concierge & Bellhop","Valet Parking","Airport Shuttle Service","Travel Desk","Co-Working Lounge","Wine Tasting Room","Sky Garden Terrace"],
    investmentHighlights: ["Freehold ownership — 100% foreign eligible","Zero income & capital gains tax","10–14% projected gross yield","Park-facing units — premium rental premium","40/60 developer-backed plan","Q1 2027 completion — early-entry pricing now"],
    nearbyLandmarks: [
      {name:"Central Park Dubai South",time:"Direct Access"},
      {name:"Dubai World Central (DWC)",time:"5 min"},
      {name:"Expo City Dubai",time:"8 min"},
      {name:"Al Maktoum Airport",time:"10 min"},
      {name:"Downtown Dubai",time:"30 min"},
    ],
    faqs: [
      {q:"What makes Residence III different from I and II?",a:"LSR III is our flagship — larger residences, park-facing aspect, an expanded hospitality programme, and our most refined interior specification to date."},
      {q:"Is there a branded residence management option?",a:"Yes. We offer a managed rental programme for investors who prefer passive income without the operational burden."},
      {q:"What is early registration?",a:"Registering interest now secures priority unit selection, pre-launch pricing, and first access to floor plan releases before public launch."},
    ],
  },
];

const FOUNDERS = [
  {
    name: "Ovais Latif",
    honorific: "Mr.",
    title: "Chief Executive Officer & Co-Founder",
    shortTitle: "CEO & Co-Founder",
    image: "https://thelincolngroups.com/wp-content/uploads/2025/11/IMG_0446-modified-min-scaled.jpg",
    bio: "Ovais entered Dubai's real estate landscape with a specific thesis: that emerging districts, developed with conviction and quality, would outperform the mature core. Dubai South has validated that thesis three times over.\n\nHis leadership philosophy is deceptively simple — hire people who care more about the outcome than the credit, and never compromise on what the building will look like in twenty years.",
    linkedin: SITE.social.linkedin,
  },
  {
    name: "Ankit Kumar Alagh",
    honorific: "Mr.",
    title: "Chief Operating Officer & Co-Founder",
    shortTitle: "COO & Co-Founder",
    image: "https://thelincolngroups.com/wp-content/uploads/2025/11/Mr.-Ankit-1-modified.png",
    bio: "Ankit brings the operational discipline that turns architectural vision into physical reality. He manages the systems, timelines, and relationships that keep every Lincoln project moving — on specification and on schedule.\n\nFor investors, this means a developer who does what he says. For residents, it means a building that is exactly what was promised.",
    linkedin: SITE.social.linkedin,
  },
];

const JOURNAL_POSTS = [
  {slug:"dubai-south-next-global-address",category:"Market Intelligence",date:"March 2026",readTime:"6 min read",title:"Dubai South: The Next Global Address",excerpt:"With Al Maktoum Airport set to handle 260 million passengers annually, the corridor between Expo City and Dubai South is becoming the region's most compelling investment address.",featured:true},
  {slug:"uae-zero-tax-advantage",category:"Investor Guide",date:"February 2026",readTime:"4 min read",title:"Understanding the UAE's Zero-Tax Advantage",excerpt:"For international capital seeking yield without fiscal drag, the UAE's tax framework delivers a structurally superior return profile. Here is the complete picture.",featured:false},
  {slug:"lincoln-star-iii-design-brief",category:"Behind the Project",date:"January 2026",readTime:"8 min read",title:"Lincoln Star III: The Design Brief",excerpt:"Our design team on the principles behind our most ambitious residence — park integration, material palette, and the architecture of stillness in a city in motion.",featured:false},
  {slug:"freehold-ownership-guide",category:"Legal & Ownership",date:"December 2025",readTime:"5 min read",title:"A Complete Guide to Freehold Ownership in Dubai",excerpt:"Everything international buyers need to understand — title deeds, RERA protections, cooling-off rights, and the process from reservation to registration.",featured:false},
];

const MEDIA_ITEMS = [
  {type:"event",tag:"Brand Moment",date:"November 2025",title:"An Evening with Tonino Lamborghini",excerpt:"An intimate gathering of visionaries — The Lincoln Group founders in conversation with Mr. Tonino Lamborghini on legacy, craftsmanship, and the architecture of endurance.",featured:true},
  {type:"construction",tag:"Progress Update",date:"February 2026",title:"Lincoln Star Residence III — Foundation Complete",excerpt:"Structural milestone achieved ahead of schedule. Q1 2027 handover timeline confirmed.",featured:false},
  {type:"launch",tag:"Project Launch",date:"January 2026",title:"Lincoln Star Residence III Official Launch",excerpt:"Dubai South's most anticipated residential launch — Central Park views, 10–14% projected yield, and priority registration now open.",featured:false},
  {type:"construction",tag:"Progress Update",date:"December 2025",title:"Lincoln Star Residence II — Structure Topping Out",excerpt:"Structural completion marks a critical milestone for Q2 2026 handover.",featured:false},
];

const NAV_ITEMS = [
  {label:"Projects",page:"projects"},
  {label:"Investors",page:"investors"},
  {label:"About",page:"about"},
  {label:"Expertise",page:"expertise"},
  {label:"Media",page:"media"},
  {label:"Journal",page:"journal"},
];

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [pageData, setPageData] = useState(null);
  const [intro, setIntro] = useState(true);
  const [navOpen, setNavOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setIntro(false), 2600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const fn = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = useCallback((p, d = null) => {
    setPage(p); setPageData(d); setNavOpen(false);
    setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 10);
  }, []);

  useEffect(() => { document.body.style.overflow = navOpen ? "hidden" : ""; }, [navOpen]);

  return (
    <div style={{ fontFamily: T.serif, background: T.ink, color: T.ivory, minHeight: "100vh", overflowX: "hidden" }}>
      <Styles />
      <CustomCursor />
      {intro && <Intro onSkip={() => setIntro(false)} />}
      <Nav scrollY={scrollY} open={navOpen} setOpen={setNavOpen} go={go} currentPage={page} />
      <div style={{ opacity: intro ? 0 : 1, transition: "opacity 0.8s ease 0.3s" }}>
        {page === "home"           && <HomePage go={go} />}
        {page === "projects"       && <ProjectsPage go={go} />}
        {page === "project-detail" && <ProjectDetail project={pageData} go={go} />}
        {page === "investors"      && <InvestorsPage go={go} />}
        {page === "about"          && <AboutPage go={go} />}
        {page === "expertise"      && <ExpertisePage go={go} />}
        {page === "media"          && <MediaPage go={go} />}
        {page === "journal"        && <JournalPage go={go} />}
        {page === "contact"        && <ContactPage go={go} />}
        {page === "register-deluxe"   && <RegisterDeluxePage go={go} project={pageData} />}
        {page === "brochure"           && <BrochurePage go={go} project={pageData} />}
        {page === "journal-article"    && <JournalArticlePage go={go} article={pageData} />}
        {page === "privacy"            && <PrivacyPage go={go} />}
        {page === "terms"              && <TermsPage go={go} />}
        <Footer go={go} />
      </div>
      <WhatsAppFAB />
      <PageTransitionFlash page={page} />
    </div>
  );
}

// ─── STYLES ───────────────────────────────────────────────────────────────────
function Styles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Outfit:wght@200;300;400&display=swap');
      *{box-sizing:border-box;margin:0;padding:0}
      html{scroll-behavior:smooth}
      body{overflow-x:hidden}
      ::selection{background:rgba(201,168,76,0.2);color:${T.ivory}}
      img{display:block}
      a{color:inherit;text-decoration:none}
      input,textarea,select{font-family:'Outfit',sans-serif;outline:none;background:rgba(237,232,223,0.04);border:1px solid ${T.ivoryBorder};color:${T.ivory};padding:16px 20px;font-size:13px;font-weight:300;letter-spacing:.5px;width:100%;transition:border-color .3s}
      input:focus,textarea:focus,select:focus{border-color:${T.gold}}
      input::placeholder,textarea::placeholder{color:rgba(237,232,223,0.2)}
      select option{background:${T.inkMid}}
      .ou{font-family:'Outfit',sans-serif;font-weight:300}
      .se{font-family:'Cormorant Garamond',Georgia,serif}
      .gold{color:${T.gold}}
      .label{font-family:'Outfit',sans-serif;font-size:10px;font-weight:400;letter-spacing:4px;text-transform:uppercase;color:${T.gold};display:flex;align-items:center;gap:14px}
      .label::before{content:'';display:block;width:28px;height:1px;background:${T.gold};flex-shrink:0}
      .btn-gold{display:inline-flex;align-items:center;gap:10px;padding:14px 36px;border:1px solid ${T.gold};color:${T.gold};font-family:'Outfit',sans-serif;font-size:10px;font-weight:400;letter-spacing:3px;text-transform:uppercase;cursor:pointer;background:transparent;transition:background .35s,color .35s;white-space:nowrap}
      .btn-gold:hover{background:${T.gold};color:${T.ink}}
      .btn-ghost{display:inline-flex;align-items:center;gap:10px;padding:14px 36px;border:1px solid rgba(237,232,223,0.2);color:rgba(237,232,223,0.6);font-family:'Outfit',sans-serif;font-size:10px;font-weight:400;letter-spacing:3px;text-transform:uppercase;cursor:pointer;background:transparent;transition:all .35s}
      .btn-ghost:hover{border-color:${T.gold};color:${T.gold}}
      .ticker-wrap{overflow:hidden;white-space:nowrap}
      .ticker-inner{display:inline-block;animation:ticker 40s linear infinite}
      @keyframes ticker{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
      .fade-up{animation:fadeUp .9s ${T.easeOut} both}
      @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
      .line{width:100%;height:1px;background:${T.ivoryBorder}}
      .gold-line{background:linear-gradient(90deg,transparent,${T.gold},transparent);height:1px;width:100%}
      .img-hover img{transition:transform .9s ${T.ease}}
      .img-hover:hover img{transform:scale(1.04)}
      .card-border{border:1px solid ${T.ivoryBorder};transition:border-color .3s}
      .card-border:hover{border-color:${T.goldDim}}
      @media(max-width:768px){.mob-hide{display:none!important}.mob-stack{flex-direction:column!important}.mob-col{grid-template-columns:1fr!important}.mob-pad{padding:64px 24px!important}.mob-center{text-align:center!important}.mob-full{width:100%!important}}
    `}</style>
  );
}

// ─── CUSTOM CURSOR ────────────────────────────────────────────────────────────
function CustomCursor() {
  const [pos, setPos] = useState({x:-100,y:-100});
  const [hov, setHov] = useState(false);
  useEffect(() => {
    const move = e => setPos({x:e.clientX,y:e.clientY});
    const over = e => { if(e.target.closest('button,a,[data-hover]')) setHov(true); };
    const out = e => { if(e.target.closest('button,a,[data-hover]')) setHov(false); };
    window.addEventListener('mousemove', move);
    document.addEventListener('mouseover', over);
    document.addEventListener('mouseout', out);
    return () => { window.removeEventListener('mousemove', move); document.removeEventListener('mouseover', over); document.removeEventListener('mouseout', out); };
  }, []);
  return (
    <>
      <div style={{position:'fixed',left:pos.x-4,top:pos.y-4,width:8,height:8,background:T.gold,borderRadius:'50%',pointerEvents:'none',zIndex:99999,transition:'transform .1s',transform:hov?'scale(2.5)':'scale(1)',mixBlendMode:'difference'}} className="mob-hide" />
      <div style={{position:'fixed',left:pos.x-20,top:pos.y-20,width:40,height:40,border:`1px solid ${T.goldDim}`,borderRadius:'50%',pointerEvents:'none',zIndex:99998,transition:'transform .25s ease, left .12s ease, top .12s ease',transform:hov?'scale(1.8)':'scale(1)'}} className="mob-hide" />
    </>
  );
}

// ─── INTRO SCENE ──────────────────────────────────────────────────────────────
function Intro({ onSkip }) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 300);
    const t2 = setTimeout(() => setPhase(2), 1600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  return (
    <div style={{position:'fixed',inset:0,background:T.inkDeep,zIndex:9999,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',transition:'opacity .9s ease',opacity:phase===2?0:1,pointerEvents:phase===2?'none':'auto'}}>
      {/* Geometric accent */}
      <div style={{position:'absolute',width:320,height:320,border:`1px solid ${T.goldFaint}`,borderRadius:'50%',animation:'slowSpin 12s linear infinite'}} />
      <div style={{position:'absolute',width:240,height:240,border:`1px solid ${T.goldFaint}`,borderRadius:'50%',animation:'slowSpin 8s linear infinite reverse'}} />
      <style>{`@keyframes slowSpin{to{transform:rotate(360deg)}}`}</style>
      <div style={{textAlign:'center',transform:phase>=1?'translateY(0)':'translateY(32px)',opacity:phase>=1?1:0,transition:'all 1.1s cubic-bezier(0.25,0.46,0.45,0.94)',zIndex:1}}>
        <img src={SITE.logo} alt={SITE.name} style={{height:36,margin:'0 auto 28px',filter:'brightness(1.15)'}} onError={e=>{e.target.replaceWith(Object.assign(document.createElement('span'),{className:'se',textContent:'THE LINCOLN GROUP',style:'font-size:18px;letter-spacing:3px;color:#ede8df;display:block;margin-bottom:28px'}))}}/>
        <div style={{overflow:'hidden',height:1}}>
          <div style={{height:1,background:`linear-gradient(90deg,transparent,${T.gold},transparent)`,width:200,margin:'0 auto',transform:phase>=1?'scaleX(1)':'scaleX(0)',transition:'transform 1.4s ease .4s',transformOrigin:'center'}} />
        </div>
        <p className="ou" style={{fontSize:9,letterSpacing:7,textTransform:'uppercase',color:T.gold,marginTop:20,opacity:phase>=1?1:0,transition:'opacity .8s ease .8s'}}>The Living That Inspires</p>
      </div>
      <button onClick={onSkip} style={{position:'absolute',bottom:40,background:'none',border:'none',cursor:'pointer',color:'rgba(237,232,223,0.2)',fontFamily:"'Outfit',sans-serif",fontSize:9,letterSpacing:4,textTransform:'uppercase'}}>Skip</button>
    </div>
  );
}

// ─── NAVIGATION ───────────────────────────────────────────────────────────────
function Nav({ scrollY, open, setOpen, go, currentPage }) {
  const scrolled = scrollY > 80;
  return (
    <>
      <nav style={{position:'fixed',top:0,left:0,right:0,zIndex:1000,padding:scrolled?'14px 52px':'26px 52px',display:'flex',alignItems:'center',justifyContent:'space-between',background:scrolled?'rgba(7,7,6,0.94)':'transparent',backdropFilter:scrolled?'blur(24px)':'none',borderBottom:scrolled?`1px solid ${T.ivoryBorder}`:'none',transition:'all .5s ease'}}>
        <button onClick={()=>go('home')} style={{background:'none',border:'none',cursor:'pointer',padding:0}}>
        <LogoMark scrolled={scrolled} />
        </button>
        <div className="mob-hide" style={{display:'flex',gap:8,alignItems:'center'}}>
          {NAV_ITEMS.map(n=>(
            <button key={n.label} onClick={()=>go(n.page)} style={{background:'none',border:'none',cursor:'pointer',fontFamily:"'Outfit',sans-serif",fontSize:10,letterSpacing:2.5,textTransform:'uppercase',fontWeight:400,color:currentPage===n.page?T.gold:'rgba(237,232,223,0.5)',padding:'8px 14px',transition:'color .3s',position:'relative'}}
              onMouseEnter={e=>{if(currentPage!==n.page)e.target.style.color=T.ivory}}
              onMouseLeave={e=>{if(currentPage!==n.page)e.target.style.color='rgba(237,232,223,0.5)'}}>
              {n.label}
            </button>
          ))}
          <div style={{width:1,height:20,background:T.ivoryBorder,margin:'0 8px'}} />
          <button onClick={()=>go('contact')} className="btn-gold" style={{padding:'10px 24px',fontSize:9}}>Consult</button>
        </div>
        <button onClick={()=>setOpen(!open)} style={{background:'none',border:'none',cursor:'pointer',padding:8,display:'flex',flexDirection:'column',gap:5,zIndex:1001}}>
          <span style={{display:'block',width:22,height:1,background:open?T.gold:T.ivory,transition:'all .35s',transform:open?'translateY(6px) rotate(45deg)':'none'}} />
          <span style={{display:'block',width:open?0:14,height:1,background:T.ivory,transition:'all .35s',opacity:open?0:1}} />
          <span style={{display:'block',width:22,height:1,background:open?T.gold:T.ivory,transition:'all .35s',transform:open?'translateY(-6px) rotate(-45deg)':'none'}} />
        </button>
      </nav>

      {/* Fullscreen overlay */}
      <div style={{position:'fixed',inset:0,zIndex:990,background:'rgba(4,4,3,0.98)',backdropFilter:'blur(40px)',display:'flex',flexDirection:'column',transform:open?'translateY(0)':'translateY(-100%)',transition:`transform .7s ${T.ease}`,overflow:'auto'}}>
        <div style={{flex:1,display:'grid',gridTemplateColumns:'1fr 1fr',padding:'130px 8vw 60px',gap:'6vw',alignItems:'start',maxHeight:'100vh'}} className="mob-col mob-pad">
          <div>
            <p className="ou" style={{fontSize:9,letterSpacing:4,textTransform:'uppercase',color:T.gold,marginBottom:32,opacity:.7}}>Navigate</p>
            {[...NAV_ITEMS,{label:'Contact',page:'contact'}].map((n,i)=>(
              <button key={n.label} onClick={()=>go(n.page)} style={{display:'block',background:'none',border:'none',cursor:'pointer',fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:'clamp(36px,5vw,68px)',fontWeight:300,color:currentPage===n.page?T.gold:T.ivory,lineHeight:1.15,marginBottom:4,textAlign:'left',width:'100%',transform:open?'translateX(0)':'translateX(-48px)',opacity:open?1:0,transition:`all .6s ${T.ease}`,transitionDelay:`${i*.055+.05}s`}}
                onMouseEnter={e=>e.currentTarget.style.color=T.gold}
                onMouseLeave={e=>e.currentTarget.style.color=currentPage===n.page?T.gold:T.ivory}>
                {n.label}
              </button>
            ))}
          </div>
          <div className="mob-hide">
            <p className="ou" style={{fontSize:9,letterSpacing:4,textTransform:'uppercase',color:T.gold,marginBottom:32,opacity:.7}}>Featured Projects</p>
            <div style={{display:'flex',flexDirection:'column',gap:12}}>
              {PROJECTS.map(p=>(
                <button key={p.slug} onClick={()=>go('project-detail',p)} style={{display:'flex',gap:16,alignItems:'center',background:T.goldFaint,border:`1px solid ${T.ivoryBorder}`,padding:'14px 18px',cursor:'pointer',textAlign:'left',transition:'border-color .3s'}}
                  onMouseEnter={e=>e.currentTarget.style.borderColor=T.goldDim}
                  onMouseLeave={e=>e.currentTarget.style.borderColor=T.ivoryBorder}>
                  <div style={{width:64,height:44,overflow:'hidden',flexShrink:0}}>
                    <img src={p.coverImage} alt={p.name} style={{width:'100%',height:'100%',objectFit:'cover'}} />
                  </div>
                  <div>
                    <p className="ou" style={{fontSize:11,color:T.ivory,marginBottom:2}}>{p.name}</p>
                    <p className="ou" style={{fontSize:10,color:T.gold}}>{p.priceLabel}</p>
                  </div>
                  {p.badge && <span className="ou" style={{marginLeft:'auto',fontSize:8,letterSpacing:2,textTransform:'uppercase',color:T.gold,border:`1px solid ${T.gold}`,padding:'4px 10px',flexShrink:0}}>{p.badge}</span>}
                </button>
              ))}
            </div>
            <div style={{marginTop:40}}>
              <p className="ou" style={{fontSize:9,letterSpacing:3,color:'rgba(237,232,223,0.25)',marginBottom:6}}>{SITE.phone}</p>
              <p className="ou" style={{fontSize:9,letterSpacing:1,color:'rgba(237,232,223,0.25)'}}>{SITE.email}</p>
            </div>
          </div>
        </div>
        <div style={{padding:'0 8vw 40px',display:'flex',gap:32,flexWrap:'wrap',borderTop:`1px solid ${T.ivoryBorder}`,paddingTop:28}}>
          {Object.entries(SITE.social).map(([k,v])=>(
            <a key={k} href={v} target="_blank" rel="noopener" className="ou" style={{fontSize:9,letterSpacing:3,textTransform:'uppercase',color:'rgba(237,232,223,0.3)',transition:'color .2s'}}
              onMouseEnter={e=>e.target.style.color=T.gold}
              onMouseLeave={e=>e.target.style.color='rgba(237,232,223,0.3)'}>{k}</a>
          ))}
        </div>
      </div>
    </>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
function HomePage({ go }) {
  return (
    <>
      <HeroCinematic go={go} />
      <Manifesto />
      <SignatureProjects go={go} />
      <WhyLincoln />
      <DubaiSouthSection />
      <FoundersSection go={go} />
      <ToninoSection />
      <InvestmentLens go={go} />
      <MediaHighlights go={go} />
      <JournalPreview go={go} />
      <ConsultCTA go={go} />
    </>
  );
}

function HeroCinematic({ go }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <section style={{position:'relative',height:'100svh',minHeight:640,display:'flex',alignItems:'flex-end',overflow:'hidden'}}>
      <div style={{position:'absolute',inset:0}}>
        <img
          src={PROJECTS[2].heroImage}
          alt="Lincoln Star Residence III"
          onLoad={()=>setLoaded(true)}
          onError={()=>setLoaded(true)}
          style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'center',opacity:loaded?1:0,transition:'opacity 1.8s ease',transform:'scale(1.02)'}}
        />
        <div style={{position:'absolute',inset:0,background:`linear-gradient(to top, ${T.ink} 0%, rgba(7,7,6,.45) 45%, rgba(7,7,6,.15) 100%)`}} />
        <div style={{position:'absolute',inset:0,background:`linear-gradient(to right, rgba(7,7,6,.5) 0%, transparent 60%)`}} />
      </div>
      {/* Grain overlay */}
      <div style={{position:'absolute',inset:0,backgroundImage:'url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuNjUiIG51bU9jdGF2ZXM9IjMiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48ZmVDb2xvck1hdHJpeCB0eXBlPSJzYXR1cmF0ZSIgdmFsdWVzPSIwIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjIwMCIgaGVpZ2h0PSIyMDAiIGZpbHRlcj0idXJsKCNub2lzZSkiIG9wYWNpdHk9IjAuMDQiLz48L3N2Zz4=)',opacity:0.4,pointerEvents:'none'}} />
      <div style={{position:'relative',zIndex:2,padding:'0 8vw 88px',maxWidth:900}}>
        <div className="label fade-up" style={{marginBottom:28,animationDelay:'.3s'}}>Flagship Collection · Dubai South</div>
        <h1 className="se fade-up" style={{fontSize:'clamp(52px,8vw,110px)',fontWeight:300,lineHeight:.95,letterSpacing:'-1px',marginBottom:28,animationDelay:'.5s'}}>
          The Living<br /><em style={{fontStyle:'italic',color:T.gold}}>That Inspires</em>
        </h1>
        <p className="ou fade-up" style={{fontSize:15,fontWeight:300,lineHeight:1.75,color:T.ivoryDim,maxWidth:460,marginBottom:48,letterSpacing:.3,animationDelay:'.7s'}}>
          Three landmark addresses in Dubai South. Freehold ownership. Zero tax. World-class returns on the world's fastest-growing corridor.
        </p>
        <div className="fade-up" style={{display:'flex',gap:14,flexWrap:'wrap',animationDelay:'.9s'}}>
          <button onClick={()=>go('projects')} className="btn-gold">Explore Projects</button>
          <button onClick={()=>go('investors')} className="btn-ghost">Investment Overview</button>
        </div>
      </div>
      <div className="mob-hide" style={{position:'absolute',right:'8vw',bottom:88,display:'flex',flexDirection:'column',alignItems:'center',gap:8,animation:'fadeUp .8s ease 1.2s both'}}>
        <div style={{width:1,height:56,background:`linear-gradient(to bottom,${T.gold},transparent)`}} />
        <p className="ou" style={{fontSize:8,letterSpacing:5,textTransform:'uppercase',color:'rgba(201,168,76,.5)',writingMode:'vertical-rl',marginTop:8}}>Scroll</p>
      </div>
      {/* Floating stat strip */}
      <div className="mob-hide" style={{position:'absolute',bottom:0,left:0,right:0,height:1,background:T.ivoryBorder}} />
    </section>
  );
}

function Manifesto() {
  return (
    <section style={{padding:'120px 10vw',background:T.ink}}>
      <div className="gold-line" style={{marginBottom:80}} />
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'8vw',alignItems:'start'}} className="mob-col">
        <div>
          <p className="ou" style={{fontSize:9,letterSpacing:5,textTransform:'uppercase',color:T.gold,marginBottom:32}}>Our Conviction</p>
          <h2 className="se" style={{fontSize:'clamp(32px,4.5vw,64px)',fontWeight:300,lineHeight:1.25}}>
            We do not build apartments.<br />
            <em style={{color:T.gold,fontStyle:'italic'}}>We architect lifestyles</em> — conceived for those who have already arrived.
          </h2>
        </div>
        <div style={{paddingTop:20}}>
          <p className="ou" style={{fontSize:15,fontWeight:300,lineHeight:1.85,color:T.ivoryDim,marginBottom:48}}>
            The Lincoln Group was founded on a single belief: that Dubai's emerging districts, built with precision and genuine conviction, would become the defining addresses of the next decade. Three projects later, that belief is no longer a thesis. It is a track record.
          </p>
          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:24}}>
            {[
              {num:'3',label:'Landmark Projects',sub:'Dubai South'},
              {num:'AED 1.6B',label:'Portfolio Value',sub:'Under Development'},
              {num:'10–14%',label:'Projected Yield',sub:'Gross Annual'},
            ].map(s=>(
              <div key={s.num} style={{borderLeft:`1px solid ${T.goldDim}`,paddingLeft:20}}>
                <p className="se" style={{fontSize:'clamp(28px,3vw,44px)',fontWeight:300,color:T.gold,lineHeight:1}}>{s.num}</p>
                <p className="ou" style={{fontSize:10,letterSpacing:1.5,textTransform:'uppercase',color:T.ivory,marginTop:8,fontWeight:400}}>{s.label}</p>
                <p className="ou" style={{fontSize:10,color:'rgba(237,232,223,.3)',marginTop:3}}>{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SignatureProjects({ go }) {
  return (
    <section style={{background:T.inkDeep,paddingBottom:2}}>
      <div style={{padding:'0 8vw',paddingTop:80,paddingBottom:52,display:'flex',alignItems:'flex-end',justifyContent:'space-between',flexWrap:'wrap',gap:20}}>
        <div>
          <div className="label" style={{marginBottom:18}}>Signature Collection</div>
          <h2 className="se" style={{fontSize:'clamp(32px,4vw,56px)',fontWeight:300}}>Three Addresses.<br />One Vision.</h2>
        </div>
        <button onClick={()=>go('projects')} className="btn-ghost" style={{padding:'10px 24px',fontSize:9}}>View All →</button>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:2}} className="mob-col">
        {PROJECTS.map((p,i)=><ProjCard key={p.slug} p={p} go={go} featured={i===2} />)}
      </div>
    </section>
  );
}

function ProjCard({ p, go, featured }) {
  const [hov, setHov] = useState(false);
  return (
    <div onClick={()=>go('project-detail',p)} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{position:'relative',overflow:'hidden',cursor:'pointer',aspectRatio:featured?'3/4.2':'3/4.6'}}>
      <img src={p.coverImage} alt={p.name} style={{width:'100%',height:'100%',objectFit:'cover',transform:hov?'scale(1.06)':'scale(1)',transition:`transform .9s ${T.ease}`}} />
      <div style={{position:'absolute',inset:0,background:`linear-gradient(to top, rgba(7,7,6,${hov?.92:.78}) 0%, transparent 55%)`,transition:'background .4s'}} />
      {p.badge && (
        <div style={{position:'absolute',top:20,right:20,background:T.gold,padding:'6px 14px'}}>
          <span className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:T.ink}}>{p.badge}</span>
        </div>
      )}
      <div style={{position:'absolute',bottom:0,left:0,right:0,padding:'28px 28px 32px'}}>
        <p className="ou" style={{fontSize:8,letterSpacing:3.5,textTransform:'uppercase',color:T.gold,marginBottom:8}}>{p.location} · {p.status}</p>
        <h3 className="se" style={{fontSize:'clamp(22px,2.8vw,32px)',fontWeight:400,marginBottom:hov?12:0,transition:'margin .3s'}}>{p.name}</h3>
        <div style={{overflow:'hidden',maxHeight:hov?80:0,transition:`max-height .5s ${T.ease}`,opacity:hov?1:0}}>
          <p className="ou" style={{fontSize:12,color:T.ivoryDim,lineHeight:1.65,marginBottom:12}}>{p.shortDescription}</p>
          <div style={{display:'flex',justifyContent:'space-between'}}>
            <p className="ou" style={{fontSize:12,color:T.gold}}>{p.priceLabel}</p>
            <p className="ou" style={{fontSize:11,color:'rgba(237,232,223,.4)'}}>{p.units}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function WhyLincoln() {
  const pillars = [
    {icon:'◈',title:'Design without compromise',body:'Every Lincoln project begins with a singular architectural concept. We commission visions — we do not repurpose templates.'},
    {icon:'◈',title:'Investor-first structure',body:'Payment plans, handover timelines, and post-delivery management are all engineered around your return, not our cash flow.'},
    {icon:'◈',title:'Dubai South expertise',body:'We secured the prime parcels before the corridor became inevitable. Our land position is the result of conviction held long before it became consensus.'},
    {icon:'◈',title:'Transparent delivery',body:'Quarterly construction updates, milestone-based payment releases, and direct access to our founding team. No intermediaries. No surprises.'},
  ];
  return (
    <section style={{padding:'120px 10vw',background:T.ink}}>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1.4fr',gap:'8vw',alignItems:'start'}} className="mob-col">
        <div style={{position:'sticky',top:120}}>
          <div className="label" style={{marginBottom:24}}>Why Lincoln</div>
          <h2 className="se" style={{fontSize:'clamp(32px,4vw,56px)',fontWeight:300,lineHeight:1.2,marginBottom:24}}>
            Built on conviction.<br /><em style={{color:T.gold,fontStyle:'italic'}}>Delivered<br />with precision.</em>
          </h2>
          <p className="ou" style={{fontSize:14,fontWeight:300,lineHeight:1.8,color:T.ivoryDim}}>
            The Lincoln Group entered Dubai South before it became inevitable. That is the advantage — we see the city before the city sees itself.
          </p>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:0}}>
          {pillars.map((p,i)=>(
            <div key={p.title} style={{borderTop:`1px solid ${T.ivoryBorder}`,padding:'36px 0',transition:'background .3s',cursor:'default'}}
              onMouseEnter={e=>e.currentTarget.style.paddingLeft='12px'}
              onMouseLeave={e=>e.currentTarget.style.paddingLeft='0'}>
              <div style={{display:'flex',gap:20,alignItems:'flex-start',transition:'padding .4s ease'}}>
                <span style={{color:T.gold,fontSize:16,flexShrink:0,marginTop:4}}>{p.icon}</span>
                <div>
                  <h3 className="se" style={{fontSize:22,fontWeight:400,marginBottom:10}}>{p.title}</h3>
                  <p className="ou" style={{fontSize:13,fontWeight:300,lineHeight:1.75,color:T.ivoryDim}}>{p.body}</p>
                </div>
              </div>
            </div>
          ))}
          <div style={{borderTop:`1px solid ${T.ivoryBorder}`}} />
        </div>
      </div>
    </section>
  );
}

function DubaiSouthSection() {
  const [activeIdx, setActiveIdx] = useState(null);
  const landmarks = PROJECTS[0].nearbyLandmarks;
  return (
    <section style={{padding:'120px 0',background:T.inkMid,overflow:'hidden'}}>
      <div style={{padding:'0 10vw'}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'8vw',alignItems:'center'}} className="mob-col">
          <div>
            <div className="label" style={{marginBottom:24}}>Location Intelligence</div>
            <h2 className="se" style={{fontSize:'clamp(32px,4vw,56px)',fontWeight:300,lineHeight:1.2,marginBottom:28}}>
              Dubai South:<br /><em style={{color:T.gold,fontStyle:'italic'}}>The Next Global Hub</em>
            </h2>
            <p className="ou" style={{fontSize:14,fontWeight:300,lineHeight:1.85,color:T.ivoryDim,marginBottom:40}}>
              Al Maktoum International Airport — the world's largest when complete — anchors this address. 260 million passengers annually. 35 million square feet of master-planned urban development. And Lincoln's three projects sitting exactly where it converges.
            </p>
            <div>
              {landmarks.map((l,i)=>(
                <div key={l.name} onMouseEnter={()=>setActiveIdx(i)} onMouseLeave={()=>setActiveIdx(null)}
                  style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'15px 0',borderBottom:`1px solid ${T.ivoryBorder}`,borderTop:i===0?`1px solid ${T.ivoryBorder}`:'none',transition:'padding .3s',cursor:'default',paddingLeft:activeIdx===i?8:0}}>
                  <p className="ou" style={{fontSize:13,fontWeight:300,color:activeIdx===i?T.ivory:T.ivoryDim,transition:'color .3s'}}>{l.name}</p>
                  <p className="ou" style={{fontSize:12,color:T.gold,fontWeight:300}}>{l.time}</p>
                </div>
              ))}
            </div>
          </div>
          <div style={{position:'relative'}}>
            <div style={{aspectRatio:'3/4',overflow:'hidden',background:T.inkSurf}}>
              <img src={PROJECTS[2].heroImage} alt="Dubai South" style={{width:'100%',height:'100%',objectFit:'cover',opacity:.65,filter:'saturate(0.8)'}} />
              <div style={{position:'absolute',inset:0,background:`linear-gradient(135deg,rgba(201,168,76,.08) 0%,transparent 60%)`}} />
            </div>
            <div style={{position:'absolute',bottom:28,left:'-24px',right:28,background:'rgba(7,7,6,0.88)',backdropFilter:'blur(16px)',padding:'24px 28px',border:`1px solid ${T.goldDim}`}}>
              <p className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:T.gold,marginBottom:8}}>Market Outlook</p>
              <p className="se" style={{fontSize:17,fontWeight:400,lineHeight:1.45}}>Dubai South values projected to appreciate 40–60% before 2030 — driven by the airport effect.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FoundersSection({ go }) {
  return (
    <section style={{padding:'120px 10vw',background:T.ink}}>
      <div className="label" style={{marginBottom:24}}>Leadership</div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:72,flexWrap:'wrap',gap:20}}>
        <h2 className="se" style={{fontSize:'clamp(32px,4vw,56px)',fontWeight:300}}>
          Earned conviction.<br /><em style={{color:T.gold,fontStyle:'italic'}}>Proven execution.</em>
        </h2>
        <button onClick={()=>go('about')} className="btn-ghost" style={{padding:'10px 24px',fontSize:9}}>Full Story →</button>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'4vw'}} className="mob-col">
        {FOUNDERS.map(f=>(
          <div key={f.name}>
            <div style={{position:'relative',aspectRatio:'3/4',overflow:'hidden',marginBottom:28,background:T.inkSurf}} className="img-hover">
              <img src={f.image} alt={f.name} style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'top center',filter:'grayscale(10%)'}} onError={e=>{e.target.parentElement.style.background=T.inkMid}} />
              <div style={{position:'absolute',inset:0,background:`linear-gradient(to top,rgba(7,7,6,.65) 0%,transparent 50%)`}} />
              <div style={{position:'absolute',bottom:24,left:24}}>
                <p className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:T.gold,marginBottom:6}}>{f.shortTitle}</p>
              </div>
            </div>
            <h3 className="se" style={{fontSize:28,fontWeight:400,marginBottom:14}}>{f.honorific} {f.name}</h3>
            <p className="ou" style={{fontSize:13,fontWeight:300,lineHeight:1.85,color:T.ivoryDim}}>{f.bio.split('\n')[0]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ToninoSection() {
  return (
    <section style={{padding:'120px 0',background:T.inkDeep,overflow:'hidden'}}>
      <div style={{padding:'0 10vw'}}>
        <div style={{display:'grid',gridTemplateColumns:'1.1fr 1fr',gap:'6vw',alignItems:'center'}} className="mob-col">
          <div>
            <div style={{display:'flex',alignItems:'center',gap:16,marginBottom:32}}>
              <div style={{width:40,height:1,background:T.gold}} />
              <p className="ou" style={{fontSize:9,letterSpacing:4,textTransform:'uppercase',color:T.gold}}>Brand Moment · November 2025</p>
            </div>
            <h2 className="se" style={{fontSize:'clamp(32px,4vw,60px)',fontWeight:300,lineHeight:1.15,marginBottom:32}}>
              Where Vision<br /><em style={{color:T.gold,fontStyle:'italic'}}>Meets Legacy</em>
            </h2>
            <p className="ou" style={{fontSize:15,fontWeight:300,lineHeight:1.85,color:T.ivoryDim,marginBottom:20}}>
              An intimate evening in Dubai brought together The Lincoln Group's founders and Mr. Tonino Lamborghini — a man who has spent a lifetime understanding that true luxury is not purchased. It is inherited through discipline, craft, and an uncompromising commitment to quality.
            </p>
            <p className="ou" style={{fontSize:15,fontWeight:300,lineHeight:1.85,color:T.ivoryDim,marginBottom:40}}>
              The conversations that evening — on legacy, on design as a language, on building things that outlast their era — reinforced what Lincoln has always believed: the most valuable thing you can give an investor is not a return. It is certainty.
            </p>
            <div style={{display:'flex',alignItems:'center',gap:12}}>
              <div style={{width:1,height:48,background:`linear-gradient(to bottom,${T.gold},transparent)`}} />
              <p className="se" style={{fontSize:18,fontStyle:'italic',color:T.ivory,lineHeight:1.5}}>
                "The greatest buildings are not designed for the moment they are built. They are designed for the century that follows."
              </p>
            </div>
          </div>
          <div style={{position:'relative'}}>
            <div style={{aspectRatio:'4/5',background:T.inkSurf,overflow:'hidden'}}>
              <img src={PROJECTS[2].heroImage} alt="Brand Moment" style={{width:'100%',height:'100%',objectFit:'cover',opacity:.5,filter:'grayscale(30%)'}} />
              <div style={{position:'absolute',inset:0,background:`linear-gradient(45deg,rgba(7,7,6,.7) 0%,rgba(201,168,76,.08) 100%)`}} />
            </div>
            <div style={{position:'absolute',top:-20,right:-20,width:80,height:80,border:`1px solid ${T.goldDim}`,borderRadius:'50%'}} />
            <div style={{position:'absolute',bottom:28,left:-20,right:28,background:'rgba(4,4,3,0.9)',backdropFilter:'blur(12px)',padding:'20px 24px',border:`1px solid ${T.goldDim}`}}>
              <p className="ou" style={{fontSize:9,letterSpacing:3,textTransform:'uppercase',color:T.gold,marginBottom:6}}>An Evening With</p>
              <p className="se" style={{fontSize:20,fontWeight:400}}>Tonino Lamborghini</p>
              <p className="ou" style={{fontSize:11,color:T.ivoryDim,marginTop:4}}>Innovator · Design Icon · Legacy Builder</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InvestmentLens({ go }) {
  const advantages = [
    {title:'Zero Income Tax',desc:'Every dirham of rental income is yours. The UAE levies no tax on property earnings — ever.',stat:'0%'},
    {title:'No Capital Gains Tax',desc:'Exit your investment with the full upside. There is no fiscal drag on disposal in the UAE.',stat:'0%'},
    {title:'Freehold Ownership',desc:'100% foreign title rights in designated zones. Your asset. Your balance sheet.',stat:'100%'},
    {title:'Gross Rental Yield',desc:'Dubai South averages 8–14% gross yield — three to four times London, Paris, or Singapore.',stat:'10%+'},
    {title:'Post-Handover Plan',desc:'Our 36-month interest-free post-handover schedule is designed to protect your cash flow.',stat:'36mo'},
    {title:'USD-Pegged Currency',desc:'The AED has been pegged to the US Dollar since 1997. No currency risk on your investment.',stat:'USD'},
  ];
  return (
    <section style={{padding:'120px 10vw',background:T.inkMid}}>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'8vw',alignItems:'start'}} className="mob-col">
        <div>
          <div className="label" style={{marginBottom:24}}>Investment Case</div>
          <h2 className="se" style={{fontSize:'clamp(32px,4vw,56px)',fontWeight:300,lineHeight:1.2,marginBottom:28}}>
            Why Dubai.<br /><em style={{color:T.gold,fontStyle:'italic'}}>Why Now.</em><br />Why Lincoln.
          </h2>
          <p className="ou" style={{fontSize:14,fontWeight:300,lineHeight:1.85,color:T.ivoryDim,marginBottom:40}}>
            The confluence of zero taxation, world-class infrastructure expansion, and a developer with genuine skin in the game creates a return profile that mature markets simply cannot replicate.
          </p>
          <button onClick={()=>go('investors')} className="btn-gold">Full Investment Thesis</button>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:2}}>
          {advantages.map(a=>(
            <div key={a.title} style={{padding:'28px 24px',background:T.inkDeep,border:`1px solid ${T.ivoryBorder}`,transition:'border-color .3s'}}
              onMouseEnter={e=>e.currentTarget.style.borderColor=T.goldDim}
              onMouseLeave={e=>e.currentTarget.style.borderColor=T.ivoryBorder}>
              <p className="se" style={{fontSize:38,fontWeight:300,color:T.gold,lineHeight:1,marginBottom:12}}>{a.stat}</p>
              <h4 className="se" style={{fontSize:16,fontWeight:400,marginBottom:8}}>{a.title}</h4>
              <p className="ou" style={{fontSize:11,fontWeight:300,lineHeight:1.7,color:'rgba(237,232,223,.4)'}}>{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MediaHighlights({ go }) {
  return (
    <section style={{padding:'80px 0',background:T.inkDeep}}>
      <div style={{padding:'0 10vw',marginBottom:48,display:'flex',alignItems:'flex-end',justifyContent:'space-between',flexWrap:'wrap',gap:20}}>
        <div>
          <div className="label" style={{marginBottom:16}}>Media & Progress</div>
          <h2 className="se" style={{fontSize:'clamp(28px,3.5vw,48px)',fontWeight:300}}>Live from the Site</h2>
        </div>
        <button onClick={()=>go('media')} className="btn-ghost" style={{padding:'10px 24px',fontSize:9}}>Media Centre →</button>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1.6fr 1fr 1fr',gap:2}} className="mob-col">
        {MEDIA_ITEMS.slice(0,3).map((m,i)=>(
          <div key={m.title} style={{position:'relative',aspectRatio:i===0?'4/3':'1/1',overflow:'hidden',cursor:'pointer',background:T.inkSurf}} className="img-hover"
            data-hover>
            <img src={i===0?PROJECTS[2].heroImage:PROJECTS[i-1].coverImage} alt={m.title} style={{width:'100%',height:'100%',objectFit:'cover',opacity:i===0?.7:.5}} />
            <div style={{position:'absolute',inset:0,background:`linear-gradient(to top,rgba(7,7,6,.85) 0%,rgba(7,7,6,.1) 60%)`}} />
            <div style={{position:'absolute',bottom:24,left:24,right:24}}>
              <span className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:T.gold}}>{m.tag}</span>
              <p className="se" style={{fontSize:i===0?22:16,fontWeight:400,marginTop:8,lineHeight:1.3}}>{m.title}</p>
              <p className="ou" style={{fontSize:11,color:T.ivoryDim,marginTop:6}}>{m.date}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function JournalPreview({ go }) {
  return (
    <section style={{padding:'120px 10vw',background:T.ink}}>
      <div style={{display:'flex',alignItems:'flex-end',justifyContent:'space-between',marginBottom:60,flexWrap:'wrap',gap:20}}>
        <div>
          <div className="label" style={{marginBottom:16}}>Insights</div>
          <h2 className="se" style={{fontSize:'clamp(28px,3.5vw,48px)',fontWeight:300}}>The Lincoln Journal</h2>
        </div>
        <button onClick={()=>go('journal')} className="btn-ghost" style={{padding:'10px 24px',fontSize:9}}>All Articles →</button>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:2}} className="mob-col">
        {JOURNAL_POSTS.map(post=>(
          <div key={post.slug} onClick={()=>go('journal-article',post)} style={{padding:'28px 24px',border:`1px solid ${T.ivoryBorder}`,cursor:'pointer',transition:'all .3s',display:'flex',flexDirection:'column'}}
            onMouseEnter={e=>{e.currentTarget.style.borderColor=T.goldDim;e.currentTarget.style.background=T.goldFaint}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor=T.ivoryBorder;e.currentTarget.style.background='transparent'}}>
            <p className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:T.gold,marginBottom:16}}>{post.category}</p>
            <h3 className="se" style={{fontSize:'clamp(16px,1.8vw,20px)',fontWeight:400,lineHeight:1.4,marginBottom:14,flex:1}}>{post.title}</h3>
            <p className="ou" style={{fontSize:11,fontWeight:300,lineHeight:1.65,color:T.ivoryDim,marginBottom:20}}>{post.excerpt.substring(0,80)}...</p>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <span className="ou" style={{fontSize:10,color:'rgba(237,232,223,.25)'}}>{post.date}</span>
              <span style={{color:T.gold,fontSize:14}}>→</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ConsultCTA({ go }) {
  return (
    <section style={{padding:'140px 10vw',background:T.inkMid,textAlign:'center',position:'relative',overflow:'hidden'}}>
      <div style={{position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',width:600,height:600,border:`1px solid ${T.goldFaint}`,borderRadius:'50%',pointerEvents:'none'}} />
      <div style={{position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',width:400,height:400,border:`1px solid ${T.goldFaint}`,borderRadius:'50%',pointerEvents:'none'}} />
      <div style={{position:'relative',zIndex:1}}>
        <div style={{width:1,height:48,background:`linear-gradient(to bottom,${T.gold},transparent)`,margin:'0 auto 40px'}} />
        <p className="ou" style={{fontSize:9,letterSpacing:5,textTransform:'uppercase',color:T.gold,marginBottom:28}}>Begin Your Journey</p>
        <h2 className="se" style={{fontSize:'clamp(36px,5.5vw,80px)',fontWeight:300,lineHeight:1.05,marginBottom:28,maxWidth:700,margin:'0 auto 28px'}}>
          Reserve Your Private Consultation
        </h2>
        <p className="ou" style={{fontSize:15,fontWeight:300,lineHeight:1.8,color:T.ivoryDim,maxWidth:460,margin:'0 auto 48px'}}>
          Our advisors are not salespeople. They are co-investors in the Dubai South story — and they will tell you honestly whether Lincoln is the right fit for your capital.
        </p>
        <div style={{display:'flex',gap:16,justifyContent:'center',flexWrap:'wrap'}}>
          <button onClick={()=>go('contact')} className="btn-gold">Book Consultation</button>
          <button onClick={()=>go('register-deluxe',null)} className="btn-ghost">Register Interest</button>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer({ go }) {
  const ticker = PROJECTS.map(p=>p.name).join('  ·  ');
  return (
    <footer style={{background:T.inkDeep,borderTop:`1px solid ${T.ivoryBorder}`}}>
      <div style={{borderBottom:`1px solid ${T.ivoryBorder}`,padding:'12px 0'}}>
        <div className="ticker-wrap">
          <span className="ticker-inner ou" style={{fontSize:9,letterSpacing:4,textTransform:'uppercase',color:'rgba(201,168,76,.35)'}}>
            {`${ticker}  ·  ${ticker}  ·  ${ticker}  ·  `}
          </span>
        </div>
      </div>
      <div style={{padding:'80px 10vw 48px'}}>
        <div style={{display:'grid',gridTemplateColumns:'2fr 1fr 1fr 1fr',gap:'5vw',marginBottom:72}} className="mob-col">
          <div>
            <div style={{marginBottom:24}}><LogoMark small /></div>
            <p className="ou" style={{fontSize:12,fontWeight:300,lineHeight:1.85,color:'rgba(237,232,223,.35)',maxWidth:280,marginBottom:28}}>{SITE.tagline} — Ultra-premium residences in Dubai's most strategic address.</p>
            <p className="ou" style={{fontSize:11,color:'rgba(237,232,223,.25)',lineHeight:1.8,fontWeight:300,whiteSpace:'pre-line'}}>{SITE.address}</p>
            <a href={SITE.maps} target="_blank" rel="noopener" className="ou" style={{fontSize:10,letterSpacing:2,textTransform:'uppercase',color:T.gold,display:'block',marginTop:12,transition:'opacity .2s'}}
              onMouseEnter={e=>e.target.style.opacity='.6'} onMouseLeave={e=>e.target.style.opacity='1'}>Get Directions →</a>
          </div>
          <div>
            <p className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:T.gold,marginBottom:24,opacity:.8}}>Projects</p>
            {PROJECTS.map(p=>(
              <button key={p.slug} onClick={()=>go('project-detail',p)} style={{display:'block',background:'none',border:'none',cursor:'pointer',fontFamily:"'Outfit',sans-serif",fontSize:12,color:'rgba(237,232,223,.35)',marginBottom:12,fontWeight:300,textAlign:'left',transition:'color .2s'}}
                onMouseEnter={e=>e.target.style.color=T.ivory} onMouseLeave={e=>e.target.style.color='rgba(237,232,223,.35)'}>{p.name}</button>
            ))}
          </div>
          <div>
            <p className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:T.gold,marginBottom:24,opacity:.8}}>Company</p>
            {[['About','about'],['Investors','investors'],['Expertise','expertise'],['Media','media'],['Journal','journal'],['Contact','contact']].map(([l,p])=>(
              <button key={l} onClick={()=>go(p)} style={{display:'block',background:'none',border:'none',cursor:'pointer',fontFamily:"'Outfit',sans-serif",fontSize:12,color:'rgba(237,232,223,.35)',marginBottom:12,fontWeight:300,textAlign:'left',transition:'color .2s'}}
                onMouseEnter={e=>e.target.style.color=T.ivory} onMouseLeave={e=>e.target.style.color='rgba(237,232,223,.35)'}>{l}</button>
            ))}
          </div>
          <div>
            <p className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:T.gold,marginBottom:24,opacity:.8}}>Connect</p>
            {Object.entries(SITE.social).map(([k,v])=>(
              <a key={k} href={v} target="_blank" rel="noopener" style={{display:'block',fontFamily:"'Outfit',sans-serif",fontSize:12,color:'rgba(237,232,223,.35)',marginBottom:12,fontWeight:300,transition:'color .2s',textTransform:'capitalize'}}
                onMouseEnter={e=>e.target.style.color=T.ivory} onMouseLeave={e=>e.target.style.color='rgba(237,232,223,.35)'}>{k}</a>
            ))}
            <div style={{marginTop:28}}>
              <p className="ou" style={{fontSize:11,color:'rgba(237,232,223,.3)',marginBottom:6}}>{SITE.phone}</p>
              <a href={`mailto:${SITE.email}`} className="ou" style={{fontSize:11,color:'rgba(237,232,223,.3)',transition:'color .2s'}}
                onMouseEnter={e=>e.target.style.color=T.gold} onMouseLeave={e=>e.target.style.color='rgba(237,232,223,.3)'}>{SITE.email}</a>
            </div>
          </div>
        </div>
        <div className="line" style={{marginBottom:32}} />
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:16}}>
          <p className="ou" style={{fontSize:10,color:'rgba(237,232,223,.18)',letterSpacing:.5}}>© {new Date().getFullYear()} The Lincoln Group. All rights reserved. Dubai, UAE.</p>
          <div style={{display:'flex',gap:28}}>
            {[['Privacy Policy','privacy'],['Terms of Use','terms'],['RERA Disclosure','rera']].map(([l,p])=>(
              <button key={l} onClick={()=>p!=='rera'&&go(p)} className="ou" style={{fontSize:10,color:'rgba(237,232,223,.18)',cursor:'pointer',transition:'color .2s',background:'none',border:'none'}}
                onMouseEnter={e=>e.target.style.color='rgba(237,232,223,.4)'} onMouseLeave={e=>e.target.style.color='rgba(237,232,223,.18)'}>{l}</button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── PROJECTS PAGE ────────────────────────────────────────────────────────────
function ProjectsPage({ go }) {
  return (
    <div style={{paddingTop:100}}>
      <PageHero title="Our Projects" italic="Three Addresses." label="Signature Collection" sub="Each a chapter in the Lincoln story. Each an investment in the next decade of Dubai." />
      <div className="line" />
      {PROJECTS.map((p,i)=>(
        <div key={p.slug}>
          <div style={{display:'grid',gridTemplateColumns:i%2===0?'1fr 1fr':'1fr 1fr',cursor:'pointer'}} onClick={()=>go('project-detail',p)} className="mob-col">
            <div style={{order:i%2===0?0:1,overflow:'hidden',position:'relative'}} className="img-hover">
              <img src={p.coverImage} alt={p.name} style={{width:'100%',aspectRatio:'4/3',objectFit:'cover'}} />
              {p.badge && <div style={{position:'absolute',top:20,left:20,background:T.gold,padding:'6px 14px'}}><span className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:T.ink}}>{p.badge}</span></div>}
            </div>
            <div style={{order:i%2===0?1:0,padding:'64px 8vw',display:'flex',flexDirection:'column',justifyContent:'center',background:i===1?T.inkMid:T.ink}}>
              <p className="ou" style={{fontSize:8,letterSpacing:4,textTransform:'uppercase',color:T.gold,marginBottom:14}}>{p.location} · {p.status}</p>
              <h2 className="se" style={{fontSize:'clamp(28px,3.5vw,52px)',fontWeight:300,marginBottom:18,lineHeight:1.1}}>{p.name}</h2>
              <p className="ou" style={{fontSize:13,fontWeight:300,lineHeight:1.8,color:T.ivoryDim,marginBottom:32}}>{p.longDescription.split('\n\n')[0]}</p>
              <div style={{display:'flex',gap:40,marginBottom:36,flexWrap:'wrap'}}>
                {[{l:'Starting Price',v:p.priceLabel},{l:'Unit Types',v:p.units},{l:'Handover',v:p.completion}].map(s=>(
                  <div key={s.l}>
                    <p className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:'rgba(237,232,223,.3)',marginBottom:4}}>{s.l}</p>
                    <p className="se" style={{fontSize:20}}>{s.v}</p>
                  </div>
                ))}
              </div>
              <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
                <span className="btn-gold" style={{fontSize:9,padding:'10px 24px'}}>View Project →</span>
                <button onClick={e=>{e.stopPropagation();go('register-deluxe',p)}} className="btn-ghost" style={{fontSize:9,padding:'10px 24px'}}>Register Interest</button>
              </div>
            </div>
          </div>
          <div className="line" />
        </div>
      ))}
    </div>
  );
}

// ─── PROJECT DETAIL ───────────────────────────────────────────────────────────
function ProjectDetail({ project: p, go }) {
  const [tab, setTab] = useState('overview');
  const [faqOpen, setFaqOpen] = useState(null);
  if(!p) return null;
  const tabs = ['overview','amenities','investment','payment','faq'];

  return (
    <div>
      {/* Hero */}
      <div style={{position:'relative',height:'92vh',minHeight:560,overflow:'hidden',display:'flex',alignItems:'flex-end'}}>
        <img src={p.heroImage} alt={p.name} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover'}} />
        <div style={{position:'absolute',inset:0,background:`linear-gradient(to top,rgba(7,7,6,.96) 0%,rgba(7,7,6,.35) 55%,rgba(7,7,6,.1) 100%)`}} />
        <div style={{position:'relative',zIndex:2,padding:'0 10vw 80px',width:'100%'}}>
          <div style={{display:'flex',gap:16,marginBottom:28,alignItems:'center',flexWrap:'wrap'}}>
            <button onClick={()=>go('projects')} style={{background:'none',border:`1px solid ${T.ivoryBorder}`,color:T.ivoryDim,padding:'8px 18px',cursor:'pointer',fontFamily:"'Outfit',sans-serif",fontSize:9,letterSpacing:2,textTransform:'uppercase',transition:'all .3s'}}
              onMouseEnter={e=>e.currentTarget.style.borderColor=T.gold} onMouseLeave={e=>e.currentTarget.style.borderColor=T.ivoryBorder}>← All Projects</button>
            {p.badge && <span className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:T.gold,border:`1px solid ${T.gold}`,padding:'6px 14px'}}>{p.badge}</span>}
            <span className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:'rgba(237,232,223,.4)'}}>{p.status}</span>
          </div>
          <h1 className="se" style={{fontSize:'clamp(40px,6vw,88px)',fontWeight:300,marginBottom:8,lineHeight:.95}}>{p.name}</h1>
          <p className="ou" style={{fontSize:14,color:T.ivoryDim,letterSpacing:1.5}}>{p.location} · {p.area}</p>
        </div>
      </div>

      {/* Tab bar */}
      <div style={{position:'sticky',top:68,zIndex:100,background:'rgba(7,7,6,0.96)',backdropFilter:'blur(24px)',borderBottom:`1px solid ${T.ivoryBorder}`}}>
        <div style={{padding:'0 10vw',display:'flex',gap:4,overflowX:'auto'}}>
          {tabs.map(t=>(
            <button key={t} onClick={()=>setTab(t)} style={{background:'none',border:'none',cursor:'pointer',padding:'18px 20px',fontFamily:"'Outfit',sans-serif",fontSize:9,letterSpacing:3,textTransform:'uppercase',color:tab===t?T.gold:'rgba(237,232,223,.35)',borderBottom:`1px solid ${tab===t?T.gold:'transparent'}`,transition:'all .3s',whiteSpace:'nowrap'}}>{t}</button>
          ))}
        </div>
      </div>

      {/* Snapshot strip */}
      <div style={{background:T.inkMid,padding:'36px 10vw',borderBottom:`1px solid ${T.ivoryBorder}`}}>
        <div style={{display:'flex',gap:48,flexWrap:'wrap'}}>
          {[{l:'Starting From',v:p.priceLabel},{l:'Unit Types',v:p.units},{l:'Handover',v:p.completion},{l:'Payment Plan',v:p.paymentPlan},{l:'Projected ROI',v:p.roi}].map(s=>(
            <div key={s.l}>
              <p className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:'rgba(237,232,223,.3)',marginBottom:5}}>{s.l}</p>
              <p className="se" style={{fontSize:18,color:T.ivory}}>{s.v}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div style={{minHeight:500}}>
        {tab==='overview' && (
          <div style={{padding:'80px 10vw'}}>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'8vw'}} className="mob-col">
              <div>
                <div className="label" style={{marginBottom:24}}>The Vision</div>
                <h2 className="se" style={{fontSize:'clamp(26px,3vw,44px)',fontWeight:300,marginBottom:24,lineHeight:1.3}}>{p.tagline}</h2>
                {p.longDescription.split('\n\n').map((para,i)=>(
                  <p key={i} className="ou" style={{fontSize:14,fontWeight:300,lineHeight:1.9,color:T.ivoryDim,marginBottom:16}}>{para}</p>
                ))}
                <div style={{marginTop:32,display:'flex',gap:12,flexWrap:'wrap'}}>
                  <button onClick={()=>go('register-deluxe',p)} className="btn-gold">Register Interest</button>
                  <button onClick={()=>go('brochure',p)} className="btn-ghost">Request Brochure</button>
                </div>
              </div>
              <div>
                <div style={{aspectRatio:'3/4',overflow:'hidden',background:T.inkSurf}} className="img-hover">
                  <img src={p.coverImage} alt={p.name} style={{width:'100%',height:'100%',objectFit:'cover'}} />
                </div>
              </div>
            </div>
          </div>
        )}

        {tab==='amenities' && (
          <div style={{padding:'80px 10vw'}}>
            <div className="label" style={{marginBottom:40}}>Lifestyle & Amenities</div>
            <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:2}} className="mob-col">
              {p.amenities.map(a=>(
                <div key={a} style={{padding:'36px 28px',border:`1px solid ${T.ivoryBorder}`,display:'flex',gap:14,alignItems:'flex-start',transition:'border-color .3s'}}
                  onMouseEnter={e=>e.currentTarget.style.borderColor=T.goldDim}
                  onMouseLeave={e=>e.currentTarget.style.borderColor=T.ivoryBorder}>
                  <div style={{width:2,height:36,background:T.gold,flexShrink:0,marginTop:4}} />
                  <p className="se" style={{fontSize:19,fontWeight:400,lineHeight:1.3}}>{a}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab==='investment' && (
          <div style={{padding:'80px 10vw'}}>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'8vw'}} className="mob-col">
              <div>
                <div className="label" style={{marginBottom:24}}>Investment Case</div>
                <h2 className="se" style={{fontSize:'clamp(26px,3vw,44px)',fontWeight:300,lineHeight:1.3,marginBottom:32}}>
                  A compelling return<br /><em style={{color:T.gold,fontStyle:'italic'}}>in a zero-tax market</em>
                </h2>
                <div style={{display:'flex',flexDirection:'column',gap:0}}>
                  {p.investmentHighlights.map(h=>(
                    <div key={h} style={{display:'flex',gap:14,alignItems:'flex-start',padding:'14px 0',borderBottom:`1px solid ${T.ivoryBorder}`}}>
                      <div style={{width:4,height:4,background:T.gold,borderRadius:'50%',flexShrink:0,marginTop:8}} />
                      <p className="ou" style={{fontSize:13,fontWeight:300,lineHeight:1.7,color:T.ivoryDim}}>{h}</p>
                    </div>
                  ))}
                </div>
                <button onClick={()=>go('register-deluxe',p)} className="btn-gold" style={{marginTop:36}}>Request Investment Pack</button>
              </div>
              <div style={{background:T.goldFaint,border:`1px solid ${T.goldDim}`,padding:'48px 36px'}}>
                <p className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:T.gold,marginBottom:24}}>Why This Address</p>
                <p className="se" style={{fontSize:'clamp(20px,2.5vw,28px)',fontWeight:300,lineHeight:1.4,marginBottom:24}}>
                  Properties within 10 minutes of a major international hub consistently outperform the market. Al Maktoum Airport will be the world's largest.
                </p>
                <p className="ou" style={{fontSize:13,fontWeight:300,lineHeight:1.8,color:T.ivoryDim,marginBottom:28}}>
                  London Heathrow. Singapore Changi. Each created a property premium that has lasted decades. Dubai South is the next chapter — and Lincoln is already positioned.
                </p>
                <div style={{display:'flex',flexDirection:'column',gap:0}}>
                  {[{l:'Projected ROI',v:p.roi},{l:'Market',v:'Zero tax jurisdiction'},{l:'Ownership',v:'Freehold — 100% foreign'},{l:'Payment',v:p.paymentPlan}].map(r=>(
                    <div key={r.l} style={{display:'flex',justifyContent:'space-between',padding:'12px 0',borderBottom:`1px solid ${T.ivoryBorder}`}}>
                      <p className="ou" style={{fontSize:11,color:'rgba(237,232,223,.4)'}}>{r.l}</p>
                      <p className="ou" style={{fontSize:11,color:T.ivory,textAlign:'right',maxWidth:'55%'}}>{r.v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab==='payment' && (
          <div style={{padding:'80px 10vw'}}>
            <div className="label" style={{marginBottom:32}}>Payment Structure</div>
            <h2 className="se" style={{fontSize:'clamp(26px,3vw,48px)',fontWeight:300,marginBottom:60}}>{p.paymentPlan}</h2>
            <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:2}} className="mob-col">
              {[
                {phase:'Booking',pct:'10%',note:'Reservation deposit to secure your unit and lock in launch pricing.'},
                {phase:'Construction Milestones',pct:'40–50%',note:'Released at defined structural milestones — fully transparent and documented.'},
                {phase:'On Handover',pct:'10%',note:'Final payment on key collection. Your home is complete.'},
                {phase:'Post-Handover',pct:'30–40%',note:'Paid over 36 months after moving in — interest-free. Structured for your cash flow.'},
              ].map((s,i)=>(
                <div key={s.phase} style={{padding:'36px 24px',background:i===3?T.goldFaint:T.inkSurf,border:`1px solid ${i===3?T.goldDim:T.ivoryBorder}`}}>
                  <p className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:'rgba(237,232,223,.3)',marginBottom:14}}>{s.phase}</p>
                  <p className="se" style={{fontSize:52,fontWeight:300,color:i===3?T.gold:T.ivory,lineHeight:1,marginBottom:20}}>{s.pct}</p>
                  <p className="ou" style={{fontSize:11,fontWeight:300,lineHeight:1.7,color:'rgba(237,232,223,.45)'}}>{s.note}</p>
                </div>
              ))}
            </div>
            <div style={{marginTop:48,display:'flex',gap:14,flexWrap:'wrap'}}>
              <button onClick={()=>go('register-deluxe',p)} className="btn-gold">Reserve Now</button>
              <button onClick={()=>go('brochure',p)} className="btn-ghost">Full Payment Schedule</button>
            </div>
          </div>
        )}

        {tab==='faq' && (
          <div style={{padding:'80px 10vw',maxWidth:820}}>
            <div className="label" style={{marginBottom:40}}>Frequently Asked</div>
            {p.faqs.map((f,i)=>(
              <div key={i} style={{borderTop:`1px solid ${T.ivoryBorder}`}}>
                <button onClick={()=>setFaqOpen(faqOpen===i?null:i)} style={{display:'flex',justifyContent:'space-between',alignItems:'center',width:'100%',padding:'24px 0',background:'none',border:'none',cursor:'pointer',textAlign:'left',gap:20}}>
                  <p className="se" style={{fontSize:19,fontWeight:400,color:T.ivory}}>{f.q}</p>
                  <span style={{color:T.gold,fontSize:20,flexShrink:0,transition:'transform .3s',transform:faqOpen===i?'rotate(45deg)':'none'}}>+</span>
                </button>
                <div style={{maxHeight:faqOpen===i?200:0,overflow:'hidden',transition:'max-height .4s ease'}}>
                  <p className="ou" style={{fontSize:13,fontWeight:300,lineHeight:1.85,color:T.ivoryDim,paddingBottom:24}}>{f.a}</p>
                </div>
              </div>
            ))}
            <div style={{borderTop:`1px solid ${T.ivoryBorder}`}} />
            <div style={{marginTop:48,display:'flex',gap:14,flexWrap:'wrap'}}>
              <button onClick={()=>go('contact')} className="btn-gold">Speak to an Advisor</button>
            </div>
          </div>
        )}
      </div>

      {/* Inquiry strip */}
      <div style={{background:T.inkDeep,padding:'80px 10vw',borderTop:`1px solid ${T.ivoryBorder}`}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'8vw',alignItems:'center'}} className="mob-col">
          <div>
            <p className="ou" style={{fontSize:8,letterSpacing:4,textTransform:'uppercase',color:T.gold,marginBottom:20}}>Enquire About {p.name}</p>
            <h2 className="se" style={{fontSize:'clamp(28px,3vw,44px)',fontWeight:300,lineHeight:1.2,marginBottom:20}}>
              Speak directly with<br /><em style={{fontStyle:'italic',color:T.gold}}>a Lincoln advisor</em>
            </h2>
            <p className="ou" style={{fontSize:13,fontWeight:300,lineHeight:1.8,color:T.ivoryDim,marginBottom:28}}>No automated flows. No sales scripts. A real conversation about whether {p.name} is the right investment for you.</p>
            <div style={{display:'flex',flexDirection:'column',gap:12}}>
              <a href={SITE.whatsapp} target="_blank" rel="noopener" className="btn-gold" style={{alignSelf:'flex-start'}}>WhatsApp Us</a>
              <a href={SITE.phoneRaw} className="btn-ghost" style={{alignSelf:'flex-start'}}>{SITE.phone}</a>
            </div>
          </div>
          <InlineEnquiryForm projectName={p.name} go={go} />
        </div>
      </div>
    </div>
  );
}

function InlineEnquiryForm({ projectName, go }) {
  const [f, setF] = useState({name:'',email:'',phone:'',interest:'',message:''});
  const [done, setDone] = useState(false);
  if(done) return (
    <div style={{textAlign:'center',padding:'60px 0'}}>
      <div style={{width:40,height:40,border:`1px solid ${T.gold}`,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 24px',color:T.gold,fontSize:18}}>✓</div>
      <h3 className="se" style={{fontSize:28,fontWeight:300,marginBottom:12}}>Thank you.</h3>
      <p className="ou" style={{fontSize:13,color:T.ivoryDim,fontWeight:300}}>A Lincoln advisor will contact you within 24 hours.</p>
    </div>
  );
  return (
    <div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:10}} className="mob-col">
        <input placeholder="Full Name" value={f.name} onChange={e=>setF({...f,name:e.target.value})} />
        <input placeholder="Email Address" value={f.email} onChange={e=>setF({...f,email:e.target.value})} />
        <input placeholder="Phone / WhatsApp" value={f.phone} onChange={e=>setF({...f,phone:e.target.value})} />
        <select value={f.interest} onChange={e=>setF({...f,interest:e.target.value})} style={{background:'rgba(237,232,223,0.04)',border:`1px solid ${T.ivoryBorder}`,color:f.interest?T.ivory:'rgba(237,232,223,0.2)',padding:'16px 20px',fontFamily:"'Outfit',sans-serif",fontSize:13,outline:'none',width:'100%'}}>
          <option value="" disabled>Unit Type</option>
          {['Studio','1 Bedroom','2 Bedrooms','3 Bedrooms'].map(u=><option key={u} value={u}>{u}</option>)}
        </select>
      </div>
      <textarea placeholder="Any specific requirements or questions..." value={f.message} onChange={e=>setF({...f,message:e.target.value})} rows={3} style={{marginBottom:14}} />
      <button onClick={()=>setDone(true)} className="btn-gold" style={{width:'100%',justifyContent:'center'}}>Submit Enquiry</button>
    </div>
  );
}

// ─── LOGO MARK (text fallback if image fails) ─────────────────────────────────
function LogoMark({ scrolled, small }) {
  const [failed, setFailed] = useState(false);
  const h = small ? 24 : scrolled ? 26 : 32;
  if (failed) {
    return (
      <span className="se" style={{fontSize: small?14:scrolled?16:20, fontWeight:400, color:T.ivory, letterSpacing:2, whiteSpace:'nowrap'}}>
        THE LINCOLN GROUP
      </span>
    );
  }
  return (
    <img
      src={SITE.logo}
      alt={SITE.name}
      style={{height:h, transition:'height .4s ease', filter:'brightness(1.1)'}}
      onError={()=>setFailed(true)}
    />
  );
}


function SmartImg({ src, alt, style = {}, fallbackLabel }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div style={{
        ...style,
        background: `linear-gradient(135deg, ${T.inkSurf} 0%, ${T.inkMid} 100%)`,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12,
        border: `1px solid ${T.ivoryBorder}`,
      }}>
        <div style={{width:40,height:40,border:`1px solid ${T.goldDim}`,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center'}}>
          <span style={{color:T.gold,fontSize:16}}>◈</span>
        </div>
        {fallbackLabel && <p className="ou" style={{fontSize:9,letterSpacing:3,textTransform:'uppercase',color:'rgba(237,232,223,.25)',textAlign:'center',padding:'0 16px'}}>{fallbackLabel}</p>}
      </div>
    );
  }
  return <img src={src} alt={alt} style={style} onError={()=>setFailed(true)} />;
}


function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{borderTop:`1px solid ${T.ivoryBorder}`}}>
      <button onClick={()=>setOpen(!open)} style={{display:'flex',justifyContent:'space-between',alignItems:'center',width:'100%',padding:'20px 0',background:'none',border:'none',cursor:'pointer',textAlign:'left',gap:16}}>
        <p className="se" style={{fontSize:17,fontWeight:400,color:T.ivory}}>{q}</p>
        <span style={{color:T.gold,fontSize:18,flexShrink:0,transition:'transform .3s',transform:open?'rotate(45deg)':'none'}}>+</span>
      </button>
      <div style={{maxHeight:open?240:0,overflow:'hidden',transition:'max-height .45s ease'}}>
        <p className="ou" style={{fontSize:12,fontWeight:300,lineHeight:1.85,color:T.ivoryDim,paddingBottom:20}}>{a}</p>
      </div>
    </div>
  );
}

// ─── INVESTORS PAGE ───────────────────────────────────────────────────────────
function InvestorsPage({ go }) {
  return (
    <div style={{paddingTop:100}}>
      <PageHero title="The Investment Case" italic="Zero tax. Full title. World-class returns." label="Investor Relations" sub="A structured overview for discerning investors — Dubai fundamentals, Lincoln's position, and the projected return profile." />

      {/* Why UAE */}
      <section style={{padding:'100px 10vw',background:T.ink}}>
        <div className="label" style={{marginBottom:24}}>Why the UAE</div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:2}} className="mob-col">
          {[
            {icon:'0%',title:'Zero Income Tax',body:'Rental income is entirely untaxed in the UAE. Every dirham earned is yours to keep — permanently, not provisionally.'},
            {icon:'0%',title:'No Capital Gains Tax',body:'Exit your investment at full value. The UAE levies no capital gains tax on property disposal — ever.'},
            {icon:'100%',title:'Freehold Ownership',body:'Foreign nationals hold 100% title in designated freehold zones. Full ownership rights. No nominee structures.'},
            {icon:'10%+',title:'Gross Rental Yield',body:'Dubai South averages 8–14% gross — 3 to 4 times the yield of London, Paris, or Singapore prime districts.'},
            {icon:'36mo',title:'Post-Handover Plan',body:'Our 36-month interest-free post-handover plan protects liquidity and enables immediate rental income from day one.'},
            {icon:'AED',title:'USD-Pegged Currency',body:'The AED has been pegged to the USD since 1997 — one of the most stable currency arrangements in the world.'},
          ].map(a=>(
            <div key={a.title} style={{padding:'44px 32px',border:`1px solid ${T.ivoryBorder}`,transition:'all .3s'}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=T.goldDim;e.currentTarget.style.background=T.goldFaint}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor=T.ivoryBorder;e.currentTarget.style.background='transparent'}}>
              <p className="se" style={{fontSize:52,fontWeight:300,color:T.gold,lineHeight:1,marginBottom:16}}>{a.icon}</p>
              <h3 className="se" style={{fontSize:22,fontWeight:400,marginBottom:12}}>{a.title}</h3>
              <p className="ou" style={{fontSize:13,fontWeight:300,lineHeight:1.75,color:T.ivoryDim}}>{a.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dubai South deep dive */}
      <section style={{padding:'100px 10vw',background:T.inkMid}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'8vw',alignItems:'start'}} className="mob-col">
          <div>
            <div className="label" style={{marginBottom:24}}>Why Dubai South</div>
            <h2 className="se" style={{fontSize:'clamp(28px,3.5vw,52px)',fontWeight:300,lineHeight:1.2,marginBottom:28}}>
              The airport effect.<br /><em style={{color:T.gold,fontStyle:'italic'}}>Amplified by scale.</em>
            </h2>
            <p className="ou" style={{fontSize:14,fontWeight:300,lineHeight:1.85,color:T.ivoryDim,marginBottom:20}}>
              Al Maktoum International Airport is designed to handle 260 million passengers per year — more than any airport in the world today. Properties within a 10-minute radius of a major international hub have consistently and durably outperformed broader market averages.
            </p>
            <p className="ou" style={{fontSize:14,fontWeight:300,lineHeight:1.85,color:T.ivoryDim,marginBottom:40}}>
              Heathrow created a premium that has held for 60 years. Changi redefined Singapore's western districts. Al Maktoum is the same thesis at greater scale — and Lincoln acquired its position before the market priced it in.
            </p>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:24}}>
              {[{num:'260M',label:'Annual Passengers',sub:'Al Maktoum at full capacity'},{num:'35M sqft',label:'Master Plan',sub:'Dubai South total development'},{num:'40–60%',label:'Value Appreciation',sub:'Projected by 2030'},{num:'94%',label:'Occupancy Rate',sub:'Current corridor average'}].map(s=>(
                <div key={s.num} style={{borderLeft:`1px solid ${T.goldDim}`,paddingLeft:18}}>
                  <p className="se" style={{fontSize:'clamp(24px,2.5vw,36px)',fontWeight:300,color:T.gold,lineHeight:1}}>{s.num}</p>
                  <p className="ou" style={{fontSize:10,textTransform:'uppercase',letterSpacing:1.5,color:T.ivory,marginTop:6,fontWeight:400}}>{s.label}</p>
                  <p className="ou" style={{fontSize:10,color:'rgba(237,232,223,.3)',marginTop:2}}>{s.sub}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="label" style={{marginBottom:24}}>FAQ for International Buyers</div>
            {[
              {q:'How does the purchase process work?',a:'From reservation to title transfer: sign SPA, pay booking fee, receive RERA-registered contract, pay construction milestones, receive title deed on handover. A Lincoln advisor walks you through each step.'},
              {q:'Can I buy remotely?',a:'Yes. Many Lincoln investors complete their purchase entirely remotely via video consultation, digital document signing, and wire transfer. We have a full remote onboarding process.'},
              {q:'What is RERA and how does it protect me?',a:"RERA (Real Estate Regulatory Agency) is Dubai's property regulator. It registers all sales contracts, oversees escrow accounts, and provides a legal framework that protects buyers — including international investors."},
              {q:'Is there a managed rental option?',a:'Yes. We offer an optional managed rental programme for investors who prefer passive income without operational involvement. Contact us for the programme terms.'},
            ].map((item,i)=>(
              <FaqItem key={i} q={item.q} a={item.a} />
            ))}
            <div style={{borderTop:`1px solid ${T.ivoryBorder}`}} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{padding:'100px 10vw',background:T.inkDeep,textAlign:'center'}}>
        <h2 className="se" style={{fontSize:'clamp(32px,4vw,60px)',fontWeight:300,marginBottom:20}}>
          Request the<br /><em style={{color:T.gold,fontStyle:'italic'}}>Investor Pack</em>
        </h2>
        <p className="ou" style={{fontSize:14,fontWeight:300,color:T.ivoryDim,maxWidth:500,margin:'0 auto 40px',lineHeight:1.8}}>
          Detailed financials, unit availability, market comparables, and payment schedules — prepared exclusively for qualified investors.
        </p>
        <div style={{display:'flex',gap:14,justifyContent:'center',flexWrap:'wrap'}}>
          <button onClick={()=>go('register-deluxe',null)} className="btn-gold">Request Investor Pack</button>
          <button onClick={()=>go('contact')} className="btn-ghost">Speak to an Advisor</button>
        </div>
      </section>
    </div>
  );
}

// ─── ABOUT PAGE ───────────────────────────────────────────────────────────────
function AboutPage({ go }) {
  return (
    <div style={{paddingTop:100}}>
      <PageHero title="About Lincoln" italic="Built to endure." label="Our Story" sub="A developer that entered Dubai South before it was inevitable — and has been building the case ever since." />

      <section style={{padding:'100px 10vw',background:T.ink}}>
        <div style={{position:'relative',height:500,overflow:'hidden',marginBottom:100}}>
          <img src={PROJECTS[2].heroImage} alt="Lincoln" style={{width:'100%',height:'100%',objectFit:'cover',opacity:.45,filter:'grayscale(20%)'}} />
          <div style={{position:'absolute',inset:0,background:`linear-gradient(to right,rgba(7,7,6,.92) 35%,rgba(7,7,6,.2) 100%)`}} />
          <div style={{position:'absolute',left:0,top:0,bottom:0,padding:'0 8vw',display:'flex',flexDirection:'column',justifyContent:'center',maxWidth:640}}>
            <p className="se" style={{fontSize:'clamp(20px,2.5vw,32px)',fontWeight:300,lineHeight:1.6,fontStyle:'italic',marginBottom:24}}>
              "We entered Dubai South before it became inevitable. That is the Lincoln advantage — we see the city before the city sees itself."
            </p>
            <p className="ou" style={{fontSize:11,letterSpacing:3,textTransform:'uppercase',color:T.gold}}>— Ovais Latif, CEO & Co-Founder</p>
          </div>
        </div>

        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'8vw'}} className="mob-col">
          <div>
            <h2 className="se" style={{fontSize:'clamp(26px,3vw,44px)',fontWeight:300,marginBottom:28,lineHeight:1.2}}>The Story Behind the Name</h2>
            <p className="ou" style={{fontSize:14,fontWeight:300,lineHeight:1.9,color:T.ivoryDim,marginBottom:18}}>The Lincoln Group was founded with a clear thesis: Dubai's emerging districts, developed with architectural conviction and investor-grade discipline, would define the next decade of the city's residential landscape.</p>
            <p className="ou" style={{fontSize:14,fontWeight:300,lineHeight:1.9,color:T.ivoryDim,marginBottom:18}}>Where others saw risk, our founders saw timing. Where others built to a budget, we built to a legacy. Three projects later — each one more ambitious than the last — that thesis has proven itself in handover timelines, investor returns, and resident satisfaction.</p>
            <p className="ou" style={{fontSize:14,fontWeight:300,lineHeight:1.9,color:T.ivoryDim}}>The name Lincoln carries a deliberate weight. It speaks to endurance, to quality that is not fashionable but foundational, and to a leadership philosophy that puts long-term value above short-term convenience.</p>
          </div>
          <div>
            <h2 className="se" style={{fontSize:'clamp(26px,3vw,44px)',fontWeight:300,marginBottom:28,lineHeight:1.2}}>Our Philosophy</h2>
            {['We build for the resident, not the brochure.','We invest in the address before the market arrives.','We structure payment plans around your return, not our cash flow.','We communicate transparently — even when the news is not what you hoped for.','We measure success in delivered units, not launched projects.'].map((v,i)=>(
              <div key={i} style={{display:'flex',gap:14,marginBottom:20}}>
                <span style={{color:T.gold,flexShrink:0,fontSize:14,marginTop:3}}>◈</span>
                <p className="ou" style={{fontSize:14,fontWeight:300,lineHeight:1.75,color:T.ivoryDim}}>{v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founders deep */}
      <section style={{padding:'100px 10vw',background:T.inkMid}}>
        <div className="label" style={{marginBottom:24}}>The Founders</div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'6vw'}} className="mob-col">
          {FOUNDERS.map(f=>(
            <div key={f.name}>
              <div style={{aspectRatio:'4/5',overflow:'hidden',marginBottom:32,background:T.inkSurf}} className="img-hover">
                <img src={f.image} alt={f.name} style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'top center',filter:'grayscale(15%)'}} onError={e=>{e.target.parentElement.style.background=T.inkMid}} />
              </div>
              <p className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:T.gold,marginBottom:10}}>{f.title}</p>
              <h3 className="se" style={{fontSize:32,fontWeight:400,marginBottom:20}}>{f.honorific} {f.name}</h3>
              {f.bio.split('\n\n').map((b,i)=><p key={i} className="ou" style={{fontSize:13,fontWeight:300,lineHeight:1.85,color:T.ivoryDim,marginBottom:12}}>{b}</p>)}
            </div>
          ))}
        </div>
      </section>

      <section style={{padding:'80px 10vw',background:T.ink,textAlign:'center'}}>
        <button onClick={()=>go('contact')} className="btn-gold">Book a Meeting</button>
      </section>
    </div>
  );
}

// ─── EXPERTISE PAGE ───────────────────────────────────────────────────────────
function ExpertisePage({ go }) {
  const capabilities = [
    {title:'Site Acquisition & Land Strategy',desc:'We identify and secure prime parcels in emerging districts before the market arrives. Our Dubai South land bank is the result of years of on-ground research and conviction held long before it became consensus.',tags:['Land Analysis','Masterplan Review','RERA Due Diligence']},
    {title:'Architectural Direction',desc:"Lincoln projects are built around a singular design concept. We work with regional and international architects to create buildings that feel inevitable — not fashionable. The brief is always the same: design for 2040, not 2025.",tags:['Design Brief','Facade Strategy','Interior Specification']},
    {title:'Investor Structuring',desc:'Our payment plans are engineered around investor return profiles, not developer cash flow preferences. This means milestone-aligned releases, transparent escrow management, and post-handover schedules that protect liquidity.',tags:['Payment Architecture','Escrow Management','Post-Handover Planning']},
    {title:'Construction Management',desc:'Lincoln manages every aspect of delivery — from contractor selection to milestone reporting. Our COO holds direct accountability for every project timeline and specification. We do not delegate the things that matter.',tags:['Contractor Management','QA/QC Processes','Milestone Reporting']},
    {title:'Handover & Resident Experience',desc:'Our handover process is a premium experience, not a bureaucratic exercise. Residents receive a fully snagged unit, a digital home manual, and access to our concierge team from day one.',tags:['Snagging & Defects','Resident Onboarding','Concierge Integration']},
    {title:'Investor Relations & Post-Sale',desc:'The relationship does not end at handover. We provide quarterly portfolio updates, managed rental coordination, and a direct line to our team for every registered investor.',tags:['Quarterly Updates','Rental Programme','Portfolio Reporting']},
  ];
  return (
    <div style={{paddingTop:100}}>
      <PageHero title="Our Expertise" italic="End to end. Without compromise." label="Capability" sub="From site acquisition to post-handover management — Lincoln controls every critical stage of the development process." />
      <section style={{padding:'100px 10vw',background:T.ink}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:2}} className="mob-col">
          {capabilities.map(c=>(
            <div key={c.title} style={{padding:'48px 36px',border:`1px solid ${T.ivoryBorder}`,transition:'all .35s'}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=T.goldDim;e.currentTarget.style.background=T.goldFaint}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor=T.ivoryBorder;e.currentTarget.style.background='transparent'}}>
              <h3 className="se" style={{fontSize:'clamp(20px,2vw,26px)',fontWeight:400,marginBottom:16,lineHeight:1.3}}>{c.title}</h3>
              <p className="ou" style={{fontSize:13,fontWeight:300,lineHeight:1.8,color:T.ivoryDim,marginBottom:24}}>{c.desc}</p>
              <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
                {c.tags.map(t=><span key={t} className="ou" style={{fontSize:8,letterSpacing:2,textTransform:'uppercase',border:`1px solid ${T.goldDim}`,color:T.gold,padding:'5px 12px'}}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section style={{padding:'80px 10vw',background:T.inkMid,textAlign:'center'}}>
        <h2 className="se" style={{fontSize:'clamp(28px,3.5vw,52px)',fontWeight:300,marginBottom:20}}>Partner with Lincoln</h2>
        <p className="ou" style={{fontSize:14,fontWeight:300,color:T.ivoryDim,maxWidth:480,margin:'0 auto 36px',lineHeight:1.8}}>Land owners, institutional investors, and development partners — we are open to strategic conversations with the right parties.</p>
        <button onClick={()=>go('contact')} className="btn-gold">Begin a Conversation</button>
      </section>
    </div>
  );
}

// ─── MEDIA PAGE ───────────────────────────────────────────────────────────────
function MediaPage({ go }) {
  const [filter, setFilter] = useState('all');
  const types = ['all','event','construction','launch'];
  const filtered = filter==='all'?MEDIA_ITEMS:MEDIA_ITEMS.filter(m=>m.type===filter);
  return (
    <div style={{paddingTop:100}}>
      <PageHero title="Media Centre" italic="Live from the ground." label="Media & Updates" sub="Construction milestones, project launches, brand moments, and the Lincoln story as it unfolds." />

      {/* Featured */}
      <section style={{padding:'80px 10vw',background:T.ink}}>
        <div className="label" style={{marginBottom:40}}>Featured</div>
        <div style={{display:'grid',gridTemplateColumns:'1.4fr 1fr',gap:'6vw',alignItems:'center'}} className="mob-col">
          <div style={{position:'relative',aspectRatio:'4/3',overflow:'hidden',background:T.inkSurf}} className="img-hover">
            <img src={PROJECTS[2].heroImage} alt={MEDIA_ITEMS[0].title} style={{width:'100%',height:'100%',objectFit:'cover',opacity:.7}} />
            <div style={{position:'absolute',inset:0,background:`linear-gradient(to top,rgba(7,7,6,.6) 0%,transparent 60%)`}} />
            <div style={{position:'absolute',top:20,left:20,background:T.gold,padding:'6px 14px'}}>
              <span className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:T.ink}}>Brand Moment</span>
            </div>
          </div>
          <div>
            <p className="ou" style={{fontSize:9,letterSpacing:3,color:'rgba(237,232,223,.3)',marginBottom:16}}>{MEDIA_ITEMS[0].date}</p>
            <h2 className="se" style={{fontSize:'clamp(24px,3vw,42px)',fontWeight:300,lineHeight:1.2,marginBottom:20}}>{MEDIA_ITEMS[0].title}</h2>
            <p className="ou" style={{fontSize:13,fontWeight:300,lineHeight:1.85,color:T.ivoryDim,marginBottom:28}}>{MEDIA_ITEMS[0].excerpt}</p>
            <p className="ou" style={{fontSize:13,fontWeight:300,lineHeight:1.85,color:T.ivoryDim,marginBottom:32}}>
              The evening was a reminder that the greatest brands — in luxury goods, in automotive, in architecture — are built on a philosophy that transcends trend. Mr. Lamborghini's insistence on craftsmanship as a non-negotiable was immediately recognisable to The Lincoln Group's founders.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & grid */}
      <section style={{padding:'60px 10vw 100px',background:T.inkMid}}>
        <div style={{display:'flex',gap:8,marginBottom:48,flexWrap:'wrap'}}>
          {types.map(t=>(
            <button key={t} onClick={()=>setFilter(t)} style={{background:filter===t?T.gold:'transparent',border:`1px solid ${filter===t?T.gold:T.ivoryBorder}`,color:filter===t?T.ink:T.ivoryDim,padding:'8px 20px',cursor:'pointer',fontFamily:"'Outfit',sans-serif",fontSize:9,letterSpacing:3,textTransform:'uppercase',transition:'all .3s'}}>
              {t==='all'?'All':t.charAt(0).toUpperCase()+t.slice(1)}
            </button>
          ))}
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:2}} className="mob-col">
          {filtered.map((m,i)=>(
            <div key={m.title} style={{position:'relative',overflow:'hidden',cursor:'pointer',background:T.inkSurf}} className="img-hover" data-hover>
              <div style={{aspectRatio:'4/3',overflow:'hidden'}}>
                <img src={PROJECTS[i%3].coverImage} alt={m.title} style={{width:'100%',height:'100%',objectFit:'cover',opacity:.55}} />
              </div>
              <div style={{padding:'24px'}}>
                <p className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:T.gold,marginBottom:10}}>{m.tag}</p>
                <h3 className="se" style={{fontSize:'clamp(16px,2vw,22px)',fontWeight:400,lineHeight:1.3,marginBottom:10}}>{m.title}</h3>
                <p className="ou" style={{fontSize:11,fontWeight:300,lineHeight:1.7,color:T.ivoryDim,marginBottom:16}}>{m.excerpt}</p>
                <p className="ou" style={{fontSize:10,color:'rgba(237,232,223,.25)'}}>{m.date}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ─── JOURNAL PAGE ─────────────────────────────────────────────────────────────
function JournalPage({ go }) {
  const [cat, setCat] = useState('all');
  const cats = ['all',...[...new Set(JOURNAL_POSTS.map(p=>p.category))]];
  const posts = cat==='all'?JOURNAL_POSTS:JOURNAL_POSTS.filter(p=>p.category===cat);
  const featured = posts[0];
  const rest = posts.slice(1);
  return (
    <div style={{paddingTop:100}}>
      <PageHero title="The Journal" italic="Intelligence. Perspective. Insight." label="Lincoln Insights" sub="Market intelligence, investment analysis, and an honest view of Dubai's real estate landscape." />

      {featured && (
        <section style={{padding:'80px 10vw',background:T.ink}}>
          <div className="label" style={{marginBottom:32}}>Featured</div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'8vw',alignItems:'center'}} className="mob-col">
            <div style={{aspectRatio:'4/3',overflow:'hidden',background:T.inkSurf}} className="img-hover">
              <img src={PROJECTS[2].heroImage} alt={featured.title} style={{width:'100%',height:'100%',objectFit:'cover',opacity:.6}} />
            </div>
            <div>
              <p className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:T.gold,marginBottom:16}}>{featured.category}</p>
              <h2 className="se" style={{fontSize:'clamp(24px,3vw,44px)',fontWeight:300,lineHeight:1.2,marginBottom:20}}>{featured.title}</h2>
              <p className="ou" style={{fontSize:14,fontWeight:300,lineHeight:1.85,color:T.ivoryDim,marginBottom:28}}>{featured.excerpt}</p>
              <div style={{display:'flex',gap:20,marginBottom:28}}>
                <span className="ou" style={{fontSize:10,color:'rgba(237,232,223,.3)'}}>{featured.date}</span>
                <span className="ou" style={{fontSize:10,color:'rgba(237,232,223,.3)'}}>{featured.readTime}</span>
              </div>
              <span onClick={()=>go('journal-article',featured)} style={{color:T.gold,fontFamily:"'Outfit',sans-serif",fontSize:10,letterSpacing:2,textTransform:'uppercase',cursor:'pointer'}}>Read Article →</span>
            </div>
          </div>
        </section>
      )}

      <section style={{padding:'60px 10vw 100px',background:T.inkMid}}>
        <div style={{display:'flex',gap:8,marginBottom:48,flexWrap:'wrap'}}>
          {cats.map(c=>(
            <button key={c} onClick={()=>setCat(c)} style={{background:cat===c?T.gold:'transparent',border:`1px solid ${cat===c?T.gold:T.ivoryBorder}`,color:cat===c?T.ink:T.ivoryDim,padding:'8px 20px',cursor:'pointer',fontFamily:"'Outfit',sans-serif",fontSize:9,letterSpacing:2,textTransform:'uppercase',transition:'all .3s'}}>
              {c==='all'?'All':c}
            </button>
          ))}
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:2}} className="mob-col">
          {rest.map(post=>(
            <div key={post.slug} onClick={()=>go('journal-article',post)} style={{padding:'32px 28px',border:`1px solid ${T.ivoryBorder}`,cursor:'pointer',transition:'all .3s',display:'flex',flexDirection:'column'}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=T.goldDim;e.currentTarget.style.background=T.goldFaint}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor=T.ivoryBorder;e.currentTarget.style.background='transparent'}}>
              <p className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:T.gold,marginBottom:16}}>{post.category}</p>
              <h3 className="se" style={{fontSize:'clamp(18px,2vw,24px)',fontWeight:400,lineHeight:1.35,marginBottom:14,flex:1}}>{post.title}</h3>
              <p className="ou" style={{fontSize:12,fontWeight:300,lineHeight:1.7,color:T.ivoryDim,marginBottom:20}}>{post.excerpt.substring(0,90)}...</p>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <div>
                  <p className="ou" style={{fontSize:10,color:'rgba(237,232,223,.25)',marginBottom:2}}>{post.date}</p>
                  <p className="ou" style={{fontSize:9,color:'rgba(237,232,223,.2)'}}>{post.readTime}</p>
                </div>
                <span style={{color:T.gold,fontSize:16}}>→</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ─── CONTACT PAGE ─────────────────────────────────────────────────────────────
function ContactPage({ go }) {
  const [f, setF] = useState({name:'',email:'',phone:'',type:'',project:'',message:''});
  const [done, setDone] = useState(false);
  return (
    <div style={{paddingTop:100}}>
      <section style={{padding:'80px 10vw 0'}}>
        <div className="label" style={{marginBottom:24}}>Get in Touch</div>
        <h1 className="se" style={{fontSize:'clamp(40px,6vw,88px)',fontWeight:300,lineHeight:.95,marginBottom:8}}>
          Book a Private
        </h1>
        <h1 className="se" style={{fontSize:'clamp(40px,6vw,88px)',fontWeight:300,lineHeight:.95,color:T.gold,fontStyle:'italic',marginBottom:40}}>
          Consultation
        </h1>
        <div className="gold-line" style={{maxWidth:160}} />
      </section>

      <section style={{padding:'80px 10vw'}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1.4fr',gap:'8vw',alignItems:'start'}} className="mob-col">
          <div>
            <p className="ou" style={{fontSize:14,fontWeight:300,lineHeight:1.85,color:T.ivoryDim,marginBottom:48}}>
              Our advisors are not salespeople. They are co-investors in the Dubai South story — and they will tell you honestly whether Lincoln is the right fit for your capital and your timeline.
            </p>
            <div style={{display:'flex',flexDirection:'column',gap:32}}>
              {[
                {label:'Email Us',val:SITE.email,href:`mailto:${SITE.email}`,action:'Email →'},
                {label:'Call or WhatsApp',val:SITE.phone,href:SITE.whatsapp,action:'WhatsApp →'},
                {label:'Visit Our Office',val:SITE.address.replace(/\n/g,' · '),href:SITE.maps,action:'Directions →'},
              ].map(c=>(
                <div key={c.label} style={{borderLeft:`2px solid ${T.gold}`,paddingLeft:20}}>
                  <p className="ou" style={{fontSize:9,letterSpacing:3,textTransform:'uppercase',color:T.gold,marginBottom:8}}>{c.label}</p>
                  <p className="ou" style={{fontSize:13,fontWeight:300,color:T.ivoryDim,marginBottom:8,lineHeight:1.6}}>{c.val}</p>
                  <a href={c.href} target="_blank" rel="noopener" className="ou" style={{fontSize:10,letterSpacing:2,textTransform:'uppercase',color:T.gold,transition:'opacity .2s'}}
                    onMouseEnter={e=>e.target.style.opacity='.6'} onMouseLeave={e=>e.target.style.opacity='1'}>{c.action}</a>
                </div>
              ))}
            </div>
            <div style={{marginTop:48}}>
              <p className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:'rgba(237,232,223,.25)',marginBottom:16}}>Social</p>
              <div style={{display:'flex',gap:16,flexWrap:'wrap'}}>
                {Object.entries(SITE.social).map(([k,v])=>(
                  <a key={k} href={v} target="_blank" rel="noopener" className="ou" style={{fontSize:10,letterSpacing:2,textTransform:'uppercase',color:'rgba(237,232,223,.3)',transition:'color .2s'}}
                    onMouseEnter={e=>e.target.style.color=T.gold} onMouseLeave={e=>e.target.style.color='rgba(237,232,223,.3)'}>{k}</a>
                ))}
              </div>
            </div>
          </div>

          {done ? (
            <div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'80px 0',textAlign:'center'}}>
              <div style={{width:56,height:56,border:`1px solid ${T.gold}`,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',marginBottom:32,color:T.gold,fontSize:22}}>✓</div>
              <h3 className="se" style={{fontSize:40,fontWeight:300,marginBottom:16}}>Received.</h3>
              <p className="ou" style={{fontSize:14,color:T.ivoryDim,fontWeight:300,lineHeight:1.7,maxWidth:360}}>A Lincoln specialist will reach out within 24 hours to arrange your consultation at a time that suits you.</p>
            </div>
          ) : (
            <div>
              <p className="ou" style={{fontSize:9,letterSpacing:3,textTransform:'uppercase',color:T.gold,marginBottom:28}}>Consultation Request</p>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:10}} className="mob-col">
                <input placeholder="Full Name" value={f.name} onChange={e=>setF({...f,name:e.target.value})} />
                <input placeholder="Email Address" value={f.email} onChange={e=>setF({...f,email:e.target.value})} />
                <input placeholder="Phone / WhatsApp" value={f.phone} onChange={e=>setF({...f,phone:e.target.value})} />
                <select value={f.type} onChange={e=>setF({...f,type:e.target.value})} style={{background:'rgba(237,232,223,0.04)',border:`1px solid ${T.ivoryBorder}`,color:f.type?T.ivory:'rgba(237,232,223,0.2)',padding:'16px 20px',fontFamily:"'Outfit',sans-serif",fontSize:13,outline:'none',width:'100%'}}>
                  <option value="" disabled>Enquiry Type</option>
                  {['Purchase Enquiry','Investment Advisory','Investor Pack','Partnership','Media & Press','General'].map(o=><option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <select value={f.project} onChange={e=>setF({...f,project:e.target.value})} style={{background:'rgba(237,232,223,0.04)',border:`1px solid ${T.ivoryBorder}`,color:f.project?T.ivory:'rgba(237,232,223,0.2)',padding:'16px 20px',fontFamily:"'Outfit',sans-serif",fontSize:13,outline:'none',width:'100%',marginBottom:10}}>
                <option value="" disabled>Project of Interest</option>
                {PROJECTS.map(p=><option key={p.slug} value={p.slug}>{p.name}</option>)}
                <option value="general">No Preference / General</option>
              </select>
              <textarea placeholder="Tell us about your investment goals, preferred unit type, or timeline..." value={f.message} onChange={e=>setF({...f,message:e.target.value})} rows={5} style={{marginBottom:14}} />
              <button onClick={()=>setDone(true)} className="btn-gold" style={{width:'100%',justifyContent:'center',padding:'18px 36px',fontSize:10}}>Submit Consultation Request</button>
              <p className="ou" style={{fontSize:10,color:'rgba(237,232,223,.18)',marginTop:12,lineHeight:1.6}}>Your information is strictly confidential and will never be shared with third parties. We respond within 24 hours.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

// ─── REGISTER DELUXE PAGE ─────────────────────────────────────────────────────
function RegisterDeluxePage({ go, project }) {
  const [step, setStep] = useState(1);
  const [f, setF] = useState({
    // Step 1 — Personal
    firstName:'', lastName:'', nationality:'', passportNo:'', dob:'', gender:'',
    // Step 2 — Contact
    email:'', phone:'', whatsapp:'', preferredContact:'', timezone:'', language:'',
    // Step 3 — Investment
    project: project?.slug || '', unitType:'', budgetRange:'', purchaseIntent:'', timeline:'', isFirstDubai:'', financeMethod:'',
    // Step 4 — Profile
    occupation:'', companyName:'', annualIncome:'', existingPortfolio:'', sourceOfFunds:'', investorType:'',
    // Step 5 — Preferences
    viewingDate:'', viewingTime:'', preferredAdvisor:'', hearAbout:'', additionalNotes:'', agreeTerms:false, agreeMarketing:false,
  });
  const [done, setDone] = useState(false);

  const steps = [
    {num:1,label:'Personal',desc:'Identity & Nationality'},
    {num:2,label:'Contact',desc:'Reach & Preferences'},
    {num:3,label:'Investment',desc:'Unit & Budget'},
    {num:4,label:'Profile',desc:'Investor Background'},
    {num:5,label:'Preferences',desc:'Viewing & Finalise'},
  ];

  const Field = ({label, children, full}) => (
    <div style={{gridColumn:full?'1/-1':'auto'}}>
      <p className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:T.gold,marginBottom:8}}>{label}</p>
      {children}
    </div>
  );

  const Sel = ({placeholder, options, val, onChange}) => (
    <select value={val} onChange={onChange} style={{background:'rgba(237,232,223,0.04)',border:`1px solid ${T.ivoryBorder}`,color:val?T.ivory:'rgba(237,232,223,0.2)',padding:'16px 20px',fontFamily:"'Outfit',sans-serif",fontSize:13,outline:'none',width:'100%',transition:'border-color .3s'}}>
      <option value="" disabled>{placeholder}</option>
      {options.map(o=><option key={o} value={o}>{o}</option>)}
    </select>
  );

  if(done) return (
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'120px 10vw',textAlign:'center',background:T.ink}}>
      <div style={{maxWidth:560}}>
        <div style={{width:80,height:80,border:`1px solid ${T.gold}`,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 40px',color:T.gold,fontSize:28}}>✓</div>
        <p className="ou" style={{fontSize:9,letterSpacing:4,textTransform:'uppercase',color:T.gold,marginBottom:20}}>Registration Complete</p>
        <h2 className="se" style={{fontSize:'clamp(32px,4vw,60px)',fontWeight:300,marginBottom:20,lineHeight:1.1}}>
          Welcome to the<br /><em style={{color:T.gold,fontStyle:'italic'}}>Lincoln Inner Circle</em>
        </h2>
        <p className="ou" style={{fontSize:14,fontWeight:300,lineHeight:1.85,color:T.ivoryDim,marginBottom:40}}>
          Your Full Deluxe registration has been received. A dedicated Lincoln advisor will contact you within 6 hours to confirm your consultation appointment and dispatch your personalised investment dossier.
        </p>
        <div style={{background:T.goldFaint,border:`1px solid ${T.goldDim}`,padding:'28px 32px',marginBottom:40,textAlign:'left'}}>
          <p className="ou" style={{fontSize:9,letterSpacing:3,textTransform:'uppercase',color:T.gold,marginBottom:16}}>What Happens Next</p>
          {['Your dedicated advisor is assigned within 2 hours','Personalised investment dossier dispatched within 6 hours','Private consultation scheduled at your preferred time','Priority unit selection access secured for 72 hours'].map((s,i)=>(
            <div key={i} style={{display:'flex',gap:12,marginBottom:12}}>
              <span className="ou" style={{color:T.gold,fontSize:13,flexShrink:0}}>{i+1}.</span>
              <p className="ou" style={{fontSize:12,fontWeight:300,color:T.ivoryDim,lineHeight:1.6}}>{s}</p>
            </div>
          ))}
        </div>
        <button onClick={()=>go('home')} className="btn-gold">Return to Home</button>
      </div>
    </div>
  );

  return (
    <div style={{paddingTop:100,minHeight:'100vh',background:T.ink}}>
      {/* Header */}
      <div style={{padding:'60px 10vw 0',borderBottom:`1px solid ${T.ivoryBorder}`,paddingBottom:48}}>
        <div style={{display:'flex',alignItems:'center',gap:16,marginBottom:32}}>
          <button onClick={()=>go('projects')} style={{background:'none',border:`1px solid ${T.ivoryBorder}`,color:T.ivoryDim,padding:'8px 18px',cursor:'pointer',fontFamily:"'Outfit',sans-serif",fontSize:9,letterSpacing:2,textTransform:'uppercase'}}>← Back</button>
          {project && <span className="ou" style={{fontSize:10,color:T.gold,letterSpacing:2}}>{project.name}</span>}
        </div>
        <div style={{display:'flex',alignItems:'flex-end',justifyContent:'space-between',flexWrap:'wrap',gap:20}}>
          <div>
            <div className="label" style={{marginBottom:16}}>Exclusive Registration</div>
            <h1 className="se" style={{fontSize:'clamp(36px,5vw,72px)',fontWeight:300,lineHeight:.95}}>
              Register<br /><em style={{color:T.gold,fontStyle:'italic'}}>Full Deluxe</em>
            </h1>
          </div>
          <div style={{textAlign:'right'}}>
            <p className="ou" style={{fontSize:9,letterSpacing:3,textTransform:'uppercase',color:'rgba(237,232,223,.3)',marginBottom:4}}>Step {step} of {steps.length}</p>
            <p className="ou" style={{fontSize:12,color:T.gold}}>{steps[step-1].label} — {steps[step-1].desc}</p>
          </div>
        </div>

        {/* Step progress */}
        <div style={{display:'flex',gap:0,marginTop:40}}>
          {steps.map((s,i)=>(
            <div key={s.num} style={{flex:1,display:'flex',flexDirection:'column',gap:6}}>
              <div style={{height:2,background:step>s.num?T.gold:step===s.num?T.gold:T.ivoryBorder,transition:'background .4s',opacity:step===s.num?1:step>s.num?0.7:0.3}} />
              <div style={{display:'flex',gap:8,alignItems:'center',paddingRight:8}}>
                <div style={{width:18,height:18,borderRadius:'50%',border:`1px solid ${step>=s.num?T.gold:T.ivoryBorder}`,background:step>s.num?T.gold:T.goldFaint,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,transition:'all .3s'}}>
                  {step>s.num ? <span style={{fontSize:9,color:T.ink,fontFamily:"'Outfit',sans-serif"}}>✓</span> :
                  <span className="ou" style={{fontSize:9,color:step===s.num?T.gold:'rgba(237,232,223,.3)'}}>{s.num}</span>}
                </div>
                <div className="mob-hide">
                  <p className="ou" style={{fontSize:9,letterSpacing:1,textTransform:'uppercase',color:step>=s.num?T.gold:'rgba(237,232,223,.2)',lineHeight:1}}>{s.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Step content */}
      <div style={{padding:'64px 10vw'}}>
        <div style={{maxWidth:800}}>

          {step===1 && (
            <div>
              <h2 className="se" style={{fontSize:'clamp(24px,3vw,40px)',fontWeight:300,marginBottom:8}}>Personal Information</h2>
              <p className="ou" style={{fontSize:13,color:T.ivoryDim,marginBottom:40,fontWeight:300}}>Your details are required for RERA-compliant registration and to personalise your investment dossier.</p>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}} className="mob-col">
                <Field label="First Name"><input placeholder="As per passport" value={f.firstName} onChange={e=>setF({...f,firstName:e.target.value})} /></Field>
                <Field label="Last Name"><input placeholder="As per passport" value={f.lastName} onChange={e=>setF({...f,lastName:e.target.value})} /></Field>
                <Field label="Nationality"><Sel placeholder="Select nationality" options={['United Kingdom','United States','India','Pakistan','China','Russia','Germany','France','UAE','Saudi Arabia','Other']} val={f.nationality} onChange={e=>setF({...f,nationality:e.target.value})} /></Field>
                <Field label="Gender"><Sel placeholder="Select gender" options={['Male','Female','Prefer not to say']} val={f.gender} onChange={e=>setF({...f,gender:e.target.value})} /></Field>
                <Field label="Date of Birth"><input type="date" value={f.dob} onChange={e=>setF({...f,dob:e.target.value})} style={{colorScheme:'dark'}} /></Field>
                <Field label="Passport / ID Number"><input placeholder="Reference number" value={f.passportNo} onChange={e=>setF({...f,passportNo:e.target.value})} /></Field>
              </div>
            </div>
          )}

          {step===2 && (
            <div>
              <h2 className="se" style={{fontSize:'clamp(24px,3vw,40px)',fontWeight:300,marginBottom:8}}>Contact Preferences</h2>
              <p className="ou" style={{fontSize:13,color:T.ivoryDim,marginBottom:40,fontWeight:300}}>How and when your dedicated Lincoln advisor will reach you.</p>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}} className="mob-col">
                <Field label="Email Address" full><input placeholder="Your primary email" value={f.email} onChange={e=>setF({...f,email:e.target.value})} /></Field>
                <Field label="Phone Number"><input placeholder="Include country code" value={f.phone} onChange={e=>setF({...f,phone:e.target.value})} /></Field>
                <Field label="WhatsApp Number"><input placeholder="If different from above" value={f.whatsapp} onChange={e=>setF({...f,whatsapp:e.target.value})} /></Field>
                <Field label="Preferred Contact Method"><Sel placeholder="Select method" options={['WhatsApp','Email','Phone Call','Video Call']} val={f.preferredContact} onChange={e=>setF({...f,preferredContact:e.target.value})} /></Field>
                <Field label="Your Timezone"><Sel placeholder="Select timezone" options={['GMT+4 (Dubai)','GMT+0 (London)','GMT+1 (Paris/Berlin)','GMT+5.5 (Mumbai)','GMT+8 (Singapore/HK)','GMT-5 (New York)','GMT-8 (LA)']} val={f.timezone} onChange={e=>setF({...f,timezone:e.target.value})} /></Field>
                <Field label="Preferred Language"><Sel placeholder="Select language" options={['English','Arabic','Hindi / Urdu','Russian','French','German','Mandarin']} val={f.language} onChange={e=>setF({...f,language:e.target.value})} /></Field>
              </div>
            </div>
          )}

          {step===3 && (
            <div>
              <h2 className="se" style={{fontSize:'clamp(24px,3vw,40px)',fontWeight:300,marginBottom:8}}>Investment Parameters</h2>
              <p className="ou" style={{fontSize:13,color:T.ivoryDim,marginBottom:40,fontWeight:300}}>Help us match you to the right units and payment structure.</p>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}} className="mob-col">
                <Field label="Project of Interest"><Sel placeholder="Select project" options={PROJECTS.map(p=>p.name)} val={f.project?PROJECTS.find(p=>p.slug===f.project)?.name||'':''} onChange={e=>setF({...f,project:PROJECTS.find(p=>p.name===e.target.value)?.slug||''})} /></Field>
                <Field label="Unit Type"><Sel placeholder="Select unit type" options={['Studio','1 Bedroom','2 Bedrooms','3 Bedrooms','Flexible — show me all']} val={f.unitType} onChange={e=>setF({...f,unitType:e.target.value})} /></Field>
                <Field label="Budget Range (AED)"><Sel placeholder="Select range" options={['AED 400K – 600K','AED 600K – 900K','AED 900K – 1.5M','AED 1.5M – 3M','AED 3M+','Flexible']} val={f.budgetRange} onChange={e=>setF({...f,budgetRange:e.target.value})} /></Field>
                <Field label="Purchase Timeline"><Sel placeholder="Select timeline" options={['Immediately — within 30 days','1–3 months','3–6 months','6–12 months','Exploring options']} val={f.timeline} onChange={e=>setF({...f,timeline:e.target.value})} /></Field>
                <Field label="Purchase Intent"><Sel placeholder="Select intent" options={['Investment (rental income)','Capital appreciation','Self use / holiday home','Self use + rental','Mixed strategy']} val={f.purchaseIntent} onChange={e=>setF({...f,purchaseIntent:e.target.value})} /></Field>
                <Field label="Finance Method"><Sel placeholder="Select method" options={['Cash purchase','UAE mortgage','International mortgage','Installment plan (developer)','Mix of the above']} val={f.financeMethod} onChange={e=>setF({...f,financeMethod:e.target.value})} /></Field>
                <Field label="First Dubai Property?" full><Sel placeholder="Select one" options={['Yes — this will be my first Dubai property','No — I have existing Dubai properties','No — I have UAE properties elsewhere']} val={f.isFirstDubai} onChange={e=>setF({...f,isFirstDubai:e.target.value})} /></Field>
              </div>
            </div>
          )}

          {step===4 && (
            <div>
              <h2 className="se" style={{fontSize:'clamp(24px,3vw,40px)',fontWeight:300,marginBottom:8}}>Investor Profile</h2>
              <p className="ou" style={{fontSize:13,color:T.ivoryDim,marginBottom:12,fontWeight:300}}>This information enables us to prepare a personalised investment dossier and KYC-compliant documentation for your file.</p>
              <p className="ou" style={{fontSize:11,color:'rgba(237,232,223,.3)',marginBottom:40,fontWeight:300}}>All information is treated with strict confidentiality in accordance with UAE data protection regulations.</p>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}} className="mob-col">
                <Field label="Occupation / Role"><input placeholder="e.g. Business Owner, Executive" value={f.occupation} onChange={e=>setF({...f,occupation:e.target.value})} /></Field>
                <Field label="Company / Organisation"><input placeholder="Optional" value={f.companyName} onChange={e=>setF({...f,companyName:e.target.value})} /></Field>
                <Field label="Annual Income Range"><Sel placeholder="Select range" options={['USD 50K – 150K','USD 150K – 500K','USD 500K – 1M','USD 1M – 5M','USD 5M+','Prefer not to say']} val={f.annualIncome} onChange={e=>setF({...f,annualIncome:e.target.value})} /></Field>
                <Field label="Investor Type"><Sel placeholder="Select type" options={['Individual investor','Family office','Corporate investor','HNW Individual','Institutional']} val={f.investorType} onChange={e=>setF({...f,investorType:e.target.value})} /></Field>
                <Field label="Existing Property Portfolio"><Sel placeholder="Select size" options={['No existing portfolio','1–2 properties','3–5 properties','6–10 properties','10+ properties']} val={f.existingPortfolio} onChange={e=>setF({...f,existingPortfolio:e.target.value})} /></Field>
                <Field label="Source of Funds"><Sel placeholder="Select source" options={['Employment income','Business income','Property sales proceeds','Investment returns','Inheritance / Family wealth','Mixed sources']} val={f.sourceOfFunds} onChange={e=>setF({...f,sourceOfFunds:e.target.value})} /></Field>
              </div>
            </div>
          )}

          {step===5 && (
            <div>
              <h2 className="se" style={{fontSize:'clamp(24px,3vw,40px)',fontWeight:300,marginBottom:8}}>Viewing & Finalisation</h2>
              <p className="ou" style={{fontSize:13,color:T.ivoryDim,marginBottom:40,fontWeight:300}}>Schedule your private consultation and confirm your registration preferences.</p>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}} className="mob-col">
                <Field label="Preferred Consultation Date"><input type="date" value={f.viewingDate} onChange={e=>setF({...f,viewingDate:e.target.value})} style={{colorScheme:'dark'}} /></Field>
                <Field label="Preferred Time"><Sel placeholder="Select time" options={['09:00 – 11:00 GST','11:00 – 13:00 GST','14:00 – 16:00 GST','16:00 – 18:00 GST','Evening — flexible']} val={f.viewingTime} onChange={e=>setF({...f,viewingTime:e.target.value})} /></Field>
                <Field label="Preferred Advisor"><Sel placeholder="No preference" options={['No preference','Mr. Ovais Latif (CEO)','Mr. Ankit Kumar Alagh (COO)','Senior Advisor — Female','Senior Advisor — Arabic Speaking']} val={f.preferredAdvisor} onChange={e=>setF({...f,preferredAdvisor:e.target.value})} /></Field>
                <Field label="How Did You Hear About Us?"><Sel placeholder="Select source" options={['LinkedIn','Instagram','Referral','Property Portal','Google','Agent / Broker','Event','Other']} val={f.hearAbout} onChange={e=>setF({...f,hearAbout:e.target.value})} /></Field>
                <Field label="Additional Notes" full><textarea placeholder="Any additional context, specific requirements, or questions for your advisor..." value={f.additionalNotes} onChange={e=>setF({...f,additionalNotes:e.target.value})} rows={4} /></Field>
              </div>

              {/* Consents */}
              <div style={{marginTop:28,display:'flex',flexDirection:'column',gap:16}}>
                {[[`agreeTerms`,'I confirm that the information provided is accurate and I agree to The Lincoln Group\'s Terms of Use and Privacy Policy.'],[`agreeMarketing`,'I consent to receiving project updates, market intelligence, and investment opportunities from The Lincoln Group.']].map(([key,label])=>(
                  <label key={key} style={{display:'flex',gap:14,alignItems:'flex-start',cursor:'pointer'}}>
                    <div onClick={()=>setF({...f,[key]:!f[key]})} style={{width:18,height:18,border:`1px solid ${f[key]?T.gold:T.ivoryBorder}`,background:f[key]?T.gold:'transparent',flexShrink:0,marginTop:1,display:'flex',alignItems:'center',justifyContent:'center',transition:'all .2s',cursor:'pointer'}}>
                      {f[key] && <span style={{color:T.ink,fontSize:11}}>✓</span>}
                    </div>
                    <p className="ou" style={{fontSize:12,fontWeight:300,lineHeight:1.7,color:T.ivoryDim}}>{label}</p>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div style={{display:'flex',justifyContent:'space-between',marginTop:48,alignItems:'center',flexWrap:'wrap',gap:16}}>
            <button onClick={()=>step>1?setStep(step-1):go('projects')} className="btn-ghost" style={{fontSize:9,padding:'12px 28px'}}>
              {step===1?'← Cancel':'← Previous'}
            </button>
            <div style={{display:'flex',alignItems:'center',gap:16}}>
              <p className="ou" style={{fontSize:10,color:'rgba(237,232,223,.25)'}}>Step {step} of {steps.length}</p>
              {step<5 ? (
                <button onClick={()=>setStep(step+1)} className="btn-gold" style={{fontSize:9,padding:'12px 32px'}}>
                  Continue →
                </button>
              ) : (
                <button onClick={()=>f.agreeTerms&&setDone(true)} className="btn-gold" style={{fontSize:9,padding:'14px 40px',opacity:f.agreeTerms?1:0.4,cursor:f.agreeTerms?'pointer':'not-allowed'}}>
                  Complete Registration
                </button>
              )}
            </div>
          </div>

          {/* Trust note */}
          <div style={{marginTop:40,borderTop:`1px solid ${T.ivoryBorder}`,paddingTop:32}}>
            <div style={{display:'flex',gap:32,flexWrap:'wrap'}}>
              {['RERA Registered Developer','UAE Data Protection Compliant','All information strictly confidential','Dedicated advisor within 6 hours'].map(t=>(
                <div key={t} style={{display:'flex',gap:8,alignItems:'center'}}>
                  <span style={{color:T.gold,fontSize:10}}>◈</span>
                  <p className="ou" style={{fontSize:10,color:'rgba(237,232,223,.3)',fontWeight:300}}>{t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── BROCHURE PAGE ────────────────────────────────────────────────────────────
function BrochurePage({ go, project }) {
  const [f, setF] = useState({name:'',email:'',phone:'',country:'',type:'buyer'});
  const [done, setDone] = useState(false);
  return (
    <div style={{paddingTop:120,minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'120px 10vw'}}>
      {done ? (
        <div style={{textAlign:'center',maxWidth:480}}>
          <div style={{width:56,height:56,border:`1px solid ${T.gold}`,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 32px',color:T.gold,fontSize:22}}>✓</div>
          <h2 className="se" style={{fontSize:'clamp(28px,3.5vw,52px)',fontWeight:300,marginBottom:16}}>Dispatched.</h2>
          <p className="ou" style={{fontSize:13,color:T.ivoryDim,fontWeight:300,lineHeight:1.8,marginBottom:32}}>
            Your brochure for {project?.name||'The Lincoln Collection'} is on its way. Check your inbox — and your spam folder if it doesn't arrive within 5 minutes.
          </p>
          <button onClick={()=>project?go('project-detail',project):go('projects')} className="btn-gold">View Project Details</button>
        </div>
      ) : (
        <div style={{maxWidth:560,width:'100%'}}>
          <div className="label" style={{marginBottom:20}}>Brochure Request</div>
          <h1 className="se" style={{fontSize:'clamp(28px,4vw,60px)',fontWeight:300,marginBottom:8}}>
            Request the<br /><em style={{color:T.gold,fontStyle:'italic'}}>Project Brochure</em>
          </h1>
          {project && <p className="ou" style={{fontSize:12,color:T.gold,marginBottom:32,letterSpacing:2}}>{project.name}</p>}
          <p className="ou" style={{fontSize:13,fontWeight:300,color:T.ivoryDim,marginBottom:40,lineHeight:1.8}}>
            Receive the complete architectural brochure, floor plan layouts, payment schedule, and investment analysis direct to your inbox.
          </p>
          <div style={{display:'flex',flexDirection:'column',gap:10,marginBottom:14}}>
            <input placeholder="Full Name" value={f.name} onChange={e=>setF({...f,name:e.target.value})} />
            <input placeholder="Email Address" value={f.email} onChange={e=>setF({...f,email:e.target.value})} />
            <input placeholder="Phone / WhatsApp (optional)" value={f.phone} onChange={e=>setF({...f,phone:e.target.value})} />
            <select value={f.country} onChange={e=>setF({...f,country:e.target.value})} style={{background:'rgba(237,232,223,0.04)',border:`1px solid ${T.ivoryBorder}`,color:f.country?T.ivory:'rgba(237,232,223,0.2)',padding:'16px 20px',fontFamily:"'Outfit',sans-serif",fontSize:13,outline:'none',width:'100%'}}>
              <option value="" disabled>Country of Residence</option>
              {['United Kingdom','United States','India','Pakistan','UAE','Saudi Arabia','Germany','France','China','Russia','Other'].map(c=><option key={c} value={c}>{c}</option>)}
            </select>
            <div style={{display:'flex',gap:2}}>
              {[['buyer','I am a buyer'],['investor','I am an investor'],['agent','I am an agent / broker']].map(([v,l])=>(
                <button key={v} onClick={()=>setF({...f,type:v})} style={{flex:1,padding:'13px 12px',border:`1px solid ${f.type===v?T.gold:T.ivoryBorder}`,background:f.type===v?T.goldFaint:'transparent',color:f.type===v?T.gold:T.ivoryDim,fontFamily:"'Outfit',sans-serif",fontSize:10,letterSpacing:1.5,textTransform:'uppercase',cursor:'pointer',transition:'all .3s'}}>{l}</button>
              ))}
            </div>
          </div>
          <button onClick={()=>f.name&&f.email&&setDone(true)} className="btn-gold" style={{width:'100%',justifyContent:'center',padding:'18px 36px'}}>Send Brochure to My Inbox</button>
          <p className="ou" style={{fontSize:10,color:'rgba(237,232,223,.18)',marginTop:12}}>Delivered instantly. No spam. Your details are never shared.</p>
        </div>
      )}
    </div>
  );
}

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────
function PageHero({ title, italic, label, sub }) {
  return (
    <section style={{padding:'80px 10vw 72px',borderBottom:`1px solid ${T.ivoryBorder}`}}>
      <div className="label" style={{marginBottom:24}}>{label}</div>
      <h1 className="se" style={{fontSize:'clamp(44px,7vw,100px)',fontWeight:300,lineHeight:.92,marginBottom:20}}>
        {title}<br /><em style={{color:T.gold,fontStyle:'italic'}}>{italic}</em>
      </h1>
      <div className="gold-line" style={{maxWidth:120,marginTop:32,marginBottom:24}} />
      <p className="ou" style={{fontSize:15,fontWeight:300,lineHeight:1.8,color:T.ivoryDim,maxWidth:560}}>{sub}</p>
    </section>
  );
}

// ─── WHATSAPP FLOATING ACTION BUTTON ─────────────────────────────────────────
function WhatsAppFAB() {
  const [hov, setHov] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 3000);
    return () => clearTimeout(t);
  }, []);
  return (
    <a
      href={SITE.whatsapp}
      target="_blank"
      rel="noopener"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        position: 'fixed', bottom: 32, right: 32, zIndex: 800,
        display: 'flex', alignItems: 'center', gap: 12,
        background: hov ? '#25D366' : T.inkMid,
        border: `1px solid ${hov ? '#25D366' : T.goldDim}`,
        padding: hov ? '14px 20px' : '14px',
        borderRadius: 40,
        cursor: 'pointer',
        transition: 'all .4s cubic-bezier(0.25,0.46,0.45,0.94)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        boxShadow: hov ? '0 8px 32px rgba(37,211,102,0.25)' : '0 4px 20px rgba(0,0,0,0.4)',
        textDecoration: 'none',
        overflow: 'hidden',
        maxWidth: hov ? 200 : 52,
      }}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill={hov ? '#fff' : '#25D366'} style={{flexShrink:0}}>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
      <span className="ou" style={{
        fontSize: 11, letterSpacing: 2, textTransform: 'uppercase',
        color: '#fff', whiteSpace: 'nowrap',
        maxWidth: hov ? 120 : 0, overflow: 'hidden',
        transition: 'max-width .4s ease',
        opacity: hov ? 1 : 0,
      }}>WhatsApp Us</span>
    </a>
  );
}

// ─── PAGE TRANSITION FLASH ─────────────────────────────────────────────────────
function PageTransitionFlash({ page }) {
  const [show, setShow] = useState(false);
  const prev = useRef(page);
  useEffect(() => {
    if (prev.current !== page) {
      setShow(true);
      const t = setTimeout(() => setShow(false), 500);
      prev.current = page;
      return () => clearTimeout(t);
    }
  }, [page]);
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9000,
      background: T.inkDeep,
      pointerEvents: 'none',
      opacity: show ? 1 : 0,
      transition: show ? 'opacity .15s ease' : 'opacity .35s ease .1s',
    }} />
  );
}

// ─── JOURNAL ARTICLE DETAIL PAGE ─────────────────────────────────────────────
function JournalArticlePage({ go, article }) {
  if (!article) return null;

  const related = JOURNAL_POSTS.filter(p => p.slug !== article.slug).slice(0, 3);

  const FULL_CONTENT = {
    "dubai-south-next-global-address": [
      { type: 'lead', text: "When Al Maktoum International Airport reaches full capacity, it will handle 260 million passengers annually — more than any other airport in the world today. That single fact is the foundation of Dubai South's investment thesis, and it is not yet fully priced into the market." },
      { type: 'h2', text: "The Airport Effect Is Not a Theory" },
      { type: 'p', text: "Every major international hub in the modern era has produced a durable property premium within a 10-15 minute radius. Heathrow has anchored London's western premium for sixty years. Changi redefined the western districts of Singapore. O'Hare created the most resilient commercial real estate corridor in the American Midwest." },
      { type: 'p', text: "The mechanism is simple: airports create jobs, jobs create residents, residents create demand for housing, demand creates rental yield, and yield creates capital appreciation. The cycle is self-reinforcing and historically persistent." },
      { type: 'h2', text: "Dubai South Is Different in One Critical Way" },
      { type: 'p', text: "Most airport property premiums develop after the airport is already operating at scale. By the time most investors recognise the opportunity, the easy appreciation has already occurred. Dubai South is different: the airport thesis is visible, well-publicised, and yet the residential market has not yet converged on its full potential valuation." },
      { type: 'p', text: "This is partly because Al Maktoum is still in phased development. The current operational terminals are a fraction of the eventual capacity. Investors who wait for the airport to reach scale will pay the full premium. Those who position now are acquiring the future premium at today's prices." },
      { type: 'h2', text: "What Expo City Adds to the Equation" },
      { type: 'p', text: "Expo City Dubai — the transformed Expo 2020 site — sits 8 minutes from Dubai South. It is now a 4.38 million square metre innovation and business district housing hundreds of companies and thousands of knowledge workers. Combined with Dubai World Central's logistics infrastructure and the airport's eventual passenger volumes, the corridor between these nodes represents one of the most concentrated economic activity zones in the Gulf." },
      { type: 'p', text: "For residential investors, the practical consequence is persistent, structural rental demand — not cyclical demand tied to a single industry or employer. This is the foundation of sustainable yield." },
      { type: 'pullquote', text: "Properties in the Al Maktoum corridor are projected to appreciate 40–60% before 2030. Those who wait for consensus will pay the consensus price." },
      { type: 'h2', text: "The Lincoln Position" },
      { type: 'p', text: "The Lincoln Group began acquiring land in Dubai South before this thesis became widely understood. Our three projects — Lincoln Star Residence I, II, and III — are positioned at the intersection of these converging forces. We are not riding the wave. We got in the water first." },
    ],
    "uae-zero-tax-advantage": [
      { type: 'lead', text: "The UAE's tax framework is not merely advantageous for property investors. For international capital seeking yield, it represents a structurally different investment environment — one that changes the arithmetic of every return calculation." },
      { type: 'h2', text: "The Three Zeroes That Define UAE Property Investment" },
      { type: 'p', text: "Zero income tax on rental earnings. Zero capital gains tax on disposal. Zero annual property wealth tax. These are not temporary incentives or political promises. They are embedded in the UAE's constitutional framework and have been consistently maintained since the country's founding." },
      { type: 'p', text: "For a UK investor, a 10% gross yield on a Dubai property translates to approximately 10% net — before mortgage costs. The same property in London, yielding 4% gross, returns perhaps 2.2% net after income tax, service charges, and council tax. The comparison is not close." },
      { type: 'h2', text: "The Currency Anchor" },
      { type: 'p', text: "The AED has been pegged to the USD at 3.6725 since November 1997. This is one of the longest-running and most credible currency pegs in the world, backed by the UAE's sovereign wealth reserves and its status as a net exporter of energy. For non-USD investors, the effective currency risk is the risk of your home currency against the dollar — a risk you likely already carry in your global portfolio." },
      { type: 'pullquote', text: "A 10% gross yield in Dubai is a 10% net yield. The same arithmetic in London produces 2.2%. Taxation is not a footnote — it is the entire story." },
      { type: 'h2', text: "Freehold Ownership: What It Actually Means" },
      { type: 'p', text: "Freehold in the UAE means exactly what it means in common law jurisdictions: full, perpetual ownership of the property and the land it sits on. There is no leasehold structure, no nominee requirement, no government buy-back clause. Your title deed is registered with the Dubai Land Department and is enforceable in UAE courts under a legal system that explicitly protects foreign investor rights." },
    ],
    "lincoln-star-iii-design-brief": [
      { type: 'lead', text: "Lincoln Star Residence III is our most architecturally ambitious project. This is the design brief behind it — the principles, the tensions, and the decisions that shaped the building." },
      { type: 'h2', text: "The Starting Point: Park as Architecture" },
      { type: 'p', text: "The brief began not with the building but with the park. Central Park Dubai South is a designed landscape — not simply open space. Our approach was to treat the park as an extension of the building's interior, dissolving the boundary between private residence and public green." },
      { type: 'p', text: "The result is a building that is genuinely oriented toward its context, rather than merely adjacent to it. Park-facing units have floor-to-ceiling glazing on the park elevation. Terraces are sized to function as outdoor living spaces, not token balconies. The landscaping of the podium level creates a continuous visual connection from the lobby to the park." },
      { type: 'h2', text: "Material Palette: The Logic of Restraint" },
      { type: 'p', text: "The interior specification draws from a palette of warm stone, aged brass, and textured plaster — materials that develop character over time rather than aging into obsolescence. The brief to our interior consultants was explicit: specify for year fifteen, not for the launch brochure." },
      { type: 'p', text: "The facade uses a combination of high-performance glazing and sculpted concrete fins that reduce solar gain on the western elevation while maintaining the architectural articulation that distinguishes LSR III from the surrounding context." },
      { type: 'pullquote', text: "The brief was explicit: specify for year fifteen, not for the launch brochure. Luxury that ages well is the only luxury worth building." },
      { type: 'h2', text: "The Hospitality Programme" },
      { type: 'p', text: "The service offering at LSR III — concierge, bellhop, valet, airport transfer, travel desk, co-working lounge — was not designed to be a marketing feature. It was designed to be a genuine operational programme that enhances resident daily life and, from an investor perspective, supports premium rental positioning." },
      { type: 'p', text: "Branded residences command a 20–35% rental premium over comparable non-branded stock in Dubai's prime markets. LSR III's hospitality integration is designed to achieve that premium without the licensing cost of a formal hotel brand affiliation." },
    ],
    "freehold-ownership-guide": [
      { type: 'lead', text: "Understanding how freehold ownership works in Dubai is the first step for any international buyer. This is the complete picture — from reservation to title deed." },
      { type: 'h2', text: "What Is a Freehold Zone?" },
      { type: 'p', text: "The UAE designates specific areas as freehold zones, within which foreign nationals — of any nationality — may purchase, own, transfer, and inherit real property with full legal title. Dubai South is a freehold zone. So are Dubai Marina, Downtown Dubai, Palm Jumeirah, and approximately 40 other designated areas across the emirate." },
      { type: 'h2', text: "The Purchase Process, Step by Step" },
      { type: 'p', text: "Step 1 — Reservation: You sign a reservation form and pay a booking deposit (typically 5–10% of the purchase price). This locks in your unit and price.\n\nStep 2 — Sales Purchase Agreement (SPA): Your SPA is prepared by the developer's legal team and registered with RERA within 30 days. This is your legally binding contract.\n\nStep 3 — Construction Payments: You make payments at defined construction milestones, as set out in your SPA. All payments are made to an escrow account regulated by Dubai Land Department.\n\nStep 4 — Handover: On completion, you pay any remaining balance and receive your keys.\n\nStep 5 — Title Deed: The Dubai Land Department issues your title deed (Oqood during construction, full title on completion). This is your permanent ownership document." },
      { type: 'h2', text: "RERA and Buyer Protection" },
      { type: 'p', text: "The Real Estate Regulatory Agency (RERA) is Dubai's property regulator. It oversees all developer registrations, escrow accounts, and sales contracts. Buyers have a 10-day cooling-off period after signing an off-plan SPA. Developer funds are held in regulated escrow and can only be released against construction milestones verified by independent inspectors." },
      { type: 'pullquote', text: "Every payment you make to a RERA-registered developer is held in escrow. Your money is not in the developer's operating account. It is protected by the Dubai Land Department until construction milestones are verified." },
    ],
  };

  const body = FULL_CONTENT[article.slug] || [
    { type: 'lead', text: article.excerpt },
    { type: 'p', text: "This article is part of The Lincoln Journal — our editorial platform for market intelligence, investment analysis, and an honest view of Dubai's real estate landscape." },
    { type: 'p', text: "Subscribe to receive new articles directly in your inbox, or speak with a Lincoln advisor for a personalised investment briefing." },
  ];

  const renderBlock = (block, i) => {
    switch(block.type) {
      case 'lead':
        return <p key={i} className="se" style={{fontSize:'clamp(18px,2.2vw,26px)',fontWeight:300,lineHeight:1.65,color:T.ivory,marginBottom:40,fontStyle:'italic'}}>{block.text}</p>;
      case 'h2':
        return <h2 key={i} className="se" style={{fontSize:'clamp(22px,2.5vw,34px)',fontWeight:400,marginBottom:20,marginTop:52,color:T.ivory}}>{block.text}</h2>;
      case 'p':
        return <p key={i} className="ou" style={{fontSize:15,fontWeight:300,lineHeight:1.9,color:T.ivoryDim,marginBottom:22,whiteSpace:'pre-line'}}>{block.text}</p>;
      case 'pullquote':
        return (
          <div key={i} style={{margin:'52px 0',padding:'0 0 0 32px',borderLeft:`3px solid ${T.gold}`}}>
            <p className="se" style={{fontSize:'clamp(20px,2.5vw,30px)',fontWeight:300,lineHeight:1.5,color:T.ivory,fontStyle:'italic'}}>{block.text}</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div style={{paddingTop:100,background:T.ink}}>
      {/* Article Hero */}
      <div style={{padding:'80px 10vw 0'}}>
        <button onClick={()=>go('journal')} style={{background:'none',border:`1px solid ${T.ivoryBorder}`,color:T.ivoryDim,padding:'8px 18px',cursor:'pointer',fontFamily:"'Outfit',sans-serif",fontSize:9,letterSpacing:2,textTransform:'uppercase',marginBottom:48,transition:'border-color .3s'}}
          onMouseEnter={e=>e.currentTarget.style.borderColor=T.gold}
          onMouseLeave={e=>e.currentTarget.style.borderColor=T.ivoryBorder}>← Journal</button>
        <div style={{display:'flex',gap:20,alignItems:'center',marginBottom:24,flexWrap:'wrap'}}>
          <span className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:T.gold,border:`1px solid ${T.goldDim}`,padding:'5px 12px'}}>{article.category}</span>
          <span className="ou" style={{fontSize:11,color:'rgba(237,232,223,.3)'}}>{article.date}</span>
          <span className="ou" style={{fontSize:11,color:'rgba(237,232,223,.3)'}}>{article.readTime}</span>
        </div>
        <h1 className="se" style={{fontSize:'clamp(36px,5.5vw,80px)',fontWeight:300,lineHeight:.96,marginBottom:0,maxWidth:900}}>
          {article.title}
        </h1>
      </div>

      {/* Hero image strip */}
      <div style={{height:480,overflow:'hidden',margin:'48px 0 0',position:'relative'}}>
        <img src={PROJECTS[2].heroImage} alt={article.title}
          style={{width:'100%',height:'100%',objectFit:'cover',opacity:.45,filter:'grayscale(20%)'}}
          onError={e=>{e.target.style.display='none'}} />
        <div style={{position:'absolute',inset:0,background:`linear-gradient(to bottom,rgba(7,7,6,.3) 0%,rgba(7,7,6,.5) 100%)`}} />
      </div>

      {/* Article body */}
      <div style={{padding:'80px 10vw'}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 320px',gap:'6vw',alignItems:'start'}} className="mob-col">
          <div style={{maxWidth:740}}>
            {body.map((block, i) => renderBlock(block, i))}

            {/* Article footer */}
            <div style={{marginTop:64,paddingTop:32,borderTop:`1px solid ${T.ivoryBorder}`}}>
              <p className="ou" style={{fontSize:11,color:'rgba(237,232,223,.3)',marginBottom:24,letterSpacing:1}}>Published by The Lincoln Group · {article.date}</p>
              <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
                <button onClick={()=>go('contact')} className="btn-gold" style={{fontSize:9,padding:'12px 28px'}}>Speak to an Advisor</button>
                <button onClick={()=>go('register-deluxe', null)} className="btn-ghost" style={{fontSize:9,padding:'12px 28px'}}>Register Interest</button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div style={{position:'sticky',top:110}} className="mob-hide">
            <div style={{background:T.inkMid,border:`1px solid ${T.ivoryBorder}`,padding:'28px 24px',marginBottom:20}}>
              <p className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:T.gold,marginBottom:20}}>Related Articles</p>
              {related.map(r=>(
                <div key={r.slug} onClick={()=>go('journal-article',r)} style={{paddingBottom:16,marginBottom:16,borderBottom:`1px solid ${T.ivoryBorder}`,cursor:'pointer'}}
                  onMouseEnter={e=>e.currentTarget.style.opacity='.7'}
                  onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
                  <p className="ou" style={{fontSize:8,letterSpacing:2,textTransform:'uppercase',color:'rgba(201,168,76,.6)',marginBottom:6}}>{r.category}</p>
                  <p className="se" style={{fontSize:15,fontWeight:400,lineHeight:1.35,color:T.ivory}}>{r.title}</p>
                </div>
              ))}
            </div>

            <div style={{background:T.goldFaint,border:`1px solid ${T.goldDim}`,padding:'28px 24px'}}>
              <p className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:T.gold,marginBottom:16}}>Investment Enquiry</p>
              <p className="se" style={{fontSize:17,fontWeight:300,lineHeight:1.4,marginBottom:20}}>Ready to discuss a Lincoln investment?</p>
              <button onClick={()=>go('contact')} className="btn-gold" style={{width:'100%',justifyContent:'center',fontSize:9,padding:'12px'}}>Book Consultation</button>
            </div>
          </div>
        </div>
      </div>

      {/* Related articles strip */}
      <div style={{padding:'60px 10vw',background:T.inkMid,borderTop:`1px solid ${T.ivoryBorder}`}}>
        <p className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:T.gold,marginBottom:32}}>Continue Reading</p>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:2}} className="mob-col">
          {related.map(post=>(
            <div key={post.slug} onClick={()=>go('journal-article',post)} style={{padding:'28px 24px',border:`1px solid ${T.ivoryBorder}`,cursor:'pointer',transition:'all .3s'}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=T.goldDim;e.currentTarget.style.background=T.goldFaint}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor=T.ivoryBorder;e.currentTarget.style.background='transparent'}}>
              <p className="ou" style={{fontSize:8,letterSpacing:3,textTransform:'uppercase',color:T.gold,marginBottom:14}}>{post.category}</p>
              <p className="se" style={{fontSize:'clamp(16px,1.8vw,22px)',fontWeight:400,lineHeight:1.35,marginBottom:12}}>{post.title}</p>
              <p className="ou" style={{fontSize:11,color:T.ivoryDim,marginBottom:16,lineHeight:1.6}}>{post.excerpt.substring(0,80)}...</p>
              <span style={{color:T.gold,fontSize:13}}>→</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── PRIVACY POLICY PAGE ─────────────────────────────────────────────────────
function PrivacyPage({ go }) {
  const sections = [
    { title: "Information We Collect", body: "We collect information you provide directly to us when you submit enquiry forms, register interest in our projects, or contact us. This includes your name, email address, telephone number, nationality, and investment preferences.\n\nWe also collect certain information automatically when you use our website, including browsing behaviour, device information, and approximate location data derived from your IP address." },
    { title: "How We Use Your Information", body: "We use the information we collect to: respond to your enquiries and requests; send you information about our projects, investment opportunities, and market updates (where you have consented); comply with our legal and regulatory obligations under UAE law; and improve our services and website experience.\n\nWe do not sell, rent, or share your personal information with third parties for their own marketing purposes." },
    { title: "Data Retention", body: "We retain personal data for as long as necessary to fulfil the purposes for which it was collected, or as required by applicable law. Enquiry and registration data is typically retained for a period of 5 years from the date of last contact, in compliance with UAE anti-money laundering regulations applicable to real estate transactions." },
    { title: "Your Rights", body: "You have the right to access, correct, or request deletion of your personal data at any time by contacting us at info@thelincolngroups.com. You may also withdraw consent to marketing communications at any time by following the unsubscribe link in any email we send you, or by contacting us directly." },
    { title: "Cookies", body: "Our website uses cookies to improve your browsing experience and analyse website traffic. You can control cookie settings through your browser. Disabling cookies may affect certain functionality of the website." },
    { title: "Contact & Complaints", body: "For any privacy-related questions or concerns, contact: info@thelincolngroups.com\n\nThe Lincoln Group operates in compliance with UAE Federal Law No. 45 of 2021 on the Protection of Personal Data." },
  ];
  return (
    <div style={{paddingTop:100}}>
      <PageHero title="Privacy Policy" italic="Your data. Your rights." label="Legal" sub="How The Lincoln Group collects, uses, and protects your personal information." />
      <div style={{padding:'80px 10vw',maxWidth:900}}>
        <p className="ou" style={{fontSize:11,color:'rgba(237,232,223,.3)',marginBottom:48}}>Last updated: January 2026 · The Lincoln Group · Dubai, UAE</p>
        {sections.map((s,i) => (
          <div key={i} style={{marginBottom:48}}>
            <h2 className="se" style={{fontSize:'clamp(20px,2.2vw,30px)',fontWeight:400,marginBottom:16,color:T.ivory}}>{s.title}</h2>
            <div style={{width:32,height:1,background:T.gold,marginBottom:20}} />
            <p className="ou" style={{fontSize:14,fontWeight:300,lineHeight:1.9,color:T.ivoryDim,whiteSpace:'pre-line'}}>{s.body}</p>
          </div>
        ))}
        <div style={{marginTop:48,paddingTop:32,borderTop:`1px solid ${T.ivoryBorder}`}}>
          <button onClick={()=>go('contact')} className="btn-ghost" style={{fontSize:9,padding:'12px 28px'}}>← Contact Us</button>
        </div>
      </div>
    </div>
  );
}

// ─── TERMS OF USE PAGE ────────────────────────────────────────────────────────
function TermsPage({ go }) {
  const sections = [
    { title: "Acceptance of Terms", body: "By accessing and using this website, you accept and agree to be bound by these terms and conditions. If you do not agree to these terms, please do not use this website.\n\nThe Lincoln Group reserves the right to modify these terms at any time. Continued use of the website following any changes constitutes your acceptance of the revised terms." },
    { title: "Website Content", body: "The content on this website is provided for general information purposes only. It does not constitute financial, investment, legal, or tax advice. All project details, pricing, completion dates, and projected returns are indicative and subject to change.\n\nImages and renders shown on this website are for illustrative purposes only and may not exactly represent the finished project. Actual specifications, finishes, and layouts may vary." },
    { title: "Investment Information Disclaimer", body: "Information presented regarding projected rental yields, capital appreciation, and investment returns is based on current market conditions and analyst projections. Past performance is not a guarantee of future results. Property investment carries risk, including the risk of loss of capital.\n\nThe Lincoln Group strongly recommends that all prospective investors obtain independent financial and legal advice before making any investment decision." },
    { title: "Intellectual Property", body: "All content on this website — including text, images, renders, logos, and branding — is the property of The Lincoln Group and is protected by UAE and international intellectual property law. Unauthorised reproduction, distribution, or use of any content is strictly prohibited." },
    { title: "Limitation of Liability", body: "To the maximum extent permitted by applicable law, The Lincoln Group shall not be liable for any indirect, incidental, or consequential damages arising from your use of this website or reliance on any information contained herein." },
    { title: "Governing Law", body: "These terms are governed by the laws of the United Arab Emirates and the Emirate of Dubai. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the Dubai courts." },
  ];
  return (
    <div style={{paddingTop:100}}>
      <PageHero title="Terms of Use" italic="Transparency. Always." label="Legal" sub="The terms governing your use of The Lincoln Group website and its content." />
      <div style={{padding:'80px 10vw',maxWidth:900}}>
        <p className="ou" style={{fontSize:11,color:'rgba(237,232,223,.3)',marginBottom:48}}>Last updated: January 2026 · The Lincoln Group · Dubai, UAE</p>
        {sections.map((s,i) => (
          <div key={i} style={{marginBottom:48}}>
            <h2 className="se" style={{fontSize:'clamp(20px,2.2vw,30px)',fontWeight:400,marginBottom:16,color:T.ivory}}>{s.title}</h2>
            <div style={{width:32,height:1,background:T.gold,marginBottom:20}} />
            <p className="ou" style={{fontSize:14,fontWeight:300,lineHeight:1.9,color:T.ivoryDim,whiteSpace:'pre-line'}}>{s.body}</p>
          </div>
        ))}
        <div style={{marginTop:48,paddingTop:32,borderTop:`1px solid ${T.ivoryBorder}`}}>
          <button onClick={()=>go('contact')} className="btn-ghost" style={{fontSize:9,padding:'12px 28px'}}>← Contact Us</button>
        </div>
      </div>
    </div>
  );
}
