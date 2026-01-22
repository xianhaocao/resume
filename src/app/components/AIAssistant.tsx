'use client'

import React, { useState, useRef, useEffect } from 'react';
import { ResumeData } from '../constants';

interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

interface AIAssistantProps {
  resumeData: ResumeData;
  onResumeUpdate: (updatedData: ResumeData) => void;
}

export default function AIAssistant({ resumeData, onResumeUpdate }: AIAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: '你好！我是你的AI简历助手。请问你想如何修改你的简历？你可以告诉我你想修改的部分，比如个人信息、项目经历、工作经历等。',
      role: 'assistant',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentAssistantMessage, setCurrentAssistantMessage] = useState<string>('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, currentAssistantMessage]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue.trim(),
      role: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // 模拟流式回答
      await simulateStreamingResponse(inputValue.trim());
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: Date.now().toString(),
        content: '抱歉，我暂时无法处理你的请求，请稍后再试。',
        role: 'assistant',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const simulateStreamingResponse = async (userInput: string) => {
    // 模拟不同类型的请求处理
    let response = '';
    let updatedResume = { ...resumeData };

    if (userInput.includes('修改名字') || userInput.includes('更改姓名')) {
      response = '好的，我已经帮你修改了姓名。';
      updatedResume.name = '李小明';
    } else if (userInput.includes('添加项目') || userInput.includes('新项目')) {
      response = '我已经帮你添加了一个新的项目经历。';
      updatedResume.projects.push({
        time: '2024.01-至今',
        name: 'AI简历助手',
        role: '前端开发',
        description: '一个基于AI的简历生成和修改工具',
        tech: 'React、Next.js、TypeScript、OpenAI API',
        content: [
          '实现了简历预览和PDF导出功能',
          '集成了AI对话助手，支持流式回答',
          '优化了用户界面和交互体验'
        ]
      });
    } else if (userInput.includes('修改个人介绍') || userInput.includes('个人信息')) {
      response = '我已经更新了你的个人介绍。';
      updatedResume.personalInfo = [
        '精通React、Vue等主流前端框架',
        '熟悉TypeScript和现代JavaScript开发',
        '具有大型项目架构设计经验',
        '熟悉微前端架构和模块化开发',
        '具备良好的团队管理和沟通能力',
        '持续学习新技术，关注行业发展趋势',
        '熟悉AI辅助开发工具和大模型应用'
      ];
    } else {
      response = '感谢你的反馈。我是你的AI简历助手，可以帮你修改简历内容，比如个人信息、项目经历、工作经历等。请问你具体想修改哪部分内容？';
    }

    // 模拟流式输出
    let index = 0;
    const messageId = Date.now().toString();

    const interval = setInterval(() => {
      if (index < response.length) {
        setCurrentAssistantMessage(prev => prev + response.charAt(index));
        index++;
      } else {
        clearInterval(interval);
        setMessages(prev => [...prev, {
          id: messageId,
          content: response,
          role: 'assistant',
          timestamp: new Date()
        }]);
        setCurrentAssistantMessage('');
        // 更新简历数据
        onResumeUpdate(updatedResume);
      }
    }, 50);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={{
      position: 'fixed',
      right: '20px',
      bottom: '20px',
      width: '380px',
      maxHeight: '500px',
      backgroundColor: '#fff',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 1000
    }}>
      {/* 头部 */}
      <div style={{
        backgroundColor: '#2563eb',
        color: '#fff',
        padding: '16px',
        borderRadius: '12px 12px 0 0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>AI简历助手</h3>
        <div style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          backgroundColor: '#10b981'
        }} />
      </div>

      {/* 消息列表 */}
      <div style={{
        flex: 1,
        padding: '16px',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        {messages.map((message) => (
          <div
            key={message.id}
            style={{
              alignSelf: message.role === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '80%',
              padding: '10px 14px',
              borderRadius: message.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
              backgroundColor: message.role === 'user' ? '#2563eb' : '#f1f5f9',
              color: message.role === 'user' ? '#fff' : '#1e293b',
              fontSize: '14px',
              lineHeight: '1.4'
            }}
          >
            {message.content}
          </div>
        ))}

        {currentAssistantMessage && (
          <div
            style={{
              alignSelf: 'flex-start',
              maxWidth: '80%',
              padding: '10px 14px',
              borderRadius: '18px 18px 18px 4px',
              backgroundColor: '#f1f5f9',
              color: '#1e293b',
              fontSize: '14px',
              lineHeight: '1.4'
            }}
          >
            {currentAssistantMessage}
          </div>
        )}

        {isLoading && (
          <div
            style={{
              alignSelf: 'flex-start',
              maxWidth: '80%',
              padding: '10px 14px',
              borderRadius: '18px 18px 18px 4px',
              backgroundColor: '#f1f5f9',
              color: '#1e293b',
              fontSize: '14px',
              lineHeight: '1.4'
            }}
          >
            <div style={{ display: 'flex', gap: '4px' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#2563eb', animation: 'pulse 1.5s infinite' }} />
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#2563eb', animation: 'pulse 1.5s infinite 0.2s' }} />
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#2563eb', animation: 'pulse 1.5s infinite 0.4s' }} />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 输入区域 */}
      <div style={{
        padding: '12px 16px',
        borderTop: '1px solid #e2e8f0',
        display: 'flex',
        gap: '8px',
        alignItems: 'flex-end'
      }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="输入你的修改要求..."
          style={{
            flex: 1,
            padding: '10px 14px',
            borderRadius: '20px',
            border: '1px solid #e2e8f0',
            fontSize: '14px',
            resize: 'none',
            maxHeight: '100px'
          }}
          disabled={isLoading}
        />
        <button
          onClick={handleSend}
          disabled={isLoading || !inputValue.trim()}
          style={{
            padding: '10px 16px',
            borderRadius: '20px',
            backgroundColor: isLoading || !inputValue.trim() ? '#93c5fd' : '#2563eb',
            color: '#fff',
            border: 'none',
            fontSize: '14px',
            fontWeight: '500',
            cursor: isLoading || !inputValue.trim() ? 'not-allowed' : 'pointer',
            transition: 'background-color 0.2s'
          }}
        >
          发送
        </button>
      </div>

      {/* 提示信息 */}
      <div style={{
        padding: '8px 16px',
        fontSize: '12px',
        color: '#64748b',
        backgroundColor: '#f8fafc',
        borderTop: '1px solid #e2e8f0',
        borderRadius: '0 0 12px 12px'
      }}>
        💡 提示：你可以说"修改名字为张三"、"添加一个新项目"、"修改个人介绍"等
      </div>


    </div>
  );
}
