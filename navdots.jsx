import React, { useEffect, useState } from 'react';

// A slim dot-nav (common on premium landing pages) so visitors always know
// where they are in the scroll journey and can jump straight to a section.
const NavDots = ({ sections }) => {
  const [active, setActive] = useState(sections[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="nav-dots" aria-label="Section navigation">
      {sections.map((id) => (
        <button
          key={id}
          className={`nav-dot ${active === id ? 'active' : ''}`}
          onClick={() => scrollTo(id)}
          aria-label={`Go to ${id} section`}
          aria-current={active === id}
        >
          <span className="nav-dot-label">{id}</span>
        </button>
      ))}
    </nav>
  );
};

export default NavDots;