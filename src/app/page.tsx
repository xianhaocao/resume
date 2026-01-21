'use client'

import { Tabs } from 'antd';
import BlankPage from './components/BlankPage';
import ResumePage from './components/ResumePage';
import ExecriseBook from './components/ExecriseBook';
import MermaidPage from './components/MermaidPage';

export default function Home() {
  const tabItems = [
    {
      key: '1',
      label: 'HOME',
      children: <BlankPage />,
    },
    {
      key: '3',
      label: 'Exercise',
      children: <ExecriseBook />,
    },
    {
      key: '2',
      label: 'RESUME',
      children: <ResumePage />,
    },
    {
      key: '4',
      label: 'MERMAID',
      children: <MermaidPage />,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Tabs
        defaultActiveKey="1"
        items={tabItems}
        size="large"
        centered
        tabBarStyle={{
          marginBottom: 0,
          backgroundColor: '#fff',
          borderBottom: '1px solid #f0f0f0'
        }}
      />
    </div>
  );
}