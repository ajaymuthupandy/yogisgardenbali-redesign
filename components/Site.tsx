"use client";

import Image from "next/image";
import { FormEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const bookingUrl = "https://secure.guestpro.net/yogis/booking";
const whatsappUrl = "https://wa.me/628113977884";
const nav = [["About", "#about"], ["Retreats", "#retreats"], ["Guesthouse", "#guesthouse"], ["Ladang Kafe", "#cafe"], ["Gallery", "#gallery"], ["FAQs", "#faqs"], ["Contact", "#contact"]];

const heroSlides = [
  { src: "/images/shala.jpg", alt: "The window-wrapped yoga shala", label: "Yoga shala" },
  { src: "/images/yard.jpg", alt: "The Taj guesthouse surrounded by gardens", label: "The Taj guesthouse" },
  { src: "/images/cafe-garden.jpg", alt: "A shared farm-to-table table at Ladang Kafe", label: "Ladang Kafe" },
];

const experiences = [
  { title: "Nature getaway", text: "Forest walks, lush gardens, mountain views and quiet sunsets.", image: "/images/yard.jpg", icon: "/images/bamboo.png", href: "#gallery" },
  { title: "Retreat & discover", text: "Yoga, breathwork, meditation, dance and devotional music.", image: "/images/homepage.jpg", icon: "/images/lotus.png", href: "#retreats" },
  { title: "Eco experience", text: "Organic farming, permaculture and food grown close to home.", image: "/images/farm.jpg", icon: "/images/hamsa.png", href: "#cafe" },
];

const retreats = [
  { name: "Yoga Sadhana", date: "Available all year", image: "/images/retreat-yoga.png", text: "Daily yoga, silent meditation, spiritual talks and nourishing farm-to-table vegetarian meals.", tags: ["All levels", "Flexible dates", "Yogic living"] },
  { name: "Silent Meditation & Yin Yoga", date: "20–23 December 2026", image: "/images/retreat-silent.jpg", text: "Four days of Zen meditation, yin yoga and stillness in the quiet hills north of Ubud.", tags: ["4 days", "Zen meditation", "Yin yoga"] },
  { name: "Sacred Pause", date: "24–29 December 2026", image: "/images/retreat-pause.jpg", text: "A gentle end-of-year retreat to relax, reset, restore and recharge.", tags: ["6 days", "Rest", "Reflection"] },
  { name: "Immersive Breathwork", date: "2–7 February 2027", image: "/images/retreat-immersive.jpg", text: "Breathwork, somatic practices, meditation, sound healing, nature and ceremony.", tags: ["6 days", "Breathwork", "Sound healing"] },
];

const rooms = [
  { name: "Suite", image: "/images/suite-large.jpg", text: "A private upper-floor suite with a veranda overlooking Bali’s deep green jungle.", features: ["Queen bed", "Private veranda", "Private bathroom", "Air conditioning & fan"] },
  { name: "Shared Suite", image: "/images/shared-large.jpg", text: "A spacious twin room with a private terrace and a lush garden outlook.", features: ["Two single beds", "Private terrace", "Private bathroom", "Tea & coffee station"] },
  { name: "Dormitory", image: "/images/dormitory-large.jpg", text: "A deluxe shared stay with direct access to The Taj’s garden and lounging deck.", features: ["Luxury bunk beds", "Shared bathrooms", "Personal locking cabinet", "Air conditioning & fan"] },
];

const cafeSlides = [
  { name: "The shared table", image: "/images/cafe-garden.jpg", alt: "A colourful shared meal at Ladang Kafe" },
  { name: "Fresh from the kitchen", image: "/images/spring-rolls.jpg", alt: "Fresh spring rolls prepared at Ladang Kafe" },
  { name: "From the farm", image: "/images/farming.jpg", alt: "Organic produce growing on the retreat farm" },
];

const gallery = [
  { src: "/images/statue.jpg", alt: "Traditional Balinese statue in the garden" },
  { src: "/images/homepage.jpg", alt: "Yoga practice in the shala" },
  { src: "/images/farm.jpg", alt: "Organic farming at The Yogi's Garden" },
  { src: "/images/bedroom.jpg", alt: "Peaceful guesthouse bedroom" },
  { src: "/images/guesthouse.jpg", alt: "The Taj guesthouse and garden" },
];

const faqs = [
  ["What kind of retreat is The Yogi’s Garden?", "A serene farm retreat for rest, rejuvenation and inner exploration. Classes are included with your retreat, training or Yoga Vacation program."],
  ["When can I check in and out?", "Check-in is from 2:00 pm and check-out is by 12:00 pm. Please bring your passport at check-in."],
  ["What meals are available?", "Breakfast, lunch and dinner are served buffet-style, with vegetarian and non-vegetarian options. Share dietary needs when booking."],
  ["Can I bring my children?", "Guests aged 12 and above are welcome, provided they can respect the retreat’s quiet atmosphere."],
  ["What should I pack?", "Bring comfortable yoga clothes, a warm layer, rain protection and easy-to-remove walking shoes. Towels and basic toiletries are provided."],
  ["Is there Wi-Fi and medical support?", "Wi-Fi is available but can be spotty. The grounds are not wheelchair friendly, and there is no medical staff on site."],
];

function Arrow({ direction = "right" }: { direction?: "right" | "left" }) {
  return <svg className={direction === "left" ? "icon flip" : "icon"} viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M14 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function Plus() {
  return <svg className="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>;
}

function Photo({ alt, ...props }: React.ComponentProps<typeof Image>) {
  return <Image {...props} alt={alt} sizes="(max-width: 800px) 200vw, 100vw" />;
}

function SliderControls({ label, previous, next }: { label: string; previous: () => void; next: () => void }) {
  return <div className="slider-controls" aria-label={label}><button type="button" aria-label="Previous slide" onClick={previous}><Arrow direction="left" /></button><button type="button" aria-label="Next slide" onClick={next}><Arrow /></button></div>;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);
  const footer = useRef<HTMLElement>(null);
  const galleryViewport = useRef<HTMLDivElement>(null);
  const galleryTrack = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [hero, setHero] = useState(0);
  const [retreat, setRetreat] = useState(0);
  const [room, setRoom] = useState(0);
  const [cafe, setCafe] = useState(0);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [galleryStep, setGalleryStep] = useState(0);
  const [galleryMax, setGalleryMax] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => setHero((current) => (current + 1) % heroSlides.length), 6500);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      gsap.fromTo(".scroll-progress", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.2 } });
      if (reduceMotion) {
        gsap.set("[data-reveal], [data-hero], [data-hero-line], [data-stagger] > *", { opacity: 1, y: 0, yPercent: 0, scale: 1, rotationY: 0 });
        return;
      }
      gsap.fromTo("[data-hero-line]", { yPercent: 105 }, { yPercent: 0, duration: 0.9, stagger: 0.12, ease: "power3.out" });
      gsap.fromTo("[data-hero]", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.75, stagger: 0.1, delay: 0.35, ease: "power3.out" });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(element, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.75, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 88%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        gsap.fromTo(group.children, { opacity: 0, y: 40, rotationX: -6 }, { opacity: 1, y: 0, rotationX: 0, duration: 0.65, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: group, start: "top 86%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((image) => {
        gsap.fromTo(image, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: image.closest("section"), start: "top bottom", end: "bottom top", scrub: 0.65 } });
      });
      gsap.utils.toArray<HTMLElement>("[data-depth]").forEach((element) => {
        gsap.fromTo(element, { rotationY: -5, transformPerspective: 1200 }, { rotationY: 5, transformPerspective: 1200, ease: "none", scrollTrigger: { trigger: element.closest("section"), start: "top bottom", end: "bottom top", scrub: 0.8 } });
      });
    }, root);
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    const headerObserver = new ResizeObserver(([entry]) => {
      const height = entry.target.getBoundingClientRect().height;
      document.documentElement.style.setProperty("--header-h", `${height}px`);
      document.documentElement.style.setProperty("--header-offset", `${height}px`);
    });
    const footerObserver = new ResizeObserver(([entry]) => document.documentElement.style.setProperty("--footer-h", `${entry.target.getBoundingClientRect().height}px`));
    if (header.current) headerObserver.observe(header.current);
    if (footer.current) footerObserver.observe(footer.current);
    return () => { headerObserver.disconnect(); footerObserver.disconnect(); };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)), { rootMargin: "-25% 0px -60% 0px" });
    document.querySelectorAll("main > section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const measure = () => {
      const card = galleryTrack.current?.querySelector<HTMLElement>(".gallery-card");
      if (!card || !galleryViewport.current || !galleryTrack.current) return;
      setGalleryStep(card.getBoundingClientRect().width + 16);
      setGalleryMax(Math.max(0, galleryTrack.current.scrollWidth - galleryViewport.current.clientWidth));
      setGalleryIndex((current) => Math.min(current, gallery.length - 1));
    };
    const observer = new ResizeObserver(measure);
    if (galleryViewport.current) observer.observe(galleryViewport.current);
    measure();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = lightbox === null ? "" : "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
      if (lightbox !== null && event.key === "ArrowRight") setLightbox((lightbox + 1) % gallery.length);
      if (lightbox !== null && event.key === "ArrowLeft") setLightbox((lightbox - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [lightbox]);

  function sendEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = `Hello The Yogi's Garden,\n\nName: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`;
    window.open(`${whatsappUrl}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  const currentRetreat = retreats[retreat];
  const currentRoom = rooms[room];
  const galleryOffset = Math.min(galleryIndex * galleryStep, galleryMax);
  const motionDuration = reducedMotion ? 0 : 0.55;

  return (
    <div ref={root}>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" ref={header}>
        <a className="brand" href="#home" aria-label="The Yogi's Garden home" onClick={() => setMenuOpen(false)}><Photo src="/images/logo.png" alt="The Yogi's Garden Retreat" width={212} height={64} priority /></a>
        <nav className={menuOpen ? "main-nav open" : "main-nav"} aria-label="Main navigation">
          {nav.map(([label, href]) => <a key={href} href={href} className={active === href.slice(1) ? "active" : ""} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-book mobile-book" href={bookingUrl} target="_blank" rel="noreferrer">Book your stay</a>
        </nav>
        <a className="nav-book desktop-book" href={bookingUrl} target="_blank" rel="noreferrer">Book your stay <Arrow /></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
        <div className="scroll-progress" aria-hidden="true" />
      </header>

      <main id="main">
        <section className="frame hero" id="home" aria-label="Welcome to The Yogi's Garden">
          <div className="hero-media">
            <AnimatePresence initial={false} mode="sync">
              <motion.div className="hero-slide" key={heroSlides[hero].src} initial={reducedMotion ? false : { opacity: 0, transform: "scale(1.04)" }} animate={{ opacity: 1, transform: "scale(1)" }} exit={reducedMotion ? { opacity: 1 } : { opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] }}>
                <div className="slide-parallax" role="img" aria-label={heroSlides[hero].alt} style={{ backgroundImage: `url(${heroSlides[hero].src})` }} data-parallax />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-content">
            <h1><span className="line-mask"><span data-hero-line>The Yogi’s</span></span><span className="line-mask"><span data-hero-line><em>Garden</em></span></span></h1>
            <p data-hero>A private retreat on a working farm, surrounded by jungle and views of Mount Agung.</p>
            <div className="hero-actions" data-hero><a className="button button-gold" href={bookingUrl} target="_blank" rel="noreferrer">Book your stay <Arrow /></a><a className="text-link light" href="#about">Explore the garden <Arrow /></a></div>
          </div>
          <div className="hero-footer" data-hero>
            <div><span className="hero-place">Payangan, Gianyar, Bali</span><AnimatePresence mode="wait"><motion.span className="hero-scene" key={heroSlides[hero].label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{heroSlides[hero].label}</motion.span></AnimatePresence></div>
          </div>
        </section>

        <section className="frame about" id="about">
          <div className="about-art" data-reveal data-depth>
            <div className="about-circle image-wrap"><Photo src="/images/homepage.jpg" alt="Yoga in The Yogi's Garden shala" fill data-parallax /></div>
            <div className="about-detail image-wrap"><Photo src="/images/statue.jpg" alt="Balinese statue among tropical leaves" fill /></div>
            <div className="about-note"><Photo src="/images/lotus.png" alt="" width={56} height={56} /><span>Less than an hour<br />from Ubud</span></div>
          </div>
          <div className="about-copy" data-reveal>
            <h2>The real Bali,<br /><em>naturally.</em></h2>
            <p>A private retreat, wellness and educational centre on a working farm, with Mount Agung on the horizon.</p>
            <div className="about-points"><span>Window-wrapped yoga shala</span><span>Organic gardens and forest walks</span><span>Farm-fresh meals and pressed juices</span></div>
            <a className="text-link" href="#experiences">Discover the experience <Arrow /></a>
          </div>
        </section>

        <section className="frame experiences" id="experiences">
          <div className="section-heading split-heading" data-reveal><h2>Find your way<br /><em>back to nature.</em></h2><p>Nature, practice and conscious living come together in one peaceful place.</p></div>
          <div className="experience-grid" data-stagger>
            {experiences.map((item, index) => <motion.a href={item.href} className={`experience-card experience-${index + 1}`} key={item.title} whileHover={reducedMotion ? undefined : { transform: "translateY(-7px)" }} whileTap={reducedMotion ? undefined : { transform: "translateY(-2px) scale(.99)" }}>
              <div className="experience-image image-wrap"><Photo src={item.image} alt={item.title} fill data-parallax /></div>
              <div className="experience-text"><Photo src={item.icon} alt="" width={54} height={54} /><div><h3>{item.title}</h3><p>{item.text}</p></div><Arrow /></div>
            </motion.a>)}
          </div>
        </section>

        <section className="frame retreats" id="retreats">
          <div className="retreats-header" data-reveal><h2>Retreats & <em>trainings</em></h2><p>Choose from year-round yoga, silent meditation and immersive breathwork.</p></div>
          <div className="retreat-detail" id="retreat-panel" role="tabpanel">
            <div className="retreat-media" data-reveal data-depth><AnimatePresence mode="wait" initial={false}><motion.div className="retreat-poster image-wrap" key={currentRetreat.image} initial={reducedMotion ? false : { opacity: 0, transform: "translateX(-24px) scale(.97)" }} animate={{ opacity: 1, transform: "translateX(0px) scale(1)" }} exit={reducedMotion ? { opacity: 1 } : { opacity: 0, transform: "translateX(18px) scale(.98)" }} transition={{ duration: motionDuration, ease: [0.22, 1, 0.36, 1] }}><Photo src={currentRetreat.image} alt={currentRetreat.name} fill /></motion.div></AnimatePresence></div>
            <AnimatePresence mode="wait" initial={false}><motion.div className="retreat-info" key={currentRetreat.name} initial={reducedMotion ? false : { opacity: 0, transform: "translateX(28px)" }} animate={{ opacity: 1, transform: "translateX(0px)" }} exit={reducedMotion ? { opacity: 1 } : { opacity: 0, transform: "translateX(-18px)" }} transition={{ duration: reducedMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}><h3>{currentRetreat.name}</h3><strong>{currentRetreat.date}</strong><p>{currentRetreat.text}</p><div className="chips">{currentRetreat.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><a className="button button-gold" href={`${whatsappUrl}?text=${encodeURIComponent(`Hello, I would like to know more about ${currentRetreat.name} (${currentRetreat.date}).`)}`} target="_blank" rel="noreferrer">Retreat enquiry <Arrow /></a></motion.div></AnimatePresence>
          </div>
          <div className="retreat-list" data-reveal><div className="tab-list" role="tablist" aria-label="Retreats and trainings">{retreats.map((item, index) => <motion.button key={item.name} role="tab" aria-selected={retreat === index} aria-controls="retreat-panel" className={retreat === index ? "selected" : ""} onClick={() => setRetreat(index)} whileHover={reducedMotion ? undefined : { transform: "translateY(-3px)" }} whileTap={reducedMotion ? undefined : { transform: "translateY(0px) scale(.99)" }}><span>{item.name}</span><Arrow /></motion.button>)}</div></div>
        </section>

        <section className="frame guesthouse" id="guesthouse">
          <div className="room-stage"><AnimatePresence initial={false}><motion.div className="room-slide" key={currentRoom.image} initial={reducedMotion ? false : { opacity: 0, transform: "translateX(5%)" }} animate={{ opacity: 1, transform: "translateX(0%)" }} exit={reducedMotion ? { opacity: 1 } : { opacity: 0, transform: "translateX(-4%)" }} transition={{ duration: reducedMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}><div className="slide-parallax" role="img" aria-label={`${currentRoom.name} at The Taj guesthouse`} style={{ backgroundImage: `url(${currentRoom.image})` }} data-parallax /></motion.div></AnimatePresence></div>
          <div className="room-shade" aria-hidden="true" />
          <div className="room-content" data-reveal>
            <h2>Stay close<br /><em>to nature.</em></h2>
            <AnimatePresence mode="wait" initial={false}><motion.div className="room-detail" key={currentRoom.name} role="tabpanel" initial={reducedMotion ? false : { opacity: 0, transform: "translateY(16px)" }} animate={{ opacity: 1, transform: "translateY(0px)" }} exit={reducedMotion ? { opacity: 1 } : { opacity: 0, transform: "translateY(-10px)" }} transition={{ duration: reducedMotion ? 0 : 0.35 }}><h3>{currentRoom.name}</h3><p>{currentRoom.text}</p><ul>{currentRoom.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></motion.div></AnimatePresence>
            <div className="room-tabs" role="tablist" aria-label="Guesthouse rooms">{rooms.map((item, index) => <button key={item.name} role="tab" aria-selected={room === index} className={room === index ? "selected" : ""} onClick={() => setRoom(index)}>{item.name}</button>)}</div>
            <a className="button button-gold" href={bookingUrl} target="_blank" rel="noreferrer">Check availability <Arrow /></a>
          </div>
          <div className="room-navigation" data-reveal><span>The Taj Guesthouse</span><SliderControls label="Guesthouse rooms" previous={() => setRoom((room - 1 + rooms.length) % rooms.length)} next={() => setRoom((room + 1) % rooms.length)} /></div>
        </section>

        <section className="frame cafe" id="cafe">
          <div className="cafe-copy" data-reveal><Photo className="cafe-icon" src="/images/lotus.png" alt="" width={72} height={72} /><h2>Ladang <em>Kafe</em></h2><p>Balinese and international favourites prepared with health-conscious ingredients from our farm and neighbouring growers.</p><div className="cafe-features"><span>Farm-fresh buffet</span><span>Breakfast, lunch & dinner</span><span>Dietary needs welcomed</span></div><a className="text-link" href="#contact">Plan your stay <Arrow /></a></div>
          <div className="cafe-experience" data-reveal>
            <div className="cafe-media image-wrap" data-depth><AnimatePresence initial={false}><motion.div className="cafe-slide" key={cafeSlides[cafe].image} initial={reducedMotion ? false : { opacity: 0, transform: "scale(.96) rotate(2deg)" }} animate={{ opacity: 1, transform: "scale(1) rotate(0deg)" }} exit={reducedMotion ? { opacity: 1 } : { opacity: 0, transform: "scale(1.03) rotate(-1deg)" }} transition={{ duration: motionDuration, ease: [0.22, 1, 0.36, 1] }}><Photo src={cafeSlides[cafe].image} alt={cafeSlides[cafe].alt} fill data-parallax /></motion.div></AnimatePresence></div>
            <div className="cafe-controls"><AnimatePresence mode="wait"><motion.span key={cafeSlides[cafe].name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{cafeSlides[cafe].name}</motion.span></AnimatePresence><SliderControls label="Ladang Kafe images" previous={() => setCafe((cafe - 1 + cafeSlides.length) % cafeSlides.length)} next={() => setCafe((cafe + 1) % cafeSlides.length)} /></div>
          </div>
        </section>

        <section className="frame gallery-section" id="gallery">
          <div className="gallery-heading" data-reveal><div><h2>Through the <em>garden.</em></h2><p>Drag to explore, or open an image for a closer look.</p></div><SliderControls label="Gallery" previous={() => setGalleryIndex(Math.max(0, galleryIndex - 1))} next={() => setGalleryIndex(Math.min(gallery.length - 1, galleryIndex + 1))} /></div>
          <div className="gallery-viewport" ref={galleryViewport} data-reveal>
            <motion.div className="gallery-track" ref={galleryTrack} drag={reducedMotion ? false : "x"} dragConstraints={{ left: -galleryMax, right: 0 }} dragElastic={0.06} animate={{ transform: `translateX(-${galleryOffset}px)` }} transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }} onDragEnd={(_, info) => { if (info.offset.x < -45 || info.velocity.x < -400) setGalleryIndex(Math.min(gallery.length - 1, galleryIndex + 1)); else if (info.offset.x > 45 || info.velocity.x > 400) setGalleryIndex(Math.max(0, galleryIndex - 1)); }}>
              {gallery.map((image, index) => <div className="gallery-card" key={image.src}><button className="gallery-item image-wrap" onClick={() => setLightbox(index)} aria-label={`View image: ${image.alt}`}><Photo src={image.src} alt={image.alt} fill draggable={false} /><span className="gallery-open"><Plus /></span></button></div>)}
            </motion.div>
          </div>
          <div className="gallery-progress" aria-hidden="true"><motion.span animate={{ transform: `scaleX(${(galleryIndex + 1) / gallery.length})` }} transition={{ duration: reducedMotion ? 0 : 0.35 }} /></div>
        </section>

        <section className="frame faqs" id="faqs">
          <div className="faq-visual" data-reveal><div className="faq-photo image-wrap"><div className="slide-parallax" role="img" aria-label="Buddha statue in The Yogi's Garden" style={{ backgroundImage: "url(/images/buddha.jpg)" }} data-parallax /></div><div className="faq-caption"><h2>Good to <em>know.</em></h2><p>Useful details for a comfortable stay.</p><a className="text-link light" href="#contact">Ask us anything <Arrow /></a></div></div>
          <div className="faq-list" data-stagger>
            {faqs.map(([question, answer], index) => <div className={openFaq === index ? "faq-item open" : "faq-item"} key={question}><button type="button" aria-expanded={openFaq === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpenFaq(openFaq === index ? -1 : index)}><span>{question}</span><Plus /></button><AnimatePresence initial={false}>{openFaq === index && <motion.div className="faq-answer" id={`faq-answer-${index}`} initial={reducedMotion ? false : { opacity: 0, transform: "translateY(-7px)" }} animate={{ opacity: 1, transform: "translateY(0px)" }} exit={reducedMotion ? { opacity: 1 } : { opacity: 0, transform: "translateY(-5px)" }} transition={{ duration: reducedMotion ? 0 : 0.25 }}><p>{answer}</p></motion.div>}</AnimatePresence></div>)}
          </div>
        </section>

        <section className="frame contact" id="contact">
          <div className="contact-copy" data-reveal><h2>Your garden<br /><em>retreat awaits.</em></h2><p>JL. Ganduh No 2, Banjar Marga Tengah, Desa Kerta, Payangan, Gianyar, Bali 80572</p><div className="contact-links"><a href="tel:+628113977884">+62 811-3977-884 <Arrow /></a><a href="mailto:contact@yogisgardenbali.com">contact@yogisgardenbali.com <Arrow /></a></div></div>
          <form className="contact-form" onSubmit={sendEnquiry} data-reveal><div className="form-row"><label>Name<input name="name" type="text" autoComplete="name" placeholder="Your name" required /></label><label>Email<input name="email" type="email" autoComplete="email" placeholder="Your email" required /></label></div><label>Message<textarea name="message" placeholder="How can we help?" rows={3} required /></label><button className="button button-gold" type="submit">Send enquiry <Arrow /></button><small>Your enquiry opens in WhatsApp.</small></form>
        </section>
      </main>

      <footer className="site-footer" ref={footer}><a className="footer-brand" href="#home" aria-label="Back to home"><Photo src="/images/logo.png" alt="The Yogi's Garden Retreat" width={170} height={52} /></a><nav aria-label="Footer navigation"><a href="#about">About</a><a href="#retreats">Retreats</a><a href="#guesthouse">Guesthouse</a><a href="#cafe">Ladang Kafe</a><a href="#contact">Contact</a></nav><p>© {new Date().getFullYear()} The Yogi’s Garden</p></footer>

      <AnimatePresence>{lightbox !== null && <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Image gallery" onClick={() => setLightbox(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><button className="lightbox-close" aria-label="Close gallery" onClick={() => setLightbox(null)} autoFocus><span /><span /></button><button className="lightbox-arrow previous" aria-label="Previous image" onClick={(event) => { event.stopPropagation(); setLightbox((lightbox - 1 + gallery.length) % gallery.length); }}><Arrow direction="left" /></button><div className="lightbox-image" onClick={(event) => event.stopPropagation()}><AnimatePresence mode="wait"><motion.div className="lightbox-frame" key={gallery[lightbox].src} initial={reducedMotion ? false : { opacity: 0, transform: "translateX(20px)" }} animate={{ opacity: 1, transform: "translateX(0px)" }} exit={reducedMotion ? { opacity: 1 } : { opacity: 0, transform: "translateX(-20px)" }}><Photo src={gallery[lightbox].src} alt={gallery[lightbox].alt} fill priority /></motion.div></AnimatePresence></div><button className="lightbox-arrow next" aria-label="Next image" onClick={(event) => { event.stopPropagation(); setLightbox((lightbox + 1) % gallery.length); }}><Arrow /></button></motion.div>}</AnimatePresence>
    </div>
  );
}
