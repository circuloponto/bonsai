import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const factsData = [
  {
    number: '0/10',
    text: 'NME\'s infamous review score for "Sargasso Sea" in 1995',
    detail: 'The band took it as a compliment. By 2004, NME reversed their opinion, tipping Pram as the next big band to watch.'
  },
  {
    number: '30+',
    text: 'Years of experimental music from Birmingham to the world',
    detail: 'From 1988 to present, Pram has continuously pushed the boundaries of what music can be.'
  },
  {
    number: '8',
    text: 'Studio albums spanning three decades of sonic exploration',
    detail: 'From "The Stars Are So Big" (1993) to "Across the Meridian" (2018), each album a new universe.'
  },
  {
    number: '∞',
    text: 'Influences woven into their sound',
    detail: 'Krautrock, exotica, dub, film scores, 1930s jazz, electronica, hip hop, children\'s TV, and public information broadcasts.'
  }
];

const Facts = () => {
  const sectionRef = useRef(null);
  const panelsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      panelsRef.current.forEach((panel, index) => {
        // Pin each panel and create overlap effect
        ScrollTrigger.create({
          trigger: panel,
          start: 'top top',
          end: index === panelsRef.current.length - 1 ? 'bottom bottom' : 'bottom top',
          pin: index !== panelsRef.current.length - 1,
          pinSpacing: false,
        });

        // Animate content
        const content = panel.querySelector('.fact-content');
        const number = panel.querySelector('.fact-number');
        const text = panel.querySelector('.fact-text');
        const detail = panel.querySelector('.fact-detail');

        gsap.fromTo(number,
          { opacity: 0, scale: 0.8 },
          {
            opacity: 0.3,
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: panel,
              start: 'top 60%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        gsap.fromTo([text, detail],
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: panel,
              start: 'top 50%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="facts-section" id="facts" ref={sectionRef}>
      {factsData.map((fact, index) => (
        <div 
          key={index}
          className="facts-panel"
          ref={el => panelsRef.current[index] = el}
        >
          <div className="fact-content">
            <div className="fact-number">{fact.number}</div>
            <p className="fact-text">{fact.text}</p>
            <p className="fact-detail">{fact.detail}</p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Facts;
