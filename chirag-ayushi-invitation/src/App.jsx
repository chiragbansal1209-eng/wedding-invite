import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX, MapPin, CalendarDays, Clock3, Heart, Music2, Sparkles, ArrowDown } from "lucide-react";

/*
  EDIT YOUR INVITATION DETAILS HERE.
  Update venue, function timings and map link before sharing the website.
*/
const wedding = {
  groom: "Chirag",
  bride: "Ayushi",
  dateLabel: "27 January 2027",
  dateISO: "2027-01-27T19:00:00+05:30",
  venue: "Opp. State Bank of India, Jhinjhana, Shamli",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Opp+State+Bank+of+India+Jhinjhana+Shamli",
  hostLine: "With the blessings of our families",
  events: [
    { name: "Haldi", day: "27 January", time: "Time to be announced", note: "A little sunshine, laughter and haldi." },
    { name: "Mehendi", day: "27 January", time: "Time to be announced", note: "Beautiful patterns and happy moments." },
    { name: "Sangeet", day: "27 January", time: "Time to be announced", note: "An evening of music, dance and celebration." },
    { name: "Wedding Ceremony", day: "27 January", time: "Time to be announced", note: "Join us as we begin our forever." }
  ]
};

function Countdown() {
  const getTime = () => {
    const diff = Math.max(0, new Date(wedding.dateISO).getTime() - Date.now());
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff / 3600000) % 24),
      minutes: Math.floor((diff / 60000) % 60),
      seconds: Math.floor((diff / 1000) % 60)
    };
  };
  const [time, setTime] = useState(getTime);
  useEffect(() => {
    const timer = setInterval(() => setTime(getTime()), 1000);
    return () => clearInterval(timer);
  }, []);
  return <div className="countdown">
    {Object.entries(time).map(([unit, value]) => <div className="count-unit" key={unit}>
      <strong>{String(value).padStart(2, "0")}</strong><span>{unit}</span>
    </div>)}
  </div>;
}

function Envelope({ onOpen }) {
  return <motion.div className="envelope-scene" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
    <div className="envelope-shadow" />
    <div className="envelope">
      <div className="letter-peek">
        <div className="letter-inner">
          <span className="tiny-kicker">THE WEDDING OF</span>
          <span className="letter-names">C <i>&</i> A</span>
          <span className="letter-date">27 · 01 · 2027</span>
        </div>
      </div>
      <div className="envelope-back" />
      <div className="envelope-front-left" />
      <div className="envelope-front-right" />
      <div className="envelope-front-bottom" />
      <motion.div className="envelope-flap" initial={false} />
      <motion.button className="wax-seal" onClick={onOpen} aria-label="Open wedding invitation">
        <span className="seal-monogram">C<span>&</span>A</span>
        <span className="seal-ring" />
      </motion.button>
    </div>
    <motion.p className="tap-hint" animate={{ opacity: [0.55, 1, 0.55] }} transition={{ repeat: Infinity, duration: 2 }}>
      <Sparkles size={13} /> TAP THE SEAL TO OPEN <Sparkles size={13} />
    </motion.p>
  </motion.div>;
}

