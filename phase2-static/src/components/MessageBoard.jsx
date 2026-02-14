// src/components/MessageBoard.jsx
import React, { useState, useEffect, useRef } from 'react';
import Card from './Card';
import Button from './Button';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Link } from 'react-router-dom'; // ✅ 新增

const MessageBoard = () => {
  const [messages, setMessages] = useLocalStorage('resume_messages', []);
  const [nickname, setNickname] = useState('');
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const messageListRef = useRef(null);

  // 表单验证
  const validateForm = () => {
    const newErrors = {};
    
    if (!nickname.trim()) {
      newErrors.nickname = '请输入您的昵称';
    } else if (nickname.trim().length < 2) {
      newErrors.nickname = '昵称至少需要2个字符';
    } else if (nickname.trim().length > 20) {
      newErrors.nickname = '昵称不能超过20个字符';
    }

    if (!content.trim()) {
      newErrors.content = '请输入留言内容';
    } else if (content.trim().length < 5) {
      newErrors.content = '留言内容至少需要5个字符';
    } else if (content.trim().length > 500) {
      newErrors.content = '留言内容不能超过500个字符';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 提交留言
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);

    const newMessage = {
      id: Date.now(),
      nickname: nickname.trim(),
      content: content.trim(),
      timestamp: new Date().toLocaleString('zh-CN')
    };

    // 模拟提交延迟
    setTimeout(() => {
      setMessages(prev => [newMessage, ...prev]);
      setNickname('');
      setContent('');
      setErrors({});
      setIsSubmitting(false);
    }, 500);
  };

  // 自动滚动留言列表
  useEffect(() => {
    if (messageListRef.current && messages.length > 0) {
      // 新留言时滚动到顶部
      messageListRef.current.scrollTop = 0;
    }
  }, [messages.length]);

  // 留言滚动动画
  useEffect(() => {
    const messageList = messageListRef.current;
    if (!messageList || messages.length <= 3) return;

    let scrollInterval;
    let isPaused = false;

    const startScroll = () => {
      scrollInterval = setInterval(() => {
        if (!isPaused && messageList) {
          messageList.scrollTop += 1;
          
          // 滚动到底部时重置
          if (messageList.scrollTop >= messageList.scrollHeight - messageList.clientHeight) {
            messageList.scrollTop = 0;
          }
        }
      }, 50);
    };

    const handleMouseEnter = () => {
      isPaused = true;
    };

    const handleMouseLeave = () => {
      isPaused = false;
    };

    messageList.addEventListener('mouseenter', handleMouseEnter);
    messageList.addEventListener('mouseleave', handleMouseLeave);

    startScroll();

    return () => {
      clearInterval(scrollInterval);
      messageList.removeEventListener('mouseenter', handleMouseEnter);
      messageList.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [messages.length]);

  return (
    <Card className="fade-in" delay={0.8}>
      <section id="messages">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>
          <i className="fa-solid fa-comments"></i>
          留言板
        </h2>

         {/* ✅ 新增：点击跳转到全部留言页 */}
        <Link 
          to="/messages" 
          className="btn btn-outline"
          style={{ padding: '6px 14px', fontSize: '0.9rem' }}
        >
          查看全部留言 →
        </Link>
      </div>

        {/* 留言表单 */}
        <form className="message-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="nickname">
              <i className="fa-solid fa-user"></i> 昵称
            </label>
            <input
              type="text"
              id="nickname"
              value={nickname}
              onChange={(e) => {
                setNickname(e.target.value);
                if (errors.nickname) {
                  setErrors(prev => ({ ...prev, nickname: '' }));
                }
              }}
              placeholder="请输入您的昵称"
              className={errors.nickname ? 'error' : ''}
            />
            {errors.nickname && (
              <span className="error-message">{errors.nickname}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="content">
              <i className="fa-solid fa-message"></i> 留言内容
            </label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                if (errors.content) {
                  setErrors(prev => ({ ...prev, content: '' }));
                }
              }}
              placeholder="请写下您的留言..."
              rows={4}
              className={errors.content ? 'error' : ''}
            />
            {errors.content && (
              <span className="error-message">{errors.content}</span>
            )}
            <span className="char-count">{content.length}/500</span>
          </div>

          <Button 
            type="submit" 
            variant="primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <i className="fa-solid fa-spinner fa-spin"></i> 提交中...
              </>
            ) : (
              <>
                <i className="fa-solid fa-paper-plane"></i> 发表留言
              </>
            )}
          </Button>
        </form>

        {/* 留言列表 */}
        <div className="message-list-container">
          <h3>
            <i className="fa-solid fa-list"></i> 
            留言列表 ({messages.length})
          </h3>
          
          {messages.length === 0 ? (
            <div className="no-messages">
              <i className="fa-solid fa-comment-slash"></i>
              <p>暂无留言，快来成为第一个留言的人吧！</p>
            </div>
          ) : (
            <div className="message-list" ref={messageListRef}>
              {messages.map((msg, index) => (
                <div 
                  key={msg.id} 
                  className="message-item"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="message-header">
                    <span className="message-author">
                      <i className="fa-solid fa-user-circle"></i> {msg.nickname}
                    </span>
                    <span className="message-time">
                      <i className="fa-regular fa-clock"></i> {msg.timestamp}
                    </span>
                  </div>
                  <div className="message-content">{msg.content}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </Card>
  );
};

export default MessageBoard;