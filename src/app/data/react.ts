import { Category } from './types';

export const reactQuestions: Category = {
    key: 'react',
    title: 'React',
    icon: '⚛️',
    questions: [
      {
        id: 1,
        question: 'React的核心特性有哪些？',
        answer: 'React的核心特性：\n1. **虚拟DOM**：提高性能，减少直接DOM操作\n2. **组件化**：可复用的UI构建块\n3. **单向数据流**：数据从父组件流向子组件\n4. **JSX**：JavaScript的语法扩展\n5. **声明式编程**：描述UI应该是什么样子\n6. **React Hooks**：在函数组件中使用状态和生命周期\n7. **协调算法**：高效的DOM diff算法'
      },
      {
        id: 2,
        question: 'useState和useEffect的用法？',
        answer: '**useState**：管理组件状态\n```javascript\nconst [count, setCount] = useState(0);\nconst [user, setUser] = useState({ name: "", age: 0 });\n\n// 函数式更新\nsetCount(prevCount => prevCount + 1);\n```\n\n**useEffect**：处理副作用\n```javascript\n// 基础用法\nuseEffect(() => {\n  document.title = `Count: ${count}`;\n});\n\n// 依赖数组\nuseEffect(() => {\n  fetchData();\n}, [userId]);\n\n// 清理函数\nuseEffect(() => {\n  const timer = setInterval(updateTime, 1000);\n  return () => clearInterval(timer);\n}, []);\n```'
      },
      {
        id: 3,
        question: 'React组件生命周期有哪些？',
        answer: '**类组件生命周期**：\n1. **挂载阶段**：constructor → componentDidMount\n2. **更新阶段**：componentDidUpdate\n3. **卸载阶段**：componentWillUnmount\n4. **错误处理**：componentDidCatch\n\n**函数组件Hook对应**：\n```javascript\nfunction MyComponent() {\n  // componentDidMount + componentDidUpdate\n  useEffect(() => {\n    // 副作用逻辑\n  });\n  \n  // componentDidMount（仅执行一次）\n  useEffect(() => {\n    // 初始化逻辑\n  }, []);\n  \n  // componentWillUnmount\n  useEffect(() => {\n    return () => {\n      // 清理逻辑\n    };\n  }, []);\n}\n```'
      },
      {
        id: 4,
        question: '什么是虚拟DOM？它的工作原理？',
        answer: '**虚拟DOM**是真实DOM的JavaScript对象表示，React用它来提高性能。\n\n**工作原理**：\n1. **创建虚拟DOM树**：React元素构成的树形结构\n2. **状态变化时创建新树**：重新渲染生成新的虚拟DOM树\n3. **Diff算法比较**：找出新旧树的差异\n4. **协调过程**：将差异应用到真实DOM\n\n**优势**：\n- 减少直接DOM操作\n- 批量更新DOM\n- 跨浏览器兼容性\n- 更好的性能优化\n\n**Diff算法策略**：\n- 只对同级节点进行比较\n- key属性帮助识别节点变化\n- 相同类型组件对比子树'
      },
      {
        id: 5,
        question: 'React中的key属性作用是什么？',
        answer: '**key属性的作用**：\n1. **唯一标识**：帮助React识别列表中的每个元素\n2. **优化Diff算法**：提高列表渲染性能\n3. **保持组件状态**：避免不必要的组件重新创建\n\n**最佳实践**：\n```javascript\n// ✅ 使用稳定的唯一标识符\nconst items = data.map(item => \n  <ListItem key={item.id} data={item} />\n);\n\n// ❌ 避免使用数组索引（如果列表会改变）\nconst items = data.map((item, index) => \n  <ListItem key={index} data={item} />\n);\n\n// ✅ 当列表项顺序不变时可以使用索引\nconst staticItems = staticData.map((item, index) => \n  <StaticItem key={index} data={item} />\n);\n```\n\n**注意事项**：\n- key应该在兄弟节点中唯一\n- 避免使用随机数作为key\n- key变化会导致组件重新挂载'
      },
      {
        id: 6,
        question: 'React中如何进行组件间通信？',
        answer: '**React组件通信方式**：\n\n**1. 父子通信**：\n```javascript\n// 父传子：props\n<Child name="Alice" onUpdate={handleUpdate} />\n\n// 子传父：回调函数\nfunction Child({ name, onUpdate }) {\n  return <button onClick={() => onUpdate("new value")}>Update</button>;\n}\n```\n\n**2. 跨层级通信**：\n```javascript\n// Context API\nconst ThemeContext = React.createContext();\n\n// Provider\n<ThemeContext.Provider value="dark">\n  <App />\n</ThemeContext.Provider>\n\n// Consumer\nfunction Button() {\n  const theme = useContext(ThemeContext);\n  return <button className={theme}>Click me</button>;\n}\n```\n\n**3. 兄弟组件通信**：\n- 状态提升到共同父组件\n- Context API\n- 状态管理库（Redux、Zustand）\n\n**4. 全局状态管理**：\n```javascript\n// Redux/Zustand\nconst useStore = create((set) => ({\n  count: 0,\n  increment: () => set((state) => ({ count: state.count + 1 })),\n}));\n```'
      },
      {
        id: 7,
        question: 'React Hooks的使用规则和常用Hook？',
        answer: '**Hook使用规则**：\n1. **只在顶层调用Hook**：不要在循环、条件或嵌套函数中调用\n2. **只在React函数中调用Hook**：函数组件或自定义Hook\n\n**常用Hook**：\n\n**1. useState**：状态管理\n```javascript\nconst [state, setState] = useState(initialValue);\n```\n\n**2. useEffect**：副作用处理\n```javascript\nuseEffect(() => {\n  // 副作用逻辑\n  return () => {\n    // 清理逻辑\n  };\n}, [dependencies]);\n```\n\n**3. useContext**：访问Context\n```javascript\nconst value = useContext(MyContext);\n```\n\n**4. useReducer**：复杂状态管理\n```javascript\nconst [state, dispatch] = useReducer(reducer, initialState);\n```\n\n**5. useMemo**：性能优化\n```javascript\nconst memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);\n```\n\n**6. useCallback**：回调函数优化\n```javascript\nconst memoizedCallback = useCallback(\n  () => { doSomething(a, b); },\n  [a, b]\n);\n```\n\n**7. useRef**：访问DOM或存储可变值\n```javascript\nconst inputRef = useRef(null);\n```'
      },
      {
        id: 8,
        question: 'React性能优化有哪些方法？',
        answer: '**React性能优化策略**：\n\n**1. 组件优化**：\n```javascript\n// React.memo - 防止不必要的重渲染\nconst MyComponent = React.memo(function MyComponent({ name }) {\n  return <div>{name}</div>;\n});\n\n// useMemo - 缓存计算结果\nconst expensiveValue = useMemo(() => {\n  return computeExpensiveValue(props.items);\n}, [props.items]);\n\n// useCallback - 缓存回调函数\nconst handleClick = useCallback(\n  () => { onClick(id); },\n  [onClick, id]\n);\n```\n\n**2. 列表优化**：\n- 使用key属性\n- 虚拟滚动（react-window）\n- 分页加载\n\n**3. 代码分割**：\n```javascript\n// 动态导入\nconst LazyComponent = React.lazy(() => import(\"./LazyComponent\"));\n\n// Suspense\n<Suspense fallback={<Loading />}>\n  <LazyComponent />\n</Suspense>\n```\n\n**4. 状态管理优化**：\n- 避免不必要的状态更新\n- 使用useState的函数式更新\n- 合理拆分组件状态\n\n**5. 渲染优化**：\n- 避免在render中创建对象和函数\n- 使用CSS-in-JS的性能版本\n- 图片懒加载\n\n**6. Bundle优化**：\n- Tree shaking\n- 代码分割\n- 压缩优化'
      },
      {
        id: 9,
        question: 'React中的Context API如何使用？',
        answer: '**Context API用于跨组件树传递数据，避免props drilling。**\n\n**基本用法**：\n```javascript\n// 1. 创建Context\nconst ThemeContext = React.createContext(\"light\");\n\n// 2. 提供Context值\nfunction App() {\n  const [theme, setTheme] = useState(\"dark\");\n  \n  return (\n    <ThemeContext.Provider value={{ theme, setTheme }}>\n      <Header />\n      <Main />\n    </ThemeContext.Provider>\n  );\n}\n\n// 3. 消费Context\nfunction Header() {\n  const { theme, setTheme } = useContext(ThemeContext);\n  \n  return (\n    <header className={theme}>\n      <button onClick={() => setTheme(theme === \"light\" ? \"dark\" : \"light\")}>\n        Toggle Theme\n      </button>\n    </header>\n  );\n}\n```\n\n**高级用法**：\n```javascript\n// 自定义Context Hook\nfunction useTheme() {\n  const context = useContext(ThemeContext);\n  if (!context) {\n    throw new Error(\"useTheme must be used within a ThemeProvider\");\n  }\n  return context;\n}\n\n// 多个Context组合\nfunction AppProviders({ children }) {\n  return (\n    <AuthProvider>\n      <ThemeProvider>\n        <LanguageProvider>\n          {children}\n        </LanguageProvider>\n      </ThemeProvider>\n    </AuthProvider>\n  );\n}\n```\n\n**注意事项**：\n- Context值变化会导致所有消费者重渲染\n- 避免在Context中放置频繁变化的值\n- 可以拆分成多个Context优化性能'
      },
      {
        id: 10,
        question: 'React中的事件处理机制是什么？',
        answer: '**React事件系统（SyntheticEvent）**：\n\n**特点**：\n1. **合成事件**：React包装的事件对象\n2. **事件委托**：事件绑定在根容器上\n3. **跨浏览器兼容**：统一的事件接口\n4. **事件池**：重用事件对象（React 16及以前）\n\n**事件处理示例**：\n```javascript\nfunction Button() {\n  const handleClick = (e) => {\n    e.preventDefault(); // 阻止默认行为\n    e.stopPropagation(); // 阻止事件冒泡\n    \n    console.log(\"Button clicked\");\n    console.log(\"Event type:\", e.type);\n    console.log(\"Target:\", e.target);\n  };\n  \n  return (\n    <button onClick={handleClick}>\n      Click me\n    </button>\n  );\n}\n```\n\n**事件委托机制**：\n```javascript\n// React 17之前：事件绑定在document上\n// React 17+：事件绑定在根容器上\nfunction EventExample() {\n  return (\n    <div onClick={(e) => console.log(\"Div clicked\")}>\n      <button onClick={(e) => {\n        e.stopPropagation(); // 阻止冒泡到div\n        console.log(\"Button clicked\");\n      }}>\n        Click me\n      </button>\n    </div>\n  );\n}\n```\n\n**自定义事件处理**：\n```javascript\n// 访问原生事件\nconst handleNativeEvent = (e) => {\n  const nativeEvent = e.nativeEvent;\n  console.log(\"Native event:\", nativeEvent);\n};\n\n// 传递参数\nconst handleClickWithParam = (id) => (e) => {\n  console.log(\"Clicked item:\", id);\n};\n\n// 或者使用箭头函数\nconst items = data.map(item => \n  <button key={item.id} onClick={(e) => handleClick(item.id, e)}>\n    {item.name}\n  </button>\n);\n```'
      }
    ]
  }