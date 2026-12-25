import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring, useTransform, useInView, useMotionValue, useReducedMotion } from 'framer-motion'
import {
  ArrowDown, ArrowUpRight, BadgeCheck, CalendarCheck, Code2, Download, Github,
  Linkedin, Mail, MapPin, MessageCircle, Play, Server, ShieldCheck, Smartphone,
  Sparkles, Stethoscope, Workflow, Youtube, Asterisk,
} from 'lucide-react'
import healthcareImg from './assets/screenshots/healthcare/patient-dashboard.png'
import clinicImg from './assets/khandelwal-dental-clinic.png'
import pizzaImg from './assets/pizzaworld.jpg'
import yardImg from './assets/thedeliciousyard.jpg'
import kitchenImg from './assets/theKitchen21.jpg'
import ankitPhoto from './assets/ankitPhoto.js'
import ankitAvatar from './assets/ankitAvatar.js'
import gkQuizStudioIcon from './assets/apps/gk-quiz-studio.png'

const APK = 'https://smartstudyplus2.duckdns.org/downloads/gk-quiz-studio-latest.apk'
const WA = 'https://wa.me/919352134907?text=Hi%20Ankit%2C%20I%20saw%20your%20portfolio.%20I%20want%20to%20discuss%20a%20project.'
const EMAIL = 'ankitdoi82@gmail.com'
const EASE = [0.16, 1, 0.3, 1]

const fade = { initial:{opacity:0,y:28}, whileInView:{opacity:1,y:0}, viewport:{once:true,margin:'-70px'}, transition:{duration:.7,ease:EASE} }
const stagger = { initial:{}, whileInView:{transition:{staggerChildren:.09}}, viewport:{once:true,margin:'-60px'} }
const item = { initial:{opacity:0,y:26}, whileInView:{opacity:1,y:0,transition:{duration:.65,ease:EASE}} }

function Words({ text, className='', delay=0 }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w,i)=>(
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
          <motion.span className="inline-block" initial={{y:'110%',rotate:4}} animate={{y:0,rotate:0}} transition={{duration:.85,delay:delay+i*.07,ease:EASE}}>{w}{'\u00A0'}</motion.span>
        </span>
      ))}
    </span>
  )
}

function Counter({ to, suffix='' }) {
  const ref = useRef(null); const inView = useInView(ref,{once:true,margin:'-40px'}); const [v,setV]=useState(0)
  useEffect(()=>{ if(!inView) return; let s; const t0=performance.now();
    const tick=(t)=>{ const p=Math.min(1,(t-t0)/1400); setV(Math.round(to*(1-Math.pow(1-p,3)))); if(p<1) s=requestAnimationFrame(tick) }
    s=requestAnimationFrame(tick); return ()=>cancelAnimationFrame(s) },[inView,to])
  return <span ref={ref}>{v}{suffix}</span>
}

function Magnetic({ children, href, className, target }) {
  const ref=useRef(null); const x=useMotionValue(0); const y=useMotionValue(0)
  const sx=useSpring(x,{stiffness:180,damping:16}); const sy=useSpring(y,{stiffness:180,damping:16})
  return <motion.a ref={ref} href={href} target={target} rel={target?'noreferrer':undefined} style={{x:sx,y:sy}} className={className}
    onMouseMove={(e)=>{const r=ref.current.getBoundingClientRect(); x.set((e.clientX-r.left-r.width/2)*.25); y.set((e.clientY-r.top-r.height/2)*.35)}}
    onMouseLeave={()=>{x.set(0);y.set(0)}} whileTap={{scale:.96}}>{children}</motion.a>
}

function Tilt({ children, className }) {
  const ref=useRef(null); const rx=useMotionValue(0); const ry=useMotionValue(0)
  const srx=useSpring(rx,{stiffness:160,damping:18}); const sry=useSpring(ry,{stiffness:160,damping:18})
  return <motion.div ref={ref} className={className} style={{rotateX:srx,rotateY:sry,transformPerspective:900}}
    onMouseMove={(e)=>{const r=ref.current.getBoundingClientRect(); ry.set(((e.clientX-r.left)/r.width-.5)*7); rx.set(-((e.clientY-r.top)/r.height-.5)*7)}}
    onMouseLeave={()=>{rx.set(0);ry.set(0)}}>{children}</motion.div>
}

