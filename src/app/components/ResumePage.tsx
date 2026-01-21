'use client'

import { projectList, ProjectProps, personalInfo, resumeList, ResumeData } from '../constants';
import { useRef, useState } from 'react';
import jsPDF from 'jspdf';
import * as htmlToImage from 'html-to-image';

export default function ResumePage() {
  const resumeRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [currentResumeIndex, setCurrentResumeIndex] = useState(0);
  
  const currentResume = resumeList[currentResumeIndex];
  
  const handlePrevResume = () => {
    setCurrentResumeIndex((prev) => (prev > 0 ? prev - 1 : resumeList.length - 1));
  };
  
  const handleNextResume = () => {
    setCurrentResumeIndex((prev) => (prev < resumeList.length - 1 ? prev + 1 : 0));
  };

  const handleDownloadPDF = async () => {
    if (!resumeRef.current) return;
    setIsLoading(true);
    try {
      // 用 html-to-image 生成整张图片
      const dataUrl = await htmlToImage.toJpeg(resumeRef.current, {
        quality: 1,
        backgroundColor: '#fff'
      });

      // 创建图片对象
      const img = new window.Image();
      img.src = dataUrl;
      await new Promise((resolve) => { img.onload = resolve; });

      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      // 像素转毫米（假设 96dpi）
      const pxToMm = 0.264583;
      const imgWidthMm = img.width * pxToMm;
      const imgHeightMm = img.height * pxToMm;

      // 缩放比例，宽度适配 PDF
      const scale = pageWidth / imgWidthMm;
      const scaledImgHeightMm = imgHeightMm * scale;

      // 每页内容高度（mm）
      const pageContentHeight = pageHeight;

      // 计算总页数
      const totalPages = Math.ceil(scaledImgHeightMm / pageContentHeight);

      for (let page = 0; page < totalPages; page++) {
        if (page > 0) pdf.addPage();

        // 计算当前页在原图上的起始像素和高度
        const sHeightPx = Math.floor(pageContentHeight / scale / pxToMm);
        const sY = page * sHeightPx;
        const sHeight = Math.min(sHeightPx, img.height - sY);

        // 创建临时 canvas 裁剪当前页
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

        // 插入 PDF
        pdf.addImage(
          pageImgData,
          'JPEG',
          0,
          0,
          pageWidth,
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

      <button
        onClick={handleDownloadPDF}
        disabled={isLoading}
        className="absolute right-10 top-10 z-10"
        style={{
          background: isLoading ? '#93c5fd' : '#2563eb',
          color: '#fff',
          padding: '8px 16px',
          borderRadius: '8px',
          boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
          fontSize: '0.875rem',
          fontWeight: 500,
          transition: 'background 0.2s',
          cursor: isLoading ? 'not-allowed' : 'pointer',
          marginRight: '80px'
        }}
      >
        {isLoading ? '生成中...' : '下载 PDF'}
      </button>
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