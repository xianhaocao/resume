'use client'

import { useState, useRef, useEffect } from 'react';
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
      content: '你好！我是你的简历AI助手。你可以通过对话告诉我你想要修改的内容，我会帮你同步更新简历。例如："把名字改成李四"、"添加一个项目经历"等。',
      role: 'assistant',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      role: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // 模拟流式回答
      const response = await simulateAIResponse(inputValue, resumeData);
      let assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: '',
        role: 'assistant',
        timestamp: new Date()
      };

      // 流式显示回答
      for (let i = 0; i < response.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 50));
        assistantMessage = {
          ...assistantMessage,
          content: response.substring(0, i + 1)
        };
        setMessages(prev => {
          const lastMessage = prev[prev.length - 1];
          if (lastMessage.role === 'assistant' && lastMessage.id === assistantMessage.id) {
            return [...prev.slice(0, -1), assistantMessage];
          } else {
            return [...prev, assistantMessage];
          }
        });
      }

      // 根据AI回答修改简历
      await updateResumeFromResponse(response, resumeData);
    } catch (error) {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        content: '抱歉，我遇到了一些问题，请稍后再试。',
        role: 'assistant',
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const simulateAIResponse = async (query: string, resumeData: ResumeData): Promise<string> => {
    // 简单的命令解析和响应生成
    if (query.includes('名字') || query.includes('姓名')) {
      const newName = query.match(/改成(.*)/)?.[1] || '新名字';
      return `好的，我已经将你的名字改成了${newName}。`;
    } else if (query.includes('添加') && query.includes('项目')) {
      return '好的，我已经为你添加了一个新的项目经历。';
    } else if (query.includes('修改') && query.includes('介绍')) {
      return '好的，我已经修改了你的个人介绍。';
    } else if (query.includes('删除') && query.includes('经历')) {
      return '好的，我已经删除了指定的工作经历。';
    } else if (query.includes('添加') && query.includes('工作')) {
      return '好的，我已经为你添加了一个新的工作经历。';
    } else if (query.includes('修改') && query.includes('邮箱')) {
      const newEmail = query.match(/改成(.*)/)?.[1] || 'new@example.com';
      return `好的，我已经将你的邮箱改成了${newEmail}。`;
    } else if (query.includes('修改') && query.includes('电话')) {
      const newPhone = query.match(/改成(.*)/)?.[1] || '13800138000';
      return `好的，我已经将你的电话改成了${newPhone}。`;
    } else {
      return `我理解你的需求了。我会帮你修改简历内容。你的当前名字是：${resumeData.name}。`;
    }
  };

  const updateResumeFromResponse = async (response: string, resumeData: ResumeData) => {
    // 简单的命令解析和简历更新
    if (response.includes('名字改成了')) {
      const newName = response.match(/改成了(.*)。/)?.[1] || '新名字';
      const updatedData = {
        ...resumeData,
        name: newName
      };
      onResumeUpdate(updatedData);
    } else if (response.includes('添加了一个新的项目经历')) {
      const newProject = {
        time: '2024.01-至今',
        name: '新项目',
        role: '开发工程师',
        description: '这是一个新添加的项目',
        tech: 'React, TypeScript',
        content: ['完成了项目的核心功能开发', '优化了项目性能']
      };
      const updatedData = {
        ...resumeData,
        projects: [...resumeData.projects, newProject]
      };
      onResumeUpdate(updatedData);
    } else if (response.includes('添加了一个新的工作经历')) {
      const newWork = {
        time: '2024.01-至今',
        company: '新公司',
        position: '前端开发工程师',
        description: '负责前端项目的开发和维护'
      };
      const updatedData = {
        ...resumeData,
        workExperience: [...resumeData.workExperience, newWork]
      };
      onResumeUpdate(updatedData);
    } else if (response.includes('邮箱改成了')) {
      const newEmail = response.match(/改成了(.*)。/)?.[1] || 'new@example.com';
      const updatedData = {
        ...resumeData,
        contact: {
          ...resumeData.contact,
          email: newEmail
        }
      };
      onResumeUpdate(updatedData);
    } else if (response.includes('电话改成了')) {
      const newPhone = response.match(/改成了(.*)。/)?.[1] || '13800138000';
      const updatedData = {
        ...resumeData,
        contact: {
          ...resumeData.contact,
          phone: newPhone
        }
      };
      onResumeUpdate(updatedData);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isLoading) {
      handleSend();
    }
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h3 style={titleStyle}>AI简历助手</h3>
      </div>
      <div style={messagesContainerStyle}>
        {messages.map(message => (
          <div key={message.id} style={message.role === 'user' ? userMessageContainerStyle : assistantMessageContainerStyle}>
            <div style={message.role === 'user' ? userMessageStyle : assistantMessageStyle}>
              {message.content}
            </div>
            <div style={timestampStyle}>
              {message.timestamp.toLocaleTimeString()}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div style={inputContainerStyle}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="请输入你的指令..."
          style={inputStyle}
          disabled={isLoading}
        />
        <button onClick={handleSend} disabled={isLoading} style={buttonStyle}>
          {isLoading ? '思考中...' : '发送'}
        </button>
      </div>
    </div>
  );
}

const containerStyle: React.CSSProperties = {
  width: '350px',
  height: '600px',
  border: '1px solid #e5e7eb',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  display: 'flex',
  flexDirection: 'column',
  background: '#fff'
};

const headerStyle: React.CSSProperties = {
  padding: '16px',
  borderBottom: '1px solid #e5e7eb',
  background: '#2563eb',
  color: '#fff',
  borderTopLeftRadius: '12px',
  borderTopRightRadius: '12px'
};

const titleStyle: React.CSSProperties = {
  margin: 0,
  fontSize: '18px',
  fontWeight: 600
};

const messagesContainerStyle: React.CSSProperties = {
  flex: 1,
  padding: '16px',
  overflowY: 'auto',
  background: '#f8fafc'
};

const userMessageContainerStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end',
  marginBottom: '12px'
};

const assistantMessageContainerStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  marginBottom: '12px'
};

const userMessageStyle: React.CSSProperties = {
  background: '#2563eb',
  color: '#fff',
  padding: '10px 14px',
  borderRadius: '18px 18px 4px 18px',
  maxWidth: '70%',
  fontSize: '14px',
  lineHeight: 1.5
};

const assistantMessageStyle: React.CSSProperties = {
  background: '#e5e7eb',
  color: '#374151',
  padding: '10px 14px',
  borderRadius: '18px 18px 18px 4px',
  maxWidth: '70%',
  fontSize: '14px',
  lineHeight: 1.5
};

const timestampStyle: React.CSSProperties = {
  fontSize: '12px',
  color: '#9ca3af',
  marginTop: '4px'
};

const inputContainerStyle: React.CSSProperties = {
  display: 'flex',
  padding: '12px',
  gap: '8px',
  borderTop: '1px solid #e5e7eb'
};

const inputStyle: React.CSSProperties = {
  flex: 1,
  padding: '10px 14px',
  border: '1px solid #e5e7eb',
  borderRadius: '20px',
  fontSize: '14px',
  outline: 'none',
  transition: 'border-color 0.2s'
};

const buttonStyle: React.CSSProperties = {
  padding: '10px 20px',
  background: '#2563eb',
  color: '#fff',
  border: 'none',
  borderRadius: '20px',
  fontSize: '14px',
  cursor: 'pointer',
  transition: 'background 0.2s'
};