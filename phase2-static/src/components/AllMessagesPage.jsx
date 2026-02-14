// src/components/AllMessagesPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AllMessagesPage = () => {
  const [messages] = useLocalStorage('resume_messages', []); // 注意：键名与 MessageBoard 一致！

  const formatDate = (timestamp) => {
    // 示例：'2025年4月5日 14:30'
    const d = new Date(timestamp);
    return d.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="container" style={{ paddingTop: '40px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>
          <i className="fa-solid fa-comments"></i> 全部留言 ({messages.length})
        </h2>
        <Link 
          to="/" 
          className="btn btn-secondary"
          style={{ padding: '6px 16px', fontSize: '0.9rem' }}
        >
          <i className="fa-solid fa-arrow-left"></i> 返回主页
        </Link>
      </div>

      {messages.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '50px' }}>
          <i className="fa-solid fa-comment-slash" style={{ fontSize: '3rem', opacity: 0.3, marginBottom: '16px' }}></i>
          <p style={{ color: 'var(--color-text-light)' }}>暂无留言～</p>
          <p>欢迎回到主页，在留言板写下你的第一句话 ✨</p>
        </div>
      ) : (
        messages.map((msg) => (
          <div key={msg.id} className="card message-item">
            <div className="message-header" style={{ marginBottom: '10px' }}>
              <span className="message-author">
                <i className="fa-solid fa-user-circle"></i> {msg.nickname}
              </span>
              <span className="message-time">
                <i className="fa-regular fa-clock"></i> {formatDate(msg.timestamp)}
              </span>
            </div>
            <div className="message-content">{msg.content}</div>
          </div>
        ))
      )}
    </div>
  );
};

export default AllMessagesPage;