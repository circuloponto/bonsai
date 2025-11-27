import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, Users, Layers, Leaf, Scissors, Instagram, Twitter, Youtube } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const navItems = [
  { id: 'history', icon: Clock, label: 'History' },
  { id: 'tools', icon: Scissors, label: 'Tools' },
  { id: 'masters', icon: Users, label: 'Masters' },
  { id: 'styles', icon: Layers, label: 'Styles' },
  { id: 'philosophy', icon: Leaf, label: 'Philosophy' },
];

const socialItems = [
  { icon: Instagram, label: 'Instagram', url: '#' },
  { icon: Twitter, label: 'Twitter', url: '#' },
  { icon: Youtube, label: 'Youtube', url: '#' },
];

const Navigation = () => {
  const navRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0, duration: 1, delay: 1.5, ease: 'power3.out' }
    );
  }, []);

  const navigateToSection = (e, sectionId, isHome = false) => {
    e.preventDefault();
    
    const overlay = document.createElement('div');
    overlay.className = 'nav-transition-overlay';
    document.body.appendChild(overlay);

    gsap.fromTo(overlay,
      { yPercent: 100 },
      { 
        yPercent: 0, 
        duration: 0.4, 
        ease: 'power3.inOut',
        onComplete: () => {
          // First scroll to top to reset all pinned sections
          window.scrollTo(0, 0);
          ScrollTrigger.refresh();
          
          // Then scroll to target if not home
          if (!isHome) {
            setTimeout(() => {
              const element = document.getElementById(sectionId);
              if (element) {
                window.scrollTo(0, element.offsetTop);
                ScrollTrigger.refresh();
              }
            }, 50);
          }

          gsap.to(overlay, {
            yPercent: -100,
            duration: 0.4,
            ease: 'power3.inOut',
            delay: 0.1,
            onComplete: () => {
              overlay.remove();
            }
          });
        }
      }
    );
  };

  return (
    <nav className="nav-sidebar" ref={navRef}>
      <a
        href="#"
        className="nav-logo"
        onClick={(e) => navigateToSection(e, 'home', true)}
      >
        盆栽
      </a>
      
      <div className="nav-items">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="nav-item"
            onClick={(e) => navigateToSection(e, item.id)}
          >
            <span className="nav-icon">
              <item.icon size={18} strokeWidth={1.5} />
            </span>
            <span className="nav-label">{item.label}</span>
          </a>
        ))}
      </div>

      <div className="nav-social">
        {socialItems.map((item) => (
          <a
            key={item.label}
            href={item.url}
            className="nav-social-item"
            target="_blank"
            rel="noopener noreferrer"
          >
            <item.icon size={16} strokeWidth={1.5} />
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;
