import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Quote = () => {
  const sectionRef = useRef(null);
  const quoteRef = useRef(null);
  const citeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(quoteRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          toggleActions: 'play none none reverse'
        }
      });

      gsap.to(citeRef.current, {
        opacity: 1,
        duration: 0.8,
        delay: 0.3,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          toggleActions: 'play none none reverse'
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="quote-section" id="quote" ref={sectionRef}>
      <div className="quote-container">
        <blockquote className="main-quote" ref={quoteRef} style={{ transform: 'translateY(40px)' }}>
          "To create a bonsai is to create a living sculpture that breathes with the seasons"
        </blockquote>
        <cite className="quote-cite" ref={citeRef}>— John Yoshio Naka, Bonsai Master</cite>
      </div>
    </section>
  );
};

export default Quote;