function Marquee({ items, reverse=false, dark=false }) {
  const row=[...items,...items]
  return (
    <div className={`marquee-wrap overflow-hidden py-4 ${dark?'bg-violet-600 text-white -rotate-1 scale-[1.02]':'border-y border-white/5 text-slate-500'}`} aria-hidden>
      <div className={`flex w-max items-center gap-8 pr-8 ${reverse?'animate-marquee-rev':'animate-marquee'}`}>
        {row.map((t,i)=>(<span key={i} className="flex items-center gap-8 whitespace-nowrap font-display text-sm font-bold uppercase tracking-[0.18em]">{t}<Asterisk size={18} className={dark?'text-white/70':'text-violet-400'} /></span>))}
      </div>
    </div>
  )
}

function SectionHead({ eyebrow, title, sub }) {
  return (
    <motion.div {...fade} className="mb-12 max-w-3xl">
      <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.28em] text-violet-400">[ {eyebrow} ]</p>
      <h2 className="font-display text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl">{title}</h2>
      {sub && <p className="mt-5 text-base leading-relaxed text-slate-400">{sub}</p>}
    </motion.div>
  )
}

const proof=[[2,'','Products shipped','GK Quiz Studio + Smart HealthCare'],[4,'','Client websites live','Clinics & restaurants in Jaipur'],[45,'+','REST APIs built','In the healthcare platform alone'],[null,'Jaipur','Based in Rajasthan','Working with clients remotely']]
const clientWork=[
 {img:clinicImg,name:'Khandelwal Dental Clinic',type:'Clinic website · Appointment flow',url:'https://khandelwalclinic.netlify.app'},
 {img:yardImg,name:'The Delicious Yard',type:'Restaurant website · WhatsApp reservations',url:'https://thedeliciousyardjaipur.netlify.app/'},
 {img:pizzaImg,name:'Pizza World',type:'Restaurant website · Menu & table booking',url:'https://pizzaworldjaipur.netlify.app/'},
 {img:kitchenImg,name:'The Kitchen 21',type:'Restaurant website · Maps & WhatsApp booking',url:'https://thekitchen21.netlify.app/'},
]
const services=[
 {icon:Stethoscope,num:'01',title:'Clinic & hospital software',desc:'Appointment booking, patient records, online payments and notifications — so your front desk stops running on registers and phone calls.',points:['Online appointments','Patient records','Razorpay payments']},
 {icon:Server,num:'02',title:'Java backend & APIs',desc:'Spring Boot services that stay fast under load — secure authentication, clean architecture, databases tuned for real traffic.',points:['Spring Boot microservices','JWT & OTP security','PostgreSQL · Redis']},
 {icon:Smartphone,num:'03',title:'Business websites & apps',desc:'Fast, mobile-first websites and Android apps for local businesses, built to turn visitors into calls, bookings and orders.',points:['Mobile-first design','WhatsApp booking','SEO-ready pages']},
]
const experience=[
 {role:'Backend Developer Intern',org:'Navrasa IT Solutions',when:'Jul 2026 — Present',desc:'Sole backend developer on a live crypto copy-trading platform — real-time WebSocket systems, order execution and risk controls in production.'},
 {role:'Junior Software Developer',org:'SAG InfoTech',when:'Dec 2025 — Feb 2026',desc:'Built and shipped production features as part of a software development team.'},
 {role:'Independent product builder',org:'GK Quiz Studio · Smart HealthCare',when:'2026',desc:'Designed, built and launched two software products end to end — backend, app, payments and deployment.'},
]
const skills=['Java 17','Spring Boot','Microservices','REST APIs','PostgreSQL','MySQL','Redis','WebSockets','Docker','GitHub Actions','React','Angular','JWT Security','Razorpay']
const processSteps=[['01','Understand','We talk about your business problem first — not technology. What is costing you time or customers?'],['02','Plan','You get a clear scope, timeline and price before any code is written. No surprises later.'],['03','Build','Weekly progress you can see and test, not a black box that opens at the end.'],['04','Launch & support','Deployment, training for your team, and support after go-live.']]

