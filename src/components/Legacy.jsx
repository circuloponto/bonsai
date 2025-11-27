import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Legacy = () => {
  const sectionRef = useRef(null);
  const quoteRef = useRef(null);
  const attrRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(quoteRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 50%',
          toggleActions: 'play none none reverse'
        }
      });

      gsap.to(attrRef.current, {
        opacity: 1,
        duration: 0.8,
        delay: 0.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 50%',
          toggleActions: 'play none none reverse'
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="legacy-section" id="philosophy" ref={sectionRef}>
      <div className="legacy-content">
        <blockquote className="legacy-quote" ref={quoteRef} style={{ transform: 'translateY(40px)' }}>
          "The bonsai is not you working on the tree; you have to have the tree work on you. It teaches patience, humility, and the acceptance that some things cannot be rushed. A bonsai that is one hundred years old has seen generations come and go—it reminds us of our place in the greater flow of time."
        </blockquote>
        <cite className="legacy-attribution" ref={attrRef}>— Masahiko Kimura</cite>
      </div>
    </section>
  );
};

export default Legacy;
