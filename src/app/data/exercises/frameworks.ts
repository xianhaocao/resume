import { ExerciseCategory } from '../types';

export const frameworksCategory: ExerciseCategory = {
  id: 'frameworks',
  title: '框架相关练习',
  description: 'React、Vue.js 及状态管理实践',
  icon: '⚛️',
  color: 'purple',
  subcategories: ['React基础', 'React进阶', 'Vue.js', '状态管理'],
  exercises: [
    // React 基础
    {
      id: 'react-001',
      title: 'React Hooks 基础',
      description: '理解 React Hooks 的基本用法',
      type: 'multiple-choice',
      difficulty: 'beginner',
      category: 'frameworks',
      subcategory: 'React基础',
      timeEstimate: 5,
      tags: ['React', 'Hooks', 'useState'],
      options: [
        {
          id: 'a',
          text: 'Hooks 可以在类组件中使用',
          isCorrect: false,
          explanation: 'Hooks 只能在函数组件中使用'
        },
        {
          id: 'b',
          text: 'useState 可以在条件语句中调用',
          isCorrect: false,
          explanation: 'Hooks 必须在顶层调用，不能在条件、循环或嵌套函数中调用'
        },
        {
          id: 'c',
          text: 'useEffect 默认在每次渲染后执行',
          isCorrect: true,
          explanation: '如果不提供依赖数组，useEffect 会在每次渲染后执行'
        },
        {
          id: 'd',
          text: 'useState 返回的更新函数可以直接修改 state',
          isCorrect: false,
          explanation: 'React state 是不可变的，必须通过 setState 函数更新'
        }
      ],
      explanation: 'React Hooks 是 React 16.8 引入的特性，让函数组件也能使用 state 和生命周期等功能。',
      keyPoints: [
        'Hooks 只能在函数组件顶层调用',
        'useState 用于状态管理',
        'useEffect 用于副作用处理',
        'Hooks 的调用顺序必须保持一致'
      ]
    },

    {
      id: 'react-002',
      title: '自定义 Hook：useLocalStorage',
      description: '实现一个可以同步到 localStorage 的自定义 Hook',
      type: 'coding',
      difficulty: 'intermediate',
      category: 'frameworks',
      subcategory: 'React基础',
      timeEstimate: 25,
      tags: ['React', 'Custom Hook', 'localStorage'],
      starterCode: `import { useState, useEffect } from 'react';

/**
 * 自定义 Hook: useLocalStorage
 * 功能：
 * 1. 从 localStorage 读取初始值
 * 2. 当 state 更新时，同步到 localStorage
 * 3. 支持默认值
 * 4. 处理 JSON 序列化/反序列化
 * 5. 处理错误情况
 */
function useLocalStorage(key, initialValue) {
  // 你的实现

  return [storedValue, setValue];
}

// 使用示例
function App() {
  const [name, setName] = useLocalStorage('username', '');
  const [todos, setTodos] = useLocalStorage('todos', []);

  return (
    <div>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
      <p>Stored name: {name}</p>
    </div>
  );
}`,
      solution: `import { useState, useEffect } from 'react';

function useLocalStorage(key, initialValue) {
  // 初始化 state
  const [storedValue, setStoredValue] = useState(() => {
    try {
      // 从 localStorage 获取值
      const item = window.localStorage.getItem(key);
      // 如果有值，解析 JSON；否则使用初始值
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(\`Error loading localStorage key "\${key}":"\`, error);
      return initialValue;
    }
  });

  // 返回包装后的 setValue 函数
  const setValue = (value) => {
    try {
      // 允许值是函数（类似 useState）
      const valueToStore = value instanceof Function ? value(storedValue) : value;

      // 保存到 state
      setStoredValue(valueToStore);

      // 保存到 localStorage
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(\`Error setting localStorage key "\${key}":"\`, error);
    }
  };

  return [storedValue, setValue];
}

// 进阶版本：监听其他标签页的变化
function useLocalStorageAdvanced(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(\`Error loading localStorage key "\${key}":"\`, error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(\`Error setting localStorage key "\${key}":"\`, error);
    }
  };

  // 监听 storage 事件（其他标签页的变化）
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === key && e.newValue !== null) {
        try {
          setStoredValue(JSON.parse(e.newValue));
        } catch (error) {
          console.error('Error parsing storage change:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key]);

  return [storedValue, setValue];
}`,
      hints: [
        '使用 useState 的初始化函数避免重复读取',
        '记得处理 JSON 序列化的异常',
        'setValue 应该支持函数式更新',
        '可以添加 storage 事件监听器实现跨标签页同步'
      ],
      keyPoints: [
        '自定义 Hook 的命名规则（use 前缀）',
        'lazy initialization 的使用',
        '错误处理的重要性',
        'storage 事件用于跨标签页通信'
      ]
    },

    {
      id: 'react-003',
      title: 'React 性能优化',
      description: '使用 useMemo 和 useCallback 优化性能',
      type: 'coding',
      difficulty: 'advanced',
      category: 'frameworks',
      subcategory: 'React进阶',
      timeEstimate: 30,
      tags: ['React', '性能优化', 'useMemo', 'useCallback'],
      starterCode: `import React, { useState, useMemo, useCallback } from 'react';

// 一个计算密集型的函数
function expensiveCalculation(num) {
  console.log('Computing...');
  let result = 0;
  for (let i = 0; i < 1000000000; i++) {
    result += num;
  }
  return result;
}

// 子组件：显示过滤后的列表
const ListItem = ({ item, onDelete }) => {
  console.log('ListItem rendered:', item.name);
  return (
    <div>
      <span>{item.name} - {item.value}</span>
      <button onClick={() => onDelete(item.id)}>Delete</button>
    </div>
  );
};

// 主组件：需要优化的版本
function App() {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState([
    { id: 1, name: 'Item 1', value: 10 },
    { id: 2, name: 'Item 2', value: 20 },
    { id: 3, name: 'Item 3', value: 30 },
  ]);
  const [filter, setFilter] = useState('');

  // 问题：每次渲染都会重新计算
  const expensiveResult = expensiveCalculation(count);

  // 问题：每次渲染都创建新的过滤数组
  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(filter.toLowerCase())
  );

  // 问题：每次渲染都创建新的函数
  const handleDelete = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <p>Expensive Result: {expensiveResult}</p>

      <input
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder="Filter items..."
      />

      <div>
        {filteredItems.map(item => (
          <ListItem key={item.id} item={item} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}

// 请优化以上代码`,
      solution: `import React, { useState, useMemo, useCallback, memo } from 'react';

function expensiveCalculation(num) {
  console.log('Computing...');
  let result = 0;
  for (let i = 0; i < 1000000000; i++) {
    result += num;
  }
  return result;
}

// 优化 1: 使用 React.memo 包裹子组件
const ListItem = memo(({ item, onDelete }) => {
  console.log('ListItem rendered:', item.name);
  return (
    <div>
      <span>{item.name} - {item.value}</span>
      <button onClick={() => onDelete(item.id)}>Delete</button>
    </div>
  );
});

function App() {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState([
    { id: 1, name: 'Item 1', value: 10 },
    { id: 2, name: 'Item 2', value: 20 },
    { id: 3, name: 'Item 3', value: 30 },
  ]);
  const [filter, setFilter] = useState('');

  // 优化 2: 使用 useMemo 缓存计算密集型操作
  const expensiveResult = useMemo(() => {
    return expensiveCalculation(count);
  }, [count]); // 只有 count 变化时才重新计算

  // 优化 3: 使用 useMemo 缓存过滤结果
  const filteredItems = useMemo(() => {
    console.log('Filtering items...');
    return items.filter(item =>
      item.name.toLowerCase().includes(filter.toLowerCase())
    );
  }, [items, filter]); // 只有 items 或 filter 变化时才重新过滤

  // 优化 4: 使用 useCallback 缓存回调函数
  const handleDelete = useCallback((id) => {
    setItems(prevItems => prevItems.filter(item => item.id !== id));
  }, []); // 空依赖数组，因为使用了函数式更新

  // 额外优化：批量操作
  const handleBatchDelete = useCallback((ids) => {
    setItems(prevItems => prevItems.filter(item => !ids.includes(item.id)));
  }, []);

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <p>Expensive Result: {expensiveResult}</p>

      <input
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder="Filter items..."
      />

      <div>
        {filteredItems.map(item => (
          <ListItem key={item.id} item={item} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}

export default App;`,
      hints: [
        '使用 useMemo 缓存计算结果',
        '使用 useCallback 缓存函数引用',
        '使用 React.memo 避免不必要的子组件渲染',
        '正确设置依赖数组',
        '考虑使用函数式更新避免依赖'
      ],
      keyPoints: [
        'useMemo 用于缓存计算结果',
        'useCallback 用于缓存函数',
        'React.memo 用于组件级缓存',
        '正确的依赖数组是关键',
        '过度优化可能适得其反'
      ],
      followUpQuestions: [
        '什么时候应该使用 useMemo 和 useCallback？',
        '如何判断组件是否需要优化？',
        'React.memo 的比较机制是什么？'
      ]
    },

    // Vue.js 相关
    {
      id: 'vue-001',
      title: 'Vue 3 Composition API 基础',
      description: '理解 Vue 3 Composition API 的核心概念',
      type: 'multiple-choice',
      difficulty: 'intermediate',
      category: 'frameworks',
      subcategory: 'Vue.js',
      timeEstimate: 5,
      tags: ['Vue', 'Composition API', 'Vue 3'],
      options: [
        {
          id: 'a',
          text: 'ref 和 reactive 创建的响应式数据完全相同',
          isCorrect: false,
          explanation: 'ref 用于基本类型，reactive 用于对象，访问方式也不同'
        },
        {
          id: 'b',
          text: 'computed 返回的是一个 ref 对象',
          isCorrect: true,
          explanation: 'computed 返回一个只读的 ref 对象，需要通过 .value 访问'
        },
        {
          id: 'c',
          text: 'watchEffect 需要显式指定依赖',
          isCorrect: false,
          explanation: 'watchEffect 会自动追踪依赖，不需要显式指定'
        },
        {
          id: 'd',
          text: 'setup 函数在组件创建时执行',
          isCorrect: true,
          explanation: 'setup 是 Composition API 的入口，在组件实例创建时执行'
        }
      ],
      explanation: 'Composition API 是 Vue 3 的核心特性，提供了更灵活的代码组织方式。',
      keyPoints: [
        'ref vs reactive 的区别',
        'computed 的使用',
        'watch vs watchEffect',
        'setup 函数的作用'
      ]
    },

    {
      id: 'vue-002',
      title: 'Vue 3 自定义组合函数',
      description: '创建一个可复用的鼠标位置追踪组合函数',
      type: 'coding',
      difficulty: 'intermediate',
      category: 'frameworks',
      subcategory: 'Vue.js',
      timeEstimate: 20,
      tags: ['Vue', 'Composition API', 'Composables'],
      starterCode: `<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

/**
 * 创建一个 useMouse 组合函数
 * 功能：
 * 1. 追踪鼠标位置 (x, y)
 * 2. 在组件挂载时添加事件监听
 * 3. 在组件卸载时移除事件监听
 * 4. 返回响应式的鼠标位置
 */
function useMouse() {
  // 你的实现
}

// 使用示例
const { x, y } = useMouse();
</script>

<template>
  <div>
    <h1>Mouse Position</h1>
    <p>X: {{ x }}</p>
    <p>Y: {{ y }}</p>
  </div>
</template>`,
      solution: `<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

// 基础版本
function useMouse() {
  const x = ref(0);
  const y = ref(0);

  function update(event) {
    x.value = event.pageX;
    y.value = event.pageY;
  }

  onMounted(() => {
    window.addEventListener('mousemove', update);
  });

  onUnmounted(() => {
    window.removeEventListener('mousemove', update);
  });

  return { x, y };
}

// 进阶版本：支持配置选项
function useMouseAdvanced(options = {}) {
  const {
    type = 'page', // 'page' | 'client' | 'screen'
    touch = true,  // 是否支持触摸事件
    resetOnTouchEnds = false,
    initialValue = { x: 0, y: 0 }
  } = options;

  const x = ref(initialValue.x);
  const y = ref(initialValue.y);

  function update(event) {
    if (type === 'page') {
      x.value = event.pageX;
      y.value = event.pageY;
    } else if (type === 'client') {
      x.value = event.clientX;
      y.value = event.clientY;
    } else if (type === 'screen') {
      x.value = event.screenX;
      y.value = event.screenY;
    }
  }

  function handleMouseMove(event) {
    update(event);
  }

  function handleTouchMove(event) {
    if (event.touches.length > 0) {
      const touch = event.touches[0];
      x.value = touch.clientX;
      y.value = touch.clientY;
    }
  }

  function reset() {
    x.value = initialValue.x;
    y.value = initialValue.y;
  }

  onMounted(() => {
    window.addEventListener('mousemove', handleMouseMove);
    if (touch) {
      window.addEventListener('touchmove', handleTouchMove);
      if (resetOnTouchEnds) {
        window.addEventListener('touchend', reset);
      }
    }
  });

  onUnmounted(() => {
    window.removeEventListener('mousemove', handleMouseMove);
    if (touch) {
      window.removeEventListener('touchmove', handleTouchMove);
      if (resetOnTouchEnds) {
        window.removeEventListener('touchend', reset);
      }
    }
  });

  return { x, y };
}

// 使用示例
const { x, y } = useMouse();
</script>

<template>
  <div class="mouse-tracker">
    <h1>Mouse Position Tracker</h1>
    <div class="position">
      <p>X: <strong>{{ x }}</strong></p>
      <p>Y: <strong>{{ y }}</strong></p>
    </div>
    <div
      class="cursor"
      :style="{ left: x + 'px', top: y + 'px' }"
    />
  </div>
</template>

<style scoped>
.mouse-tracker {
  min-height: 100vh;
  position: relative;
}

.cursor {
  position: fixed;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: rgba(59, 130, 246, 0.5);
  pointer-events: none;
  transform: translate(-50%, -50%);
}
</style>`,
      hints: [
        '使用 ref 创建响应式的坐标值',
        'onMounted 中添加事件监听',
        'onUnmounted 中清理事件监听',
        '考虑支持不同的坐标系统'
      ],
      keyPoints: [
        'Composition API 的代码复用模式',
        '生命周期钩子的使用',
        '事件监听的添加和清理',
        '组合函数的配置选项设计'
      ]
    },

    // 状态管理
    {
      id: 'state-001',
      title: 'Redux 核心概念',
      description: '理解 Redux 的工作原理',
      type: 'multiple-choice',
      difficulty: 'intermediate',
      category: 'frameworks',
      subcategory: '状态管理',
      timeEstimate: 5,
      tags: ['Redux', '状态管理', 'React'],
      options: [
        {
          id: 'a',
          text: 'Reducer 可以直接修改 state',
          isCorrect: false,
          explanation: 'Reducer 必须是纯函数，不能直接修改 state，应该返回新的 state'
        },
        {
          id: 'b',
          text: 'Action 必须有 type 属性',
          isCorrect: true,
          explanation: 'Action 是描述发生了什么的对象，必须包含 type 属性'
        },
        {
          id: 'c',
          text: 'Store 可以有多个',
          isCorrect: false,
          explanation: 'Redux 应用只有一个 Store，包含整个应用的状态树'
        },
        {
          id: 'd',
          text: 'Middleware 在 action 到达 reducer 之前执行',
          isCorrect: true,
          explanation: 'Middleware 提供了在 dispatch action 和到达 reducer 之间的扩展点'
        }
      ],
      explanation: 'Redux 是一个可预测的状态容器，遵循单向数据流的模式。',
      keyPoints: [
        'Store 是唯一的状态源',
        'State 是只读的',
        'Reducer 必须是纯函数',
        'Middleware 用于处理副作用'
      ]
    },

    {
      id: 'state-002',
      title: '实现一个简单的状态管理库',
      description: '从零实现一个类似 Redux 的状态管理库',
      type: 'coding',
      difficulty: 'advanced',
      category: 'frameworks',
      subcategory: '状态管理',
      timeEstimate: 40,
      tags: ['状态管理', 'Redux', '设计模式'],
      starterCode: `/**
 * 实现一个简化版的状态管理库
 * 需要实现：
 * 1. createStore - 创建 store
 * 2. getState - 获取当前状态
 * 3. dispatch - 分发 action
 * 4. subscribe - 订阅状态变化
 * 5. middleware 支持
 */

function createStore(reducer, initialState, enhancer) {
  // 你的实现
}

// 使用示例
const initialState = { count: 0 };

function counterReducer(state = initialState, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    default:
      return state;
  }
}

const store = createStore(counterReducer);

store.subscribe(() => {
  console.log('State changed:', store.getState());
});

store.dispatch({ type: 'INCREMENT' });`,
      solution: `function createStore(reducer, initialState, enhancer) {
  // 如果传入了 enhancer（中间件），使用 enhancer 包装 createStore
  if (typeof enhancer !== 'undefined') {
    if (typeof enhancer !== 'function') {
      throw new Error('Expected the enhancer to be a function.');
    }
    return enhancer(createStore)(reducer, initialState);
  }

  let currentState = initialState;
  let currentReducer = reducer;
  let currentListeners = [];
  let nextListeners = currentListeners;
  let isDispatching = false;

  // 确保可以安全地修改监听器列表
  function ensureCanMutateNextListeners() {
    if (nextListeners === currentListeners) {
      nextListeners = currentListeners.slice();
    }
  }

  // 获取当前状态
  function getState() {
    if (isDispatching) {
      throw new Error('不能在 reducer 执行时调用 getState');
    }
    return currentState;
  }

  // 订阅状态变化
  function subscribe(listener) {
    if (typeof listener !== 'function') {
      throw new Error('Expected the listener to be a function.');
    }

    if (isDispatching) {
      throw new Error('不能在 reducer 执行时调用 subscribe');
    }

    let isSubscribed = true;

    ensureCanMutateNextListeners();
    nextListeners.push(listener);

    // 返回取消订阅函数
    return function unsubscribe() {
      if (!isSubscribed) {
        return;
      }

      if (isDispatching) {
        throw new Error('不能在 reducer 执行时取消订阅');
      }

      isSubscribed = false;

      ensureCanMutateNextListeners();
      const index = nextListeners.indexOf(listener);
      nextListeners.splice(index, 1);
      currentListeners = null;
    };
  }

  // 分发 action
  function dispatch(action) {
    if (typeof action !== 'object' || action === null) {
      throw new Error('Actions must be plain objects.');
    }

    if (typeof action.type === 'undefined') {
      throw new Error('Actions may not have an undefined "type" property.');
    }

    if (isDispatching) {
      throw new Error('Reducers may not dispatch actions.');
    }

    try {
      isDispatching = true;
      currentState = currentReducer(currentState, action);
    } finally {
      isDispatching = false;
    }

    // 通知所有订阅者
    const listeners = (currentListeners = nextListeners);
    for (let i = 0; i < listeners.length; i++) {
      const listener = listeners[i];
      listener();
    }

    return action;
  }

  // 替换 reducer（用于代码分割和热重载）
  function replaceReducer(nextReducer) {
    if (typeof nextReducer !== 'function') {
      throw new Error('Expected the nextReducer to be a function.');
    }

    currentReducer = nextReducer;
    dispatch({ type: '@@INIT' });
  }

  // 初始化 store
  dispatch({ type: '@@INIT' });

  return {
    dispatch,
    subscribe,
    getState,
    replaceReducer
  };
}

// 实现 middleware 支持
function applyMiddleware(...middlewares) {
  return (createStore) => (reducer, initialState) => {
    const store = createStore(reducer, initialState);
    let dispatch = store.dispatch;

    const middlewareAPI = {
      getState: store.getState,
      dispatch: (action) => dispatch(action)
    };

    const chain = middlewares.map(middleware => middleware(middlewareAPI));
    dispatch = compose(...chain)(store.dispatch);

    return {
      ...store,
      dispatch
    };
  };
}

// 组合多个函数
function compose(...funcs) {
  if (funcs.length === 0) {
    return (arg) => arg;
  }

  if (funcs.length === 1) {
    return funcs[0];
  }

  return funcs.reduce((a, b) => (...args) => a(b(...args)));
}

// 示例：Logger Middleware
const loggerMiddleware = (store) => (next) => (action) => {
  console.log('dispatching', action);
  const result = next(action);
  console.log('next state', store.getState());
  return result;
};

// 使用示例
const initialState = { count: 0 };

function counterReducer(state = initialState, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    default:
      return state;
  }
}

const store = createStore(
  counterReducer,
  initialState,
  applyMiddleware(loggerMiddleware)
);

store.subscribe(() => {
  console.log('State changed:', store.getState());
});

store.dispatch({ type: 'INCREMENT' });
store.dispatch({ type: 'INCREMENT' });
store.dispatch({ type: 'DECREMENT' });`,
      hints: [
        '使用闭包保存私有状态',
        '实现订阅/发布模式',
        '确保 reducer 的纯函数特性',
        '使用函数组合实现 middleware',
        '注意边界情况和错误处理'
      ],
      keyPoints: [
        '闭包和函数式编程',
        '订阅/发布模式的实现',
        'Middleware 的洋葱模型',
        '不可变数据的重要性',
        'Redux 的核心原理'
      ],
      followUpQuestions: [
        '如何实现异步 action？',
        '如何处理大型应用的状态分片？',
        '相比 Context API，Redux 的优势是什么？'
      ]
    }
  ]
};