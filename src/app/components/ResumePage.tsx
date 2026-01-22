'use client'

import { ProjectProps, ResumeData, resumeList } from '../constants';
import { useRef, useState, useEffect } from 'react';
import jsPDF from 'jspdf';
import * as htmlToImage from 'html-to-image';

export default function ResumePage() {
  const resumeRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [currentResumeIndex, setCurrentResumeIndex] = useState(0);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState('');
  const [pdfSettings, setPdfSettings] = useState({
    format: 'a4',
    orientation: 'portrait',
    width: 210,
    height: 297,
    margin: 0
  });
  
  // AI对话助手状态
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'assistant', content: string}[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [currentAssistantMessage, setCurrentAssistantMessage] = useState('');
  const [resumeData, setResumeData] = useState<ResumeData[]>(resumeList);
  
  const currentResume = resumeData[currentResumeIndex];
  
  const handlePrevResume = () => {
    setCurrentResumeIndex((prev) => (prev > 0 ? prev - 1 : resumeData.length - 1));
  };
  
  const handleNextResume = () => {
    setCurrentResumeIndex((prev) => (prev < resumeData.length - 1 ? prev + 1 : 0));
  };

  const handlePreviewPDF = async () => {
    if (!resumeRef.current) return;
    setIsLoading(true);
    try {
      const dataUrl = await htmlToImage.toJpeg(resumeRef.current, {
        quality: 1,
        backgroundColor: '#fff'
      });
      setPreviewImage(dataUrl);
      setIsPreviewModalOpen(true);
    } catch (error) {
      console.error('PDF预览生成失败:', error);
      alert('PDF预览生成失败，请稍后重试');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegeneratePreview = async () => {
    if (!resumeRef.current) return;
    setIsLoading(true);
    try {
      const dataUrl = await htmlToImage.toJpeg(resumeRef.current, {
        quality: 1,
        backgroundColor: '#fff'
      });
      setPreviewImage(dataUrl);
    } catch (error) {
      console.error('PDF预览重新生成失败:', error);
      alert('PDF预览重新生成失败，请稍后重试');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadPDF = async () => {
    if (!resumeRef.current) return;
    setIsLoading(true);
    try {
      const dataUrl = await htmlToImage.toJpeg(resumeRef.current, {
        quality: 1,
        backgroundColor: '#fff'
      });

      const img = new window.Image();
      img.src = dataUrl;
      await new Promise((resolve) => { img.onload = resolve; });

      const orientation = pdfSettings.orientation === 'portrait' ? 'p' : 'l';
      const pdf = new jsPDF(orientation, 'mm', pdfSettings.format);
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      const pxToMm = 0.264583;
      const imgWidthMm = img.width * pxToMm;
      const imgHeightMm = img.height * pxToMm;

      const scale = pageWidth / imgWidthMm;
      const scaledImgHeightMm = imgHeightMm * scale;

      const pageContentHeight = pageHeight - pdfSettings.margin * 2;

      const totalPages = Math.ceil(scaledImgHeightMm / pageContentHeight);

      for (let page = 0; page < totalPages; page++) {
        if (page > 0) pdf.addPage();

        const sHeightPx = Math.floor(pageContentHeight / scale / pxToMm);
        const sY = page * sHeightPx;
        const sHeight = Math.min(sHeightPx, img.height - sY);

        const pageCanvas = document.createElement('canvas');
        pageCanvas.width = img.width;
        pageCanvas.height = sHeight;
        const ctx = pageCanvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(
            img,
            0, sY, img.width, sHeight,
            0, 0, img.width, sHeight
          );
        }
        const pageImgData = pageCanvas.toDataURL('image/jpeg', 1.0);

        pdf.addImage(
          pageImgData,
          'JPEG',
          pdfSettings.margin,
          pdfSettings.margin,
          pageWidth - pdfSettings.margin * 2,
          (sHeight * pxToMm) * scale
        );
      }

      pdf.save('resume.pdf');
    } catch (error) {
      console.error('PDF生成失败:', error);
      alert('PDF生成失败，请稍后重试');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSettingsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setPdfSettings(prev => ({
      ...prev,
      format: name === 'width' || name === 'height' ? 'custom' : prev.format,
      [name]: name === 'width' || name === 'height' || name === 'margin' ? parseFloat(value) : value
    }));
  };

  const handleFormatChange = (format: string) => {
    const formats: Record<string, { width: number; height: number }> = {
      'a4': { width: 210, height: 297 },
      'letter': { width: 216, height: 279 },
      'legal': { width: 216, height: 356 },
      'tabloid': { width: 279, height: 432 }
    };
    setPdfSettings(prev => ({
      ...prev,
      format,
      orientation: 'portrait',
      width: formats[format].width,
      height: formats[format].height
    }));
  };

  // AI对话助手功能
  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    // 添加用户消息
    const newUserMessage = { role: 'user' as const, content: inputMessage };
    setMessages(prev => [...prev, newUserMessage]);
    setInputMessage('');

    // 开始流式回答
    setIsStreaming(true);
    setCurrentAssistantMessage('');

    try {
      // 模拟AI回答
      await simulateAIResponse(inputMessage);
    } catch (error) {
      console.error('AI回答失败:', error);
      setIsStreaming(false);
      setCurrentAssistantMessage('抱歉，我暂时无法回答你的问题，请稍后再试。');
      setMessages(prev => [...prev, { role: 'assistant' as const, content: '抱歉，我暂时无法回答你的问题，请稍后再试。' }]);
    }
  };

  // 模拟AI流式回答
  const simulateAIResponse = async (userMessage: string) => {
    // 模拟不同类型的问题和回答
    let response = '';
    
    if (userMessage.includes('修改') || userMessage.includes('更改') || userMessage.includes('更新')) {
      // 模拟修改简历的回答
      response = '好的，我已经为你修改了简历内容。请查看更新后的简历。';
      
      // 模拟修改简历数据
      setTimeout(() => {
        updateResumeContent(userMessage);
      }, 1000);
    } else if (userMessage.includes('你好') || userMessage.includes('Hi') || userMessage.includes('hello')) {
      response = '你好！我是你的简历助手，有什么可以帮你的吗？你可以让我帮你修改简历内容，比如更新个人信息、项目经历等。';
    } else if (userMessage.includes('简历') || userMessage.includes('内容')) {
      response = '你的简历包含以下部分：个人信息、项目经历、工作经历、教育背景和自我评价。你想修改哪部分内容？';
    } else {
      response = '感谢你的提问。我是一个专门帮助你修改和优化简历的AI助手。请告诉我你想对简历做哪些修改，比如更新个人信息、项目描述、工作经历等。';
    }

    // 模拟流式输出
    let index = 0;
    const interval = setInterval(() => {
      if (index < response.length) {
        setCurrentAssistantMessage(prev => prev + response.charAt(index));
        index++;
      } else {
        clearInterval(interval);
        setIsStreaming(false);
        setMessages(prev => [...prev, { role: 'assistant' as const, content: response }]);
        setCurrentAssistantMessage('');
      }
    }, 50);
  };

  // 更新简历内容
  const updateResumeContent = (userMessage: string) => {
    setResumeData(prev => {
      const newResumeData = [...prev];
      const currentResume = { ...newResumeData[currentResumeIndex] };

      // 简单的关键词匹配，实际应用中可以使用更复杂的NLP处理
      if (userMessage.includes('姓名') || userMessage.includes('名字')) {
        currentResume.name = '新姓名';
      } else if (userMessage.includes('电话') || userMessage.includes('手机')) {
        currentResume.contact.phone = '13812345678';
      } else if (userMessage.includes('邮箱') || userMessage.includes('email')) {
        currentResume.contact.email = 'newemail@example.com';
      } else if (userMessage.includes('个人介绍') || userMessage.includes('自我描述')) {
        currentResume.personalInfo = ['精通前端开发技术', '具有5年前端开发经验', '熟悉React、Vue等框架', '了解后端开发技术', '具备良好的团队协作能力'];
      } else if (userMessage.includes('项目经历') || userMessage.includes('项目')) {
        if (currentResume.projects && currentResume.projects.length > 0) {
          currentResume.projects[0].name = '新的项目名称';
          currentResume.projects[0].description = '这是一个新的项目描述，展示了项目的主要功能和目标。';
        }
      }

      newResumeData[currentResumeIndex] = currentResume;
      return newResumeData;
    });
  };

  // 处理键盘回车发送消息
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div
      className="min-h-screen relative"
      style={{
        background: '#f8fafc',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative'
      }}>
      {/* 左箭头 */}
      <button
        onClick={handlePrevResume}
        className="fixed left-10 z-50"
        style={{
          background: 'rgba(255, 255, 255, 0.9)',
          border: '2px solid #2563eb',
          color: '#2563eb',
          padding: '16px',
          borderRadius: '50%',
          width: '60px',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '24px',
          fontWeight: 'bold',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          transition: 'all 0.3s ease',
          top: '50%',
          transform: 'translateY(-50%)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#2563eb';
          e.currentTarget.style.color = 'white';
          e.currentTarget.style.transform = 'scale(1.1)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)';
          e.currentTarget.style.color = '#2563eb';
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        ←
      </button>

      {/* 右箭头 */}
      <button
        onClick={handleNextResume}
        className="fixed right-10 z-50"
        style={{
          background: 'rgba(255, 255, 255, 0.9)',
          border: '2px solid #2563eb',
          color: '#2563eb',
          padding: '16px',
          borderRadius: '50%',
          width: '60px',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '24px',
          fontWeight: 'bold',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          transition: 'all 0.3s ease',
          top: '50%',
          transform: 'translateY(-50%)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#2563eb';
          e.currentTarget.style.color = 'white';
          e.currentTarget.style.transform = 'scale(1.1)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)';
          e.currentTarget.style.color = '#2563eb';
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        →
      </button>

      {/* 简历指示器 */}
      <div
        className="absolute top-10 left-1/2 transform -translate-x-1/2 z-10"
        style={{
          background: 'rgba(255, 255, 255, 0.9)',
          padding: '8px 16px',
          borderRadius: '20px',
          border: '1px solid #e5e7eb',
          fontSize: '14px',
          fontWeight: '500',
          color: '#374151',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
        }}
      >
        简历 {currentResumeIndex + 1} / {resumeList.length}
      </div>

      <div className="absolute right-10 top-10 z-10 flex gap-4">
        <button
          onClick={handlePreviewPDF}
          disabled={isLoading}
          className=""
          style={{
            background: isLoading ? '#93c5fd' : '#2563eb',
            color: '#fff',
            padding: '8px 16px',
            borderRadius: '8px',
            boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
            fontSize: '0.875rem',
            fontWeight: 500,
            transition: 'background 0.2s',
            cursor: isLoading ? 'not-allowed' : 'pointer'
          }}
        >
          {isLoading ? '生成中...' : '预览 PDF'}
        </button>
        <button
          onClick={handleDownloadPDF}
          disabled={isLoading}
          className=""
          style={{
            background: isLoading ? '#93c5fd' : '#2563eb',
            color: '#fff',
            padding: '8px 16px',
            borderRadius: '8px',
            boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
            fontSize: '0.875rem',
            fontWeight: 500,
            transition: 'background 0.2s',
            cursor: isLoading ? 'not-allowed' : 'pointer'
          }}
        >
          {isLoading ? '生成中...' : '下载 PDF'}
        </button>
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className=""
          style={{
            background: '#10b981',
            color: '#fff',
            padding: '8px 16px',
            borderRadius: '8px',
            boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
            fontSize: '0.875rem',
            fontWeight: 500,
            transition: 'background 0.2s',
            cursor: 'pointer'
          }}
        >
          {isChatOpen ? '关闭助手' : 'AI助手'}
        </button>
      </div>
      <div
        ref={resumeRef}
        style={{
          fontFamily: 'FangSong, STFangsong, 仿宋, serif',
          background: '#fff',
          color: '#222',
          borderRadius: '12px',
          maxWidth: '64rem',
          padding: '1rem 2.5rem'
        }}
      >
        {/* 头部信息 */}
        <div
          className="flex justify-between items-center pb-8 mb-10"
          style={{ borderBottom: '1px solid #e5e7eb' }}
        >
          <div className="flex-1 flex flex-col items-center">
            <h1 style={{ color: '#1e293b', fontWeight: 700, fontSize: '2.25rem', marginBottom: '1rem', letterSpacing: '0.025em' }}>
              {currentResume.name}
              {currentResume.title && (
                <span style={{ fontSize: '1.5rem', color: '#64748b', marginLeft: '1rem', fontWeight: 'normal' }}>
                  ({currentResume.title})
                </span>
              )}
            </h1>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.5rem 2.5rem', color: '#475569', fontSize: '1.125rem', marginBottom: '0.5rem' }}>
              <span>{currentResume.contact.phone}</span>
              <span>{currentResume.contact.email}</span>
              <span>{currentResume.contact.education}</span>
              <span>{currentResume.contact.experience}</span>
            </div>
          </div>
          {currentResume.avatar && (
            <div style={{ width: '7rem', height: '9rem', background: '#e5e7eb', borderRadius: '9999px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', marginLeft: '1.5rem' }}>
              <img src={currentResume.avatar} alt="头像" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          )}
        </div>
        {/* 个人介绍 */}
        <Section title="个人介绍">
          <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', fontSize: '1rem', color: '#475569' }}>
            {currentResume.personalInfo.map((item, index) => (
              <li key={index} style={{ marginBottom: '0.5rem', lineHeight: 1.75 }}>{item}</li>
            ))}
          </ul>
        </Section>
        {/* 项目经历 */}
        <Section title="项目经历">
          <ProjectExperience list={currentResume.projects} />
        </Section>
        {/* 工作经历 */}
        {currentResume.workExperience.length > 0 && (
          <Section title="工作经历">
            {currentResume.workExperience.map((work, index) => (
              <div key={index}>
                <Row 
                  left={<div>{work.time}</div>} 
                  center={<div>{work.company}</div>} 
                  right={<div>{work.position}</div>} 
                />
                {work.description && (
                  <Desc>{work.description}</Desc>
                )}
              </div>
            ))}
          </Section>
        )}
        {/* 教育经历 */}
        {currentResume.education.length > 0 && (
          <Section title="教育背景">
            {currentResume.education.map((edu, index) => (
              <Row 
                key={index}
                left={<div>{edu.time}</div>} 
                center={<div>{edu.school}</div>} 
                right={<div>{edu.major}</div>} 
              />
            ))}
          </Section>
        )}
        {/* 自我评价 */}
        {currentResume.selfEvaluation && (
          <Section title="自我评价">
            <Desc>{currentResume.selfEvaluation}</Desc>
          </Section>
        )}
      </div>

      {/* PDF 预览模态框 */}
      {isPreviewModalOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          zIndex: 1000,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '8px',
            padding: '20px',
            maxWidth: '90%',
            maxHeight: '90%',
            overflow: 'auto'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px'
            }}>
              <h2 style={{ margin: 0, fontSize: '24px', color: '#333' }}>PDF 预览与设置</h2>
              <button
                onClick={() => setIsPreviewModalOpen(false)}
                style={{
                  background: '#dc2626',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                关闭
              </button>
            </div>

            {/* 设置面板 */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '20px',
              marginBottom: '20px'
            }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>纸张格式</label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {['a4', 'letter', 'legal', 'tabloid'].map(format => (
                    <button
                      key={format}
                      onClick={() => handleFormatChange(format)}
                      style={{
                        background: pdfSettings.format === format ? '#2563eb' : '#e5e7eb',
                        color: pdfSettings.format === format ? 'white' : '#374151',
                        border: 'none',
                        padding: '6px 12px',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                    >
                      {format.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>方向</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => setPdfSettings(prev => ({ ...prev, orientation: 'portrait' }))}
                    style={{
                      background: pdfSettings.orientation === 'portrait' ? '#2563eb' : '#e5e7eb',
                      color: pdfSettings.orientation === 'portrait' ? 'white' : '#374151',
                      border: 'none',
                      padding: '6px 12px',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    纵向
                  </button>
                  <button
                    onClick={() => setPdfSettings(prev => ({ ...prev, orientation: 'landscape' }))}
                    style={{
                      background: pdfSettings.orientation === 'landscape' ? '#2563eb' : '#e5e7eb',
                      color: pdfSettings.orientation === 'landscape' ? 'white' : '#374151',
                      border: 'none',
                      padding: '6px 12px',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    横向
                  </button>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                  边距 (mm): {pdfSettings.margin}
                </label>
                <input
                  type="range"
                  name="margin"
                  min="0"
                  max="20"
                  step="1"
                  value={pdfSettings.margin}
                  onChange={handleSettingsChange}
                  style={{ width: '100%' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                  宽度 (mm): {pdfSettings.width}
                </label>
                <input
                  type="number"
                  name="width"
                  min="100"
                  max="500"
                  value={pdfSettings.width}
                  onChange={handleSettingsChange}
                  style={{ width: '100%', padding: '6px', border: '1px solid #d1d5db', borderRadius: '4px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                  高度 (mm): {pdfSettings.height}
                </label>
                <input
                  type="number"
                  name="height"
                  min="100"
                  max="500"
                  value={pdfSettings.height}
                  onChange={handleSettingsChange}
                  style={{ width: '100%', padding: '6px', border: '1px solid #d1d5db', borderRadius: '4px' }}
                />
              </div>
            </div>

            {/* 预览区域 */}
            <div style={{
              textAlign: 'center',
              marginBottom: '20px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <h3 style={{ margin: 0, fontSize: '18px', color: '#333' }}>预览</h3>
                <button
                  onClick={handleRegeneratePreview}
                  disabled={isLoading}
                  style={{
                    background: isLoading ? '#93c5fd' : '#2563eb',
                    color: 'white',
                    border: 'none',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    cursor: isLoading ? 'not-allowed' : 'pointer',
                    fontSize: '14px'
                  }}
                >
                  {isLoading ? '重新生成中...' : '重新生成预览'}
                </button>
              </div>
              {previewImage && (
                <div style={{
                  border: '1px solid #e5e7eb',
                  borderRadius: '4px',
                  padding: '10px',
                  display: 'inline-block'
                }}>
                  <img
                    src={previewImage}
                    alt="PDF 预览"
                    style={{ maxWidth: '100%', height: 'auto' }}
                  />
                </div>
              )}
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '20px'
            }}>
              <button
                onClick={() => setIsPreviewModalOpen(false)}
                style={{
                  background: '#e5e7eb',
                  color: '#374151',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                取消
              </button>
              <button
                onClick={handleDownloadPDF}
                disabled={isLoading}
                style={{
                  background: isLoading ? '#93c5fd' : '#2563eb',
                  color: 'white',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '4px',
                  cursor: isLoading ? 'not-allowed' : 'pointer'
                }}
              >
                {isLoading ? '生成中...' : '下载 PDF'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI对话助手 */}
      {isChatOpen && (
        <div style={{
          position: 'fixed',
          bottom: 20,
          right: 20,
          width: 400,
          height: 600,
          background: '#fff',
          borderRadius: 12,
          boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
          zIndex: 1000,
          display: 'flex',
          flexDirection: 'column'
        }}>
          {/* 对话头部 */}
          <div style={{
            background: '#10b981',
            color: '#fff',
            padding: 16,
            borderRadius: '12px 12px 0 0',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>简历AI助手</h3>
            <button
              onClick={() => setIsChatOpen(false)}
              style={{
                background: 'rgba(255,255,255,0.2)',
                border: 'none',
                color: '#fff',
                borderRadius: 50,
                width: 24,
                height: 24,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              ×
            </button>
          </div>

          {/* 对话内容 */}
          <div style={{
            flex: 1,
            padding: 16,
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 12
          }}>
            {/* 系统消息 */}
            <div style={{
              alignSelf: 'center',
              background: '#f1f5f9',
              padding: 8,
              borderRadius: 16,
              fontSize: 12,
              color: '#64748b'
            }}>
              你好！我是你的简历助手，有什么可以帮你的吗？
            </div>

            {/* 消息列表 */}
            {messages.map((message, index) => (
              <div
                key={index}
                style={{
                  alignSelf: message.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '80%'
                }}
              >
                <div style={{
                  background: message.role === 'user' ? '#10b981' : '#f1f5f9',
                  color: message.role === 'user' ? '#fff' : '#1e293b',
                  padding: 12,
                  borderRadius: message.role === 'user' ? '12px 12px 0 12px' : '12px 12px 12px 0',
                  fontSize: 14,
                  lineHeight: 1.5
                }}>
                  {message.content}
                </div>
              </div>
            ))}

            {/* 正在输入的消息 */}
            {isStreaming && (
              <div style={{
                alignSelf: 'flex-start',
                maxWidth: '80%'
              }}>
                <div style={{
                  background: '#f1f5f9',
                  color: '#1e293b',
                  padding: 12,
                  borderRadius: '12px 12px 12px 0',
                  fontSize: 14,
                  lineHeight: 1.5
                }}>
                  {currentAssistantMessage}
                  <span style={{ opacity: 0.6, animation: 'blink 1s infinite' }}>▋</span>
                </div>
              </div>
            )}
          </div>

          {/* 输入区域 */}
          <div style={{
            padding: 16,
            borderTop: '1px solid #e2e8f0',
            display: 'flex',
            gap: 8
          }}>
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="输入你的问题，例如：修改个人信息"
              style={{
                flex: 1,
                padding: 12,
                border: '1px solid #e2e8f0',
                borderRadius: 8,
                fontSize: 14,
                outline: 'none',
                resize: 'none'
              }}
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim()}
              style={{
                background: inputMessage.trim() ? '#10b981' : '#94a3b8',
                color: '#fff',
                border: 'none',
                borderRadius: 8,
                padding: '0 16px',
                cursor: inputMessage.trim() ? 'pointer' : 'not-allowed',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              发送
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-5 border-b border-gray-100">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 tracking-wide leading-tight">{title}</h2>
      <div className="text-base text-gray-600 leading-relaxed">{children}</div>
    </section>
  );
}

function Row({ left, right, center }: { left: React.ReactNode; right: React.ReactNode; center: React.ReactNode }) {
  return (
    <div className="flex justify-between text-gray-700 text-lg mb-2 leading-snug">
      <div className="whitespace-pre-line flex-1">{left}</div>
      {center && <div className="whitespace-pre-line font-bold text-center flex-1">{center}</div>}
      <div className="text-right whitespace-pre-line flex-1">{right}</div>
    </div>
  );
}

function Desc({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-gray-500 text-base leading-relaxed mb-6 mt-1 pl-1 pr-1">
      {children}
    </div>
  );
}

function ProjectExperience({ list }: {list: ProjectProps[]}) {
  return (
    <div className="space-y-6">
      {Array.isArray(list) && list.map((item, index) => {
        const { time, name, role, description, content, tech } = item;
        return (
         <div key={index} className="mb-10">
          <Row
           left={<div>{time}</div>}
           center={<div>{name}</div>}
           right={<div>{role}</div>}
          />
          <div className="font-bold">项目简介：</div>
          <div>{description}</div>
          <span className="font-bold">技术栈：</span><span>{tech}</span>
          <div className="font-bold">工作任务与成果：</div>
          <ul className="list-disc pl-6 space-y-1 text-base text-gray-600">
            {content.map((contentItem, _index) => (
              <li key={_index}>{contentItem}</li>
            ))}
          </ul>
        </div>
        )
      })}
    </div>
  )
}