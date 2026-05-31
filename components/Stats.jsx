import { useEffect, useRef, useState } from 'react';

const stats = [
  { icon: 'fa-solid fa-user-doctor', end: 85, label: 'Doctors' },
  { icon: 'fa-regular fa-hospital', end: 18, label: 'Departments' },
  { icon: 'fas fa-flask', end: 12, label: 'Research Labs' },
  { icon: 'fas fa-award', end: 150, label: 'Awards' }
];

const Stats = () => {
  const [counts, setCounts] = useState(stats.map(() => 0));
  const animated = useRef(false);

  useEffect(() => {
    const section = document.getElementById('stats');
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          stats.forEach((stat, index) => {
            const start = 0;
            const end = stat.end;
            const duration = 1200;
            const startTime = performance.now();

            const step = (timestamp) => {
              const progress = Math.min((timestamp - startTime) / duration, 1);
              const value = Math.floor(progress * (end - start) + start);
              setCounts((current) => {
                const next = [...current];
                next[index] = value;
                return next;
              });
              if (progress < 1) {
                window.requestAnimationFrame(step);
              }
            };

            window.requestAnimationFrame(step);
          });
          animated.current = true;
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="stats" className="stats section light-background">
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row gy-4">
          {stats.map((item, index) => (
            <div key={item.label} className="col-lg-3 col-md-6 d-flex flex-column align-items-center">
              <i className={item.icon} />
              <div className="stats-item">
                <span>{counts[index]}</span>
                <p>{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
