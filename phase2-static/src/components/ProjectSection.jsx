import React, { useState, useEffect, useRef } from 'react';
import Card from './Card';

const ProjectSection = ({ projects }) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // 懒加载：滚动到可见区域才显示
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // 只触发一次
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef}>
      <Card className={`fade-in ${isVisible ? 'visible' : 'hidden-lazy'}`} delay={0.5}>
        <section id="projects">
          <h2>
            <i className="fa-solid fa-laptop-code"></i>
            项目经历
          </h2>
          
          {isVisible && projects.map((project, index) => (
            <div key={index} className="timeline-item project-card">
              <div className="item-header">
                <span className="item-title">{project.title}</span>
                <span className="item-meta">
                  <i className="fa-regular fa-calendar"></i> {project.period}
                </span>
              </div>
              <ul className="project-details">
                {project.details.map((detail, idx) => (
                  <li key={idx} dangerouslySetInnerHTML={{ __html: detail }} />
                ))}
              </ul>
            </div>
          ))}
        </section>
      </Card>
    </div>
  );
};

export default ProjectSection;