'use client'

import { useState, useRef, useEffect } from 'react';

interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  isStreaming?: boolean;
}

interface MockResponse {
  text: string;
  delay: number;
}

const mockResponses: Record<string, MockResponse[]> = {
  '分析我的简历': [
    { text: '正在分析您的简历...\n\n', delay: 500 },
    { text: '1. 整体结构评估：\n', delay: 300 },
    { text: '   - 简历结构清晰，包含了个人信息、项目经历、工作经历和教育背景等核心部分\n', delay: 500 },
    { text: '   - 排版整齐，使用了合适的字体和间距\n\n', delay: 400 },
    { text: '2. 个人信息部分：\n', delay: 300 },
    { text: '   - 联系信息完整，包含电话和邮箱\n', delay: 400 },
    { text: '   - 个人介绍简洁明了，突出了核心技能\n\n', delay: 400 },
    { text: '3. 项目经历部分：\n', delay: 300 },
    { text: '   - 项目描述详细，包含了技术栈和具体成果\n', delay: 500 },
    { text: '   - 建议：可以添加更多量化的成果数据，如项目规模、用户数量等\n\n', delay: 600 },
    { text: '4. 工作经历部分：\n', delay: 300 },
    { text: '   - 工作时间线清晰\n', delay: 400 },
    { text: '   - 建议：可以详细描述在每个职位中承担的具体职责和取得的成就\n\n', delay: 500 },
    { text: '5. 教育背景部分：\n', delay: 300 },
    { text: '   - 教育信息完整\n', delay: 400 },
    { text: '   - 建议：如果有相关的课程或学术成果，可以适当添加\n\n', delay: 400 },
    { text: '6. 总体建议：\n', delay: 300 },
    { text: '   - 简历长度适中，内容丰富\n', delay: 400 },
    { text: '   - 可以添加一个技能部分，突出您的核心技术能力\n', delay: 500 },
    { text: '   - 考虑添加一些关键词，提高简历在ATS系统中的通过率\n', delay: 600 },
  ],
  '简历有什么改进空间': [
    { text: '正在分析您的简历改进空间...\n\n', delay: 500 },
    { text: '1. 内容优化：\n', delay: 300 },
    { text: '   - 添加量化成果：使用具体数字和指标来展示您的成就\n', delay: 500 },
    { text: '   - 突出核心技能：创建专门的技能部分，分类列出您的技术能力\n', delay: 400 },
    { text: '   - 优化语言表达：使用更简洁有力的动词短语，如"主导"、"实现"、"优化"等\n\n', delay: 600 },
    { text: '2. 格式改进：\n', delay: 300 },
    { text: '   - 统一格式：确保所有部分的格式一致，包括日期、标题等\n', delay: 400 },
    { text: '   - 使用空白：适当增加空白，提高可读性\n', delay: 400 },
    { text: '   - 突出重点：使用加粗或其他方式突出重要信息\n\n', delay: 500 },
    { text: '3. 内容补充：\n', delay: 300 },
    { text: '   - 添加证书：如果有相关的专业证书，可以添加到简历中\n', delay: 400 },
    { text: '   - 项目链接：如果有可展示的项目，可以添加GitHub或项目链接\n', delay: 500 },
    { text: '   - 软技能：适当强调您的沟通能力、团队协作等软技能\n\n', delay: 400 },
    { text: '4. 针对性调整：\n', delay: 300 },
    { text: '   - 针对目标职位：根据应聘职位的要求，调整简历内容的侧重点\n', delay: 500 },
    { text: '   - 使用关键词：分析职位描述，使用相关关键词提高匹配度\n', delay: 600 },
  ],
  '如何让简历更吸引人': [
    { text: '正在分析如何让您的简历更吸引人...\n\n', delay: 500 },
    { text: '1. 视觉吸引力：\n', delay: 300 },
    { text: '   - 简洁设计：使用干净、专业的布局\n', delay: 400 },
    { text: '   - 一致格式：保持字体、间距和对齐方式的一致性\n', delay: 400 },
    { text: '   - 适当色彩：可以使用少量的强调色，但保持整体专业感\n\n', delay: 500 },
    { text: '2. 内容吸引力：\n', delay: 300 },
    { text: '   - 开头有力：在个人介绍部分用简洁有力的语言概括您的优势\n', delay: 500 },
    { text: '   - 量化成果：使用具体数字展示您的成就，如"提高效率30%"、"管理5人团队"等\n', delay: 600 },
    { text: '   - 故事化表达：用简短的故事展示您解决问题的能力\n\n', delay: 500 },
    { text: '3. 专业吸引力：\n', delay: 300 },
    { text: '   - 行业术语：使用适当的行业术语展示您的专业知识\n', delay: 400 },
    { text: '   - 相关经验：突出与目标职位最相关的经验\n', delay: 400 },
    { text: '   - 持续学习：展示您的学习能力和对行业趋势的了解\n\n', delay: 500 },
    { text: '4. 差异化亮点：\n', delay: 300 },
    { text: '   - 独特技能：突出您拥有的独特技能或经验\n', delay: 400 },
    { text: '   - 个人项目：展示您的个人项目或开源贡献\n', delay: 500 },
    { text: '   - 社会影响力：如果有参与过有社会影响力的项目，可以适当展示\n', delay: 600 },
  ],
};

