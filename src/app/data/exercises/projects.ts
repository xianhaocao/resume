import { ExerciseCategory } from '../types';

export const projectsCategory: ExerciseCategory = {
  id: 'projects',
  title: '项目实战练习',
  description: '组件设计、性能优化、项目架构等实战案例',
  icon: '🚀',
  color: 'red',
  subcategories: ['组件设计', '性能优化', '架构设计', '工程实践'],
  exercises: [
    // 组件设计
    {
      id: 'proj-001',
      title: '设计一个可复用的 Modal 组件',
      description: '设计并实现一个功能完整、可复用的模态框组件',
      type: 'project',
      difficulty: 'intermediate',
      category: 'projects',
      subcategory: '组件设计',
      timeEstimate: 60,
      tags: ['React', '组件设计', 'TypeScript'],
      starterCode: `/**
 * 需求：
 * 1. 支持多种尺寸（small, medium, large）
 * 2. 支持自定义头部、内容、底部
 * 3. 支持点击遮罩关闭
 * 4. 支持键盘 ESC 关闭
 * 5. 支持动画效果
 * 6. 支持嵌套使用
 * 7. 无障碍访问
 * 8. Portal 渲染
 */

interface ModalProps {
  // 定义你的 Props
}

export function Modal(props: ModalProps) {
  // 你的实现
}`,
      solution: `import React, { useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  size?: 'small' | 'medium' | 'large';
  title?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  closable?: boolean;
  maskClosable?: boolean;
  keyboard?: boolean;
  centered?: boolean;
  zIndex?: number;
  className?: string;
  style?: React.CSSProperties;
  afterOpen?: () => void;
  afterClose?: () => void;
}

export function Modal({
  isOpen,
  onClose,
  size = 'medium',
  title,
  children,
  footer,
  closable = true,
  maskClosable = true,
  keyboard = true,
  centered = false,
  zIndex = 1000,
  className = '',
  style,
  afterOpen,
  afterClose,
}: ModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);
  const [mounted, setMounted] = React.useState(false);

  // 获取尺寸样式
  const getSizeClass = () => {
    const sizeMap = {
      small: 'max-w-sm',
      medium: 'max-w-md',
      large: 'max-w-2xl',
    };
    return sizeMap[size];
  };

  // 处理 ESC 键关闭
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (keyboard && event.key === 'Escape') {
        onClose();
      }
    },
    [keyboard, onClose]
  );

  // 处理遮罩点击
  const handleMaskClick = useCallback(
    (event: React.MouseEvent) => {
      if (maskClosable && event.target === event.currentTarget) {
        onClose();
      }
    },
    [maskClosable, onClose]
  );

  // 焦点管理
  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current = document.activeElement as HTMLElement;
      setMounted(true);
      afterOpen?.();

      // 设置焦点到模态框
      setTimeout(() => {
        if (modalRef.current) {
          modalRef.current.focus();
        }
      }, 100);
    } else {
      setMounted(false);
      afterClose?.();

      // 恢复之前的焦点
      if (previousActiveElement.current) {
        previousActiveElement.current.focus();
      }
    }
  }, [isOpen, afterOpen, afterClose]);

  // 键盘事件监听
  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen, handleKeyDown]);

  // 防止背景滚动
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [isOpen]);

  // 焦点陷阱
  const handleTabKey = (event: React.KeyboardEvent) => {
    if (event.key !== 'Tab') return;

    const modal = modalRef.current;
    if (!modal) return;

    const focusableElements = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

    if (event.shiftKey) {
      if (document.activeElement === firstElement) {
        lastElement.focus();
        event.preventDefault();
      }
    } else {
      if (document.activeElement === lastElement) {
        firstElement.focus();
        event.preventDefault();
      }
    }
  };

  if (!mounted && !isOpen) return null;

  const modalContent = (
    <div
      className={\`fixed inset-0 z-[\${zIndex}] flex items-center justify-center p-4 \${
        centered ? 'items-center' : 'items-start pt-16'
      } \${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}\`}
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.45)' }}
      onClick={handleMaskClick}
    >
      <div
        ref={modalRef}
        className={\`relative bg-white rounded-lg shadow-xl transform transition-all duration-300 \${getSizeClass()} w-full \${
          isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        } \${className}\`}
        style={style}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
        tabIndex={-1}
        onKeyDown={handleTabKey}
      >
        {/* 头部 */}
        {(title || closable) && (
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            {title && (
              <h3 id="modal-title" className="text-lg font-semibold text-gray-900">
                {title}
              </h3>
            )}
            {closable && (
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Close modal"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        )}

        {/* 内容 */}
        <div className="p-6">{children}</div>

        {/* 底部 */}
        {footer && <div className="px-6 py-4 border-t border-gray-200">{footer}</div>}
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}

// Hook for modal state
export function useModal() {
  const [isOpen, setIsOpen] = React.useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen(prev => !prev), []);

  return {
    isOpen,
    open,
    close,
    toggle,
  };
}

// 使用示例
function App() {
  const modal = useModal();

  return (
    <div>
      <button onClick={modal.open}>Open Modal</button>

      <Modal
        isOpen={modal.isOpen}
        onClose={modal.close}
        title="确认删除"
        size="medium"
        footer={
          <div className="flex justify-end space-x-3">
            <button onClick={modal.close}>取消</button>
            <button onClick={modal.close} className="bg-red-500 text-white">
              删除
            </button>
          </div>
        }
      >
        <p>您确定要删除这个项目吗？此操作不可撤销。</p>
      </Modal>
    </div>
  );
}`,
      hints: [
        '使用 Portal 将模态框渲染到 body',
        '实现焦点管理和焦点陷阱',
        '处理键盘事件和无障碍访问',
        '使用 CSS transitions 实现动画',
        '防止背景滚动'
      ],
      keyPoints: [
        'Portal 的使用',
        '焦点管理策略',
        '无障碍访问实现',
        '组件 API 设计',
        '性能优化考虑'
      ],
      followUpQuestions: [
        '如何处理多层嵌套模态框？',
        '如何实现模态框的拖拽功能？',
        '如何优化大型内容的渲染性能？'
      ]
    },

    {
      id: 'proj-002',
      title: '虚拟滚动列表组件',
      description: '实现一个高性能的虚拟滚动列表组件，支持大量数据渲染',
      type: 'project',
      difficulty: 'advanced',
      category: 'projects',
      subcategory: '性能优化',
      timeEstimate: 90,
      tags: ['React', '虚拟滚动', '性能优化'],
      starterCode: `/**
 * 需求：
 * 1. 支持渲染大量数据（10万+）
 * 2. 支持动态高度
 * 3. 支持横向和纵向滚动
 * 4. 支持滚动到指定项
 * 5. 良好的滚动性能
 */

interface VirtualListProps<T> {
  // 定义你的 Props
}

export function VirtualList<T>(props: VirtualListProps<T>) {
  // 你的实现
}`,
      solution: `import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';

interface VirtualListProps<T> {
  items: T[];
  itemHeight?: number | ((index: number, item: T) => number);
  containerHeight: number;
  containerWidth?: number;
  renderItem: (item: T, index: number) => React.ReactNode;
  overscan?: number;
  onScroll?: (scrollTop: number) => void;
  className?: string;
  style?: React.CSSProperties;
}

interface VirtualItem {
  index: number;
  offsetTop: number;
  height: number;
}

export function VirtualList<T>({
  items,
  itemHeight = 50,
  containerHeight,
  containerWidth = '100%',
  renderItem,
  overscan = 5,
  onScroll,
  className = '',
  style = {},
}: VirtualListProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout>();

  // 计算每个项目的高度和偏移量
  const virtualItems = useMemo(() => {
    const items: VirtualItem[] = [];
    let offsetTop = 0;

    for (let i = 0; i < items.length; i++) {
      const height = typeof itemHeight === 'function' ? itemHeight(i, items[i]) : itemHeight;
      items.push({
        index: i,
        offsetTop,
        height,
      });
      offsetTop += height;
    }

    return items;
  }, [items, itemHeight]);

  // 计算总高度
  const totalHeight = virtualItems[virtualItems.length - 1]?.offsetTop + virtualItems[virtualItems.length - 1]?.height || 0;

  // 二分查找起始索引
  const getStartIndex = useCallback(
    (scrollTop: number) => {
      let start = 0;
      let end = virtualItems.length - 1;

      while (start <= end) {
        const mid = Math.floor((start + end) / 2);
        const item = virtualItems[mid];

        if (item.offsetTop <= scrollTop && item.offsetTop + item.height > scrollTop) {
          return mid;
        } else if (item.offsetTop > scrollTop) {
          end = mid - 1;
        } else {
          start = mid + 1;
        }
      }

      return Math.max(0, end);
    },
    [virtualItems]
  );

  // 计算可见项目
  const visibleItems = useMemo(() => {
    const startIndex = getStartIndex(scrollTop);
    const endIndex = virtualItems.findIndex(
      item => item.offsetTop > scrollTop + containerHeight
    );

    const visibleStartIndex = Math.max(0, startIndex - overscan);
    const visibleEndIndex = Math.min(
      virtualItems.length - 1,
      (endIndex !== -1 ? endIndex : virtualItems.length - 1) + overscan
    );

    return virtualItems.slice(visibleStartIndex, visibleEndIndex + 1);
  }, [virtualItems, scrollTop, containerHeight, overscan, getStartIndex]);

  // 处理滚动事件
  const handleScroll = useCallback(
    (e: React.UIEvent<HTMLDivElement>) => {
      const newScrollTop = e.currentTarget.scrollTop;
      setScrollTop(newScrollTop);
      setIsScrolling(true);
      onScroll?.(newScrollTop);

      // 滚动结束检测
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }

      scrollTimeoutRef.current = setTimeout(() => {
        setIsScrolling(false);
      }, 150);
    },
    [onScroll]
  );

  // 滚动到指定项目
  const scrollToIndex = useCallback(
    (index: number, align: 'start' | 'center' | 'end' = 'start') => {
      if (!containerRef.current) return;

      const item = virtualItems[index];
      if (!item) return;

      let scrollTop = item.offsetTop;

      if (align === 'center') {
        scrollTop = item.offsetTop - containerHeight / 2 + item.height / 2;
      } else if (align === 'end') {
        scrollTop = item.offsetTop - containerHeight + item.height;
      }

      containerRef.current.scrollTop = Math.max(0, scrollTop);
    },
    [virtualItems, containerHeight]
  );

  // 清理定时器
  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={\`overflow-auto \${className}\`}
      style={{
        height: containerHeight,
        width: containerWidth,
        ...style,
      }}
      onScroll={handleScroll}
    >
      <div
        style={{
          height: totalHeight,
          position: 'relative',
        }}
      >
        {visibleItems.map(virtualItem => {
          const item = items[virtualItem.index];
          return (
            <div
              key={virtualItem.index}
              style={{
                position: 'absolute',
                top: virtualItem.offsetTop,
                left: 0,
                right: 0,
                height: virtualItem.height,
              }}
            >
              {renderItem(item, virtualItem.index)}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Hook for virtual list
export function useVirtualList<T>(items: T[], options: Partial<VirtualListProps<T>> = {}) {
  const [scrollTop, setScrollTop] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);

  const scrollToIndex = useRef<(index: number, align?: 'start' | 'center' | 'end') => void>();

  return {
    scrollTop,
    isScrolling,
    scrollToIndex: scrollToIndex.current,
    virtualListProps: {
      ...options,
      items,
      onScroll: (scrollTop: number) => {
        setScrollTop(scrollTop);
        options.onScroll?.(scrollTop);
      },
    },
  };
}

// 使用示例
function App() {
  // 生成大量测试数据
  const items = useMemo(
    () =>
      Array.from({ length: 100000 }, (_, i) => ({
        id: i,
        name: \`Item \${i}\`,
        description: \`Description for item \${i}\`,
      })),
    []
  );

  const listRef = useRef<{ scrollToIndex: (index: number) => void }>(null);

  const renderItem = useCallback((item: typeof items[0], index: number) => (
    <div
      className="p-4 border-b border-gray-200 hover:bg-gray-50"
      style={{ height: 60 }}
    >
      <div className="font-semibold">{item.name}</div>
      <div className="text-sm text-gray-600">{item.description}</div>
    </div>
  ), []);

  return (
    <div className="p-4">
      <div className="mb-4">
        <button
          onClick={() => listRef.current?.scrollToIndex(50000)}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          滚动到第 50000 项
        </button>
      </div>

      <VirtualList
        items={items}
        itemHeight={60}
        containerHeight={400}
        renderItem={renderItem}
        overscan={10}
      />
    </div>
  );
}`,
      hints: [
        '使用二分查找确定起始渲染位置',
        '计算每个项目的偏移量和高度',
        '实现 overscan 提升滚动体验',
        '使用 absolute 定位渲染可见项目',
        '优化滚动事件处理'
      ],
      keyPoints: [
        '虚拟滚动的核心原理',
        '二分查找优化',
        '滚动性能优化',
        '内存使用优化',
        '可见区域计算'
      ]
    },

    // 架构设计
    {
      id: 'proj-003',
      title: '微前端架构设计',
      description: '设计一个微前端架构方案，支持多个子应用的独立开发和部署',
      type: 'scenario',
      difficulty: 'advanced',
      category: 'projects',
      subcategory: '架构设计',
      timeEstimate: 120,
      tags: ['微前端', '架构设计', 'Module Federation'],
      detailedDescription: `你需要为一个大型企业设计微前端架构，包含以下子应用：
      - 主应用（导航、布局、用户管理）
      - 商品管理子应用（React）
      - 订单管理子应用（Vue）
      - 数据分析子应用（Angular）

      需要考虑：
      1. 技术栈独立性
      2. 应用间通信
      3. 共享依赖
      4. 样式隔离
      5. 部署策略`,
      solution: `// 微前端架构设计方案

1. 整体架构设计

主应用（Shell App）
├── 路由管理
├── 布局组件
├── 公共状态管理
├── 子应用加载器
└── 通信中心

子应用
├── 商品管理（React + Module Federation）
├── 订单管理（Vue + Module Federation）
└── 数据分析（Angular + Module Federation）

2. 技术选型

// webpack.config.js (主应用)
const ModuleFederationPlugin = require('@module-federation/webpack');

module.exports = {
  mode: 'development',
  devServer: {
    port: 3000,
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'shell',
      remotes: {
        productApp: 'productApp@http://localhost:3001/remoteEntry.js',
        orderApp: 'orderApp@http://localhost:3002/remoteEntry.js',
        analyticsApp: 'analyticsApp@http://localhost:3003/remoteEntry.js',
      },
      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
        'react-router-dom': { singleton: true },
      },
    }),
  ],
};

// webpack.config.js (商品管理子应用)
module.exports = {
  mode: 'development',
  devServer: {
    port: 3001,
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'productApp',
      filename: 'remoteEntry.js',
      exposes: {
        './ProductApp': './src/App',
        './ProductList': './src/components/ProductList',
      },
      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
      },
    }),
  ],
};

3. 主应用实现

// src/App.tsx (主应用)
import React, { Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { EventBus } from './utils/eventBus';
import { SharedStore } from './store/sharedStore';

const ProductApp = React.lazy(() => import('productApp/ProductApp'));
const OrderApp = React.lazy(() => import('orderApp/OrderApp'));
const AnalyticsApp = React.lazy(() => import('analyticsApp/AnalyticsApp'));

function App() {
  return (
    <BrowserRouter>
      <SharedStore.Provider>
        <EventBus.Provider>
          <Layout>
            <Routes>
              <Route
                path="/products/*"
                element={
                  <Suspense fallback={<div>Loading...</div>}>
                    <ProductApp />
                  </Suspense>
                }
              />
              <Route
                path="/orders/*"
                element={
                  <Suspense fallback={<div>Loading...</div>}>
                    <OrderApp />
                  </Suspense>
                }
              />
              <Route
                path="/analytics/*"
                element={
                  <Suspense fallback={<div>Loading...</div>}>
                    <AnalyticsApp />
                  </Suspense>
                }
              />
            </Routes>
          </Layout>
        </EventBus.Provider>
      </SharedStore.Provider>
    </BrowserRouter>
  );
}

4. 应用间通信

// utils/eventBus.ts
class EventBusClass {
  private events: Map<string, Function[]> = new Map();

  on(event: string, callback: Function) {
    if (!this.events.has(event)) {
      this.events.set(event, []);
    }
    this.events.get(event)!.push(callback);
  }

  off(event: string, callback: Function) {
    const callbacks = this.events.get(event);
    if (callbacks) {
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  emit(event: string, data?: any) {
    const callbacks = this.events.get(event);
    if (callbacks) {
      callbacks.forEach(callback => callback(data));
    }
  }
}

export const eventBus = new EventBusClass();

// 在子应用中使用
import { eventBus } from 'shell/eventBus';

// 发送事件
eventBus.emit('product:selected', { id: 123, name: 'Product A' });

// 监听事件
eventBus.on('user:login', (user) => {
  console.log('User logged in:', user);
});

5. 共享状态管理

// store/sharedStore.ts
import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';

interface SharedState {
  user: User | null;
  theme: 'light' | 'dark';
  permissions: string[];
  setUser: (user: User | null) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  setPermissions: (permissions: string[]) => void;
}

export const useSharedStore = create<SharedState>()(
  subscribeWithSelector((set) => ({
    user: null,
    theme: 'light',
    permissions: [],
    setUser: (user) => set({ user }),
    setTheme: (theme) => set({ theme }),
    setPermissions: (permissions) => set({ permissions }),
  }))
);

// 在子应用中使用
import { useSharedStore } from 'shell/sharedStore';

function ProductApp() {
  const { user, permissions } = useSharedStore();

  if (!permissions.includes('product:read')) {
    return <div>No permission</div>;
  }

  return <ProductList />;
}

6. 样式隔离

// 使用 CSS Modules
.productApp {
  :global(.ant-button) {
    /* 只在当前应用内生效 */
    border-radius: 4px;
  }
}

// 使用 styled-components 的命名空间
const StyledWrapper = styled.div\`
  .product-app {
    /* 应用级别的样式隔离 */

    .button {
      background-color: #1890ff;
    }
  }
\`;

7. 部署策略

// docker-compose.yml
version: '3'
services:
  nginx:
    image: nginx
    ports:
      - "80:80"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
    depends_on:
      - shell-app
      - product-app
      - order-app

  shell-app:
    build: ./shell-app
    ports:
      - "3000:3000"

  product-app:
    build: ./product-app
    ports:
      - "3001:3001"

  order-app:
    build: ./order-app
    ports:
      - "3002:3002"

// nginx.conf
events {
    worker_connections 1024;
}

http {
    upstream shell {
        server shell-app:3000;
    }

    upstream products {
        server product-app:3001;
    }

    upstream orders {
        server order-app:3002;
    }

    server {
        listen 80;

        location / {
            proxy_pass http://shell;
        }

        location /products/ {
            proxy_pass http://products/;
        }

        location /orders/ {
            proxy_pass http://orders/;
        }
    }
}

8. 错误边界和监控

// components/ErrorBoundary.tsx
class MicroAppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // 上报错误
    console.error('Micro app error:', error, errorInfo);

    // 通知主应用
    eventBus.emit('app:error', {
      appName: this.props.appName,
      error: error.message,
      stack: error.stack,
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-fallback">
          <h2>应用加载失败</h2>
          <button onClick={() => window.location.reload()}>
            重新加载
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

9. 开发工具和调试

// 开发环境下的应用注册
if (process.env.NODE_ENV === 'development') {
  window.__MICRO_APPS__ = {
    shell: { port: 3000, status: 'running' },
    products: { port: 3001, status: 'running' },
    orders: { port: 3002, status: 'running' },
  };

  // 热重载支持
  if (module.hot) {
    module.hot.accept();
  }
}

10. 性能优化

// 预加载策略
const preloadApp = (appName: string) => {
  const link = document.createElement('link');
  link.rel = 'prefetch';
  link.href = \`http://localhost:300\${appName}/remoteEntry.js\`;
  document.head.appendChild(link);
};

// 懒加载优化
const loadAppWhenNeeded = async (appName: string) => {
  try {
    const app = await import(\`\${appName}/App\`);
    return app.default;
  } catch (error) {
    console.error(\`Failed to load \${appName}:, error\`);
    return null;
  }
};`,
      hints: [
        '选择合适的微前端方案（Module Federation/qiankun/single-spa）',
        '设计清晰的应用间通信机制',
        '考虑共享依赖的版本管理',
        '实现样式和状态隔离',
        '制定统一的开发和部署规范'
      ],
      keyPoints: [
        'Module Federation 的配置和使用',
        '应用间通信设计',
        '共享状态管理',
        '样式隔离策略',
        '部署和运维考虑'
      ],
      followUpQuestions: [
        '如何处理不同技术栈的共享组件？',
        '如何实现子应用的版本管理？',
        '如何保证微前端应用的性能？'
      ]
    },

    // 工程实践
    {
      id: 'proj-004',
      title: 'CI/CD 流水线设计',
      description: '为前端项目设计完整的 CI/CD 流水线',
      type: 'scenario',
      difficulty: 'intermediate',
      category: 'projects',
      subcategory: '工程实践',
      timeEstimate: 90,
      tags: ['CI/CD', 'GitHub Actions', 'Docker'],
      detailedDescription: `设计一个前端项目的 CI/CD 流水线，包括：
      1. 代码质量检查
      2. 自动化测试
      3. 构建和打包
      4. 部署到不同环境
      5. 监控和回滚`,
      solution: `# CI/CD 流水线设计方案

## 1. GitHub Actions 工作流

\`\`\`yaml
# .github/workflows/ci.yml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  lint-and-test:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Run ESLint
        run: npm run lint

      - name: Run Prettier check
        run: npm run format:check

      - name: Run TypeScript check
        run: npm run type-check

      - name: Run unit tests
        run: npm run test:unit

      - name: Run integration tests
        run: npm run test:integration

      - name: Upload coverage reports
        uses: codecov/codecov-action@v3
        with:
          file: ./coverage/lcov.info

  e2e-tests:
    runs-on: ubuntu-latest
    needs: lint-and-test
    steps:
      - name: Checkout code
        uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build application
        run: npm run build

      - name: Run E2E tests
        run: npm run test:e2e

      - name: Upload test results
        uses: actions/upload-artifact@v3
        if: failure()
        with:
          name: playwright-report
          path: playwright-report/

  build-and-deploy:
    runs-on: ubuntu-latest
    needs: [lint-and-test, e2e-tests]
    if: github.ref == 'refs/heads/main'
    steps:
      - name: Checkout code
        uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build for production
        run: npm run build
        env:
          REACT_APP_API_URL: \${{ secrets.PROD_API_URL }}

      - name: Build Docker image
        run: |
          docker build -t \${{ secrets.DOCKER_REGISTRY }}/frontend-app:\${{ github.sha }} .
          docker build -t \${{ secrets.DOCKER_REGISTRY }}/frontend-app:latest .

      - name: Login to Docker registry
        uses: docker/login-action@v2
        with:
          registry: \${{ secrets.DOCKER_REGISTRY }}
          username: \${{ secrets.DOCKER_USERNAME }}
          password: \${{ secrets.DOCKER_PASSWORD }}

      - name: Push Docker image
        run: |
          docker push \${{ secrets.DOCKER_REGISTRY }}/frontend-app:\${{ github.sha }}
          docker push \${{ secrets.DOCKER_REGISTRY }}/frontend-app:latest

      - name: Deploy to staging
        uses: appleboy/ssh-action@v0.1.5
        with:
          host: \${{ secrets.STAGING_HOST }}
          username: \${{ secrets.STAGING_USERNAME }}
          key: \${{ secrets.STAGING_SSH_KEY }}
          script: |
            docker pull \${{ secrets.DOCKER_REGISTRY }}/frontend-app:\${{ github.sha }}
            docker stop frontend-app || true
            docker rm frontend-app || true
            docker run -d --name frontend-app -p 80:80 \${{ secrets.DOCKER_REGISTRY }}/frontend-app:\${{ github.sha }}

      - name: Run smoke tests
        run: |
          sleep 30
          curl -f http://\${{ secrets.STAGING_HOST }}/health || exit 1

      - name: Deploy to production
        if: success()
        uses: appleboy/ssh-action@v0.1.5
        with:
          host: \${{ secrets.PROD_HOST }}
          username: \${{ secrets.PROD_USERNAME }}
          key: \${{ secrets.PROD_SSH_KEY }}
          script: |
            # Blue-green deployment
            docker pull \${{ secrets.DOCKER_REGISTRY }}/frontend-app:\${{ github.sha }}

            # Start new container
            docker run -d --name frontend-app-new -p 8080:80 \${{ secrets.DOCKER_REGISTRY }}/frontend-app:\${{ github.sha }}

            # Health check
            sleep 30
            if curl -f http://localhost:8080/health; then
              # Switch traffic
              docker stop frontend-app || true
              docker rm frontend-app || true
              docker stop nginx || true
              docker run -d --name nginx -p 80:80 -v /etc/nginx/nginx.conf:/etc/nginx/nginx.conf nginx
              docker rename frontend-app-new frontend-app
              docker port frontend-app 80
            else
              docker stop frontend-app-new
              docker rm frontend-app-new
              exit 1
            fi
\`\`\`

## 2. Docker 配置

\`\`\`dockerfile
# Dockerfile
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

FROM nginx:alpine

COPY --from=builder /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
\`\`\`

\`\`\`nginx
# nginx.conf
events {
    worker_connections 1024;
}

http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    server {
        listen 80;
        server_name localhost;
        root /usr/share/nginx/html;
        index index.html;

        # Health check endpoint
        location /health {
            access_log off;
            return 200 "healthy\\n";
            add_header Content-Type text/plain;
        }

        # Handle client-side routing
        location / {
            try_files \$uri \$uri/ /index.html;
        }

        # Static assets caching
        location /static/ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }
}
\`\`\`

## 3. 质量检查配置

\`\`\`json
// package.json scripts
{
  "scripts": {
    "lint": "eslint src --ext .ts,.tsx --max-warnings 0",
    "lint:fix": "eslint src --ext .ts,.tsx --fix",
    "format": "prettier --write 'src/**/*.{ts,tsx,json,css,md}'",
    "format:check": "prettier --check 'src/**/*.{ts,tsx,json,css,md}'",
    "type-check": "tsc --noEmit",
    "test:unit": "jest --coverage",
    "test:integration": "jest --testPathPattern=integration",
    "test:e2e": "playwright test",
    "build": "react-scripts build",
    "analyze": "npm run build && npx bundle-analyzer build/static/js/*.js"
  }
}
\`\`\`

\`\`\`javascript
// jest.config.js
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/index.tsx',
    '!src/reportWebVitals.ts',
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
  moduleNameMapping: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
};
\`\`\`

## 4. 环境配置

\`\`\`yaml
# docker-compose.yml
version: '3.8'

services:
  frontend:
    build: .
    ports:
      - "80:80"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  nginx-proxy:
    image: nginx:alpine
    ports:
      - "443:443"
    volumes:
      - ./ssl:/etc/nginx/ssl
      - ./nginx-proxy.conf:/etc/nginx/nginx.conf
    depends_on:
      - frontend
\`\`\`

## 5. 监控和告警

\`\`\`yaml
# .github/workflows/monitoring.yml
name: Monitoring

on:
  schedule:
    - cron: '*/5 * * * *'  # Every 5 minutes

jobs:
  health-check:
    runs-on: ubuntu-latest
    steps:
      - name: Check production health
        run: |
          if ! curl -f \${{ secrets.PROD_URL }}/health; then
            curl -X POST \${{ secrets.SLACK_WEBHOOK }} \\
              -H 'Content-type: application/json' \\
              --data '{"text":"🚨 Production health check failed!"}'
            exit 1
          fi

      - name: Check performance
        run: |
          # Use Lighthouse CI for performance monitoring
          npm install -g @lhci/cli
          lhci autorun --upload.target=temporary-public-storage || true
\`\`\`

## 6. 回滚策略

\`\`\`bash
#!/bin/bash
# rollback.sh

VERSION=\$1

if [ -z "\$VERSION" ]; then
  echo "Usage: ./rollback.sh <version>"
  exit 1
fi

echo "Rolling back to version \$VERSION..."

# Pull the specific version
docker pull \$DOCKER_REGISTRY/frontend-app:\$VERSION

# Stop current container
docker stop frontend-app

# Start with previous version
docker run -d --name frontend-app-rollback -p 80:80 \\
  \$DOCKER_REGISTRY/frontend-app:\$VERSION

# Health check
sleep 30
if curl -f http://localhost/health; then
  echo "Rollback successful"
  docker rm frontend-app
  docker rename frontend-app-rollback frontend-app
else
  echo "Rollback failed"
  docker stop frontend-app-rollback
  docker rm frontend-app-rollback
  docker start frontend-app
  exit 1
fi
\`\`\`

## 7. 性能监控

\`\`\`javascript
// src/utils/performance.ts
export class PerformanceMonitor {
  static trackPageLoad() {
    window.addEventListener('load', () => {
      const perfData = performance.getEntriesByType('navigation')[0];
      const loadTime = perfData.loadEventEnd - perfData.loadEventStart;

      // Send to analytics
      analytics.track('page_load_time', {
        duration: loadTime,
        url: window.location.pathname,
      });
    });
  }

  static trackUserInteraction(eventName: string, data: any) {
    analytics.track(eventName, {
      ...data,
      timestamp: Date.now(),
      userAgent: navigator.userAgent,
    });
  }
}
\`\`\`

## 8. 安全扫描

\`\`\`yaml
# Security scanning in CI
- name: Run security audit
  run: npm audit --audit-level high

- name: Scan for secrets
  uses: trufflesecurity/trufflehog@v3.25.1
  with:
    path: ./
    base: main
    head: HEAD

- name: OWASP ZAP security scan
  uses: zaproxy/action-full-scan@v0.4.0
  with:
    target: 'http://staging.example.com'
\`\`\``,
      hints: [
        '设计多阶段的构建流程',
        '实现自动化的质量检查',
        '配置多环境部署策略',
        '建立监控和告警机制',
        '制定回滚和应急预案'
      ],
      keyPoints: [
        'CI/CD 流水线设计',
        'Docker 容器化',
        '自动化测试策略',
        '蓝绿部署实现',
        '监控和告警系统'
      ]
    }
  ]
};