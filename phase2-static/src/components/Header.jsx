import React from 'react';
import Card from './Card';

const Header = ({ data }) => {
  const { name, title, photo, contacts } = data;

  const getContactLink = (contact) => {
    switch (contact.type) {
      case 'email':
        return `mailto:${contact.value}`;
      case 'phone':
        // 简单的正则处理，去掉电话号码中的非数字字符
        return `tel:${contact.value.replace(/[^\d]/g, '')}`;
      case 'github':
        return contact.value.startsWith('http') ? contact.value : `https://github.com/${contact.value}/`;
      case 'url':
        return contact.value;
      default:
        return null;
    }
  };

  // 核心修复：更稳健的图标类名生成函数
  const getIconClass = (iconStr) => {
    // 1. 如果数据里已经写全了 (包含 fa-solid 或 fa-brands)，直接返回
    if (iconStr.includes('fa-solid') || iconStr.includes('fa-brands')) {
      return iconStr;
    }
    
    // 2. 判断是否为品牌图标
    const isBrand = 
      iconStr.includes('github') || 
      iconStr.includes('qq') || 
      iconStr.includes('kaggle') || 
      iconStr.includes('weixin');

    // 3. 拼接正确的前缀
    // 如果是品牌 -> fa-brands fa-github
    // 如果是普通 -> fa-solid fa-envelope
    return `${isBrand ? 'fa-brands' : 'fa-solid'} ${iconStr}`;
  };

  return (
    <Card className="profile-section fade-in" delay={0.1}>
      <header className="profile-header">
        <img 
          src={photo} 
          alt={name} 
          className="profile-photo"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/160x200?text=Photo';
          }}
        />
        <div className="profile-info">
          <h1>{name}</h1>
          <div className="profile-subtitle">
            <i className="fa-solid fa-university"></i> {title}
          </div>
          <div className="contact-grid">
            {contacts.map((contact, index) => (
              <div 
                key={index} 
                className="contact-item"
                // 保持你原本对 Kaggle 的特殊排版
                style={contact.label === 'Kaggle' ? { gridColumn: '1 / -1' } : {}}
              >
                {/* ▼▼▼▼▼▼ 修复点：使用新的类名生成逻辑 ▼▼▼▼▼▼ */}
                <i className={getIconClass(contact.icon)}></i>
                {/* ▲▲▲▲▲▲ 修复点结束 ▲▲▲▲▲▲ */}
                
                <span>
                  {contact.label}：
                  {getContactLink(contact) ? (
                    <a 
                      href={getContactLink(contact)} 
                      target={contact.type === 'url' || contact.type === 'github' ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                      className="link-underline"
                    >
                      {contact.value}
                    </a>
                  ) : (
                    contact.value
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      </header>
    </Card>
  );
};

export default Header;