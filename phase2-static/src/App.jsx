import React, { useEffect } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Routes, Route } from 'react-router-dom'; // ✅ 新增

// 导入组件（保持原样）
import Navigation from './components/Navigation';
import Header from './components/Header';
import AboutSection from './components/AboutSection';
import SkillSection from './components/SkillSection';
import EducationSection from './components/EducationSection';
import ProjectSection from './components/ProjectSection';
import HonorSection from './components/HonorSection';
import HobbySection from './components/HobbySection';
import MessageBoard from './components/MessageBoard';
import BackToTop from './components/BackToTop';
import Footer from './components/Footer';
import PigProgressBar from './components/PigProgressBar';

// 数据导入（保持原样）
import { 
  profileData, 
  aboutData, 
  skillsData, 
  educationData, 
  projectsData, 
  honorsData, 
  hobbiesData 
} from './data/data';

import './index.css';

// ✅ 新增：导入新页面
import AllMessagesPage from './components/AllMessagesPage';

function App() {
  const [darkMode, setDarkMode] = useLocalStorage('resume_darkMode', false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [darkMode]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'd' && e.ctrlKey) {
        e.preventDefault();
        toggleDarkMode();
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        document.title = '👋 回来看看吧';
      } else {
        document.title = '🎈 陈明珠 - 个人简历';
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('keydown', handleKeyPress);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [darkMode]);

  return (
    <div className="app">
      {/* 导航栏 */}
      <Navigation darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      {/* 主容器：用 Routes 实现路由 */}
      <main className="container">
        <Routes>
          {/* 👇 主页：渲染所有 Section + MessageBoard */}
          <Route
            path="/"
            element={
              <>
                <Header data={profileData} />
                <AboutSection about={aboutData} />
                <SkillSection skills={skillsData} />
                <EducationSection education={educationData} />
                <ProjectSection projects={projectsData} />
                <HonorSection honors={honorsData} />
                <HobbySection hobbies={hobbiesData} />
                <MessageBoard />
              </>
            }
          />

          {/* 👇 全部留言页 */}
          <Route path="/messages" element={<AllMessagesPage />} />
        </Routes>
      </main>

      {/* 底部全局组件（保持不变） */}
      <Footer />
      <BackToTop />
      <PigProgressBar />
    </div>
  );
}

export default App;