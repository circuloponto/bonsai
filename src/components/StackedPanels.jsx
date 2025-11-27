import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const panelsData = [
  {
    number: '和',
    title: 'Wa — Harmony',
    description: 'The balance between tree and container, between nature and human intervention. A bonsai embodies the Japanese concept of harmony—not perfection, but peaceful coexistence.',
    className: 'panel-1'
  },
  {
    number: '侘',
    title: 'Wabi — Rustic Simplicity',
    description: 'Finding beauty in imperfection and incompleteness. The gnarled trunk, the deadwood, the asymmetrical branch—these "flaws" reveal the tree\'s journey through time.',
    className: 'panel-2'
  },
  {
    number: '寂',
    title: 'Sabi — Patina of Age',
    description: 'The beauty that comes with age and wear. Ancient bark, weathered jin, the moss that grows over decades. Time itself becomes visible in the living sculpture.',
    className: 'panel-3'
  },
  {
    number: '間',
    title: 'Ma — Negative Space',
    description: 'The empty spaces between branches are as important as the branches themselves. Ma teaches us that what is absent defines what is present.',
    className: 'panel-4'
  }
];

const StackedPanels = () => {
  const sectionRef = useRef(null);
  const panelsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const panels = panelsRef.current;

      panels.forEach((panel, index) => {
        if (index === panels.length - 1) return; // Don't pin the last panel

        ScrollTrigger.create({
          trigger: panel,
          start: 'top top',
          end: 'bottom top',
          pin: true,
          pinSpacing: false,
        });

        // Scale down and fade as next panel covers
        gsap.to(panel, {
          scale: 0.9,
          opacity: 0.5,
          ease: 'none',
          scrollTrigger: {
            trigger: panels[index + 1],
            start: 'top bottom',
            end: 'top top',
            scrub: true
          }
        });
      });

      // Animate content
      panels.forEach((panel) => {
        const text = panel.querySelector('.stacked-text');
        const number = panel.querySelector('.stacked-number');

        gsap.fromTo(text,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: panel,
              start: 'top 60%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        gsap.fromTo(number,
          { scale: 0.8, opacity: 0 },
          {
            scale: 1,
            opacity: 0.15,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: panel,
              start: 'top 70%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="stacked-sections" ref={sectionRef}>
      {panelsData.map((panel, index) => (
        <div
          key={panel.number}
          className={`stacked-panel ${panel.className}`}
          ref={el => panelsRef.current[index] = el}
        >
          <div className="stacked-number">{panel.number}</div>
          <div className="stacked-content">
            <div className="stacked-text">
              <h3>{panel.title}</h3>
              <p>{panel.description}</p>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default StackedPanels;
