import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import chokkanImg from '../assets/img/chokkan.jpeg';
import shakanImg from '../assets/img/shankan.webp';
import kengaiImg from '../assets/img/kengai.webp';
import bunjinImg from '../assets/img/bunjin.jpg';
import sokanImg from '../assets/img/sokan.jpg';
import yoseueImg from '../assets/img/Yose-ue.jpg';
import ishitsukiImg from '../assets/img/Ishitsuki.jpeg';
import windsweptImg from '../assets/img/windswept.jpg';

gsap.registerPlugin(ScrollTrigger);

const stylesData = [
  {
    year: '直幹',
    title: 'Chokkan — Formal Upright',
    label: 'Classic Style',
    description: 'The trunk grows perfectly straight and vertical, tapering evenly from base to apex. Branches are symmetrically arranged, becoming shorter toward the top. Represents strength and dignity.',
    image: chokkanImg,
    fallbackGradient: 'linear-gradient(135deg, #1a2e1a 0%, #2d4a2d 100%)'
  },
  {
    year: '斜幹',
    title: 'Shakan — Slanting',
    label: 'Dynamic Style',
    description: 'The trunk grows at an angle between 60-80 degrees from vertical, as if shaped by prevailing winds. Creates a sense of movement and resilience against natural forces.',
    image: shakanImg,
    fallbackGradient: 'linear-gradient(135deg, #2d3a2d 0%, #4a5c4a 100%)'
  },
  {
    year: '懸崖',
    title: 'Kengai — Cascade',
    label: 'Dramatic Style',
    description: 'The trunk cascades dramatically below the base of the pot, mimicking trees growing on cliff faces. The apex reaches below the container, creating breathtaking visual tension.',
    image: kengaiImg,
    fallbackGradient: 'linear-gradient(135deg, #1a2a1a 0%, #3d5a3d 100%)'
  },
  {
    year: '文人',
    title: 'Bunjin — Literati',
    label: 'Artistic Style',
    description: 'Inspired by ancient Chinese paintings. A tall, slender trunk with minimal branching, mostly near the apex. Embodies the aesthetic of scholarly simplicity and elegant restraint.',
    image: bunjinImg,
    fallbackGradient: 'linear-gradient(135deg, #0f1f0f 0%, #1a3a1a 100%)'
  },
  {
    year: '双幹',
    title: 'Sokan — Twin Trunk',
    label: 'Harmony Style',
    description: 'Two trunks emerge from a single root system, one dominant and one subordinate. Represents the relationship between parent and child, or the balance of yin and yang.',
    image: sokanImg,
    fallbackGradient: 'linear-gradient(135deg, #1a2e1a 0%, #2d4a2d 100%)'
  },
  {
    year: '寄植',
    title: 'Yose-ue — Forest',
    label: 'Landscape Style',
    description: 'Multiple trees planted together to create a miniature forest. Odd numbers are traditional. Trees of varying heights create depth and perspective, evoking woodland scenes.',
    image: yoseueImg,
    fallbackGradient: 'linear-gradient(135deg, #2d3a2d 0%, #4a5c4a 100%)'
  },
  {
    year: '石付',
    title: 'Ishitsuki — Root Over Rock',
    label: 'Natural Style',
    description: 'Roots grow over and around a rock before entering the soil. Represents trees growing on mountainsides, their roots gripping stone for survival. A testament to nature\'s persistence.',
    image: ishitsukiImg,
    fallbackGradient: 'linear-gradient(135deg, #1a2a1a 0%, #3d5a3d 100%)'
  },
  {
    year: '吹流',
    title: 'Fukinagashi — Windswept',
    label: 'Expressive Style',
    description: 'All branches sweep dramatically to one side, as if shaped by constant coastal winds. The most dynamic style, capturing a moment of nature\'s raw power frozen in time.',
    image: windsweptImg,
    fallbackGradient: 'linear-gradient(135deg, #0f1f0f 0%, #1a3a1a 100%)'
  }
];

const Discography = () => {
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
      gsap.fromTo(introRef.current.querySelectorAll('.section-label, .section-title, .section-subtitle'),
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: introRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Horizontal scroll for albums
      const scrollTween = gsap.to(track, {
        x: () => -getScrollValues().scrollDistance,
        ease: 'none',
        scrollTrigger: {
          trigger: horizontalRef.current,
          start: 'top top',
          end: () => `+=${getScrollValues().scrollDistance}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        }
      });

      // Animate each album slide
      slides.forEach((slide, index) => {
        const cover = slide.querySelector('.album-cover-large');
        const info = slide.querySelector('.album-info');
        const number = slide.querySelector('.album-number');

        // Cover slides in
        gsap.fromTo(cover,
          { x: 150, opacity: 0, rotation: 5 },
          {
            x: 0,
            opacity: 1,
            rotation: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: slide,
              containerAnimation: scrollTween,
              start: 'left 90%',
              end: 'left 50%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        // Info fades in
        gsap.fromTo(info.children,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.1,
            scrollTrigger: {
              trigger: slide,
              containerAnimation: scrollTween,
              start: 'left 70%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        // Number parallax
        gsap.fromTo(number,
          { x: 200 },
          {
            x: -200,
            ease: 'none',
            scrollTrigger: {
              trigger: slide,
              containerAnimation: scrollTween,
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
    <section className="discography-section" id="styles" ref={sectionRef}>
      <div className="discography-intro" ref={introRef}>
        <div>
          <div className="section-label">Traditional Forms</div>
          <h2 className="section-title">The Styles</h2>
          <p className="section-subtitle">Eight classical forms that define the art of bonsai</p>
        </div>
      </div>
      
      <div className="albums-horizontal" ref={horizontalRef}>
        <div className="albums-track" ref={trackRef}>
          {stylesData.map((style, index) => (
            <div 
              key={style.year}
              className="album-slide"
              ref={el => slidesRef.current[index] = el}
            >
              <div className="album-display">
                <div className="album-cover-large">
                  <img 
                    src={style.image} 
                    alt={style.title}
                    className="cover-art-img"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="cover-art" style={{ background: style.fallbackGradient, display: 'none' }}>
                    <div className="album-number">0{index + 1}</div>
                  </div>
                  <div className="cover-overlay"></div>
                </div>
                <div className="album-info">
                  <div className="album-year">{style.year}</div>
                  <h3>{style.title}</h3>
                  <p>{style.description}</p>
                  <div className="album-label-text">{style.label}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Discography;
