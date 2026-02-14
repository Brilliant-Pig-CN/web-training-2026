import React, { useState } from 'react';
import Card from './Card';

// 技能卡片组件
const SkillCard = ({ skill, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="skill-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      // 保留依次浮现的进场效果
      style={{ animationDelay: `${index * 0.1}s` }} 
    >
      <i 
        // 这里的逻辑是为了兼容 fontawesome 的不同前缀 (brands vs solid)
        className={`${skill.icon.includes('fa-') ? '' : 'fa-solid '}${skill.icon.includes('python') || skill.icon.includes('js') || skill.icon.includes('react') || skill.icon.includes('node') || skill.icon.includes('html5') ? 'fa-brands ' : 'fa-solid '}${skill.icon} skill-icon`}
        style={{ color: isHovered ? skill.color : 'var(--color-primary)' }}
      ></i>
      
      {/* 技能名称 */}
      <span className="skill-name" style={{ marginTop: '0.5rem', display: 'block' }}>
        {skill.name}
      </span>
    </div>
  );
};

const SkillSection = ({ skills }) => {
  return (
    <Card className="fade-in" delay={0.3}>
      <section id="skills">
        <h2>
          <i className="fa-solid fa-layer-group"></i>
          技能
        </h2>

        {/* 技能卡片网格 */}
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <SkillCard 
              key={skill.name} 
              skill={skill} 
              index={index}
            />
          ))}
        </div>
      </section>
    </Card>
  );
};

export default SkillSection;