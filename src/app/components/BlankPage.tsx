'use client'

import { useState } from 'react';
import { Layout, Menu, Card, Collapse, Typography } from 'antd';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { interviewData } from '../data/interviewData';
import type { Category } from '../data/interviewData';
import MermaidDiagram from './MermaidDiagram';

const { Sider, Content } = Layout;
const { Panel } = Collapse;
const { Title, Paragraph } = Typography;

export default function BlankPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>(interviewData[0]);

  const menuItems = interviewData.map(category => ({
    key: category.key,
    icon: <span style={{ fontSize: '16px' }}>{category.icon}</span>,
    label: category.title,
  }));

  const handleMenuClick = ({ key }: { key: string }) => {
    const category = interviewData.find(cat => cat.key === key);
    if (category) {
      setSelectedCategory(category);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Layout style={{ minHeight: '100vh' }}>
        <Sider
          width={280}
          style={{
            background: '#fff',
            boxShadow: '2px 0 8px rgba(0,0,0,0.1)'
          }}
        >
          <div style={{ padding: '20px', borderBottom: '1px solid #f0f0f0' }}>
            <Title level={4} style={{ margin: 0, color: '#1890ff' }}>
              前端面试题库
            </Title>
            <p style={{ margin: '8px 0 0', color: '#666', fontSize: '14px' }}>
              核心知识点汇总
            </p>
          </div>
          <Menu
            mode="inline"
            selectedKeys={[selectedCategory.key]}
            items={menuItems}
            onClick={handleMenuClick}
            style={{
              border: 'none',
              height: 'calc(100vh - 120px)',
              overflowY: 'auto'
            }}
          />
        </Sider>

        <Content style={{ padding: '24px', background: '#f5f5f5' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <Card
              style={{ marginBottom: '24px' }}
              styles={{ body: { padding: '24px' } }}
            >
              <Title level={2} style={{ marginBottom: '8px', color: '#1890ff' }}>
                {selectedCategory.icon} {selectedCategory.title}
              </Title>
              <Paragraph style={{ fontSize: '16px', color: '#666', margin: 0 }}>
                共 {selectedCategory.questions.length} 个核心面试问题
              </Paragraph>
            </Card>

            <Collapse
              accordion
              style={{ background: '#fff' }}
              expandIconPosition="end"
            >
              {selectedCategory.questions.map((qa) => (
                <Panel
                  key={qa.id}
                  header={
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <span style={{
                        display: 'inline-block',
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        background: '#1890ff',
                        color: '#fff',
                        textAlign: 'center',
                        lineHeight: '28px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        marginRight: '12px'
                      }}>
                        {qa.id}
                      </span>
                      <span style={{ fontSize: '16px', fontWeight: '500' }}>
                        {qa.question}
                      </span>
                    </div>
                  }
                  style={{ marginBottom: '8px' }}
                >
                  <div style={{
                    padding: '16px 0',
                    borderTop: '1px solid #f0f0f0',
                    marginTop: '16px'
                  }}>
                    <div style={{
                      background: '#fafafa',
                      padding: '16px',
                      borderRadius: '6px',
                      border: '1px solid #f0f0f0'
                    }}>
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                          p: ({ children }) => <p style={{ margin: '0 0 12px 0', lineHeight: '1.6' }}>{children}</p>,
                          ul: ({ children }) => <ul style={{ margin: '8px 0', paddingLeft: '20px' }}>{children}</ul>,
                          ol: ({ children }) => <ol style={{ margin: '8px 0', paddingLeft: '20px' }}>{children}</ol>,
                          li: ({ children }) => <li style={{ margin: '4px 0', lineHeight: '1.5' }}>{children}</li>,
                          strong: ({ children }) => <strong style={{ color: '#1890ff', fontWeight: 600 }}>{children}</strong>,
                          code: ({ children }) => (
                            <code style={{
                              background: '#f0f2f5',
                              padding: '2px 6px',
                              borderRadius: '4px',
                              fontSize: '13px',
                              fontFamily: 'Monaco, Consolas, monospace'
                            }}>
                              {children}
                            </code>
                          ),
                          pre: ({ children, ...props }) => {
                            // Check if this is a mermaid diagram
                            const child = Array.isArray(children) ? children[0] : children;
                            if (
                              child &&
                              typeof child === 'object' &&
                              'props' in child &&
                              child.props &&
                              child.props.className === 'language-mermaid'
                            ) {
                              const mermaidCode = child.props.children;
                              return <MermaidDiagram chart={mermaidCode} />;
                            }

                            // Regular code block
                            return (
                              <pre
                                style={{
                                  background: '#f6f8fa',
                                  border: '1px solid #e1e4e8',
                                  borderRadius: '6px',
                                  padding: '16px',
                                  margin: '12px 0',
                                  overflow: 'auto',
                                  fontSize: '13px',
                                  lineHeight: '1.45',
                                  fontFamily: 'Monaco, Consolas, monospace'
                                }}
                                {...props}
                              >
                                {children}
                              </pre>
                            );
                          },
                          table: ({ children }) => (
                            <table style={{
                              width: '100%',
                              borderCollapse: 'collapse',
                              margin: '12px 0',
                              fontSize: '14px'
                            }}>
                              {children}
                            </table>
                          ),
                          th: ({ children }) => (
                            <th style={{
                              border: '1px solid #d0d7de',
                              padding: '8px 12px',
                              background: '#f6f8fa',
                              fontWeight: 600,
                              textAlign: 'left'
                            }}>
                              {children}
                            </th>
                          ),
                          td: ({ children }) => (
                            <td style={{
                              border: '1px solid #d0d7de',
                              padding: '8px 12px'
                            }}>
                              {children}
                            </td>
                          ),
                          blockquote: ({ children }) => (
                            <blockquote style={{
                              borderLeft: '4px solid #1890ff',
                              paddingLeft: '16px',
                              margin: '12px 0',
                              color: '#666',
                              fontStyle: 'italic'
                            }}>
                              {children}
                            </blockquote>
                          ),
                          a: ({ href, children }) => (
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                color: '#1890ff',
                                textDecoration: 'none',
                                borderBottom: '1px dashed #1890ff'
                              }}
                              onMouseOver={(e) => {
                                const target = e.target as HTMLElement;
                                target.style.backgroundColor = '#f0f8ff';
                                target.style.textDecoration = 'underline';
                              }}
                              onMouseOut={(e) => {
                                const target = e.target as HTMLElement;
                                target.style.backgroundColor = 'transparent';
                                target.style.textDecoration = 'none';
                              }}
                            >
                              {children} 🔗
                            </a>
                          )
                        }}
                      >
                        {qa.answer}
                      </ReactMarkdown>
                    </div>
                  </div>
                </Panel>
              ))}
            </Collapse>
          </div>
        </Content>
      </Layout>
    </div>
  );
}