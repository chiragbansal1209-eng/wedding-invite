import React, {useEffect,useState} from "react";
import {AnimatePresence,motion,useScroll,useTransform} from "framer-motion";
import {Volume2,VolumeX,MapPin,CalendarDays,Heart,Sparkles,ArrowDown,Clock3} from "lucide-react";

const wedding={
 groom:"Chirag",bride:"Ayushi",dateLabel:"27 January 2027",dateShort:"27 · 01 · 2027",
 dateISO:"2027-01-27T19:00:00+05:30",
 venue:"Opp. State Bank of India, Jhinjhana, Shamli",
 mapUrl:"https://www.google.com/maps/search/?api=1&query=Opp+State+Bank+of+India+Jhinjhana+Shamli",
 events:[
  {name:"Haldi",time:"Time to be announced",note:"Sunshine, smiles and a little haldi."},
  {name:"Mehendi",time:"Time to be announced",note:"A little art, a lot of love."},
  {name:"Sangeet",time:"Time to be announced",note:"Music, dance and unforgettable memories."},
  {name:"Wedding",time:"Time to be announced",note:"The beginning of our forever."}
 ]
};
const reveal={hidden:{opacity:0,y:30},visible:{opacity:1,y:0,transition:{duration:.8,ease:[.22,1,.36,1]}}};

function Petals(){return <div className="petals">{Array.from({length:22},(_,i)=><motion.i key={i} style={{left:`${i*4.8}%`}} animate={{y:["-10vh","110vh"],x:[0,i%2?25:-25],rotate:[0,300],opacity:[0,.8,0]}} transition={{duration:13+i%7,delay:i*.55,repeat:Infinity,ease:"linear"}}/>)}</div>}
function Countdown(){const calc=()=>{let d=Math.max(0,new Date(wedding.dateISO)-Date.now());return {days:Math.floor(d/86400000),hours:Math.floor(d/3600000%24),minutes:Math.floor(d/60000%60),seconds:Math.floor(d/1000%60)}};const[t,setT]=useState(calc);useEffect(()=>{let x=setInterval(()=>setT(calc()),1000);return()=>clearInterval(x)},[]);return <div className="countdown">{Object.entries(t).map(([k,v])=><div key={k}><b>{String(v).padStart(2,"0")}</b><small>{k}</small></div>)}</div>}
function Envelope({onOpen}){return <motion.div className="envelope-wrap" initial={{opacity:0,y:35}} animate={{opacity:1,y:0}} transition={{duration:1}}>
 <div className="envelope"><div className="paper"><small>THE WEDDING OF</small><b>C <i>&</i> A</b><small>27 · 01 · 2027</small></div><div className="env-back"/><div className="env-left"/><div className="env-right"/><div className="env-bottom"/><div className="env-flap"/>
 <motion.button className="seal" onClick={onOpen} whileHover={{scale:1.08}} whileTap={{scale:.9}} aria-label="Open invitation">C<span>&</span>A<i/></motion.button></div>
 <motion.p className="tap" animate={{opacity:[.5,1,.5]}} transition={{duration:2,repeat:Infinity}}><Sparkles size={13}/> TOUCH THE SEAL TO OPEN <Sparkles size={13}/></motion.p></motion.div>}
