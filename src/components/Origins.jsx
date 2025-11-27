import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const originsData = [
  {
    year: '1988',
    title: 'Birmingham Beginnings',
    description: 'Rosie Cuckston, Matt Eaton, and Andy Weir—childhood friends from Harrogate Grammar School—reunited in Birmingham. At a local supermarket\'s Singles Night, Cuckston met Samantha Owen. Under the temporary name "Hole," they performed with only vocals and a homemade theremin.'
  },
  {
    year: '1992',
    title: 'Gash EP',
    description: 'Their first mini-LP was self-released on Howl Records, sold by mail order and at gigs. Harsh, immediate, and inventive—it caught the attention of record labels and established them as a dedicated experimental force.'
  },
  {
    year: '1993',
    title: 'Too Pure Era',
    description: 'Signing alongside Stereolab, Mouse on Mars, and PJ Harvey, Pram released their debut album: "The Stars Are So Big, The Earth Is So Small... Stay as You Are"—featuring the quarter-hour epic "In Dreams You Too Can Fly."'
  }
];

const Origins = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const titleRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate section title
      gsap.fromTo([labelRef.current, titleRef.current],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Animate cards with parallax effect
      cardsRef.current.forEach((card, index) => {
        gsap.to(card, {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: index * 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        });

        // Parallax on scroll
        gsap.to(card, {
          y: (index % 2 === 0 ? -30 : 30),
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="origins-section" id="origins" ref={sectionRef}>
      <div className="origins-bg parallax-bg"></div>
      <div className="origins-content">
        <div className="section-label" ref={labelRef}>Chapter I</div>
        <h2 className="section-title" ref={titleRef}>Origins</h2>
        <div className="origins-grid">
          {originsData.map((item, index) => (
            <div 
              key={item.year}
              className="origin-card"
              ref={el => cardsRef.current[index] = el}
            >
              <div className="origin-year">{item.year}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Origins;