const defaultResponse: MockResponse[] = [
  { text: '我是您的AI简历助手，可以帮您分析简历内容并给出修改建议。\n\n', delay: 500 },
  { text: '您可以问我以下问题：\n', delay: 300 },
  { text: '1. 分析我的简历\n', delay: 300 },
  { text: '2. 简历有什么改进空间\n', delay: 300 },
  { text: '3. 如何让简历更吸引人\n', delay: 300 },
];

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: '您好！我是您的AI简历助手，可以帮您分析简历内容并给出修改建议。请问有什么可以帮助您的？',
      role: 'assistant',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: input.trim(),
      role: 'user',
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // 模拟AI响应
    setTimeout(() => {
      generateAIResponse(input.trim());
    }, 500);
  };

  const generateAIResponse = (userInput: string) => {
    let responseParts: MockResponse[] = defaultResponse;

    // 匹配用户输入到对应的mock响应
    for (const [key, parts] of Object.entries(mockResponses)) {
      if (userInput.includes(key)) {
        responseParts = parts;
        break;
      }
    }

    // 创建一个新的助手消息
    const assistantMessageId = (Date.now() + 1).toString();
    const initialAssistantMessage: Message = {
      id: assistantMessageId,
      content: '',
      role: 'assistant',
      isStreaming: true,
    };

    setMessages((prev) => [...prev, initialAssistantMessage]);

    // 流式渲染响应
    let currentContent = '';
    let partIndex = 0;

    const processNextPart = () => {
      if (partIndex < responseParts.length) {
        const part = responseParts[partIndex];
        currentContent += part.text;

        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantMessageId
              ? { ...msg, content: currentContent }
              : msg
          )
        );

        partIndex++;
        setTimeout(processNextPart, part.delay);
      } else {
        // 流式渲染完成
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantMessageId
              ? { ...msg, isStreaming: false }
              : msg
          )
        );
        setIsTyping(false);
      }
    };

    processNextPart();
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        width: '400px',
        maxHeight: '600px',
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 1000,
      }}
    >
      {/* 头部 */}
      <div
        style={{
          backgroundColor: '#2563eb',
          color: 'white',
          padding: '16px',
          borderRadius: '12px 12px 0 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <h3 style={{ margin: 0, fontSize: '18px' }}>AI 简历助手</h3>
        <div
          style={{
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            backgroundColor: isTyping ? '#10b981' : '#64748b',
            animation: isTyping ? 'pulse 1.5s infinite' : 'none',
          }}
        />
      </div>

      {/* 消息区域 */}
      <div
        style={{
          flex: 1,
          padding: '16px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        {messages.map((message) => (
          <div
            key={message.id}
            style={{
              alignSelf: message.role === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '80%',
              padding: '10px 14px',
              borderRadius: message.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
              backgroundColor: message.role === 'user' ? '#e0e7ff' : '#f1f5f9',
              color: message.role === 'user' ? '#1e40af' : '#334155',
              lineHeight: 1.5,
              whiteSpace: 'pre-wrap',
            }}
          >
            {message.content}
            {message.isStreaming && (
              <span style={{ display: 'inline-block', marginLeft: '4px' }}>
                {['.', '..', '...'].map((dots, i) => (
                  <span
                    key={i}
                    style={{
                      opacity: Math.sin(Date.now() / 200 + i) > 0 ? 1 : 0,
                      transition: 'opacity 0.2s',
                    }}
                  >
                    {dots}
                  </span>
                ))}
              </span>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* 输入区域 */}
      <div
        style={{
          padding: '12px 16px',
          borderTop: '1px solid #e2e8f0',
          display: 'flex',
          gap: '8px',
        }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="输入您的问题，例如：分析我的简历"
          style={{
            flex: 1,
            padding: '10px 14px',
            borderRadius: '20px',
            border: '1px solid #e2e8f0',
            outline: 'none',
            fontSize: '14px',
          }}
          disabled={isTyping}
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || isTyping}
          style={{
            padding: '10px 16px',
            borderRadius: '20px',
            backgroundColor: input.trim() && !isTyping ? '#2563eb' : '#94a3b8',
            color: 'white',
            border: 'none',
            cursor: input.trim() && !isTyping ? 'pointer' : 'not-allowed',
            fontSize: '14px',
            fontWeight: 500,
          }}
        >
          发送
        </button>
      </div>

      {/* 样式 */}
      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
    </div>
  );
}
