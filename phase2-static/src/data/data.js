import myPhoto from '../assets/photo.jpg'
export const profileData = {
  name: "陈明珠",
  title: "中国科学技术大学 · 少年班学院 · 计算机科学与技术本科在读",
  photo: myPhoto,
  contacts: [
    { icon: "fa-envelope", label: "邮箱", value: "chenmingzhu@mail.ustc.edu.cn", type: "email" },
    { icon: "fa-github", label: "GitHub", value: "Brilliant-Pig-CN", type: "github" },
    { icon: "fa-phone", label: "手机", value: "191-4675-2024", type: "phone" },
    { icon: "fa-qq", label: "QQ", value: "1394118079" },
    { icon: "fa-kaggle", label: "Kaggle", value: "https://www.kaggle.com/brilliantpig", type: "url" }
  ]
};

export const aboutData = {
  title: "关于我",
  content: [
    "就读于中国科学技术大学少年班学院，专业为计算机科学与技术。",
    "具备扎实的数理基础与算法能力，以人工智能（AI）为核心发展方向。",
    "本人自主学习能力强，能够快速学习、实践、运用所学知识。"
  ]
};

export const skillsData = [
  { name: "Python", icon: "fa-python", level: 90, color: "#3776AB" },
  { name: "C / C++", icon: "fa-file-code", level: 85, color: "#00599C" },
  { name: "Verilog", icon: "fa-microchip", level: 70, color: "#2E8B57" },
  { name: "JavaScript / TS", icon: "fa-js", level: 80, color: "#F7DF1E" },
  { name: "React.js", icon: "fa-react", level: 85, color: "#61DAFB" },
  { name: "Node.js", icon: "fa-node", level: 75, color: "#339933" },
  { name: "HTML5 / CSS3", icon: "fa-html5", level: 90, color: "#E34F26" },
  { name: "LaTeX", icon: "fa-square-root-variable", level: 80, color: "#008080" }
];

export const educationData = [
  {
    school: "中国科学技术大学",
    period: "2024 - 2028",
    major: "少年班学院 | 计算机科学与技术",
    courses: "主修课程：人工智能数学原理与算法、数据结构、人工智能与机器学习基础"
  }
];

export const projectsData = [
  {
    title: "新荷学者：基于感知校正的多模态大模型推理优化研究",
    period: "2025.09 - 至今",
    details: [
      "针对多模态大模型（MLLM）在复杂推理任务中因感知偏差导致的逻辑链崩塌问题，提出一种基于强化学习的协同优化方案。",
      "提出 <strong>Mixed-Policy GRPO 算法</strong>，打破传统 GRPO 仅依赖 On-policy 数据的局限，引入 Off-policy 高质量感知轨迹进行联合优势估计。",
      "推导并实现 Off-policy 重要性采样比率校正机制，有效解决了目标策略与行为策略的分布差异，在训练中纠正高置信度的感知错误。",
      "设计基于 Policy Shaping 的正则化项，通过压缩重要性权重变换，解决混合策略训练中的熵崩溃（Entropy Collapse）问题，显著提升模型探索能力与推理鲁棒性。"
    ]
  }
];

export const honorsData = [
  { title: "第二届全球数智教育创新大赛 AI for Science赛道高性能优化组银奖", date: "2025年11月", color: "#7F8EA0" },
  { title: "长三角研究型大学联盟-联合汽车电子USP创新营优秀学员", date: "2025年8月", color: "#AF5D63" },
  { title: "优秀学生奖学金金奖", date: "2024年12月", color: "#e6c92e" },
  { title: "2024 EXCELLENT NEW STUDENT AWARD", date: "2024年", color: "#AF5D63" }
];

export const hobbiesData = [
  { name: "乒乓球", icon: "fa-table-tennis-paddle-ball" },
  { name: "唱歌", icon: "fa-microphone-lines" },
  { name: "弹钢琴", icon: "fa-music" },
  { name: "阅读", icon: "fa-book-open" }
];