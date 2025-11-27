import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const timelineData = [
  {
    year: '700',
    title: 'Chinese Origins',
    description: 'The art of "penjing" (tray scenery) emerges in China during the Tang Dynasty. Buddhist monks cultivate miniature trees as meditation objects, believing they capture the essence of nature.'
  },
  {
    year: '1195',
    title: 'Journey to Japan',
    description: 'Zen Buddhist monks bring penjing to Japan, where it evolves into "bonsai" (tray planting). The Japanese refine the art, emphasizing simplicity, asymmetry, and the beauty of imperfection.'
  },
  {
    year: '1644',
    title: 'The Edo Period',
    description: 'Bonsai becomes a refined art form among Japanese nobility. Strict aesthetic rules develop. The oldest known bonsai, the Sandai-Shogun-No-Matsu, is already 500 years old.'
  },
  {
    year: '1878',
    title: 'Western Discovery',
    description: 'Bonsai is displayed at the Paris World Exhibition, captivating European audiences. The West encounters this living art for the first time, sparking global fascination.'
  },
  {
    year: '1945',
    title: 'Post-War Renaissance',
    description: 'American soldiers return from Japan with bonsai. John Naka begins teaching in California. The art spreads across the Western world, adapted to new climates and species.'
  },
  {
    year: '1976',
    title: 'The Bicentennial Gift',
    description: 'Japan gifts 53 bonsai to the United States, including a 390-year-old Japanese White Pine that survived Hiroshima. They now reside at the National Bonsai Museum in Washington D.C.'
  },
  {
    year: '1989',
    title: 'World Bonsai Convention',
    description: 'The first World Bonsai Convention is held in Omiya, Japan. Masters from around the globe unite, establishing bonsai as a truly international art form.'
  },
  {
    year: 'Now',
    title: 'Living Heritage',
    description: 'Bonsai thrives worldwide with millions of practitioners. Ancient specimens continue to grow, some over 1,000 years old—living bridges between past and future.'
  }
];

const Timeline = () => {
  const sectionRef = useRef(null);
  const wrapperRef = useRef(null);
  const panelsRef = useRef([]);
  const progressRef = useRef(null);
  const scrollTweenRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const wrapper = wrapperRef.current;
      const panels = panelsRef.current;
      
      // Function to get current values based on viewport
      const getScrollValues = () => {
        const vw = window.innerWidth;
        let sidebarWidth = 56;
        if (vw <= 480) sidebarWidth = 44;
        else if (vw <= 768) sidebarWidth = 48;
        
        const panelWidth = vw - sidebarWidth;
        const totalWidth = panels.length * panelWidth;
        const scrollDistance = totalWidth - panelWidth;
        
        return { scrollDistance, totalWidth, panelWidth };
      };

      // Horizontal scroll
      scrollTweenRef.current = gsap.to(wrapper, {
        x: () => -getScrollValues().scrollDistance,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${getScrollValues().totalWidth}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onEnter: () => {
            progressRef.current?.classList.add('visible');
          },
          onLeave: () => {
            progressRef.current?.classList.remove('visible');
          },
          onEnterBack: () => {
            progressRef.current?.classList.add('visible');
          },
          onLeaveBack: () => {
            progressRef.current?.classList.remove('visible');
          },
          onUpdate: (self) => {
            const progress = self.progress;
            // Map progress (0-1) to panel index (0 to length-1)
            const activeIndex = Math.min(
              Math.floor(progress * panels.length),
              panels.length - 1
            );
            const dots = progressRef.current?.querySelectorAll('.timeline-dot');
            dots?.forEach((dot, i) => {
              dot.classList.toggle('active', i === activeIndex);
            });
          }
        }
      });

      // Animate content within each panel
      panels.forEach((panel, index) => {
        const content = panel.querySelector('.timeline-content');
        const year = panel.querySelector('.timeline-year');

        gsap.fromTo(content,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            scrollTrigger: {
              trigger: panel,
              containerAnimation: scrollTweenRef.current,
              start: 'left 80%',
              end: 'left 20%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        // Parallax on year
        gsap.fromTo(year,
          { x: 100 },
          {
            x: -100,
            ease: 'none',
            scrollTrigger: {
              trigger: panel,
              containerAnimation: scrollTweenRef.current,
              start: 'left right',
              end: 'right left',
              scrub: true
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="timeline-section" id="history" ref={sectionRef}>
      <div className="timeline-wrapper" ref={wrapperRef}>
        {timelineData.map((item, index) => (
          <div
            key={item.year}
            className="timeline-panel"
            ref={el => panelsRef.current[index] = el}
          >
            <div className="timeline-year">{item.year}</div>
            <div className="timeline-content">
              <div className="year-label">{item.year}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="timeline-progress" ref={progressRef}>
        {timelineData.map((item, index) => (
          <button 
            key={index} 
            className={`timeline-dot ${index === 0 ? 'active' : ''}`}
            onClick={() => {
              const trigger = scrollTweenRef.current?.scrollTrigger;
              if (trigger) {
                const progress = index / (timelineData.length - 1);
                const scrollTo = trigger.start + (trigger.end - trigger.start) * progress;
                window.scrollTo({ top: scrollTo, behavior: 'smooth' });
              }
            }}
            aria-label={`Go to ${item.title}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Timeline;
