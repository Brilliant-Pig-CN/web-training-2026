import React, { useState, useEffect } from 'react';

const PigProgressBar = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  // 定义爱心和对应的颜色，用于生成渐变背景
  const checkpoints = [
    { emoji: '💚', color: '#A9CBAA' }, // 绿
    { emoji: '💛', color: '#FDDAA6' }, // 黄
    { emoji: '💜', color: '#D6BADC' }, // 紫
    { emoji: '❤️', color: '#72333C' }, // 红
    { emoji: '🩵', color: '#D1F3FF' }, // 浅蓝
    { emoji: '🖤', color: '#2A2628' }, // 黑
    { emoji: '🩷', color: '#FBB3D1' }, // 粉 (调整为近似暖色)
    { emoji: '🩶', color: '#D5D5D5' }, // 灰
    { emoji: '🤎', color: '#E0C9AF' }, // 棕
    { emoji: '💙', color: '#1F2E43' }, // 蓝
    { emoji: '🤍', color: '#EEEDEB' }, // 白
    { emoji: '🧡', color: '#F15F22' }, // 橙
  ];

  // 计算滚动进度
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      
      if (totalHeight === 0) return;

      const progress = (currentScroll / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 生成渐变色字符串
  const gradientColors = checkpoints.map(c => c.color).join(', ');

  return (
    <div className="pig-progress-container">
      {/* 渐变色轨道线 */}
      <div 
        className="progress-track"
        style={{ background: `linear-gradient(to right, ${gradientColors})` }}
      ></div>

      {/* 所有的爱心节点 */}
      <div className="checkpoints-container">
        {checkpoints.map((point, index) => (
          <span key={index} className="checkpoint-emoji" style={{ left: `${(index / (checkpoints.length)) * 90 + 5}%` }}>
            {point.emoji}
          </span>
        ))}
        {/* 终点的手势 */}
        {/* <span className="checkpoint-emoji end-emoji">🫶</span> */}
      </div>

      {/* 奔跑的小猪 */}
      <div 
        className="running-pig" 
        style={{ left: `${scrollProgress}%` }}
      >
        <div className="pig-emoji">🐷</div>
        {/* 小猪脚下的阴影 */}
        <div className="pig-shadow"></div>
      </div>
    </div>
  );
};

export default PigProgressBar;