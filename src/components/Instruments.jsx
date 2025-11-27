import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const toolsData = [
  { 
    icon: '✂', 
    name: 'Shears', 
    description: 'Precision cutting for leaves and small branches',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=400&fit=crop'
  },
  { 
    icon: '◇', 
    name: 'Concave Cutter', 
    description: 'Creates flush cuts that heal without scarring',
    image: 'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?w=400&h=400&fit=crop'
  },
  { 
    icon: '⌇', 
    name: 'Wire', 
    description: 'Aluminum or copper for shaping branches',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop'
  },
  { 
    icon: '⊡', 
    name: 'Root Rake', 
    description: 'Untangles roots during repotting',
    image: 'https://images.unsplash.com/photo-1617576683096-00fc8eecb3af?w=400&h=400&fit=crop'
  },
  { 
    icon: '◎', 
    name: 'Jin Pliers', 
    description: 'Creates deadwood features and texture',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400&h=400&fit=crop'
  },
  { 
    icon: '⬡', 
    name: 'Turntable', 
    description: 'Rotates tree for 360° styling access',
    image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&h=400&fit=crop'
  },
  { 
    icon: '▽', 
    name: 'Soil Scoop', 
    description: 'Precise soil placement around roots',
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=400&h=400&fit=crop'
  },
  { 
    icon: '◈', 
    name: 'Knob Cutter', 
    description: 'Removes knobs and creates hollows',
    image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=400&h=400&fit=crop'
  },
];

const Instruments = () => {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const items = itemsRef.current;

      // Function to get current values based on viewport
      const getScrollValues = () => {
        const vw = window.innerWidth;
        let sidebarWidth, itemWidth;
        
        if (vw <= 480) {
          sidebarWidth = 44;
          itemWidth = 160;
        } else if (vw <= 768) {
          sidebarWidth = 48;
          itemWidth = 200;
        } else if (vw <= 1024) {
          sidebarWidth = 56;
          itemWidth = 260;
        } else {
          sidebarWidth = 56;
          itemWidth = 300;
        }
        
        const availableWidth = vw - sidebarWidth;
        const gap = 1;
        const paddingRight = 100;
        const totalTrackWidth = (items.length * itemWidth) + ((items.length - 1) * gap) + paddingRight;
        const scrollDistance = Math.max(0, totalTrackWidth - availableWidth);
        
        return { scrollDistance, totalTrackWidth };
      };
      
      const { scrollDistance, totalTrackWidth } = getScrollValues();
      
      gsap.to(track, {
        x: () => -getScrollValues().scrollDistance,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${getScrollValues().totalTrackWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        }
      });

      // Animate items in
      items.forEach((item, index) => {
        gsap.to(item, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: index * 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="instruments-section" id="tools" ref={sectionRef}>
      <div className="instruments-pin" ref={pinRef}>
        <div className="section-label">Essential Tools</div>
        <h2 className="section-title">The Art of Precision</h2>
        <div className="instruments-track" ref={trackRef}>
          {toolsData.map((item, index) => (
            <div 
              key={item.name}
              className="instrument-item"
              ref={el => itemsRef.current[index] = el}
            >
              <div className="instrument-image">
                <img 
                  src={item.image} 
                  alt={item.name}
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <div className="instrument-icon">{item.icon}</div>
              </div>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Instruments;
