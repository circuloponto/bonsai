import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import kimuraImg from '../assets/img/Masahiko Kimura.jpg';
import kawamotoImg from '../assets/img/Toshio Kawamoto.jpeg';
import kobayashiImg from '../assets/img/Kunio Kobayashi.jpg';

gsap.registerPlugin(ScrollTrigger);

const mastersData = [
  {
    id: 'naka',
    initials: 'JN',
    name: 'John Yoshio Naka',
    role: 'The Father of American Bonsai',
    years: '1914 — 2004',
    bio: 'Born in Colorado, trained in Japan. Naka\'s book "Bonsai Techniques" became the bible of Western bonsai. His masterpiece, "Goshin" (Protector of the Spirit), a forest of eleven Foemina junipers, now resides at the National Bonsai Museum.',
    gradient: 'linear-gradient(135deg, #1a2e1a 0%, #2d4a2d 100%)',
    image: 'https://upload.wikimedia.org/wikipedia/commons/3/3f/Naka-with-goshin.jpg'
  },
  {
    id: 'kimura',
    initials: 'MK',
    name: 'Masahiko Kimura',
    role: 'The Magician',
    years: '1940 — Present',
    bio: 'Revolutionary artist who broke traditional rules. Known for dramatic deadwood features and bold styling. His creations sell for hundreds of thousands of dollars. Called "The Magician" for his ability to transform any material into art.',
    gradient: 'linear-gradient(135deg, #2d3a2d 0%, #4a5c4a 100%)',
    image: kimuraImg
  },
  {
    id: 'kawamoto',
    initials: 'TK',
    name: 'Toshio Kawamoto',
    role: 'Saikei Pioneer',
    years: '1910 — 1999',
    bio: 'Creator of Saikei—living landscapes that combine trees, rocks, and ground cover. His work democratized bonsai, showing that beautiful compositions could be created quickly with young material.',
    gradient: 'linear-gradient(135deg, #1a2a1a 0%, #3d5a3d 100%)',
    image: kawamotoImg
  },
  {
    id: 'kobayashi',
    initials: 'KK',
    name: 'Kunio Kobayashi',
    role: 'Four-Time Prime Minister\'s Award Winner',
    years: '1948 — Present',
    bio: 'Owner of Shunka-en museum in Tokyo. Has won the prestigious Prime Minister\'s Award four times—more than any other artist. His museum houses over 1,000 bonsai, including trees over 1,000 years old.',
    gradient: 'linear-gradient(135deg, #0f1f0f 0%, #1a3a1a 100%)',
    image: kobayashiImg
  }
];

const Members = () => {
  const sectionRef = useRef(null);
  const introRef = useRef(null);
  const horizontalRef = useRef(null);
  const trackRef = useRef(null);
  const slidesRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const slides = slidesRef.current;
      
      // Function to get current values based on viewport
      const getScrollValues = () => {
        const vw = window.innerWidth;
        let sidebarWidth = 56;
        if (vw <= 480) sidebarWidth = 44;
        else if (vw <= 768) sidebarWidth = 48;
        
        const slideWidth = vw - sidebarWidth;
        const totalWidth = slides.length * slideWidth;
        const scrollDistance = totalWidth - slideWidth;
        
        return { scrollDistance, totalWidth, slideWidth };
      };

      // Animate intro
      gsap.fromTo(introRef.current.querySelectorAll('.section-label, .section-title'),
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: introRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Horizontal scroll for members
      const scrollTween = gsap.to(track, {
        x: () => -getScrollValues().scrollDistance,
        ease: 'none',
        scrollTrigger: {
          trigger: horizontalRef.current,
          start: 'top top',
          end: () => `+=${getScrollValues().totalWidth}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        }
      });

      // Animate each slide content
      slides.forEach((slide, index) => {
        const visual = slide.querySelector('.member-visual');
        const info = slide.querySelector('.member-info');
        const initials = slide.querySelector('.member-initials');

        // Parallax on visual
        gsap.fromTo(visual,
          { x: 100, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.5,
            scrollTrigger: {
              trigger: slide,
              containerAnimation: scrollTween,
              start: 'left 80%',
              end: 'left 30%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        // Stagger info elements
        gsap.fromTo(info.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.1,
            scrollTrigger: {
              trigger: slide,
              containerAnimation: scrollTween,
              start: 'left 70%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        // Scale initials
        gsap.fromTo(initials,
          { scale: 0.5, opacity: 0 },
          {
            scale: 1,
            opacity: 0.6,
            duration: 0.6,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: slide,
              containerAnimation: scrollTween,
              start: 'left 60%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="members-section" id="masters" ref={sectionRef}>
      <div className="members-intro" ref={introRef}>
        <div>
          <div className="section-label">Living Legends</div>
          <h2 className="section-title">The Masters</h2>
        </div>
      </div>
      
      <div className="members-horizontal" ref={horizontalRef}>
        <div className="members-track" ref={trackRef}>
          {mastersData.map((master, index) => (
            <div 
              key={master.id}
              className="member-slide"
              ref={el => slidesRef.current[index] = el}
            >
              <div className="member-visual">
                <div className="member-image" style={{ background: master.gradient }}>
                  <img 
                    src={master.image} 
                    alt={master.name}
                    className="member-photo"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                  <div className="member-overlay"></div>
                </div>
              </div>
              <div className="member-info">
                <div className="member-role">{master.role}</div>
                <h3 className="member-name">{master.name}</h3>
                <p className="member-bio">{master.bio}</p>
                <div className="member-years">{master.years}</div>
              </div>
              <div className="member-index">0{index + 1} / 0{mastersData.length}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Members;