function App() {
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const openInvite = () => {
    setOpened(true);
    window.setTimeout(() => setShowDetails(true), 1250);
  };

  return <main className="site-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="#top" aria-label="Chirag and Ayushi home"><span>C</span><i>&</i><span>A</span></a>
      <div className="topbar-right"><span className="topbar-label">A CELEBRATION OF LOVE</span>
        <button className="sound-toggle" onClick={() => setMusicOn(v => !v)} aria-label="Toggle music">
          {musicOn ? <Volume2 size={17}/> : <VolumeX size={17}/>}<span>{musicOn ? "Sound on" : "Sound off"}</span>
        </button>
      </div>
    </header>

    <section className={`hero ${opened ? "is-open" : ""}`} id="top">
      <div className="hero-ornament ornament-left">✦</div><div className="hero-ornament ornament-right">✦</div>
      <div className="hero-copy">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>A ROYAL INVITATION</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}>
          Two hearts.<br/><em>One forever.</em>
        </motion.h1>
        <motion.p className="hero-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .4 }}>
          {wedding.hostLine}
        </motion.p>
      </div>

      <AnimatePresence mode="wait">
        {!opened ? <motion.div key="envelope" exit={{ opacity: 0, scale: .94, y: -20 }} transition={{ duration: .6 }}>
          <Envelope onOpen={openInvite}/>
        </motion.div> : <motion.div key="opened-card" className="revealed-card-wrap"
          initial={{ opacity: 0, y: 80, scale: .86, rotateX: 18 }} animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}>
          <div className="invitation-card">
            <div className="card-border"><div className="card-content">
              <span className="card-ganesh">ॐ</span>
              <span className="card-kicker">WITH JOY IN OUR HEARTS</span>
              <p className="card-intro">Together with our families,</p>
              <h2>{wedding.groom}<span>&</span>{wedding.bride}</h2>
              <div className="card-divider"><i/>✦<i/></div>
              <p className="card-message">invite you to join us as we celebrate the beginning of our beautiful forever.</p>
              <p className="card-date">{wedding.dateLabel}</p>
              <span className="card-bottom">YOUR PRESENCE WILL MAKE OUR DAY COMPLETE</span>
            </div></div>
          </div>
        </motion.div>}
      </AnimatePresence>

      <div className="hero-footer"><span>MADE WITH LOVE</span><Heart size={12} fill="currentColor"/><span>CHIRAG & AYUSHI</span></div>
    </section>

    <AnimatePresence>
      {showDetails && <motion.div className="details" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .8 }}>
        <section className="story section-pad">
          <p className="eyebrow">THE BEGINNING OF FOREVER</p>
          <h2 className="section-title">A day to remember,<br/><em>a lifetime together.</em></h2>
          <p className="body-copy">Some moments become memories, and some memories become a lifetime. We would be delighted to have you with us as we take this beautiful step together.</p>
          <div className="flourish">✦　❧　✦</div>
        </section>

        <section className="date-section section-pad">
          <p className="eyebrow">SAVE THE DATE</p><h2 className="section-title">The countdown <em>begins</em></h2>
          <p className="date-display"><CalendarDays size={17}/>{wedding.dateLabel}</p>
          <Countdown/>
        </section>

        <section className="events-section section-pad">
          <p className="eyebrow">CELEBRATE WITH US</p><h2 className="section-title">Wedding <em>festivities</em></h2>
          <div className="event-grid">
            {wedding.events.map((event, index) => <motion.article className="event-card" key={event.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .1 }}>
              <span className="event-number">0{index + 1}</span><div className="event-icon">{index === 3 ? "♡" : "✧"}</div>
              <h3>{event.name}</h3><p className="event-day">{event.day} · {event.time}</p><p className="event-note">{event.note}</p>
            </motion.article>)}
          </div>
          <p className="edit-note">Function timings will be updated soon.</p>
        </section>

        <section className="venue-section section-pad">
          <p className="eyebrow">WHERE WE MEET</p><h2 className="section-title">Find your <em>way to us</em></h2>
          <div className="venue-card">
            <div className="venue-mark"><MapPin size={25}/></div><h3>The Wedding Venue</h3>
            <p>{wedding.venue}</p>
            <a className="map-link" href={wedding.mapUrl} target="_blank" rel="noreferrer">OPEN IN GOOGLE MAPS <span>↗</span></a>
          </div>
        </section>

        <footer className="footer section-pad">
          <div className="footer-monogram">C <i>&</i> A</div><p>WE CAN'T WAIT TO CELEBRATE WITH YOU</p>
          <h2>{wedding.groom} <em>&</em> {wedding.bride}</h2><span className="footer-date">27 · 01 · 2027</span>
          <div className="footer-line"/>
          <span className="copyright">CRAFTED WITH LOVE · © 2027</span>
        </footer>
      </motion.div>}
    </AnimatePresence>
    {!opened && <div className="scroll-cue"><ArrowDown size={14}/> A LITTLE MOMENT, A BIG CELEBRATION</div>}
  </main>;
}

export default App;