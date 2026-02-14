import React, { useState, useEffect } from 'react';

const Navigation = ({ darkMode, toggleDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { id: 'about', icon: 'fa-user', label: '关于我' },
    { id: 'skills', icon: 'fa-screwdriver-wrench', label: '技能' },
    { id: 'education', icon: 'fa-graduation-cap', label: '教育经历' },
    { id: 'projects', icon: 'fa-code-branch', label: '项目经历' },
    { id: 'honors', icon: 'fa-trophy', label: '荣誉奖项' },
    { id: 'hobbies', icon: 'fa-heart', label: '兴趣爱好' },
    { id: 'messages', icon: 'fa-comments', label: '留言板' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      <div 
        className={`overlay ${isMenuOpen ? 'active' : ''}`}
        onClick={() => setIsMenuOpen(false)}
      />

      <nav className={`nav ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <button 
            className="menu-toggle"
            onClick={() => setIsMenuOpen(true)}
            aria-label="打开菜单"
          >
            <i className="fa-solid fa-bars"></i>
          </button>

          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li className="close-btn-container">
              <button 
                className="menu-close"
                onClick={() => setIsMenuOpen(false)}
                aria-label="关闭菜单"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </li>

            {navItems.map(item => (
              <li key={item.id}>
                <a 
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                >
                  <i className={`fa-solid ${item.icon}`}></i>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button 
            className="theme-toggle"
            onClick={toggleDarkMode}
            aria-label={darkMode ? '切换到亮色模式' : '切换到暗黑模式'}
          >
            <i className={`fa-solid ${darkMode ? 'fa-sun' : 'fa-moon'}`}></i>
          </button>
        </div>
      </nav>
    </>
  );
};

export default Navigation;