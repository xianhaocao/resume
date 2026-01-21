'use client'

import { useState, useRef, useEffect } from 'react';
import { ResumeData } from '../constants';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isStreaming?: boolean;
}

interface AIConversationAssistantProps {
  resume: ResumeData;
  onResumeUpdate: (updatedResume: ResumeData) => void;
}

export default function AIConversationAssistant({ resume, onResumeUpdate }: AIConversationAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue.trim()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // 模拟流式回答
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: '',
        isStreaming: true
      };

      setMessages(prev => [...prev, assistantMessage]);

      // 模拟AI思考和流式输出
      await new Promise(resolve => setTimeout(resolve, 500));

      // 根据用户输入生成回答
      const response = await generateResponse(inputValue.trim(), resume);
      
      // 流式输出回答
      let currentContent = '';
      for (const char of response) {
        currentContent += char;
        setMessages(prev => 
          prev.map(msg => 
            msg.id === assistantMessage.id 
              ? { ...msg, content: currentContent } 
              : msg
          )
        );
        await new Promise(resolve => setTimeout(resolve, 20));
      }

      // 移除流式标记
      setMessages(prev => 
        prev.map(msg => 
          msg.id === assistantMessage.id 
            ? { ...msg, isStreaming: false } 
            : msg
        )
      );
    } catch (error) {
      console.error('AI对话错误:', error);
      setMessages(prev => [...prev, {
        id: (Date.now() + 2).toString(),
        role: 'assistant',
        content: '抱歉，我遇到了一些问题，请稍后再试。'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const generateResponse = async (userInput: string, resume: ResumeData): Promise<string> => {
    // 简单的命令解析和响应生成
    if (userInput.includes('修改姓名') || userInput.includes('姓名')) {
      const newName = userInput.replace(/修改姓名为|姓名为|姓名是|改成|改为/g, '').trim();
      if (newName) {
        const updatedResume = { ...resume, name: newName };
        console.log('Updating resume:', updatedResume);
        onResumeUpdate(updatedResume);
        return `好的，已将姓名修改为${newName}。`;
      }
      return '请告诉我要修改成什么姓名，例如：修改姓名为张三';
    }

    if (userInput.includes('修改邮箱') || userInput.includes('邮箱')) {
      const newEmail = userInput.replace(/修改邮箱为|邮箱为|邮箱是|改成|改为/g, '').trim();
      if (newEmail) {
        const updatedResume = { 
          ...resume, 
          contact: { ...resume.contact, email: newEmail } 
        };
        onResumeUpdate(updatedResume);
        return `好的，已将邮箱修改为${newEmail}。`;
      }
      return '请告诉我要修改成什么邮箱，例如：修改邮箱为zhangsan@example.com';
    }

    if (userInput.includes('修改电话') || userInput.includes('手机号')) {
      const newPhone = userInput.replace(/修改电话为|电话为|手机号为|改成|改为/g, '').trim();
      if (newPhone) {
        const updatedResume = { 
          ...resume, 
          contact: { ...resume.contact, phone: newPhone } 
        };
        onResumeUpdate(updatedResume);
        return `好的，已将电话修改为${newPhone}。`;
      }
      return '请告诉我要修改成什么电话，例如：修改电话为13800138000';
    }

    if (userInput.includes('添加项目') || userInput.includes('项目经历')) {
      // 简单的项目经历解析
      const timeMatch = userInput.match(/时间：(.*?)，/);
      const nameMatch = userInput.match(/名称：(.*?)，/);
      const roleMatch = userInput.match(/角色：(.*?)，/);
      const techMatch = userInput.match(/技术栈：(.*?)，/);
      const descriptionMatch = userInput.match(/描述：(.*)/);

      if (timeMatch && nameMatch && roleMatch && techMatch && descriptionMatch) {
        const newProject = {
          time: timeMatch[1].trim(),
          name: nameMatch[1].trim(),
          role: roleMatch[1].trim(),
          tech: techMatch[1].trim(),
          description: descriptionMatch[1].trim(),
          content: ['负责项目的整体架构设计和技术选型', '带领团队完成项目开发和测试', '优化系统性能和用户体验']
        };

        const updatedResume = { 
          ...resume, 
          projects: [...resume.projects, newProject] 
        };
        onResumeUpdate(updatedResume);
        return `好的，已添加项目经历：${nameMatch[1]}。`;
      }
      return '请告诉我要添加的项目经历，例如：添加项目为时间：2023.01-至今，名称：企业级中台系统，角色：技术负责人，技术栈：React、TypeScript、Ant Design，描述：为企业提供统一的中台服务';
    }

    if (userInput.includes('修改个人介绍') || userInput.includes('个人介绍')) {
      const newPersonalInfo = userInput.replace(/修改个人介绍为|个人介绍为|改成|改为/g, '').trim();
      if (newPersonalInfo) {
        const updatedResume = { 
          ...resume, 
          personalInfo: [newPersonalInfo, ...resume.personalInfo] 
        };
        onResumeUpdate(updatedResume);
        return `好的，已添加个人介绍：${newPersonalInfo}。`;
      }
      return '请告诉我要修改成什么个人介绍，例如：修改个人介绍为精通React、Vue等主流前端框架';
    }

    if (userInput.includes('修改工作经验') || userInput.includes('工作经历')) {
      // 简单的工作经验解析
      const timeMatch = userInput.match(/时间：(.*?)，/);
      const companyMatch = userInput.match(/公司：(.*?)，/);
      const positionMatch = userInput.match(/职位：(.*?)，/);
      const descriptionMatch = userInput.match(/描述：(.*)/);

      if (timeMatch && companyMatch && positionMatch) {
        const newWorkExperience = {
          time: timeMatch[1].trim(),
          company: companyMatch[1].trim(),
          position: positionMatch[1].trim(),
          description: descriptionMatch ? descriptionMatch[1].trim() : undefined
        };

        const updatedResume = { 
          ...resume, 
          workExperience: [...resume.workExperience, newWorkExperience] 
        };
        onResumeUpdate(updatedResume);
        return `好的，已添加工作经验：${timeMatch[1]}在${companyMatch[1]}担任${positionMatch[1]}。`;
      }
      return '请告诉我要添加的工作经验，例如：修改工作经验为时间：2023.01-至今，公司：某互联网公司，职位：高级前端开发工程师，描述：负责核心业务的前端开发';
    }

    if (userInput.includes('修改教育背景') || userInput.includes('教育经历')) {
      // 简单的教育背景解析
      const timeMatch = userInput.match(/时间：(.*?)，/);
      const schoolMatch = userInput.match(/学校：(.*?)，/);
      const majorMatch = userInput.match(/专业：(.*)/);

      if (timeMatch && schoolMatch && majorMatch) {
        const newEducation = {
          time: timeMatch[1].trim(),
          school: schoolMatch[1].trim(),
          major: majorMatch[1].trim()
        };

        const updatedResume = { 
          ...resume, 
          education: [...resume.education, newEducation] 
        };
        onResumeUpdate(updatedResume);
        return `好的，已添加教育背景：${timeMatch[1]}在${schoolMatch[1]}学习${majorMatch[1]}专业。`;
      }
      return '请告诉我要添加的教育背景，例如：修改教育背景为时间：2019.09-2023.06，学校：某大学，专业：计算机科学与技术';
    }

    if (userInput.includes('修改自我评价') || userInput.includes('自我评价')) {
      const newSelfEvaluation = userInput.replace(/修改自我评价为|自我评价为|改成|改为/g, '').trim();
      if (newSelfEvaluation) {
        const updatedResume = { 
          ...resume, 
          selfEvaluation: newSelfEvaluation 
        };
        onResumeUpdate(updatedResume);
        return `好的，已将自我评价修改为：${newSelfEvaluation}。`;
      }
      return '请告诉我要修改成什么自我评价，例如：修改自我评价为技术全面，对前端开发有深入理解；具备良好的沟通能力和团队协作精神；善于解决复杂技术问题，追求代码质量和开发效率。';
    }

    if (userInput.includes('自我介绍') || userInput.includes('个人介绍')) {
      return `你好，我是${resume.name}，一名${resume.title}。我有${resume.contact.experience}的工作经验，熟悉${resume.personalInfo.join('、')}。`;
    }

    // 默认响应
    return `我理解你的需求是：${userInput}。我可以帮助你修改简历内容，例如修改姓名、邮箱、电话、添加项目经历等。请告诉我具体的修改要求。`;
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div style={{ 
      position: 'fixed', 
      right: '20px', 
      bottom: '20px', 
      width: '400px', 
      height: '600px', 
      background: 'white', 
      borderRadius: '12px', 
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)', 
      display: 'flex', 
      flexDirection: 'column', 
      zIndex: 1000 
    }}>
      <div style={{ 
        padding: '16px', 
        background: '#2563eb', 
        color: 'white', 
        borderRadius: '12px 12px 0 0', 
        fontWeight: 'bold', 
        fontSize: '18px' 
      }}>
        AI简历助手
      </div>
      
      <div style={{ 
        flex: 1, 
        overflowY: 'auto', 
        padding: '16px', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '12px' 
      }}>
        {messages.map(message => (
          <div 
            key={message.id} 
            style={{ 
              display: 'flex', 
              gap: '12px', 
              maxWidth: '100%'
            }}
          >
            <div style={{ 
              width: '36px', 
              height: '36px', 
              borderRadius: '50%', 
              background: message.role === 'user' ? '#2563eb' : '#e5e7eb', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              flexShrink: 0
            }}>
              {message.role === 'user' ? '👤' : '🤖'}
            </div>
            <div style={{ 
              flex: 1, 
              background: message.role === 'user' ? '#2563eb' : '#f3f4f6', 
              color: message.role === 'user' ? 'white' : '#1f2937', 
              padding: '12px', 
              borderRadius: '12px', 
              lineHeight: 1.5
            }}>
              {message.content}
              {message.isStreaming && (
                <span style={{ animation: 'blink 1s infinite' }}>...</span>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div style={{ 
        padding: '16px', 
        borderTop: '1px solid #e5e7eb', 
        display: 'flex', 
        gap: '8px' 
      }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="请输入你的需求，例如：修改姓名为张三..."
          style={{ 
            flex: 1, 
            padding: '12px', 
            border: '1px solid #d1d5db', 
            borderRadius: '8px', 
            fontSize: '14px' 
          }}
          disabled={isLoading}
        />
        <button
          onClick={handleSendMessage}
          disabled={isLoading || !inputValue.trim()}
          style={{ 
            padding: '12px 24px', 
            background: isLoading || !inputValue.trim() ? '#93c5fd' : '#2563eb', 
            color: 'white', 
            border: 'none', 
            borderRadius: '8px', 
            cursor: isLoading || !inputValue.trim() ? 'not-allowed' : 'pointer', 
            fontWeight: '500' 
          }}
        >
          {isLoading ? '思考中...' : '发送'}
        </button>
      </div>

      <style jsx global>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
