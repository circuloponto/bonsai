import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero = () => {
  const heroRef = useRef(null);
  const yearRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const taglineRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });

    tl.to(yearRef.current, {
      opacity: 1,
      duration: 1,
      ease: 'power2.out'
    })
    .to(titleRef.current.querySelector('.title-line'), {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: 'power4.out'
    }, '-=0.5')
    .to(subtitleRef.current, {
      opacity: 1,
      duration: 0.8,
      ease: 'power2.out'
    }, '-=0.6')
    .to(taglineRef.current, {
      opacity: 1,
      duration: 0.8,
      ease: 'power2.out'
    }, '-=0.4')
    .to(scrollRef.current, {
      opacity: 1,
      duration: 0.8,
      ease: 'power2.out'
    }, '-=0.2');

  }, []);

  return (
    <section className="hero" id="hero" ref={heroRef}>
      <div className="hero-bg"></div>
      <div className="hero-content">
        <div className="hero-year" ref={yearRef}>盆栽</div>
        <h1 className="hero-title" ref={titleRef}>
          <span className="title-line">BONSAI</span>
        </h1>
        <p className="hero-subtitle" ref={subtitleRef}>The Living Art of Miniature Trees</p>
        <div className="hero-tagline" ref={taglineRef}>A Thousand Years of Patience, Beauty & Harmony</div>
        <div className="scroll-indicator" ref={scrollRef}>
          <span>Scroll to explore</span>
          <div className="scroll-arrow"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