export default function App(){
  const reduce=useReducedMotion()
  const [loading,setLoading]=useState(!reduce)
  const [time,setTime]=useState('')
  const {scrollYProgress}=useScroll()
  const progress=useSpring(scrollYProgress,{stiffness:120,damping:25})
  const heroRef=useRef(null)
  const {scrollYProgress:heroP}=useScroll({target:heroRef,offset:['start start','end start']})
  const photoY=useTransform(heroP,[0,1],[0,70]); const glowY=useTransform(heroP,[0,1],[0,140])
  const cx=useMotionValue(-100); const cy=useMotionValue(-100)
  const scx=useSpring(cx,{stiffness:260,damping:24}); const scy=useSpring(cy,{stiffness:260,damping:24})

  useEffect(()=>{ const t=setTimeout(()=>setLoading(false),reduce?0:1150); return ()=>clearTimeout(t) },[reduce])
  useEffect(()=>{ const f=()=>setTime(new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false,timeZone:'Asia/Kolkata'})); f(); const i=setInterval(f,1000); return ()=>clearInterval(i) },[])
  useEffect(()=>{ const m=(e)=>{cx.set(e.clientX);cy.set(e.clientY)}; window.addEventListener('mousemove',m); return ()=>window.removeEventListener('mousemove',m) },[cx,cy])

  return (
  <div className="grain min-h-screen bg-[#06070a] font-sans text-slate-200 antialiased">
    <AnimatePresence>{loading && (
      <motion.div exit={{y:'-100%'}} transition={{duration:.7,ease:EASE}} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#06070a]">
        <motion.img src={ankitAvatar} alt="" initial={{scale:.7,opacity:0}} animate={{scale:1,opacity:1}} transition={{duration:.5,ease:EASE}} className="h-20 w-20 rounded-full object-cover ring-2 ring-violet-500/60" />
        <div className="mt-6 overflow-hidden"><motion.p initial={{y:'110%'}} animate={{y:0}} transition={{duration:.6,delay:.15,ease:EASE}} className="font-display text-2xl font-extrabold text-white">Ankit Gurjar</motion.p></div>
        <motion.div className="mt-5 h-[3px] w-44 origin-left rounded bg-gradient-to-r from-violet-500 to-fuchsia-400" initial={{scaleX:0}} animate={{scaleX:1}} transition={{duration:.9,ease:'easeInOut'}} />
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.3em] text-slate-500">[ Java · Products · Jaipur ]</p>
      </motion.div>)}
    </AnimatePresence>

    <motion.div style={{scaleX:progress}} className="fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-gradient-to-r from-violet-500 via-fuchsia-400 to-indigo-400" />
    <motion.div style={{x:scx,y:scy}} className="cursor-dot pointer-events-none fixed left-0 top-0 z-[80] -ml-4 -mt-4 h-8 w-8 rounded-full border border-violet-400/50 mix-blend-difference" aria-hidden />

    <motion.header initial={{y:-70,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:.7,delay:reduce?0:1.05,ease:EASE}} className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#06070a]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="group flex items-center gap-3">
          <img src={ankitAvatar} alt="Ankit Gurjar" className="h-10 w-10 rounded-full object-cover ring-2 ring-violet-500/50 transition duration-300 group-hover:ring-violet-400 group-hover:scale-105" />
          <span className="font-display text-base font-bold text-white">Ankit Gurjar</span>
          <span className="hidden font-mono text-[11px] uppercase tracking-widest text-slate-500 lg:block">[ Jaipur IST {time} ]</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-400 md:flex" aria-label="Main">
          {[['Products','#products'],['Client work','#work'],['Services','#services'],['Experience','#experience']].map(([t,h])=>(<a key={h} className="link-line transition hover:text-white" href={h}>{t}</a>))}
        </nav>
        <Magnetic href={WA} target="_blank" className="btn-shine inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-violet-200"><MessageCircle size={16}/> Start a project</Magnetic>
      </div>
    </motion.header>

    <main id="home">
      <section ref={heroRef} className="relative overflow-hidden pb-16 pt-32 sm:pt-40">
        <motion.div style={{y:glowY}} aria-hidden className="pointer-events-none absolute -top-40 left-1/3 h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[130px] animate-blob" />
        <div aria-hidden className="pointer-events-none absolute right-[-120px] top-40 h-80 w-80 rounded-full bg-fuchsia-500/10 blur-[100px] animate-blob" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <motion.p initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:reduce?0:1.15,duration:.6,ease:EASE}} className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
              <span className="relative flex h-2 w-2"><span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70"/><span className="h-2 w-2 rounded-full bg-emerald-400"/></span>
              Available for projects &amp; full-time roles
            </motion.p>
            <h1 className="mt-6 font-display text-[2.65rem] font-extrabold leading-[1.02] text-white sm:text-6xl lg:text-[4.2rem]">
              <Words text="I build software" delay={reduce?0:1.2} /><br/>
              <Words text="businesses" delay={reduce?0:1.45} /> <span className="text-gradient"><Words text="actually" delay={reduce?0:1.6} /></span><br/>
              <Words text="run on." delay={reduce?0:1.8} />
            </h1>
            <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:reduce?0:2.05,duration:.7,ease:EASE}} className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
              I&apos;m <span className="font-semibold text-white">Ankit Gurjar</span>, a Java backend developer in Jaipur.
              I ship complete products — an AI video studio creators use daily, clinic software with
              appointments and payments, and websites for local businesses.
            </motion.p>
            <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:reduce?0:2.2,duration:.7,ease:EASE}} className="mt-8 flex flex-wrap gap-3">
              <Magnetic href="#products" className="btn-shine inline-flex items-center gap-2 rounded-full bg-violet-600 px-6 py-3 font-semibold text-white shadow-lg shadow-violet-600/30 transition hover:bg-violet-500">See my products <motion.span animate={{y:[0,4,0]}} transition={{repeat:Infinity,duration:1.6}}><ArrowDown size={17}/></motion.span></Magnetic>
              <Magnetic href={WA} target="_blank" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-emerald-400/60 hover:text-emerald-300"><MessageCircle size={17}/> WhatsApp me</Magnetic>
            </motion.div>
            <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:reduce?0:2.4,duration:.7}} className="mt-9 flex items-center gap-5 text-slate-500">
              {[['GitHub','https://github.com/ankitdoi-coder',Github],['LinkedIn','https://www.linkedin.com/in/ankit-kumar-gurjar/',Linkedin],['YouTube','https://www.youtube.com/@ProgrammerAnkit',Youtube]].map(([label,url,Icon])=>(
                <motion.a key={label} aria-label={label} whileHover={{y:-4,scale:1.12}} className="transition hover:text-white" href={url} target="_blank" rel="noreferrer"><Icon size={20}/></motion.a>))}
              <span className="inline-flex items-center gap-1.5 text-sm"><MapPin size={15}/> Jaipur, India</span>
            </motion.div>
          </div>

          <motion.div initial={{opacity:0,y:44,rotate:2}} animate={{opacity:1,y:0,rotate:0}} transition={{duration:.95,delay:reduce?0:1.35,ease:EASE}} className="relative mx-auto w-full max-w-[420px] pb-10">
            <motion.div style={{y:photoY}} className="relative">
              <div aria-hidden className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-violet-600/40 via-transparent to-fuchsia-500/30 blur-xl" />
              <Tilt className="relative overflow-hidden rounded-[1.8rem] border border-white/15 shadow-2xl shadow-black/70">
                <img src={ankitPhoto} alt="Ankit Gurjar, Java backend developer" className="aspect-[4/5] w-full object-cover object-[center_20%]" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-6 pt-16">
                  <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-violet-300">[ Java Backend Developer ]</p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-white">Ankit Kumar Gurjar</p>
                </div>
              </Tilt>
              <div className="animate-floaty absolute -right-3 top-6 flex h-24 w-24 items-center justify-center sm:-right-8" aria-hidden>
                <svg viewBox="0 0 100 100" className="animate-spin-slow absolute inset-0 h-full w-full fill-violet-300">
                  <defs><path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"/></defs>
                  <text fontSize="10.5" letterSpacing="2.5"><textPath href="#circ">OPEN TO WORK • JAVA • SPRING BOOT • </textPath></text>
                </svg>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-600 text-white shadow-lg shadow-violet-600/50"><Sparkles size={19}/></span>
              </div>
            </motion.div>
            <motion.div initial={{opacity:0,x:-30}} animate={{opacity:1,x:0}} transition={{delay:reduce?0:2.1,duration:.7,ease:EASE}} className="absolute bottom-0 left-0 flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#10151f]/95 p-4 shadow-2xl shadow-black/60 backdrop-blur sm:-left-10">
              <img src={gkQuizStudioIcon} alt="GK Quiz Studio" className="h-11 w-11 shrink-0 rounded-xl object-cover ring-1 ring-white/15" />
              <div><p className="font-display text-sm font-bold text-white">GK Quiz Studio</p><p className="text-xs text-slate-400">AI quiz videos · 2 free to start</p></div>
              <a href={APK} className="btn-shine ml-2 inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-violet-500"><Download size={14}/> App</a>
            </motion.div>
          </motion.div>
        </div>

        <div className="relative mx-auto mt-16 max-w-6xl px-5 sm:px-8">
          <motion.dl {...stagger} className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
            {proof.map(([num,suffix,label,sub])=>(
              <motion.div key={label} variants={item} whileHover={{backgroundColor:'#111827'}} className="bg-[#0a0d13] p-6 transition-colors">
                <dt className="sr-only">{label}</dt>
                <dd className="font-display text-3xl font-extrabold text-white">{num!==null?<Counter to={num} suffix={suffix}/>:suffix}</dd>
                <dd className="mt-1 text-sm font-semibold text-slate-200">{label}</dd>
                <dd className="mt-0.5 text-xs leading-relaxed text-slate-500">{sub}</dd>
              </motion.div>))}
          </motion.dl>
        </div>
      </section>

      <Marquee dark items={['Java Backend','Spring Boot','AI Products','Clinic Software','Business Websites','REST APIs']} />

      <section id="products" className="scroll-mt-24 py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHead eyebrow="Featured products" title="Not demos. Products people use." sub="Two complete software products, designed and built end to end — backend, interface, payments and deployment." />
          <motion.div {...stagger} className="grid gap-6 lg:grid-cols-2">
            <motion.article variants={item} whileHover={{y:-8}} transition={{duration:.35}} className="card-glow flex flex-col rounded-3xl border border-violet-400/20 bg-gradient-to-b from-violet-500/[0.09] to-[#0a0d13] p-7 sm:p-9">
              <div className="flex items-center justify-between">
                <motion.img whileHover={{rotate:-6,scale:1.08}} src={gkQuizStudioIcon} alt="GK Quiz Studio" className="h-12 w-12 rounded-2xl object-cover shadow-lg shadow-violet-600/40 ring-1 ring-white/15" />
                <span className="rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1 text-xs font-semibold text-violet-300">Android app · v1.1.0</span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">GK Quiz Studio</h3>
              <p className="mt-3 leading-relaxed text-slate-400">An AI studio for GK quiz creators. Type a topic and get a complete Hindi quiz video — questions, voice, design and autopilot upload — in minutes instead of hours of editing.</p>
              <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                {['AI question generation in Hindi & English','Automatic voiceover and video rendering','Autopilot posting to YouTube & Instagram','Credit-based plans starting at ₹49'].map(p=>(
                  <li key={p} className="flex gap-2.5"><BadgeCheck size={17} className="mt-0.5 shrink-0 text-violet-400"/>{p}</li>))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-3 pt-8">
                <Magnetic href={APK} className="btn-shine inline-flex items-center gap-2 rounded-full bg-violet-600 px-5 py-2.5 font-semibold text-white transition hover:bg-violet-500"><Download size={16}/> Download — 2 videos free</Magnetic>
                <Magnetic href="https://youtube.com/shorts/v1k-Kd52BmY" target="_blank" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 font-semibold text-white transition hover:border-white/40"><Play size={16}/> Watch setup</Magnetic>
              </div>
            </motion.article>

            <motion.article variants={item} whileHover={{y:-8}} transition={{duration:.35}} className="card-glow group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0a0d13]">
              <div className="overflow-hidden"><img src={healthcareImg} alt="Smart HealthCare appointment and records dashboard" className="aspect-[16/8] w-full object-cover object-top transition duration-700 group-hover:scale-[1.05]" loading="lazy"/></div>
              <div className="flex flex-1 flex-col p-7 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">Smart HealthCare</h3>
                  <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">For clinics</span>
                </div>
                <p className="mt-3 leading-relaxed text-slate-400">Appointment and patient-record system for clinics and small hospitals — replacing the register-and-phone routine with online booking, secure records and online payments.</p>
                <ul className="mt-6 grid grid-cols-1 gap-2.5 text-sm text-slate-300 sm:grid-cols-2">
                  {['Online appointment booking','Digital patient records','Razorpay online payments','OTP + JWT secure login','Real-time notifications','45+ REST APIs (Spring Boot)'].map(p=>(
                    <li key={p} className="flex gap-2.5"><BadgeCheck size={17} className="mt-0.5 shrink-0 text-emerald-400"/>{p}</li>))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  <Magnetic href={WA} target="_blank" className="btn-shine inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-semibold text-slate-950 transition hover:bg-emerald-200"><CalendarCheck size={16}/> Book a demo</Magnetic>
                  <Magnetic href="https://youtube.com/playlist?list=PLmiLUrj3djKIWV-G-5VEgdpI8kFtuCUl1" target="_blank" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 font-semibold text-white transition hover:border-white/40"><Play size={16}/> Video walkthrough</Magnetic>
                </div>
              </div>
            </motion.article>
          </motion.div>
        </div>
      </section>

      <section id="work" className="scroll-mt-24 border-y border-white/5 bg-[#090c11] py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHead eyebrow="Selected work" title="Live websites, turn the page." sub="Clinics and restaurants in Jaipur running on websites I designed and delivered. Click any one — they are live." />
          <motion.div {...stagger} className="grid gap-6 sm:grid-cols-2">
            {clientWork.map(({img,name,type,url},idx)=>(
              <motion.a key={name} variants={item} whileHover={{y:-8}} href={url} target="_blank" rel="noreferrer" className="card-glow group overflow-hidden rounded-3xl border border-white/10 bg-[#0a0d13]">
                <div className="relative overflow-hidden">
                  <img src={img} alt={`${name} website`} loading="lazy" className="aspect-[16/9] w-full object-cover object-top transition duration-700 group-hover:scale-[1.06]"/>
                  <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur">[ 0{idx+1} / 04 ]</span>
                </div>
                <div className="flex items-center justify-between p-6">
                  <div><h3 className="font-display text-lg font-bold text-white">{name}</h3><p className="mt-1 text-sm text-slate-500">{type}</p></div>
                  <motion.span whileHover={{rotate:45}} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-slate-300 transition group-hover:border-violet-400 group-hover:bg-violet-600 group-hover:text-white"><ArrowUpRight size={18}/></motion.span>
                </div>
              </motion.a>))}
          </motion.div>
        </div>
      </section>

      <section id="services" className="scroll-mt-24 py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHead eyebrow="What I do · 03 services" title="Built to convert." sub="One developer, full ownership — you talk to the person who writes the code. Scroll through what each service covers." />
          <div className="space-y-6">
            {services.map(({icon:Icon,num,title,desc,points},idx)=>(
              <motion.article key={title} {...fade} whileHover={{scale:1.008}} className="card-glow sticky overflow-hidden rounded-3xl border border-white/10 bg-[#0b0e15] p-7 shadow-2xl shadow-black/50 sm:p-10" style={{top:`${92+idx*14}px`}}>
                <div className="grid items-start gap-8 md:grid-cols-[auto_1fr_auto]">
                  <span className="font-display text-6xl font-extrabold text-white/[0.07] sm:text-7xl">{num}</span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-violet-400">[ {num} / 03 ] Service</p>
                    <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">{title}</h3>
                    <p className="mt-3 max-w-xl leading-relaxed text-slate-400">{desc}</p>
                    <ul className="mt-5 flex flex-wrap gap-2.5">
                      {points.map(p=>(<li key={p} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm font-medium text-slate-200"><BadgeCheck size={15} className="text-violet-400"/>{p}</li>))}
                    </ul>
                  </div>
                  <motion.span whileHover={{rotate:-8,scale:1.1}} className="hidden h-16 w-16 items-center justify-center rounded-3xl bg-violet-600/15 text-violet-300 md:flex"><Icon size={30}/></motion.span>
                </div>
              </motion.article>))}
          </div>
        </div>
      </section>

      <Marquee reverse items={skills} />

      <section id="experience" className="scroll-mt-24 py-24">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHead eyebrow="Experience" title="Production experience, not just tutorials" />
            <div>
              {experience.map(({role,org,when,desc})=>(
                <motion.div key={role} {...fade} className="group relative border-l border-white/10 pb-10 pl-8 last:pb-0">
                  <motion.span whileHover={{scale:1.6}} className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-violet-500 shadow-[0_0_16px_rgba(139,92,246,.9)]"/>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-violet-400">{when}</p>
                  <h3 className="mt-2 font-display text-lg font-bold text-white transition group-hover:text-violet-200">{role} <span className="font-medium text-slate-500">· {org}</span></h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-400">{desc}</p>
                </motion.div>))}
            </div>
          </div>
          <div>
            <SectionHead eyebrow="About" title="The person behind the code" />
            <motion.div {...fade} className="card-glow overflow-hidden rounded-3xl border border-white/10 bg-[#0a0d13]">
              <div className="relative overflow-hidden">
                <motion.img src={ankitPhoto} alt="Ankit Kumar Gurjar" loading="lazy" whileHover={{scale:1.04}} transition={{duration:.7,ease:EASE}} className="aspect-[4/5] w-full object-cover object-[center_20%]"/>
                <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-widest text-white backdrop-blur">[ Jaipur, Rajasthan ]</span>
              </div>
              <div className="p-7">
                <p className="font-display text-lg font-bold text-white">Ankit Kumar Gurjar</p>
                <p className="text-sm text-slate-500">B.Tech CSE · Dr. K.N. Modi University, 2026</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-400">I care about software that survives real users — secure logins, payments that reconcile, and systems that stay up when it matters. Based in Jaipur, working with clients anywhere.</p>
                <motion.div {...stagger} className="mt-6 flex flex-wrap gap-2">
                  {skills.map(s=>(<motion.span key={s} variants={item} whileHover={{y:-3,borderColor:'rgba(167,139,250,.6)',color:'#fff'}} className="cursor-default rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[13px] font-medium text-slate-300">{s}</motion.span>))}
                </motion.div>
                <div className="mt-6 flex flex-wrap gap-5 border-t border-white/5 pt-6 text-sm font-semibold">
                  <a className="link-line inline-flex items-center gap-1.5 text-violet-300 hover:text-violet-200" href="https://github.com/ankitdoi-coder" target="_blank" rel="noreferrer"><Code2 size={16}/> GitHub</a>
                  <a className="link-line inline-flex items-center gap-1.5 text-violet-300 hover:text-violet-200" href="/resume.pdf" target="_blank" rel="noreferrer"><ShieldCheck size={16}/> Resume</a>
                  <a className="link-line inline-flex items-center gap-1.5 text-violet-300 hover:text-violet-200" href="https://www.linkedin.com/in/ankit-kumar-gurjar/" target="_blank" rel="noreferrer"><Workflow size={16}/> LinkedIn</a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/5 bg-[#090c11] py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHead eyebrow="How I work" title="A process with no surprises" />
          <motion.div {...stagger} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map(([num,title,desc])=>(
              <motion.div key={num} variants={item} whileHover={{y:-8,borderColor:'rgba(167,139,250,.4)'}} className="card-glow rounded-3xl border border-white/10 bg-[#0a0d13] p-7">
                <p className="font-display text-4xl font-extrabold text-white/[0.08]">{num}</p>
                <h3 className="mt-3 font-display text-lg font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{desc}</p>
              </motion.div>))}
          </motion.div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div {...fade} className="relative overflow-hidden rounded-[2rem] border border-violet-400/20 bg-gradient-to-b from-violet-600/[0.16] to-[#0a0d13] px-7 py-16 text-center sm:px-12">
            <div aria-hidden className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[560px] -translate-x-1/2 rounded-full bg-violet-500/25 blur-[100px] animate-blob"/>
            <img src={ankitAvatar} alt="Ankit Gurjar" className="relative mx-auto h-20 w-20 rounded-full object-cover ring-2 ring-violet-400/60" loading="lazy"/>
            <p className="relative mt-6 font-mono text-xs font-semibold uppercase tracking-[0.28em] text-violet-300">[ Have a project in mind? ]</p>
            <h2 className="relative mx-auto mt-4 max-w-2xl font-display text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl">Let&apos;s build something your customers will <span className="text-gradient">love.</span></h2>
            <p className="relative mx-auto mt-5 max-w-xl leading-relaxed text-slate-400">Clinic software, a business website, or a backend that needs to scale — message me and I will reply with honest next steps, not a sales script.</p>
            <div className="relative mt-9 flex flex-wrap justify-center gap-3">
              <Magnetic href={WA} target="_blank" className="btn-shine inline-flex items-center gap-2 rounded-full bg-emerald-500 px-7 py-3.5 font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-400"><MessageCircle size={18}/> Chat on WhatsApp</Magnetic>
              <Magnetic href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-semibold text-white transition hover:border-white/50"><Mail size={18}/> {EMAIL}</Magnetic>
            </div>
            <p className="relative mt-7 text-sm text-slate-500">Jaipur, Rajasthan · Replies within a day</p>
          </motion.div>
        </div>
      </section>
    </main>

    <footer className="overflow-hidden border-t border-white/5 pt-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 text-sm text-slate-500 sm:px-8 md:flex-row">
        <p className="flex items-center gap-3"><img src={ankitAvatar} alt="" className="h-8 w-8 rounded-full object-cover"/> © {new Date().getFullYear()} Ankit Gurjar · Java Backend Developer, Jaipur</p>
        <nav className="flex gap-7" aria-label="Footer">
          {[['Products','#products'],['Client work','#work'],['Services','#services']].map(([t,h])=>(<a key={h} className="link-line transition hover:text-white" href={h}>{t}</a>))}
          <a className="link-line transition hover:text-white" href={`mailto:${EMAIL}`}>Email</a>
        </nav>
      </div>
      <motion.p initial={{y:60,opacity:0}} whileInView={{y:0,opacity:1}} viewport={{once:true}} transition={{duration:.9,ease:EASE}} aria-hidden className="mt-10 select-none whitespace-nowrap text-center font-display text-[13vw] font-extrabold leading-[0.8] text-white/[0.045]">ANKIT GURJAR</motion.p>
    </footer>

    <motion.a href={WA} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" initial={{scale:0}} animate={{scale:1}} transition={{delay:reduce?0:2.5,type:'spring',stiffness:200,damping:15}} whileHover={{scale:1.1,rotate:6}} whileTap={{scale:.92}}
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-2xl shadow-emerald-500/40">
      <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/40" aria-hidden/><MessageCircle size={26} className="relative"/>
    </motion.a>
  </div>
  )
}
