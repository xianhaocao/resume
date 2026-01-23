'use client'

import { useState, useRef, useEffect } from 'react';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: number;
}

interface AIChatAssistantProps {
  resumeData: any;
}

export default function AIChatAssistant({ resumeData }: AIChatAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // 模拟AI分析结果的mock数据
  const mockAIResponses = {
    analyze: `基于您的简历分析，我发现以下几点：

1. **优势分析**：
   - 技术栈全面，涵盖了前端主流框架和工具
   - 项目经验丰富，有大型项目的开发和管理经验
   - 教育背景良好，专业对口

2. **改进建议**：
   - 项目描述可以更加量化，加入具体的成果数据
   - 可以突出个人在项目中的具体贡献和解决的技术难题
   - 建议添加技能评分或熟练度标识
   - 自我评价部分可以更加具体，结合实际项目经验

3. **优化方向**：
   - 技术栈部分可以按照熟练度排序
   - 项目经历可以添加更多技术细节和架构设计内容
   - 可以考虑添加个人博客或开源项目链接

4. **整体评估**：
   - 简历整体结构清晰，内容完整
   - 技术背景扎实，符合目标岗位要求
   - 建议针对不同岗位定制简历内容，突出相关技能和经验`,
    project: `您的项目经历分析：

1. **项目1：企业级中台系统**
   - 优势：技术架构先进，使用了微前端等现代前端技术
   - 改进：可以量化性能优化的具体指标，如加载速度提升的具体数据
   - 建议：添加项目规模信息，如团队人数、用户量等

2. **项目2：电商平台重构**
   - 优势：成功完成技术栈升级，提升了开发效率
   - 改进：可以详细描述重构过程中遇到的挑战和解决方案
   - 建议：添加项目成果，如用户体验提升的数据或业务指标的改善

总体建议：项目描述应遵循STAR法则（情境、任务、行动、结果），突出个人贡献和技术价值`,
    skill: `您的技能分析：

1. **技术技能**：
   - 前端框架：React、Vue（精通）
   - 语言：JavaScript、TypeScript（熟练）
   - 构建工具：Webpack、Vite（熟练）
   - 其他：微前端、性能优化（了解）

2. **软技能**：
   - 团队管理：有技术负责人经验
   - 沟通能力：有技术分享经验
   - 问题解决：能够解决复杂技术问题

3. **改进建议**：
   - 可以添加技能熟练度标识，如星级评分
   - 建议补充云计算、DevOps等相关技能
   - 可以突出行业特定的技能，如电商、金融等领域的经验

4. **技能展示策略**：
   - 按照技能类别分组展示
   - 突出与目标岗位相关的核心技能
   - 提供技能应用的具体案例`,
    interview: `面试准备建议：

1. **技术面试准备**：
   - 重点复习前端框架原理（React/Vue）
   - 准备性能优化相关问题的解决方案
   - 复习TypeScript高级特性
   - 准备1-2个项目的详细技术方案讲解

2. **行为面试准备**：
   - 准备团队协作相关的案例
   - 思考如何描述自己解决复杂问题的经历
   - 准备职业规划和发展目标的表述

3. **简历相关问题准备**：
   - 项目中遇到的最大挑战及解决方案
   - 技术选型的依据和思考过程
   - 如何评估和提升团队的开发效率
   - 个人技术成长的方法和经验

4. **面试技巧**：
   - 使用STAR法则回答行为问题
   - 展示技术深度的同时保持表达清晰
   - 主动提问，了解团队和项目情况
   - 保持自信，展示学习能力和团队精神`
  };

  // 滚动到最新消息
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  // 流式显示AI回复
  const streamAIResponse = (response: string) => {
    const id = `ai-${Date.now()}`;
    const words = response.split('');
    let content = '';
    
    // 添加初始消息
    setMessages(prev => [...prev, { id, content: '', sender: 'ai', timestamp: Date.now() }]);
    
    // 流式显示效果
    const interval = setInterval(() => {
      if (words.length > 0) {
        content += words.shift();
        setMessages(prev => 
          prev.map(msg => msg.id === id ? { ...msg, content } : msg)
        );
      } else {
        clearInterval(interval);
        setIsLoading(false);
      }
    }, 20); // 调整速度
  };

  // 处理发送消息
  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    // 添加用户消息
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      content: inputMessage,
      sender: 'user',
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    // 模拟AI回复
    setTimeout(() => {
      const input = inputMessage.toLowerCase();
      let response = '';

      if (input.includes('分析') || input.includes('简历')) {
        response = mockAIResponses.analyze;
      } else if (input.includes('项目')) {
        response = mockAIResponses.project;
      } else if (input.includes('技能') || input.includes('技术')) {
        response = mockAIResponses.skill;
      } else if (input.includes('面试') || input.includes('准备')) {
        response = mockAIResponses.interview;
      } else {
        response = `您好！我是您的简历分析助手。我可以帮您：
1. 分析简历整体情况
2. 评估项目经历
3. 分析技能优势
4. 提供面试准备建议

请问您需要哪方面的帮助？`;
      }

      streamAIResponse(response);
    }, 500);
  };

  // 处理键盘事件
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {/* 聊天窗口 */}
      {isOpen && (
        <div 
          className="absolute bottom-20 right-0 w-80 md:w-96 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden"
          style={{
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
            borderRadius: '12px',
            border: '1px solid #e5e7eb'
          }}
        >
          {/* 头部 */}
          <div 
            className="flex justify-between items-center p-4 border-b border-gray-200"
            style={{
              background: '#2563eb',
              color: 'white'
            }}
          >
            <div className="flex items-center gap-2">
              <div style={{ 
                width: '32px', 
                height: '32px', 
                background: 'white', 
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#2563eb',
                fontWeight: 'bold',
                fontSize: '16px'
              }}>
                AI
              </div>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>简历分析助手</h3>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'white',
                fontSize: '18px',
                cursor: 'pointer',
                padding: '4px'
              }}
            >
              ×
            </button>
          </div>

          {/* 聊天内容 */}
          <div 
            ref={chatContainerRef}
            className="p-4 h-96 overflow-y-auto"
            style={{
              background: '#f8fafc',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}
          >
            {/* 欢迎消息 */}
            {messages.length === 0 && (
              <div style={{
                background: 'white',
                padding: '12px',
                borderRadius: '12px',
                boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
                alignSelf: 'flex-start',
                maxWidth: '85%'
              }}>
                <p style={{ margin: 0, fontSize: '14px', color: '#374151' }}>
                  您好！我是您的AI简历分析助手。我可以帮您分析简历内容，提供改进建议，让您的简历更加出色。
                </p>
              </div>
            )}

            {/* 消息列表 */}
            {messages.map((message) => (
              <div 
                key={message.id}
                style={{
                  alignSelf: message.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '85%'
                }}
              >
                <div style={{
                  background: message.sender === 'user' ? '#2563eb' : 'white',
                  color: message.sender === 'user' ? 'white' : '#374151',
                  padding: '12px',
                  borderRadius: message.sender === 'user' ? '12px 12px 0 12px' : '12px 12px 12px 0',
                  boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
                  fontSize: '14px',
                  lineHeight: '1.5'
                }}>
                  {message.content}
                </div>
                <div style={{
                  fontSize: '12px',
                  color: '#9ca3af',
                  marginTop: '4px',
                  textAlign: message.sender === 'user' ? 'right' : 'left'
                }}>
                  {new Date(message.timestamp).toLocaleTimeString()}
                </div>
              </div>
            ))}

            {/* 加载状态 */}
            {isLoading && (
              <div style={{
                background: 'white',
                padding: '12px',
                borderRadius: '12px 12px 12px 0',
                boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
                alignSelf: 'flex-start',
                maxWidth: '85%'
              }}>
                <div style={{ display: 'flex', gap: '4px' }}>
                  {[1, 2, 3].map((dot) => (
                    <div 
                      key={dot}
                      style={{
                        width: '8px',
                        height: '8px',
                        background: '#2563eb',
                        borderRadius: '50%',
                        animation: 'pulse 1.5s infinite'
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 输入区域 */}
          <div 
            className="p-4 border-t border-gray-200"
            style={{
              background: 'white'
            }}
          >
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="输入您的问题..."
                disabled={isLoading}
                style={{
                  flex: 1,
                  padding: '10px 16px',
                  borderRadius: '20px',
                  border: '1px solid #d1d5db',
                  fontSize: '14px',
                  outline: 'none',
                  transition: 'border-color 0.2s'
                }}
                onFocus={(e) => {
                  (e.target as HTMLInputElement).style.borderColor = '#2563eb';
                }}
                onBlur={(e) => {
                  (e.target as HTMLInputElement).style.borderColor = '#d1d5db';
                }}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isLoading}
                style={{
                  background: (!inputMessage.trim() || isLoading) ? '#93c5fd' : '#2563eb',
                  color: 'white',
                  border: 'none',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: (!inputMessage.trim() || isLoading) ? 'not-allowed' : 'pointer',
                  transition: 'background 0.2s'
                }}
              >
                →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 悬浮按钮 */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          background: '#2563eb',
          color: 'white',
          border: 'none',
          borderRadius: '50%',
          width: '60px',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          transition: 'all 0.3s ease',
          fontSize: '24px'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1)';
          e.currentTarget.style.boxShadow = '0 6px 16px rgba(0, 0, 0, 0.2)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        }}
      >
        {isOpen ? '×' : '💬'}
      </button>

      {/* 样式 */}
      <style jsx global>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(0.8);
          }
        }
      `}</style>
    </div>
  );
}
