'use client'

import { useEffect } from 'react';
import mermaid from 'mermaid';
import { mermaidDiagrams } from '../constants';

export default function MermaidPage() {
  useEffect(() => {
    mermaid.initialize({ startOnLoad: false, securityLevel: 'loose' });
    // 渲染页面中的所有 .mermaid 元素
    mermaid.run({ querySelector: '.mermaid' });
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-5xl mx-auto p-6 space-y-6">
        {mermaidDiagrams.map((code, idx) => (
          <div key={idx} className="border rounded-md p-4 bg-white shadow-sm">
            <pre className="mermaid whitespace-pre-wrap">{code}</pre>
          </div>
        ))}
      </div>
    </div>
  );
}