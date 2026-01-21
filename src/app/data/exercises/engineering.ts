import { ExerciseCategory } from '../types';

export const engineeringCategory: ExerciseCategory = {
  id: 'engineering',
  title: '工程化与工具',
  description: 'Webpack、Vite、TypeScript 及测试相关',
  icon: '🛠️',
  color: 'orange',
  subcategories: ['构建工具', 'TypeScript', '测试', 'DevOps'],
  exercises: [
    // TypeScript 基础
    {
      id: 'ts-001',
      title: 'TypeScript 类型系统基础',
      description: '理解 TypeScript 的类型系统',
      type: 'multiple-choice',
      difficulty: 'beginner',
      category: 'engineering',
      subcategory: 'TypeScript',
      timeEstimate: 5,
      tags: ['TypeScript', '类型系统', '基础'],
      options: [
        {
          id: 'a',
          text: 'any 类型会进行类型检查',
          isCorrect: false,
          explanation: 'any 类型会跳过类型检查，应该尽量避免使用'
        },
        {
          id: 'b',
          text: 'unknown 比 any 更安全',
          isCorrect: true,
          explanation: 'unknown 需要类型断言或类型守卫才能使用，更安全'
        },
        {
          id: 'c',
          text: 'interface 和 type 完全相同',
          isCorrect: false,
          explanation: 'interface 可以合并声明，type 不可以；type 可以定义联合类型等'
        },
        {
          id: 'd',
          text: 'never 类型表示永远不会有值',
          isCorrect: true,
          explanation: 'never 用于表示永远不会发生的值，如永远抛出错误的函数'
        }
      ],
      explanation: 'TypeScript 的类型系统提供了丰富的类型定义方式，帮助我们在编译时捕获错误。',
      keyPoints: [
        'any vs unknown vs never',
        'interface vs type',
        '类型推断',
        '类型守卫'
      ]
    },

    {
      id: 'ts-002',
      title: 'TypeScript 高级类型实战',
      description: '实现实用的类型工具函数',
      type: 'coding',
      difficulty: 'advanced',
      category: 'engineering',
      subcategory: 'TypeScript',
      timeEstimate: 35,
      tags: ['TypeScript', '高级类型', '泛型'],
      starterCode: `/**
 * 实现以下 TypeScript 类型工具：
 * 1. DeepPartial - 递归地将所有属性变为可选
 * 2. DeepReadonly - 递归地将所有属性变为只读
 * 3. PromiseType - 提取 Promise 的返回类型
 * 4. FunctionParams - 提取函数参数类型
 * 5. RequiredKeys - 提取必需的键
 */

// 1. DeepPartial
type DeepPartial<T> = /* 你的实现 */;

// 测试
interface User {
  name: string;
  age: number;
  address: {
    street: string;
    city: string;
  };
}

type PartialUser = DeepPartial<User>;
// 应该允许：{ name: 'John' } 或 { address: { city: 'NYC' } }

// 2. DeepReadonly
type DeepReadonly<T> = /* 你的实现 */;

// 3. PromiseType
type PromiseType<T> = /* 你的实现 */;

// 测试
type Result = PromiseType<Promise<string>>; // string

// 4. FunctionParams
type FunctionParams<T> = /* 你的实现 */;

// 测试
type Params = FunctionParams<(a: string, b: number) => void>; // [string, number]

// 5. RequiredKeys
type RequiredKeys<T> = /* 你的实现 */;

// 测试
type Keys = RequiredKeys<{ a: string; b?: number; c: boolean }>; // 'a' | 'c'`,
      solution: `// 1. DeepPartial - 递归地将所有属性变为可选
type DeepPartial<T> = T extends object
  ? {
      [P in keyof T]?: DeepPartial<T[P]>;
    }
  : T;

// 测试
interface User {
  name: string;
  age: number;
  address: {
    street: string;
    city: string;
  };
}

type PartialUser = DeepPartial<User>;
const user1: PartialUser = { name: 'John' };
const user2: PartialUser = { address: { city: 'NYC' } };

// 2. DeepReadonly - 递归地将所有属性变为只读
type DeepReadonly<T> = T extends object
  ? {
      readonly [P in keyof T]: DeepReadonly<T[P]>;
    }
  : T;

// 测试
type ReadonlyUser = DeepReadonly<User>;
// const user: ReadonlyUser = { name: 'John', age: 30, address: { street: '123 Main', city: 'NYC' } };
// user.name = 'Jane'; // Error: Cannot assign to 'name' because it is a read-only property

// 3. PromiseType - 提取 Promise 的返回类型
type PromiseType<T> = T extends Promise<infer U> ? U : never;

// 测试
type Result = PromiseType<Promise<string>>; // string
type Result2 = PromiseType<Promise<{ id: number; name: string }>>; // { id: number; name: string }

// 4. FunctionParams - 提取函数参数类型
type FunctionParams<T> = T extends (...args: infer P) => any ? P : never;

// 测试
type Params = FunctionParams<(a: string, b: number) => void>; // [string, number]
type Params2 = FunctionParams<(user: User, id: number) => boolean>; // [User, number]

// 5. RequiredKeys - 提取必需的键
type RequiredKeys<T> = {
  [K in keyof T]-?: {} extends Pick<T, K> ? never : K;
}[keyof T];

// 测试
type Keys = RequiredKeys<{ a: string; b?: number; c: boolean }>; // 'a' | 'c'

// 额外的高级类型工具

// 6. Flatten - 展平嵌套的数组类型
type Flatten<T> = T extends Array<infer U> ? Flatten<U> : T;

// 测试
type Flat = Flatten<string[][][]>; // string

// 7. ReturnTypes - 提取多个函数的返回类型
type ReturnTypes<T extends readonly ((...args: any[]) => any)[]> = {
  [K in keyof T]: T[K] extends (...args: any[]) => infer R ? R : never;
};

// 测试
const functions = [
  () => 'hello',
  () => 42,
  () => true
] as const;

type Returns = ReturnTypes<typeof functions>; // [string, number, boolean]

// 8. Merge - 深度合并两个类型
type Merge<T, U> = {
  [K in keyof T | keyof U]: K extends keyof U
    ? U[K]
    : K extends keyof T
    ? T[K]
    : never;
};

// 测试
type A = { a: string; b: number };
type B = { b: string; c: boolean };
type C = Merge<A, B>; // { a: string; b: string; c: boolean }

// 9. PickByType - 根据值类型选择键
type PickByType<T, U> = {
  [K in keyof T as T[K] extends U ? K : never]: T[K];
};

// 测试
type StringKeys = PickByType<User, string>; // { name: string }

// 10. Awaited - 递归展开 Promise（TypeScript 4.5+ 内置）
type MyAwaited<T> = T extends Promise<infer U>
  ? MyAwaited<U>
  : T;

// 测试
type Unwrapped = MyAwaited<Promise<Promise<string>>>; // string`,
      hints: [
        '使用条件类型和 infer 关键字',
        '递归类型需要正确处理基础类型',
        '使用映射类型处理对象属性',
        '理解协变和逆变',
        '使用分布式条件类型'
      ],
      keyPoints: [
        '条件类型的使用',
        'infer 关键字推断类型',
        '递归类型定义',
        '映射类型和键重映射',
        '类型约束和泛型'
      ],
      followUpQuestions: [
        '如何实现类型安全的深拷贝？',
        '什么是协变和逆变？',
        '如何处理循环引用的类型？'
      ]
    },

    // Webpack/Vite 配置
    {
      id: 'build-001',
      title: 'Webpack 核心概念',
      description: '理解 Webpack 的工作原理',
      type: 'multiple-choice',
      difficulty: 'intermediate',
      category: 'engineering',
      subcategory: '构建工具',
      timeEstimate: 5,
      tags: ['Webpack', '构建工具', '打包'],
      options: [
        {
          id: 'a',
          text: 'Loader 用于转换模块源代码',
          isCorrect: true,
          explanation: 'Loader 在模块加载时对源代码进行转换'
        },
        {
          id: 'b',
          text: 'Plugin 只能在打包开始时执行',
          isCorrect: false,
          explanation: 'Plugin 可以在整个编译生命周期的各个钩子执行'
        },
        {
          id: 'c',
          text: 'Tree Shaking 只对 ES6 模块有效',
          isCorrect: true,
          explanation: 'Tree Shaking 依赖 ES6 的静态模块结构'
        },
        {
          id: 'd',
          text: 'Code Splitting 会增加总代码量',
          isCorrect: false,
          explanation: 'Code Splitting 不会增加总代码量，只是改变了加载方式'
        }
      ],
      explanation: 'Webpack 是现代前端工程化的核心工具，理解其核心概念对优化构建至关重要。',
      keyPoints: [
        'Loader vs Plugin',
        'Tree Shaking 原理',
        'Code Splitting 策略',
        'Bundle 优化'
      ]
    },

    {
      id: 'build-002',
      title: '配置 Vite 开发环境',
      description: '为 React/Vue 项目配置 Vite',
      type: 'coding',
      difficulty: 'intermediate',
      category: 'engineering',
      subcategory: '构建工具',
      timeEstimate: 25,
      tags: ['Vite', '配置', '开发环境'],
      starterCode: `// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

/**
 * 配置一个生产级的 Vite 项目，包括：
 * 1. 路径别名配置
 * 2. 代理服务器配置
 * 3. 环境变量处理
 * 4. 构建优化
 * 5. CSS 预处理器配置
 */

export default defineConfig({
  // 你的配置
});`,
      solution: `// vite.config.ts
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import vue from '@vitejs/plugin-vue';
import path from 'path';
import { visualizer } from 'rollup-plugin-visualizer';
import compression from 'vite-plugin-compression';

export default defineConfig(({ mode }) => {
  // 加载环境变量
  const env = loadEnv(mode, process.cwd(), '');

  return {
    // 插件配置
    plugins: [
      react(), // 或 vue() for Vue projects

      // 打包分析
      mode === 'analyze' &&
        visualizer({
          open: true,
          gzipSize: true,
          brotliSize: true,
        }),

      // Gzip 压缩
      compression({
        algorithm: 'gzip',
        ext: '.gz',
      }),

      // Brotli 压缩
      compression({
        algorithm: 'brotliCompress',
        ext: '.br',
      }),
    ].filter(Boolean),

    // 路径别名
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
        '@components': path.resolve(__dirname, './src/components'),
        '@utils': path.resolve(__dirname, './src/utils'),
        '@hooks': path.resolve(__dirname, './src/hooks'),
        '@assets': path.resolve(__dirname, './src/assets'),
        '@styles': path.resolve(__dirname, './src/styles'),
        '@api': path.resolve(__dirname, './src/api'),
        '@types': path.resolve(__dirname, './src/types'),
      },
    },

    // CSS 配置
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: \`@import "@/styles/variables.scss";\`,
        },
        less: {
          javascriptEnabled: true,
        },
      },
      modules: {
        localsConvention: 'camelCase',
      },
    },

    // 开发服务器配置
    server: {
      port: 3000,
      host: true, // 监听所有地址
      open: true, // 自动打开浏览器
      cors: true,

      // 代理配置
      proxy: {
        '/api': {
          target: env.VITE_API_BASE_URL || 'http://localhost:8080',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\\/api/, ''),
        },
        '/ws': {
          target: 'ws://localhost:8080',
          ws: true,
        },
      },

      // HMR 配置
      hmr: {
        overlay: true,
      },
    },

    // 构建配置
    build: {
      target: 'es2015',
      outDir: 'dist',
      assetsDir: 'assets',
      sourcemap: mode === 'development',

      // 文件大小警告限制
      chunkSizeWarningLimit: 1000,

      // Rollup 配置
      rollupOptions: {
        output: {
          // 代码分割
          manualChunks: {
            // 将 React 相关库打包到一起
            'react-vendor': ['react', 'react-dom', 'react-router-dom'],

            // 将 UI 库打包到一起
            'ui-vendor': ['antd', '@ant-design/icons'], // 或其他 UI 库

            // 工具库
            'utils': ['lodash-es', 'axios', 'dayjs'],
          },

          // 静态资源分类
          chunkFileNames: 'js/[name]-[hash].js',
          entryFileNames: 'js/[name]-[hash].js',
          assetFileNames: (assetInfo) => {
            const info = assetInfo.name.split('.');
            let extType = info[info.length - 1];
            if (/\\.(mp4|webm|ogg|mp3|wav|flac|aac)(\\?.*)?$/i.test(assetInfo.name)) {
              extType = 'media';
            } else if (/\\.(png|jpe?g|gif|svg|ico|webp)(\\?.*)?$/i.test(assetInfo.name)) {
              extType = 'img';
            } else if (/\\.(woff2?|eot|ttf|otf)(\\?.*)?$/i.test(assetInfo.name)) {
              extType = 'fonts';
            }
            return \`\${extType}/[name]-[hash].[ext]\`;
          },
        },
      },

      // 压缩配置
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: mode === 'production',
          drop_debugger: mode === 'production',
        },
      },
    },

    // 依赖优化
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-router-dom',
      ],
      exclude: ['your-local-package'],
    },

    // 环境变量前缀
    envPrefix: 'VITE_',

    // 定义全局常量
    define: {
      __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
      __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
    },
  };
});

// .env.development
/*
VITE_API_BASE_URL=http://localhost:8080
VITE_APP_TITLE=My App (Dev)
*/

// .env.production
/*
VITE_API_BASE_URL=https://api.example.com
VITE_APP_TITLE=My App
*/

// tsconfig.json 中添加路径映射
/*
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@components/*": ["src/components/*"],
      "@utils/*": ["src/utils/*"],
      "@hooks/*": ["src/hooks/*"],
      "@assets/*": ["src/assets/*"],
      "@styles/*": ["src/styles/*"],
      "@api/*": ["src/api/*"],
      "@types/*": ["src/types/*"]
    }
  }
}
*/`,
      hints: [
        '使用 loadEnv 加载环境变量',
        '合理配置代码分割策略',
        '设置路径别名提高开发效率',
        '配置代理解决跨域问题',
        '优化构建输出'
      ],
      keyPoints: [
        'Vite 的插件系统',
        '路径别名配置',
        '代理服务器设置',
        '构建优化策略',
        '环境变量管理'
      ]
    },

    // 测试相关
    {
      id: 'test-001',
      title: 'React 组件单元测试',
      description: '使用 Jest 和 React Testing Library 测试组件',
      type: 'coding',
      difficulty: 'intermediate',
      category: 'engineering',
      subcategory: '测试',
      timeEstimate: 30,
      tags: ['Jest', 'React Testing Library', '单元测试'],
      starterCode: `// Counter.tsx
import React, { useState } from 'react';

interface CounterProps {
  initialCount?: number;
  onCountChange?: (count: number) => void;
}

export function Counter({ initialCount = 0, onCountChange }: CounterProps) {
  const [count, setCount] = useState(initialCount);

  const increment = () => {
    const newCount = count + 1;
    setCount(newCount);
    onCountChange?.(newCount);
  };

  const decrement = () => {
    const newCount = count - 1;
    setCount(newCount);
    onCountChange?.(newCount);
  };

  const reset = () => {
    setCount(initialCount);
    onCountChange?.(initialCount);
  };

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

// Counter.test.tsx
// 请为 Counter 组件编写完整的测试用例`,
      solution: `// Counter.test.tsx
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Counter } from './Counter';

describe('Counter Component', () => {
  // 基础渲染测试
  test('renders with default count of 0', () => {
    render(<Counter />);
    expect(screen.getByText('Count: 0')).toBeInTheDocument();
  });

  test('renders with custom initial count', () => {
    render(<Counter initialCount={5} />);
    expect(screen.getByText('Count: 5')).toBeInTheDocument();
  });

  // 功能测试
  test('increments count when increment button is clicked', () => {
    render(<Counter />);
    const incrementButton = screen.getByText('Increment');

    fireEvent.click(incrementButton);
    expect(screen.getByText('Count: 1')).toBeInTheDocument();

    fireEvent.click(incrementButton);
    expect(screen.getByText('Count: 2')).toBeInTheDocument();
  });

  test('decrements count when decrement button is clicked', () => {
    render(<Counter initialCount={5} />);
    const decrementButton = screen.getByText('Decrement');

    fireEvent.click(decrementButton);
    expect(screen.getByText('Count: 4')).toBeInTheDocument();
  });

  test('resets count to initial value when reset button is clicked', () => {
    render(<Counter initialCount={10} />);
    const incrementButton = screen.getByText('Increment');
    const resetButton = screen.getByText('Reset');

    // 增加几次
    fireEvent.click(incrementButton);
    fireEvent.click(incrementButton);
    expect(screen.getByText('Count: 12')).toBeInTheDocument();

    // 重置
    fireEvent.click(resetButton);
    expect(screen.getByText('Count: 10')).toBeInTheDocument();
  });

  // 回调测试
  test('calls onCountChange when count changes', () => {
    const handleCountChange = jest.fn();
    render(<Counter onCountChange={handleCountChange} />);

    const incrementButton = screen.getByText('Increment');
    fireEvent.click(incrementButton);

    expect(handleCountChange).toHaveBeenCalledTimes(1);
    expect(handleCountChange).toHaveBeenCalledWith(1);
  });

  test('calls onCountChange with correct value on decrement', () => {
    const handleCountChange = jest.fn();
    render(<Counter initialCount={5} onCountChange={handleCountChange} />);

    const decrementButton = screen.getByText('Decrement');
    fireEvent.click(decrementButton);

    expect(handleCountChange).toHaveBeenCalledWith(4);
  });

  test('calls onCountChange with initial value on reset', () => {
    const handleCountChange = jest.fn();
    render(<Counter initialCount={10} onCountChange={handleCountChange} />);

    const incrementButton = screen.getByText('Increment');
    const resetButton = screen.getByText('Reset');

    fireEvent.click(incrementButton);
    fireEvent.click(resetButton);

    expect(handleCountChange).toHaveBeenLastCalledWith(10);
  });

  // 边界情况测试
  test('handles negative numbers correctly', () => {
    render(<Counter initialCount={-5} />);
    expect(screen.getByText('Count: -5')).toBeInTheDocument();

    const decrementButton = screen.getByText('Decrement');
    fireEvent.click(decrementButton);
    expect(screen.getByText('Count: -6')).toBeInTheDocument();
  });

  // 快照测试
  test('matches snapshot', () => {
    const { container } = render(<Counter initialCount={5} />);
    expect(container).toMatchSnapshot();
  });
});

// 集成测试示例
describe('Counter Integration Tests', () => {
  test('complex interaction sequence', () => {
    const handleCountChange = jest.fn();
    render(<Counter initialCount={0} onCountChange={handleCountChange} />);

    const incrementButton = screen.getByText('Increment');
    const decrementButton = screen.getByText('Decrement');
    const resetButton = screen.getByText('Reset');

    // 执行一系列操作
    fireEvent.click(incrementButton); // 1
    fireEvent.click(incrementButton); // 2
    fireEvent.click(incrementButton); // 3
    fireEvent.click(decrementButton); // 2
    fireEvent.click(resetButton); // 0

    // 验证最终状态
    expect(screen.getByText('Count: 0')).toBeInTheDocument();
    expect(handleCountChange).toHaveBeenCalledTimes(5);
  });
});

// jest.config.js
/*
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapper: {
    '\\\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  transform: {
    '^.+\\\\.(ts|tsx)$': 'ts-jest',
  },
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/main.tsx',
  ],
};
*/

// jest.setup.js
/*
import '@testing-library/jest-dom';
*/`,
      hints: [
        '使用 screen 查询元素',
        '使用 fireEvent 模拟用户交互',
        '使用 jest.fn() 创建 mock 函数',
        '测试用户行为，而不是实现细节',
        '包含边界情况测试'
      ],
      keyPoints: [
        'React Testing Library 的查询方法',
        '事件模拟',
        'Mock 函数的使用',
        '测试用户交互流程',
        '快照测试'
      ]
    },

    {
      id: 'test-002',
      title: 'E2E 测试基础',
      description: '使用 Playwright 编写端到端测试',
      type: 'coding',
      difficulty: 'advanced',
      category: 'engineering',
      subcategory: '测试',
      timeEstimate: 30,
      tags: ['Playwright', 'E2E', '测试'],
      starterCode: `// 为一个登录流程编写 E2E 测试
// 功能：
// 1. 用户输入用户名和密码
// 2. 点击登录按钮
// 3. 验证登录成功后跳转到首页
// 4. 验证用户信息显示正确
// 5. 测试登录失败的情况

import { test, expect } from '@playwright/test';

// 编写你的测试用例`,
      solution: `// tests/auth.spec.ts
import { test, expect, Page } from '@playwright/test';

// 测试数据
const testUser = {
  username: 'testuser@example.com',
  password: 'Test123456',
};

const invalidUser = {
  username: 'invalid@example.com',
  password: 'wrongpassword',
};

// Page Object Model
class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/login');
  }

  async login(username: string, password: string) {
    await this.page.fill('[data-testid="username"]', username);
    await this.page.fill('[data-testid="password"]', password);
    await this.page.click('[data-testid="login-button"]');
  }

  async getErrorMessage() {
    return await this.page.textContent('[data-testid="error-message"]');
  }
}

class DashboardPage {
  constructor(private page: Page) {}

  async getUserInfo() {
    return {
      username: await this.page.textContent('[data-testid="user-name"]'),
      email: await this.page.textContent('[data-testid="user-email"]'),
    };
  }

  async logout() {
    await this.page.click('[data-testid="user-menu"]');
    await this.page.click('[data-testid="logout-button"]');
  }
}

// 测试套件
test.describe('Authentication Flow', () => {
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    await loginPage.goto();
  });

  test('successful login', async ({ page }) => {
    await loginPage.login(testUser.username, testUser.password);

    // 验证跳转到首页
    await expect(page).toHaveURL('/dashboard');

    // 验证用户信息显示
    const userInfo = await dashboardPage.getUserInfo();
    expect(userInfo.email).toBe(testUser.username);
  });

  test('login with invalid credentials', async ({ page }) => {
    await loginPage.login(invalidUser.username, invalidUser.password);

    // 验证错误消息显示
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Invalid username or password');

    // 验证仍在登录页面
    await expect(page).toHaveURL('/login');
  });

  test('login with empty fields', async ({ page }) => {
    await page.click('[data-testid="login-button"]');

    // 验证表单验证消息
    const usernameError = await page.textContent('[data-testid="username-error"]');
    expect(usernameError).toContain('Username is required');
  });

  test('logout flow', async ({ page }) => {
    // 先登录
    await loginPage.login(testUser.username, testUser.password);
    await expect(page).toHaveURL('/dashboard');

    // 退出登录
    await dashboardPage.logout();

    // 验证跳转回登录页
    await expect(page).toHaveURL('/login');
  });

  test('remember me functionality', async ({ page, context }) => {
    // 勾选"记住我"
    await page.check('[data-testid="remember-me"]');
    await loginPage.login(testUser.username, testUser.password);

    // 获取 cookies
    const cookies = await context.cookies();
    const rememberToken = cookies.find(c => c.name === 'remember_token');
    expect(rememberToken).toBeTruthy();
  });

  test('password visibility toggle', async ({ page }) => {
    const passwordInput = page.locator('[data-testid="password"]');
    const toggleButton = page.locator('[data-testid="password-toggle"]');

    // 初始状态是 password 类型
    await expect(passwordInput).toHaveAttribute('type', 'password');

    // 点击切换按钮
    await toggleButton.click();
    await expect(passwordInput).toHaveAttribute('type', 'text');

    // 再次点击切换回来
    await toggleButton.click();
    await expect(passwordInput).toHaveAttribute('type', 'password');
  });
});

// 移动端测试
test.describe('Mobile Authentication', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('mobile login flow', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    // 验证移动端布局
    const loginForm = page.locator('[data-testid="login-form"]');
    const box = await loginForm.boundingBox();
    expect(box?.width).toBeLessThan(400);

    await loginPage.login(testUser.username, testUser.password);
    await expect(page).toHaveURL('/dashboard');
  });
});

// 无障碍测试
test.describe('Accessibility', () => {
  test('login page accessibility', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    // 检查必要的 ARIA 属性
    await expect(page.locator('[data-testid="username"]')).toHaveAttribute('aria-label');
    await expect(page.locator('[data-testid="password"]')).toHaveAttribute('aria-label');

    // 键盘导航测试
    await page.keyboard.press('Tab');
    await expect(page.locator('[data-testid="username"]')).toBeFocused();

    await page.keyboard.press('Tab');
    await expect(page.locator('[data-testid="password"]')).toBeFocused();
  });
});

// playwright.config.ts
/*
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',

  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
  ],

  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
*/`,
      hints: [
        '使用 Page Object Model 组织测试代码',
        '使用 data-testid 属性选择元素',
        '测试各种用户场景',
        '包含移动端和无障碍测试',
        '正确处理异步操作'
      ],
      keyPoints: [
        'Page Object Model 设计模式',
        'Playwright 的 API 使用',
        '多设备测试',
        '无障碍测试',
        'CI/CD 集成'
      ]
    }
  ]
};