function Mandap(){return <div className="mandap"><div className="halo"/><div className="roof">✦　✦　✦</div><div className="pillars"><i/><i/><i/><i/></div><div className="platform"/><div className="couple"><i/><i/></div><span className="flower one">✿</span><span className="flower two">✿</span></div>}
export default function App(){
 const[opened,setOpened]=useState(false),[sound,setSound]=useState(false),[copied,setCopied]=useState(false);
 const{scrollYProgress}=useScroll();const bar=useTransform(scrollYProgress,[0,1],["0%","100%"]);
 const copy=async()=>{try{await navigator.clipboard.writeText(`${wedding.groom} & ${wedding.bride} — ${wedding.dateLabel}`);setCopied(true);setTimeout(()=>setCopied(false),1600)}catch{}};
 return <main className="site">
  <motion.div className="progress" style={{scaleX:bar}}/><Petals/>
  <header><a className="logo" href="#top">C <i>&</i> A</a><span>A CELEBRATION OF LOVE</span><button onClick={()=>setSound(!sound)}>{sound?<Volume2 size={16}/>:<VolumeX size={16}/>} {sound?"Sound on":"Sound off"}</button></header>
  <section className="hero" id="top">
   <div className="glow"/>
   <p className="eyebrow">YOU ARE CORDIALLY INVITED</p><p className="ganesh">ॐ श्री गणेशाय नमः</p>
   <h1>A beautiful beginning<br/><em>to forever</em></h1><p className="subtitle">Two families. Two hearts. One celebration.</p>
   <AnimatePresence mode="wait">{!opened?<motion.div key="envelope" exit={{opacity:0,y:-60,scale:.8}} transition={{duration:.7}}><Envelope onOpen={()=>setOpened(true)}/></motion.div>:
    <motion.div key="reveal" className="reveal-stage" initial={{opacity:0}} animate={{opacity:1}}>
     <motion.div className="curtain left" initial={{x:0}} animate={{x:"-110%"}} transition={{duration:1.5,ease:[.7,0,.2,1]}}/>
     <motion.div className="curtain right" initial={{x:0}} animate={{x:"110%"}} transition={{duration:1.5,ease:[.7,0,.2,1]}}/>
     <motion.div className="invite" initial={{opacity:0,y:55,scale:.88}} animate={{opacity:1,y:0,scale:1}} transition={{delay:.65,duration:1}}>
      <div className="invite-inner"><span className="om">ॐ</span><small>THE WEDDING CELEBRATION OF</small><h2>{wedding.groom}<i>&</i>{wedding.bride}</h2><div className="rule">— ✦ —</div><p>With the blessings of our families,<br/>we invite you to share in our joy<br/>as we begin our forever.</p><b>{wedding.dateLabel}</b><button onClick={()=>document.getElementById("story").scrollIntoView({behavior:"smooth"})}>DISCOVER THE CELEBRATION <ArrowDown size={13}/></button></div>
     </motion.div>
    </motion.div>}
   </AnimatePresence>
   {!opened&&<div className="bottom-note">A LITTLE MOMENT MADE JUST FOR YOU　✦</div>}
  </section>
  <AnimatePresence>{opened&&<motion.div className="content" id="story" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1,duration:1}}>
   <section className="story section"><motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true}}><p className="eyebrow dark">THE STORY CONTINUES</p><h2>A moment of magic.<br/><em>A lifetime of love.</em></h2><p className="body">Some journeys are written in the stars. Ours brought two hearts together, and now we would love for you to be part of the day our forever begins.</p><div className="ornament">✦　❧　✦</div></motion.div><Mandap/></section>
   <section className="date section"><p className="eyebrow">THE BIG DAY IS APPROACHING</p><h2>Save the <em>date</em></h2><p className="date-line"><CalendarDays size={17}/>{wedding.dateLabel}</p><Countdown/><button className="copy" onClick={copy}>{copied?"COPIED ✓":"COPY WEDDING DETAILS"}</button></section>
   <section className="events section"><motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true}}><p className="eyebrow dark">MOMENTS TO CHERISH</p><h2>The wedding <em>festivities</em></h2></motion.div><div className="timeline">{wedding.events.map((e,i)=><motion.article className={`event e${i}`} key={e.name} variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true}}><span className="dot">✦</span><small>0{i+1} / CELEBRATION</small><div className="symbol">{["❋","❀","♫","♡"][i]}</div><h3>{e.name}</h3><p className="time"><Clock3 size={13}/>{e.time}</p><p>{e.note}</p></motion.article>)}</div><p className="edit-note">Function timings will be updated soon.</p></section>
   <section className="venue section"><p className="eyebrow dark">WE SAVED YOU A PLACE</p><h2>Come celebrate <em>with us</em></h2><div className="venue-card"><MapPin size={26}/><small>THE WEDDING VENUE</small><h3>Shamli, Uttar Pradesh</h3><p>{wedding.venue}</p><a href={wedding.mapUrl} target="_blank" rel="noreferrer">GET DIRECTIONS ↗</a></div></section>
   <footer className="footer section"><Heart size={22}/><p className="eyebrow">WITH LOVE, ALWAYS</p><h2>{wedding.groom} <i>&</i> {wedding.bride}</h2><p>Your blessings and presence are the greatest gifts.</p><div className="footer-logo">C <i>&</i> A</div><small>{wedding.dateShort} · FOREVER BEGINS</small></footer>
  </motion.div>}</AnimatePresence>
 </main>
}