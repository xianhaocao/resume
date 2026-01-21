'use client'

import { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

interface MermaidDiagramProps {
  chart: string;
  id?: string;
}

export default function MermaidDiagram({ chart, id }: MermaidDiagramProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize mermaid
    mermaid.initialize({
      startOnLoad: false,
      theme: 'default',
      securityLevel: 'loose',
      fontFamily: 'inherit',
      flowchart: {
        useMaxWidth: true,
        htmlLabels: true,
        curve: 'basis'
      },
      themeVariables: {
        primaryColor: '#1890ff',
        primaryTextColor: '#333',
        primaryBorderColor: '#d9d9d9',
        lineColor: '#666',
        secondaryColor: '#f6f8fa',
        tertiaryColor: '#fafafa'
      }
    });
  }, []);

  useEffect(() => {
    const renderDiagram = async () => {
      if (elementRef.current && chart) {
        try {
          // Clear previous content
          elementRef.current.innerHTML = '';

          // Generate unique ID
          const diagramId = id || `mermaid-${Math.random().toString(36).substr(2, 9)}`;

          // Render the diagram
          const { svg } = await mermaid.render(diagramId, chart);
          elementRef.current.innerHTML = svg;
        } catch (error) {
          console.error('Mermaid rendering error:', error);
          elementRef.current.innerHTML = `
            <div style="
              padding: 20px;
              border: 1px solid #ffccc7;
              border-radius: 6px;
              background: #fff2f0;
              color: #a8071a;
              font-size: 14px;
            ">
              <strong>Diagram Error:</strong> Failed to render Mermaid diagram
              <pre style="margin-top: 8px; font-size: 12px;">${error}</pre>
            </div>
          `;
        }
      }
    };

    renderDiagram();
  }, [chart, id]);

  return (
    <div
      ref={elementRef}
      style={{
        display: 'flex',
        justifyContent: 'center',
        margin: '16px 0',
        padding: '16px',
        background: '#fafafa',
        borderRadius: '8px',
        border: '1px solid #f0f0f0'
      }}
    />
  );
}