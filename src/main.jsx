import React, { Suspense, lazy, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { BrowserRouter } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { create } from 'zustand';
import {
  Activity, BadgePercent, Bell, Building2, Camera, Check, ChevronLeft, ChevronRight, ClipboardList, CreditCard,
  FlaskConical, Heart, Home, Hospital, LocateFixed, LogOut, MapPin, Menu, Microscope, Minus, Package,
  Pill, Plus, Search, ShieldCheck, ShoppingCart, Smartphone, Star, Stethoscope, Trash2, Upload, User,
  WalletCards, X, Zap
} from 'lucide-react';
import './styles.css';

const money = (value) => `₹${Number(value).toLocaleString('en-IN')}`;
const img = (text, bg = 'E8F0FE', fg = '0057A8') => `https://placehold.co/300x300/${bg}/${fg}?text=${encodeURIComponent(text)}`;

const products = [
  {id:1,name:'Ashwagandha KSM-66 Capsule 600mg',brand:'Reliance Pharmacy',variant:'60 capsules',mrp:932,price:604,discount:35,rating:4.2,deliveryEta:'60 mins',bestseller:false},
  {id:2,name:'Salmon Omega-3 Fish Oil 1000mg',brand:'Reliance Pharmacy',variant:'60 capsules',mrp:529,price:422,discount:20,rating:4.4,deliveryEta:'60 mins',bestseller:true},
  {id:3,name:'Magnesium Glycinate Tablet',brand:'Reliance Pharmacy',variant:'60 tablets',mrp:529,price:398,discount:25,rating:4.2,deliveryEta:'60 mins',bestseller:false},
  {id:4,name:'Micronized Creatine Monohydrate Powder',brand:'Reliance Pharmacy',variant:'250g',mrp:1063,price:498,discount:53,rating:4.3,deliveryEta:'60 mins',bestseller:false},
  {id:5,name:'DHT Blocker with Biotin Advanced Tablets',brand:'Reliance Pharmacy',variant:'60 tablets',mrp:529,price:380,discount:28,rating:4.2,deliveryEta:'60 mins',bestseller:false},
  {id:6,name:'Whey Protein Isolate 24g Protein | Chocolate',brand:'Reliance Pharmacy',variant:'1 kg',mrp:3554,price:3195,discount:10,rating:4.2,deliveryEta:'60 mins',bestseller:false},
  {id:7,name:'BP Monitor Clinically Validated',brand:'Reliance Pharmacy',variant:'1 Unit',mrp:2198,price:1733,discount:21,rating:4.0,deliveryEta:'60 mins',bestseller:false},
  {id:8,name:'Neem Face Wash with Aloe Vera',brand:'Reliance Pharmacy',variant:'150gm',mrp:300,price:137,discount:54,rating:4.5,deliveryEta:'60 mins',bestseller:false},
  {id:9,name:'ZMA + Vitamin B6 Tablet',brand:'Reliance Pharmacy',variant:'60 tablets',mrp:573,price:398,discount:31,rating:4.2,deliveryEta:'60 mins',bestseller:false},
  {id:10,name:"Women's Multivitamin Veg Tablet",brand:'Reliance Pharmacy',variant:'60 tablets',mrp:529,price:445,discount:16,rating:4.4,deliveryEta:'60 mins',bestseller:true},
  {id:11,name:'Glucosamine HCL 1500mg Tablet',brand:'Reliance Pharmacy',variant:'60 tablets',mrp:484,price:440,discount:9,rating:4.2,deliveryEta:'60 mins',bestseller:false},
  {id:12,name:'Sports Multivitamin for Athletes',brand:'Reliance Pharmacy',variant:'60 tablets',mrp:618,price:440,discount:29,rating:4.3,deliveryEta:'60 mins',bestseller:true},
  {id:13,name:'Shilajit Gold Resin with Swarna Bhasma',brand:'Reliance Pharmacy',variant:'20gm',mrp:1635,price:1195,discount:27,rating:4.1,deliveryEta:'60 mins',bestseller:false},
  {id:14,name:'Triple Strength Omega-3 Fish Oil 1250mg',brand:'Reliance Pharmacy',variant:'90 capsules',mrp:1330,price:880,discount:34,rating:4.3,deliveryEta:'60 mins',bestseller:false},
  {id:15,name:'Lumbar Sacral Belt for Back Pain Relief',brand:'Reliance Pharmacy',variant:'Universal',mrp:800,price:525,discount:34,rating:3.9,deliveryEta:'60 mins',bestseller:true},
  {id:16,name:'Diabetic Care Protein+ Powder',brand:'Reliance Pharmacy',variant:'400gm',mrp:751,price:529,discount:30,rating:4.4,deliveryEta:'60 mins',bestseller:false},
  {id:17,name:'Digital Thermometer Flexible Tip',brand:'Reliance Pharmacy',variant:'1 Unit',mrp:218,price:198,discount:9,rating:4.0,deliveryEta:'60 mins',bestseller:false},
  {id:18,name:'Glucon-D Nimbu Pani 1kg',brand:'Hindustan Unilever',variant:'1 kg',mrp:415,price:398,discount:4,rating:4.5,deliveryEta:'60 mins',bestseller:false},
  {id:19,name:'Electral ORS Powder',brand:'FDC Ltd',variant:'4.4gm sachet',mrp:4.7,price:4.6,discount:1,rating:4.6,deliveryEta:'60 mins',bestseller:false},
  {id:20,name:'First Aid Kit Travel Pouch',brand:'Reliance Pharmacy',variant:'1 Kit',mrp:651,price:541,discount:17,rating:4.2,deliveryEta:'60 mins',bestseller:false}
];
const labTests = [
  {id:1,name:'Complete Blood Count (CBC)',parameters:22,mrp:500,price:249,discount:50,reportTime:'24 hrs',fasting:false,popular:true},
  {id:2,name:'Thyroid Profile (T3,T4,TSH)',parameters:3,mrp:900,price:449,discount:50,reportTime:'24 hrs',fasting:false,popular:true},
  {id:3,name:'HbA1c (Glycated Haemoglobin)',parameters:1,mrp:600,price:299,discount:50,reportTime:'24 hrs',fasting:false,popular:true},
  {id:4,name:'Vitamin D (25-OH)',parameters:1,mrp:1200,price:499,discount:58,reportTime:'48 hrs',fasting:false,popular:true},
  {id:5,name:'Vitamin B12',parameters:1,mrp:800,price:349,discount:56,reportTime:'24 hrs',fasting:false,popular:true},
  {id:6,name:'Lipid Profile',parameters:8,mrp:700,price:349,discount:50,reportTime:'24 hrs',fasting:true,popular:true},
  {id:7,name:'Liver Function Test (LFT)',parameters:12,mrp:900,price:449,discount:50,reportTime:'24 hrs',fasting:false,popular:false},
  {id:8,name:'Kidney Function Test (KFT)',parameters:10,mrp:800,price:399,discount:50,reportTime:'24 hrs',fasting:false,popular:false},
  {id:9,name:'Reliance Basic Health Package',parameters:58,mrp:2500,price:499,discount:80,reportTime:'24 hrs',fasting:true,popular:true},
  {id:10,name:'Reliance Full Body Checkup',parameters:92,mrp:5000,price:999,discount:80,reportTime:'48 hrs',fasting:true,popular:true},
  {id:11,name:'Reliance Women Wellness Package',parameters:75,mrp:4000,price:799,discount:80,reportTime:'48 hrs',fasting:true,popular:false},
  {id:12,name:'Reliance Diabetes Care Package',parameters:40,mrp:3000,price:699,discount:77,reportTime:'24 hrs',fasting:true,popular:false}
];
const doctors = [
  {id:1,name:'Dr. Priya Sharma',specialty:'General Physician',experience:12,rating:4.9,reviews:1240,fee:299,nextSlot:'Today 3:00 PM',lang:['Hindi','English']},
  {id:2,name:'Dr. Rajan Mehta',specialty:'Cardiologist',experience:18,rating:4.8,reviews:890,fee:599,nextSlot:'Today 5:30 PM',lang:['Hindi','English','Gujarati']},
  {id:3,name:'Dr. Anita Desai',specialty:'Dermatologist',experience:9,rating:4.7,reviews:640,fee:399,nextSlot:'Tomorrow 10:00 AM',lang:['Hindi','English','Marathi']},
  {id:4,name:'Dr. Vikram Nair',specialty:'Diabetologist',experience:15,rating:4.8,reviews:1100,fee:499,nextSlot:'Today 7:00 PM',lang:['Hindi','English','Malayalam']},
  {id:5,name:'Dr. Sunita Rao',specialty:'Gynecologist',experience:20,rating:4.9,reviews:2100,fee:499,nextSlot:'Today 4:00 PM',lang:['Hindi','English','Telugu']},
  {id:6,name:'Dr. Arjun Kapoor',specialty:'Orthopedic',experience:14,rating:4.7,reviews:780,fee:599,nextSlot:'Tomorrow 9:00 AM',lang:['Hindi','English']}
];
const categories = ['Vitamins & Supplements','Homeopathic Medicine','Monitoring Devices','Protein & Supplements','Sexual Wellness','Ayurvedic Wellness','Food & Nutrition','Pet Care','Skin Care','Men Care','Women Care','Elderly Care','Pain Relief','Gut Care','Diabetes','Hair Care','Oral Care','Cold Cough & Fever','First Aid','Mental Wellness','Baby Care','Respiratory Care'];
const secondaryLinks = ['Cancer Care','Ayurveda','Offers','All Diseases','All Medicines','Pet Care','Partnerships'];

const useStore = create((set, get) => ({
  cart: {}, user: null, city: 'Mumbai', toast: null,
  add: (product) => set((s) => ({cart: {...s.cart, [product.id]: {product, qty: (s.cart[product.id]?.qty || 0) + 1}}, toast: {type:'success', text:'Added to cart'}})),
  dec: (id) => set((s) => {
    const next = {...s.cart};
    if (next[id]?.qty > 1) next[id] = {...next[id], qty: next[id].qty - 1}; else delete next[id];
    return {cart: next};
  }),
  remove: (id) => set((s) => { const next = {...s.cart}; delete next[id]; return {cart: next, toast:{type:'info', text:'Item removed'}}; }),
  setCity: (city) => set({city, toast:{type:'success', text:`Delivery location set to ${city}`}}),
  login: (mobile) => set({user:{name:'Reliance Member', mobile}, toast:{type:'success', text:'Signed in successfully'}}),
  closeToast: () => set({toast:null}),
  count: () => Object.values(get().cart).reduce((a, i) => a + i.qty, 0)
}));

function Logo() {
  return <Link to="/" className="logo" aria-label="Reliance Pharmacy home"><span className="logo-mark"><Pill size={16}/><Plus size={12}/></span><b>Reliance</b><span>Pharmacy</span></Link>;
}

function App() {
  return <BrowserRouter><Shell /></BrowserRouter>;
}

function Shell() {
  const [locationOpen, setLocationOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [query, setQuery] = useState('');
  const nav = useNavigate();
  const loc = useLocation();
  const count = useStore((s) => s.count());
  const city = useStore((s) => s.city);
  const user = useStore((s) => s.user);
  const submitSearch = (e) => { e.preventDefault(); if (query.trim()) nav(`/search?q=${encodeURIComponent(query.trim())}`); };
  return <>
    <header className="topbar">
      <button className="location-btn" onClick={() => setLocationOpen(true)}><MapPin size={18}/> <span>Delivering to <b>{city}</b></span></button>
      <Logo />
      <form className="header-search" onSubmit={submitSearch}>
        <Search size={18}/><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search medicines, health products, lab tests..." aria-label="Search" />
        {query && <SearchDropdown q={query} upload={() => setUploadOpen(true)} />}
      </form>
      <button className="icon-text mobile-search" onClick={() => nav('/search')} aria-label="Search"><Search size={20}/></button>
      <button className="icon-text" onClick={() => setAuthOpen(true)}><User size={20}/><span>{user?.name || 'Login / Sign Up'}</span></button>
      <Link className="cart-link" to="/cart" aria-label={`${count} items in cart`}><ShoppingCart size={21}/><span>{count}</span></Link>
    </header>
    <nav className="main-nav">
      <NavLink to="/buy-medicines"><Pill size={18}/>Buy Medicines</NavLink>
      <NavLink to="/labs"><FlaskConical size={18}/>Lab Tests</NavLink>
      <NavLink to="/consult"><Stethoscope size={18}/>Consult Doctor</NavLink>
      <NavLink to="/health-products"><Hospital size={18}/>Health Products</NavLink>
      <NavLink to="/care-plan"><ClipboardList size={18}/>Care Plan</NavLink>
    </nav>
    <div className="quick-links">{secondaryLinks.map((l) => <Link key={l} to={`/${l.toLowerCase().replaceAll(' ', '-').replace('all-medicines','buy-medicines').replace('pet-care','health-products').replace('partnerships','offers')}`}>{l}</Link>)}</div>
    <main>
      <AnimatePresence mode="wait">
        <motion.div key={loc.pathname} initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-8}} transition={{duration:.18}}>
          <Suspense fallback={<SkeletonPage />}>
            <Routes>
              <Route path="/" element={<HomePage openUpload={() => setUploadOpen(true)} />} />
              <Route path="/buy-medicines" element={<BuyMedicines openUpload={() => setUploadOpen(true)} />} />
              <Route path="/medicine/:slug" element={<MedicineDetail openUpload={() => setUploadOpen(true)} />} />
              <Route path="/health-products" element={<ProductListing title="Health Products" filter="health" />} />
              <Route path="/labs" element={<LabsPage />} />
              <Route path="/labs/test/:id" element={<LabDetail />} />
              <Route path="/consult" element={<ConsultPage />} />
              <Route path="/care-plan" element={<CarePlanPage />} />
              <Route path="/cancer-care" element={<CancerCarePage />} />
              <Route path="/ayurveda" element={<AyurvedaPage />} />
              <Route path="/offers" element={<OffersPage />} />
              <Route path="/all-diseases" element={<DiseasePage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/login" element={<LoginPage openAuth={() => setAuthOpen(true)} />} />
              <Route path="/account" element={<AccountPage />} />
              <Route path="/orders" element={<AccountPage tab="orders" />} />
              <Route path="/health-records" element={<AccountPage tab="records" />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/404" element={<NotFound />} />
              <Route path="*" element={<Navigate to="/404" replace />} />
            </Routes>
          </Suspense>
        </motion.div>
      </AnimatePresence>
    </main>
    <Footer />
    <BottomNav />
    <LocationModal open={locationOpen} close={() => setLocationOpen(false)} />
    <AuthModal open={authOpen} close={() => setAuthOpen(false)} />
    <UploadModal open={uploadOpen} close={() => setUploadOpen(false)} />
    <Toast />
  </>;
}

function SearchDropdown({q, upload}) {
  const suggestions = [...products.slice(0,3).map(p => ['medicine', p.name]), ...labTests.slice(0,2).map(t => ['test', t.name]), ['condition','Diabetes care']];
  return <div className="search-menu">{suggestions.map(([type, text]) => <Link key={text} to={`/search?q=${encodeURIComponent(text)}`}><span>{type === 'test' ? <FlaskConical size={16}/> : type === 'condition' ? <Heart size={16}/> : <Pill size={16}/>}</span>{text}</Link>)}<button type="button" onClick={upload}><Upload size={16}/>Upload Prescription</button></div>;
}

function HomePage({openUpload}) {
  return <div>
    <HeroCarousel />
    <section className="hero-search section"><h1>India's Most Trusted Health Partner</h1><SearchBox /></section>
    <section className="quick-actions section">{[
      ['Buy Medicines', Pill, '/buy-medicines'], ['Book Lab Tests', FlaskConical, '/labs'], ['Consult Doctor', Stethoscope, '/consult'], ['Upload Prescription', Upload, null], ['Care Plan', ClipboardList, '/care-plan']
    ].map(([label, Icon, to]) => to ? <Link className="action-tile" key={label} to={to}><Icon/> {label}</Link> : <button className="action-tile" key={label} onClick={openUpload}><Icon/> {label}</button>)}</section>
    <ProductShelf title="Lightning Deals" icon={<Zap/>} products={products.slice(0,8)} deal countdown />
    <CategoryGrid title="Popular Categories" items={categories} />
    <ProductShelf title="New Arrivals" products={products.slice(0,9)} />
    <LabSection />
    <ProductShelf title="Gym Essentials" products={[products[3],products[5],products[1],products[14],products[8],products[10],products[11],products[12]]} />
    <CategoryStrip title="Pet Care" items={['Pet Supplements','Prescription Diet','Dog Food','Cat Food','Pet Treats','Pet Grooming']} />
    <ProductShelf title="Flash Deals" products={products.slice(8,16)} hot />
    <PillStrip title="Summer Essentials" items={['Bath & Body','Cleansers & Facewash','Rehydration Beverages','Sunscreen']} />
    <CategoryStrip title="Clean Environment Essentials" items={['Air Purifiers','Water Purifiers','Vacuum Cleaners','Water Softeners']} />
    <ProductShelf title="Rehydration Drinks" products={[products[17],products[18],products[16],products[7],products[19]]} />
    <AppBanner />
    <TrustBadges />
  </div>;
}

function HeroCarousel() {
  const slides = [
    ['Get 20% off on all medicines','blue','Save on genuine medicines delivered in 60 minutes.'],
    ['Book Lab Tests at Home','teal','Certified sample collection at your doorstep.'],
    ['Consult Top Doctors Online','purple','Video and chat consults available 24/7.'],
    ['Reliance Care Plan','red','Save up to 40% on healthcare all year.'],
    ['Summer Essentials','orange','Sunscreen, ORS, vitamins and more.']
  ];
  const [i, setI] = useState(0);
  return <section className="carousel section"><button onClick={()=>setI((i+4)%5)} aria-label="Previous banner"><ChevronLeft/></button><div className={`banner ${slides[i][1]}`}><div><p>Reliance Pharmacy</p><h2>{slides[i][0]}</h2><span>{slides[i][2]}</span><Link to="/offers" className="primary-link">Shop now</Link></div><img src={img(slides[i][0], 'FFFFFF', '0057A8')} alt={`${slides[i][0]} banner`} /></div><button onClick={()=>setI((i+1)%5)} aria-label="Next banner"><ChevronRight/></button><div className="dots">{slides.map((_, n)=><button key={n} className={n===i?'active':''} onClick={()=>setI(n)} aria-label={`Show banner ${n+1}`} />)}</div></section>;
}

function SearchBox() {
  const [q, setQ] = useState(''); const nav = useNavigate();
  return <form className="big-search" onSubmit={(e)=>{e.preventDefault(); nav(`/search?q=${encodeURIComponent(q)}`)}}><Search/><input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search medicines, health products, lab tests..." aria-label="Search medicines, health products, lab tests" /><button>Search</button></form>;
}

function ProductShelf({title, products: list, icon, countdown, hot}) {
  return <section className="section"><SectionHead title={title} icon={icon} right={countdown ? <Countdown /> : <Link to="/buy-medicines">See All →</Link>} /><div className="shelf">{list.map((p)=><ProductCard key={p.id} p={p} hot={hot}/>)}</div></section>;
}
function SectionHead({title, icon, right}) { return <div className="section-head"><h2>{icon}{title}</h2>{right}</div>; }
function Countdown() { return <span className="countdown">03:14:22</span>; }

function ProductCard({p, hot}) {
  const qty = useStore((s) => s.cart[p.id]?.qty || 0); const add = useStore((s)=>s.add); const dec = useStore((s)=>s.dec);
  return <motion.article className="product-card" whileHover={{y:-4}}>
    {p.bestseller && <span className="badge orange">Bestseller</span>}<span className="badge green">{p.discount}% off</span>
    <Link to={`/medicine/${slug(p.name)}`}><img loading="lazy" src={img(p.name)} alt={p.name} /></Link>
    <div className="rating"><Star size={14} fill="#ffb000"/> {p.rating}</div><Link className="product-name" to={`/medicine/${slug(p.name)}`}>{p.name}</Link><p>{p.variant}</p><p className="eta"><Check size={15}/> Get in {p.deliveryEta.replace(' mins',' minutes')}</p>
    <div className="price"><s>{money(p.mrp)}</s><b>{money(p.price)}</b><span>{hot ? 'Limited deal' : `${money(Math.max(1, Math.round(p.price*.9)))} on orders > ₹999`}</span></div>
    {qty ? <div className="stepper"><button onClick={()=>dec(p.id)}><Minus size={16}/></button><strong>{qty}</strong><button onClick={()=>add(p)}><Plus size={16}/></button></div> : <button className="add-btn" onClick={()=>add(p)}>+ ADD</button>}
  </motion.article>;
}
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');

function CategoryGrid({title, items}) { return <section className="section"><SectionHead title={title}/><div className="category-grid">{items.map((x,i)=><CategoryTile key={x} label={x} i={i}/>)}</div></section>; }
function CategoryStrip({title, items}) { return <section className="section"><SectionHead title={title}/><div className="category-strip">{items.map((x,i)=><CategoryTile key={x} label={x} i={i}/>)}</div></section>; }
function CategoryTile({label, i=0}) { const icons=[Pill,Activity,Microscope,Heart,ShieldCheck,Hospital]; const Icon=icons[i%icons.length]; return <Link className="category-tile" to="/health-products"><span><Icon size={28}/></span><b>{label}</b></Link>; }
function PillStrip({title, items}) { return <section className="section"><SectionHead title={title}/><div className="pill-strip">{items.map(x=><Link key={x} to="/health-products">{x}</Link>)}</div></section>; }

function LabSection() {
  const [tab, setTab] = useState('For Women');
  return <section className="section"><SectionHead title="Book Lab Tests — Safe, Accurate, At-Home Collection" right={<Link to="/labs">See All →</Link>} /><Tabs items={['For Women','For Men','X-Rays & Scans','By Organ','Special Tests']} value={tab} setValue={setTab}/><div className="shelf">{labTests.slice(0,6).map((t)=><LabTestCard key={t.id} t={t}/>)}</div></section>;
}
function Tabs({items,value,setValue}) { return <div className="tabs">{items.map((x)=><button key={x} className={x===value?'active':''} onClick={()=>setValue(x)}>{x}</button>)}</div>; }
function LabTestCard({t}) { const add = useStore((s)=>s.add); return <article className="lab-card"><h3>{t.name}</h3><p>Includes: {t.parameters} parameters</p><p>Sample: Blood · Fasting: {t.fasting ? 'Yes' : 'No'}</p><div className="price"><s>{money(t.mrp)}</s><b>{money(t.price)}</b><span>{t.discount}% off</span></div><p>Reports in {t.reportTime}</p><div className="two-actions"><button onClick={()=>add({id:1000+t.id,name:t.name,price:t.price,mrp:t.mrp,variant:'Lab test',rating:4.7,discount:t.discount,deliveryEta:'Home collection'})}>Add to Cart</button><Link to={`/labs/test/${t.id}`}>Know More</Link></div></article>; }

function BuyMedicines({openUpload}) { return <ProductListing title="Buy Medicines" breadcrumb="Home > Buy Medicines" openUpload={openUpload} medicine />; }
function ProductListing({title, breadcrumb, openUpload, medicine}) {
  const [cat, setCat] = useState('All'); const [sort, setSort] = useState('Relevance');
  const list = useMemo(()=>[...products].sort((a,b)=>sort.includes('Low')?a.price-b.price:sort.includes('High')?b.price-a.price:sort==='Discount'?b.discount-a.discount:b.rating-a.rating),[sort]);
  return <div className="page section"><p className="breadcrumb">{breadcrumb || `Home / ${title}`}</p><div className="page-title"><h1>{title}</h1>{medicine && <div className="sub-actions"><button onClick={openUpload}><Upload size={16}/>Order with Prescription</button><a href="tel:18001020202">Call to Order</a></div>}</div>{medicine && <HeroCarousel />}<div className="deal-tiles">{['Bestsellers','Min 40% Off','Under ₹199',"Today's Deals"].map(x=><button key={x}>{x}</button>)}</div><div className="listing"><aside className="filters"><h3>Categories</h3>{['All','Vitamins & Supplements','Homeopathic Medicine','Monitoring Devices','Sexual Wellness','Ayurvedic Wellness','Food & Nutrition','Fitness & Health','Skin Care','Baby Care','Cold, Cough & Fever','First Aid','Diabetes','Pain Relief','Respiratory Care'].map(x=><button className={x===cat?'active':''} onClick={()=>setCat(x)} key={x}>{x}</button>)}</aside><div className="results"><div className="sortbar"><span>{list.length} products</span><label>Sort by <select value={sort} onChange={(e)=>setSort(e.target.value)}><option>Relevance</option><option>Price: Low to High</option><option>Price: High to Low</option><option>Discount</option><option>Rating</option></select></label></div><div className="product-grid">{list.map(p=><ProductCard p={p} key={p.id}/>)}</div></div></div></div>;
}

function LabsPage() { const [tab,setTab]=useState('For Women'); return <div className="section page"><Hero title="Book Lab Tests — 1000+ tests available" text="At-home sample collection from certified phlebotomists." cta="Book Full Body Checkup" /><div className="sub-actions wide"><button><Upload/>Upload Prescription</button><a href="tel:18001020202">Call to Book</a><a href="https://wa.me/9118001020202">WhatsApp to Book</a><button>Book Full Body Checkup</button></div><SectionHead title="Popular Test Packages" /><Tabs items={['For Women','For Men','X-Rays & Scans','Lifestyle Checkups','Health Concerns','By Organ','Special Tests']} value={tab} setValue={setTab}/><div className="pill-strip">{(tab==='For Women'?['Adult Women','Senior Women','Fitness']:tab==='For Men'?['Adult Men','Senior Men','Fitness']:['X-ray','Ultrasound','CT Scan','MRI']).map(x=><button key={x}>{x}</button>)}</div><div className="lab-grid">{labTests.map(t=><LabTestCard key={t.id} t={t}/>)}</div><ProductShelf title="Popular Individual Tests" products={products.slice(0,6)} /><SectionHead title="Featured Packages" /><div className="lab-grid two">{labTests.slice(8).concat(labTests.slice(0,2)).map(t=><LabTestCard key={t.id} t={t}/>)}</div><HowItWorks /><TrustBadges labs /></div>; }
function LabDetail(){ const {pathname}=useLocation(); const id=Number(pathname.split('/').pop()); const t=labTests.find(x=>x.id===id)||labTests[0]; return <div className="section page detail"><LabTestCard t={t}/><InfoPanel title={t.name} lines={['Free home sample collection','Digital reports in '+t.reportTime,'Doctor follow-up available after reports']} /></div>; }

function ConsultPage(){ return <div className="section page"><Hero title="Consult Top Doctors Online — Available 24/7" text="₹0 for first consult for new Reliance Pharmacy members." cta="Consult Now" /><CategoryGrid title="Specialties" items={['General Physician','Dermatologist','Gynecologist','Pediatrician','Orthopedic','Psychiatrist','Cardiologist','Diabetologist','ENT','Gastroenterologist','Neurologist','Urologist']} /><div className="filter-row">{['Specialty','Language','Experience','Fee','Available Today'].map(x=><button key={x}>{x}</button>)}</div><div className="doctor-grid">{doctors.map(d=><DoctorCard key={d.id} d={d}/>)}</div><StepFlow title="How Consultation Works" steps={['Select Doctor','Book Slot','Video/Chat Call','Get Prescription']} /><PillStrip title="Consult by Symptom" items={['Fever','Cough','Headache','Skin Rash','Back Pain','Anxiety','Diabetes','BP','Weight Gain','Hair Loss','Acne','Fatigue']} /></div>; }
function DoctorCard({d}){ return <article className="doctor-card"><div className="avatar">{d.name.split(' ').slice(1).map(x=>x[0]).join('')}</div><h3>{d.name}</h3><p>{d.specialty}</p><p>{d.experience} years experience</p><p><Star size={14} fill="#ffb000"/> {d.rating} ({d.reviews} reviews)</p><b>Next available: {d.nextSlot}</b><strong>{money(d.fee)} consultation fee</strong><div className="two-actions"><button>Consult Now</button><button className="ghost">View Profile</button></div></article>; }

function MedicineDetail({openUpload}) { const p = products[1]; const [tab,setTab]=useState('Description'); const add=useStore(s=>s.add); return <div className="section page"><div className="medicine-detail"><div><img className="main-product" src={img(p.name)} alt={p.name}/><div className="thumbs">{[1,2,3].map(n=><img key={n} src={img(`${p.name} ${n}`)} alt={`${p.name} view ${n}`}/>)}</div><span className="trust-mini">100% Genuine</span></div><div><p className="breadcrumb">Home / Medicines / {p.name}</p><h1>{p.name}</h1><Link to="/buy-medicines">{p.brand}</Link><p><Star fill="#ffb000"/> {p.rating} · 1,240 reviews</p><div className="detail-price"><s>{money(p.mrp)}</s><b>{money(p.price)}</b><span>{p.discount}% off</span></div><div className="packs"><button>30 tabs</button><button className="active">60 tabs</button><button>90 tabs</button></div><label className="pincheck">Check delivery pincode<input placeholder="Enter pincode"/></label><p className="eta">📦 Get in 60 minutes</p><button className="primary" onClick={()=>add(p)}>ADD TO CART</button><button className="secondary">BUY NOW</button><button className="link-btn"><Heart/> Add to Wishlist</button><button className="link-btn" onClick={openUpload}><Upload/> Upload Prescription</button></div></div><Tabs items={['Description','Key Benefits','Directions for Use','Safety Information','FAQs']} value={tab} setValue={setTab}/><InfoPanel title={tab} lines={['Premium Reliance Pharmacy formulation with quality checked ingredients.','Use as directed by your physician or pharmacist.','Store in a cool, dry place away from direct sunlight.']} /><ProductShelf title="Similar Products" products={products.slice(2,8)} /><ProductShelf title="Customers Also Bought" products={products.slice(8,14)} /><Reviews /></div>; }
function Reviews(){ return <section className="reviews"><h2>Reviews</h2><div className="rating-big">4.4 ★</div>{['Excellent product and quick delivery.','Good value for monthly health routine.'].map((x,i)=><article key={x}><b>{i?'Amit K':'Neha S'}</b><span>5 ★ · May 2026</span><p>{x}</p></article>)}</section>; }

function CartPage(){ const cart=useStore(s=>s.cart); const remove=useStore(s=>s.remove); const dec=useStore(s=>s.dec); const add=useStore(s=>s.add); const items=Object.values(cart); const total=items.reduce((a,i)=>a+i.product.price*i.qty,0); if(!items.length) return <div className="section empty"><ShoppingCart size={72}/><h1>Your cart is empty</h1><Link className="primary-link" to="/buy-medicines">Explore Products</Link></div>; return <div className="section page cart-page"><div><h1>Cart</h1><div className="savings">🎉 You're saving ₹300 on this order!</div>{items.map(({product:p,qty})=><div className="cart-row" key={p.id}><img src={img(p.name)} alt={p.name}/><div><b>{p.name}</b><p>{p.variant}</p><button>Save for Later</button></div><div className="stepper"><button onClick={()=>dec(p.id)}><Minus/></button><strong>{qty}</strong><button onClick={()=>add(p)}><Plus/></button></div><b>{money(p.price*qty)}</b><button onClick={()=>remove(p.id)} aria-label={`Remove ${p.name}`}><Trash2/></button></div>)}<Link to="/buy-medicines">Continue Shopping</Link></div><OrderSummary total={total}/><ProductShelf title="Recommended Products" products={products.slice(0,6)} /></div>; }
function OrderSummary({total}){ return <aside className="order-summary"><h2>Order Summary</h2><p><span>Items</span><b>{money(total)}</b></p><p><span>Discount</span><b>-₹300</b></p><p><span>Delivery</span><b>₹0</b></p><hr/><p className="grand"><span>Total</span><b>{money(Math.max(0,total-300))}</b></p><Link className="primary-link block" to="/checkout">PROCEED TO CHECKOUT</Link></aside>; }

function CheckoutPage(){ const [step,setStep]=useState(1); return <div className="section page checkout"><div className="steps">{['Address','Prescription','Payment','Review & Pay'].map((x,i)=><button className={step===i+1?'active':''} onClick={()=>setStep(i+1)} key={x}>{i+1}. {x}</button>)}</div><div className="checkout-pane">{step===1&&<AddressStep/>}{step===2&&<PrescriptionStep/>}{step===3&&<PaymentStep/>}{step===4&&<SuccessStep/>}</div></div>; }
function AddressStep(){ return <form className="form-grid"><h2>Delivery Address</h2>{['Name','Phone','Pincode','Address Line 1','Address Line 2','City','State'].map(x=><label key={x}>{x}<input /></label>)}<label>Type<select><option>Home</option><option>Work</option><option>Other</option></select></label></form>; }
function PrescriptionStep(){ return <div><UploadBox/><label className="checkline"><input type="checkbox"/> I have a valid prescription</label></div>; }
function PaymentStep(){ return <div className="payment"><button>UPI</button><button>Credit/Debit Card</button><button>Net Banking</button><button>Cash on Delivery</button><button>Reliance Pay Wallet · ₹250 balance</button><label>UPI ID<input placeholder="name@upi"/></label></div>; }
function SuccessStep(){ return <div className="success"><Check size={64}/><h1>Order Placed Successfully!</h1><p>Order ID RP{Date.now().toString().slice(-6)}</p><p>Estimated delivery: 60 minutes</p><Link className="primary-link" to="/orders">Track Order</Link></div>; }

function LoginPage({openAuth}){ return <div className="section page empty"><User size={64}/><h1>Login to Reliance Pharmacy</h1><button className="primary" onClick={openAuth}>Login / Sign Up</button></div>; }
function AccountPage(){ return <div className="section page account"><aside>{['My Profile','My Orders','Lab Reports','Health Records','Addresses','Payment Methods','Wishlist','Notifications','Log Out'].map((x,i)=><button key={x}>{i===8?<LogOut/>:<User/>}{x}</button>)}</aside><div><h1>My Profile</h1><div className="form-grid">{['Name','Mobile','Email','DOB','Gender','Blood Group'].map(x=><label key={x}>{x}<input defaultValue={x==='Name'?'Reliance Member':''}/></label>)}<button className="primary">Save Changes</button></div><h2>My Orders</h2>{['Processing','Shipped','Delivered'].map((s,i)=><div className="order-line" key={s}>RP100{i+1} · May {20+i}, 2026 · 2 items <span>{s}</span><button>Track</button><button>Reorder</button></div>)}</div></div>; }
function SearchPage(){ const [sp]=useSearchParams(); const q=sp.get('q')||''; return <div className="section page"><h1>{q?`Showing 124 results for '${q}'`:'Search Reliance Pharmacy'}</h1>{q?<ProductListing title="Search Results" />:<SearchBox/>}</div>; }
function CarePlanPage(){ return <div className="section page"><Hero title="Reliance Care Plan — Your Annual Health Subscription" text="Unlimited Consultations + Lab Discounts + Medicine Cashback" /><div className="plans">{[['Basic','₹299/year','3 Doctor Consultations','10% Lab Discount','5% Medicine Cashback'],['Plus','₹699/year','10 Doctor Consultations','20% Lab Discount','10% Medicine Cashback','Priority Support'],['Premium','₹1499/year','Unlimited Consultations','35% Lab Discount','15% Medicine Cashback','Dedicated Health Manager','Free Annual Health Checkup']].map((p,i)=><article className="plan" key={p[0]}>{i===1&&<span className="badge orange">Most Popular</span>}<h2>{p[0]}</h2><b>{p[1]}</b>{p.slice(2).map(x=><p key={x}><Check/> {x}</p>)}<button>Choose Plan</button></article>)}</div><table><tbody>{['Doctor Consultations','Lab Discount','Medicine Cashback','Priority Support'].map(x=><tr key={x}><th>{x}</th><td>Basic</td><td>Plus</td><td>Premium</td></tr>)}</tbody></table></div>; }
function DiseasePage(){ const diseases=['Diabetes','Hypertension','Thyroid','Asthma','Arthritis','Anxiety & Depression','PCOS','Heart Disease','Migraine','Acne']; return <div className="section page"><h1>All Diseases</h1><div className="alpha">{'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(x=><button key={x}>{x}</button>)}</div><PillStrip title="Popular Diseases Quick Access" items={diseases}/><div className="lab-grid">{diseases.map(x=><article className="lab-card" key={x}><h3>{x}</h3><p>Learn symptoms, treatment options and recommended medicines.</p><Link to="/buy-medicines">View Medicines</Link><Link to="/labs">Book Test</Link></article>)}</div></div>; }
function OffersPage(){ return <div className="section page"><h1>Offers & Deals</h1><Tabs items={['All','Lightning Deals','Coupons','Brand Offers','Cashback','Lab Deals']} value="All" setValue={()=>{}}/><div className="lab-grid">{['RP20','LAB50','CARE10'].map(c=><article className="lab-card" key={c}><h3>{c}</h3><p>Save more on Reliance Pharmacy orders. Valid till 31 May 2026.</p><button>Copy</button><button>Apply</button></article>)}</div><ProductShelf title="Up to 50% off on Vitamins" products={products.slice(0,6)}/></div>; }
function AyurvedaPage(){ return <div className="section page"><Hero title="Ancient Wisdom, Modern Healing" text="Explore 5000+ Ayurvedic Products" /><CategoryGrid title="Ayurveda Categories" items={['Chyawanprash','Ashwagandha','Triphala','Shilajit','Brahmi','Neem','Tulsi','Giloy','Arjuna','Shatavari']} /><PillStrip title="Top Brands" items={['Dabur','Himalaya','Patanjali','Zandu','Baidyanath','Kerala Ayurveda']} /><div className="product-grid">{products.filter(p=>/ashwagandha|shilajit|neem/i.test(p.name)).concat(products.slice(0,5)).map(p=><ProductCard key={p.id} p={p}/>)}</div></div>; }
function CancerCarePage(){ return <div className="section page"><Hero title="We're With You, Every Step of the Way" text="Specialist oncology support, medicines, screening tests and counselling." cta="Connect with Cancer Specialist" /><CategoryGrid title="Cancer Care Services" items={['Cancer Screening Tests','Oncology Consultations','Cancer Medicines','Support & Counselling','Palliative Care']} /><div className="helpline"><h2>24×7 Cancer Care Helpline: 1800-102-0202</h2><button>Chat with a Specialist</button></div></div>; }
function NotFound(){ return <div className="section empty"><h1>Page not found</h1><Link className="primary-link" to="/">Go Home</Link></div>; }

function Hero({title,text,cta}){ return <section className="static-hero"><div><h1>{title}</h1><p>{text}</p>{cta&&<button>{cta}</button>}</div><img src={img(title,'FFFFFF','0057A8')} alt={title}/></section>; }
function HowItWorks(){ return <StepFlow title="How It Works" steps={['Book Test Online','Sample Collected at Home','Reports in 24 Hours Online']} />; }
function StepFlow({title,steps}){ return <section className="steps-flow"><h2>{title}</h2>{steps.map((s,i)=><div key={s}><span>{i+1}</span><b>{s}</b></div>)}</section>; }
function TrustBadges({labs}){ const b=labs?['NABL Accredited Labs','Certified Phlebotomists','10 Lakh+ Tests Done','Free Sample Collection']:['100% Genuine Medicines','Express 60-min Delivery','10,000+ Verified Doctors','Secure Payments']; const icons=[ShieldCheck,Package,Stethoscope,WalletCards]; return <section className="trust">{b.map((x,i)=>{ const Icon=icons[i%4]; return <div key={x}><Icon size={24}/><b>{x}</b></div>; })}</section>; }
function AppBanner(){ return <section className="app-banner section"><div><h2>Get More Features — Download the Reliance Pharmacy App</h2><p>Medicine Reminders · Monthly Subscriptions · Health Records · 24×7 Emergency Services</p><div><button>App Store</button><button>Google Play</button></div></div><Smartphone size={120}/></section>; }
function InfoPanel({title,lines}){ return <section className="info-panel"><h2>{title}</h2>{lines.map(x=><p key={x}>{x}</p>)}</section>; }

function Modal({open, close, children, title}) { if(!open) return null; return <div className="modal-backdrop" role="dialog" aria-modal="true"><div className="modal"><button className="modal-close" onClick={close} aria-label="Close"><X/></button><h2>{title}</h2>{children}</div></div>; }
function LocationModal({open, close}){ const setCity=useStore(s=>s.setCity); const cities=['Delhi','Mumbai','Bangalore','Hyderabad','Chennai','Kolkata','Pune','Ahmedabad']; return <Modal open={open} close={close} title="Select your delivery location"><div className="form-grid"><label>City<select onChange={(e)=>setCity(e.target.value)}>{cities.map(c=><option key={c}>{c}</option>)}</select></label><label>Pincode<input placeholder="400001"/></label><button><LocateFixed/>Auto-detect location</button></div><div className="city-grid">{cities.map(c=><button key={c} onClick={()=>{setCity(c); close();}}>{c}</button>)}</div></Modal>; }
function AuthModal({open, close}){ const [otp,setOtp]=useState(false); const [mobile,setMobile]=useState(''); const login=useStore(s=>s.login); return <Modal open={open} close={close} title="Login / Sign Up">{!otp?<div className="form-grid"><label>Mobile number<div className="phone"><span>+91</span><input value={mobile} onChange={(e)=>setMobile(e.target.value)} /></div></label><button onClick={()=>setOtp(true)}>Get OTP</button><button className="ghost">Login with Email</button></div>:<div className="form-grid"><label>4-digit OTP<input maxLength="4" /></label><p>Resend OTP in 30s</p><button onClick={()=>{login(mobile); close();}}>Verify OTP</button></div>}<small>By continuing you agree to Terms & Privacy Policy</small></Modal>; }
function UploadModal({open, close}){ return <Modal open={open} close={close} title="Upload Prescription"><UploadBox/><button className="primary">Submit for Processing</button><p>Our team will verify and process your order within 2 hours</p></Modal>; }
function UploadBox(){ return <div className="upload-box"><Camera size={40}/><b>Drag & drop prescription here</b><p>JPG, PNG, PDF · Max size 10MB</p><button>Upload from Gallery/Files</button><button>Take a Photo</button><div className="progress"><span/></div></div>; }
function Toast(){ const toast=useStore(s=>s.toast); const close=useStore(s=>s.closeToast); React.useEffect(()=>{ if(toast){ const t=setTimeout(close,3000); return()=>clearTimeout(t);}},[toast,close]); return toast?<div className={`toast ${toast.type}`}>{toast.text}</div>:null; }
function SkeletonPage(){ return <div className="section skeleton-page"><div/><div/><div/></div>; }
function Footer(){ return <footer><div><Logo/><p>India's Most Trusted Health Partner</p><button>App Store</button><button>Google Play</button></div>{[['Services','Buy Medicines','Book Lab Tests','Consult a Doctor','Care Plan','Cancer Care','Ayurveda'],['Company','About Us','Careers','Press','Corporate / Partnerships','Blog / Health Articles'],['Support','Contact Us','Need Help?','Return Policy','Privacy Policy','Terms & Conditions','Editorial Policy']].map(col=><div key={col[0]}><h3>{col[0]}</h3>{col.slice(1).map(x=><a key={x}>{x}</a>)}</div>)}<div className="footer-bottom">© 2025 Reliance Pharmacy. All rights reserved. FSSAI: 10018022002345 · CDSCO: RP/MH/2025/042 · Registered address: Reliance Pharmacy, Mumbai, India.</div></footer>; }
function BottomNav(){ return <nav className="bottom-nav"><NavLink to="/"><Home/>Home</NavLink><NavLink to="/buy-medicines"><Pill/>Medicines</NavLink><NavLink to="/labs"><FlaskConical/>Lab</NavLink><NavLink to="/consult"><Stethoscope/>Consult</NavLink><NavLink to="/account"><User/>Account</NavLink></nav>; }

createRoot(document.getElementById('root')).render(<App />);
