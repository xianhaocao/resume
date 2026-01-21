import { ExerciseCategory } from '../types';

export const fundamentalsCategory: ExerciseCategory = {
  id: 'fundamentals',
  title: '前端基础知识',
  description: 'HTML、CSS、JavaScript 基础概念与实践',
  icon: '🎯',
  color: 'blue',
  subcategories: ['HTML基础', 'CSS基础', 'JavaScript基础', 'ES6+新特性'],
  exercises: [
    // HTML 基础题
    {
      id: 'html-001',
      title: 'HTML 语义化标签',
      description: '选择正确的语义化标签来构建页面结构',
      type: 'multiple-choice',
      difficulty: 'beginner',
      category: 'fundamentals',
      subcategory: 'HTML基础',
      timeEstimate: 5,
      tags: ['HTML', '语义化', '标签'],
      options: [
        {
          id: 'a',
          text: '<div> 用于文章内容',
          isCorrect: false,
          explanation: 'div 是通用容器，不具备语义化特征'
        },
        {
          id: 'b',
          text: '<article> 用于独立的文章内容',
          isCorrect: true,
          explanation: 'article 标签专门用于表示独立的文章或内容块'
        },
        {
          id: 'c',
          text: '<span> 用于页面标题',
          isCorrect: false,
          explanation: 'span 是内联元素，用于小范围的文本样式，不适合做标题'
        },
        {
          id: 'd',
          text: '<b> 用于重要文本',
          isCorrect: false,
          explanation: 'b 标签只是加粗样式，应该使用 strong 标签表示重要性'
        }
      ],
      explanation: 'HTML5 引入了许多语义化标签，如 article、section、nav、header、footer 等，它们不仅提供了更好的文档结构，还有助于 SEO 和无障碍访问。',
      keyPoints: [
        '语义化标签提供更好的文档结构',
        '有助于 SEO 优化',
        '提升无障碍访问性',
        '代码可读性更强'
      ],
      relatedTopics: ['SEO', '无障碍访问', 'HTML5']
    },

    {
      id: 'html-002',
      title: 'HTML 表单验证',
      description: '实现一个包含客户端验证的注册表单',
      type: 'coding',
      difficulty: 'intermediate',
      category: 'fundamentals',
      subcategory: 'HTML基础',
      timeEstimate: 20,
      tags: ['HTML', '表单', '验证'],
      starterCode: `<!-- 请完成这个注册表单，包含适当的验证 -->
<form id="registerForm">
  <!-- 用户名：必填，3-20个字符 -->

  <!-- 邮箱：必填，有效邮箱格式 -->

  <!-- 密码：必填，至少8个字符 -->

  <!-- 确认密码：必填，与密码一致 -->

  <!-- 提交按钮 -->

</form>`,
      solution: `<form id="registerForm" novalidate>
  <div>
    <label for="username">用户名:</label>
    <input
      type="text"
      id="username"
      name="username"
      required
      minlength="3"
      maxlength="20"
      pattern="[a-zA-Z0-9_]+"
      title="用户名只能包含字母、数字和下划线，3-20个字符"
    >
    <span class="error-message"></span>
  </div>

  <div>
    <label for="email">邮箱:</label>
    <input
      type="email"
      id="email"
      name="email"
      required
      title="请输入有效的邮箱地址"
    >
    <span class="error-message"></span>
  </div>

  <div>
    <label for="password">密码:</label>
    <input
      type="password"
      id="password"
      name="password"
      required
      minlength="8"
      pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[a-zA-Z\\d@$!%*?&]{8,}"
      title="密码至少8个字符，包含大小写字母和数字"
    >
    <span class="error-message"></span>
  </div>

  <div>
    <label for="confirmPassword">确认密码:</label>
    <input
      type="password"
      id="confirmPassword"
      name="confirmPassword"
      required
    >
    <span class="error-message"></span>
  </div>

  <button type="submit">注册</button>
</form>

<script>
document.getElementById('registerForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;

  if (password !== confirmPassword) {
    document.querySelector('#confirmPassword + .error-message').textContent = '密码不一致';
    return;
  }

  // 表单验证通过
  console.log('表单验证通过');
});
</script>`,
      hints: [
        '使用 HTML5 的内置验证属性',
        '考虑使用 pattern 属性进行正则验证',
        '添加自定义验证来检查密码一致性',
        '提供清晰的错误提示信息'
      ],
      keyPoints: [
        'HTML5 表单验证属性的使用',
        '正则表达式验证',
        '自定义验证逻辑',
        '用户体验优化'
      ]
    },

    // CSS 基础题
    {
      id: 'css-001',
      title: 'CSS 盒模型',
      description: '关于 CSS 盒模型的基本概念',
      type: 'multiple-choice',
      difficulty: 'beginner',
      category: 'fundamentals',
      subcategory: 'CSS基础',
      timeEstimate: 5,
      tags: ['CSS', '盒模型', '布局'],
      options: [
        {
          id: 'a',
          text: 'box-sizing: border-box 会包含 padding 和 border 在内容区域内',
          isCorrect: true,
          explanation: 'border-box 模式下，width 包含了 padding 和 border'
        },
        {
          id: 'b',
          text: 'margin 会影响元素的实际占用空间大小',
          isCorrect: false,
          explanation: 'margin 不计入元素的实际大小，但会影响布局'
        },
        {
          id: 'c',
          text: '默认情况下，width 包含 padding 和 border',
          isCorrect: false,
          explanation: '默认的 content-box 模式下，width 只包含内容区域'
        },
        {
          id: 'd',
          text: 'outline 会影响盒模型的计算',
          isCorrect: false,
          explanation: 'outline 不占用空间，不影响盒模型计算'
        }
      ],
      explanation: 'CSS 盒模型是理解布局的基础。标准盒模型中，元素的实际占用空间 = width + padding + border + margin。',
      keyPoints: [
        'content-box vs border-box 的区别',
        'margin 不计入元素大小',
        'outline 不占用空间',
        '盒模型影响布局计算'
      ]
    },

    {
      id: 'css-002',
      title: 'Flexbox 布局实现',
      description: '使用 Flexbox 实现常见的布局模式',
      type: 'coding',
      difficulty: 'intermediate',
      category: 'fundamentals',
      subcategory: 'CSS基础',
      timeEstimate: 25,
      tags: ['CSS', 'Flexbox', '布局'],
      starterCode: `<!-- HTML 结构 -->
<div class="container">
  <header class="header">Header</header>
  <main class="main">
    <aside class="sidebar">Sidebar</aside>
    <article class="content">Main Content</article>
  </main>
  <footer class="footer">Footer</footer>
</div>

/* CSS - 请完成 Flexbox 布局 */
.container {
  height: 100vh;
  /* 添加你的 CSS */
}

.header {
  background: #f0f0f0;
  height: 60px;
  /* 添加你的 CSS */
}

.main {
  /* 添加你的 CSS */
}

.sidebar {
  background: #e0e0e0;
  width: 200px;
  /* 添加你的 CSS */
}

.content {
  background: #fff;
  /* 添加你的 CSS */
}

.footer {
  background: #d0d0d0;
  height: 40px;
  /* 添加你的 CSS */
}`,
      solution: `.container {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  background: #f0f0f0;
  height: 60px;
  display: flex;
  align-items: center;
  padding: 0 20px;
  flex-shrink: 0;
}

.main {
  display: flex;
  flex: 1;
  min-height: 0; /* 重要：防止内容溢出 */
}

.sidebar {
  background: #e0e0e0;
  width: 200px;
  flex-shrink: 0;
  padding: 20px;
}

.content {
  background: #fff;
  flex: 1;
  padding: 20px;
  overflow-y: auto; /* 内容过多时可滚动 */
}

.footer {
  background: #d0d0d0;
  height: 40px;
  display: flex;
  align-items: center;
  padding: 0 20px;
  flex-shrink: 0;
}`,
      hints: [
        '使用 flex-direction: column 创建垂直布局',
        '用 flex: 1 让主要内容区域占据剩余空间',
        '使用 flex-shrink: 0 防止元素被压缩',
        '考虑内容溢出的处理'
      ],
      keyPoints: [
        'Flexbox 的主轴和交叉轴概念',
        'flex 属性的使用',
        'flex-shrink 防止元素压缩',
        '溢出处理策略'
      ]
    },

    // JavaScript 基础题
    {
      id: 'js-001',
      title: 'JavaScript 变量提升',
      description: '理解 var、let、const 的变量提升行为',
      type: 'multiple-choice',
      difficulty: 'intermediate',
      category: 'fundamentals',
      subcategory: 'JavaScript基础',
      timeEstimate: 5,
      tags: ['JavaScript', '变量提升', '作用域'],
      options: [
        {
          id: 'a',
          text: 'var 声明会被提升，let 和 const 不会',
          isCorrect: false,
          explanation: 'let 和 const 也会被提升，但存在暂时性死区'
        },
        {
          id: 'b',
          text: 'var、let、const 都会被提升，但行为不同',
          isCorrect: true,
          explanation: '都会被提升，但 var 会被初始化为 undefined，let/const 存在暂时性死区'
        },
        {
          id: 'c',
          text: '只有函数声明会被提升',
          isCorrect: false,
          explanation: '变量声明也会被提升'
        },
        {
          id: 'd',
          text: 'ES6 中没有变量提升',
          isCorrect: false,
          explanation: 'ES6 中依然存在变量提升，但引入了暂时性死区'
        }
      ],
      explanation: '变量提升是 JavaScript 的重要概念。var 会被提升并初始化为 undefined，而 let/const 会被提升但不会被初始化，形成暂时性死区。',
      keyPoints: [
        'var 声明提升并初始化为 undefined',
        'let/const 声明提升但不初始化',
        '暂时性死区的概念',
        '函数声明会整体提升'
      ]
    },

    {
      id: 'js-002',
      title: '异步编程：Promise 链式调用',
      description: '实现一个异步数据处理的 Promise 链',
      type: 'coding',
      difficulty: 'intermediate',
      category: 'fundamentals',
      subcategory: 'JavaScript基础',
      timeEstimate: 20,
      tags: ['JavaScript', 'Promise', '异步编程'],
      starterCode: `// 模拟异步 API 调用
function fetchUser(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id, name: \`User\${id}\`, age: 20 + id });
    }, 100);
  });
}

function fetchUserPosts(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, title: 'Post 1', content: 'Content 1' },
        { id: 2, title: 'Post 2', content: 'Content 2' }
      ]);
    }, 100);
  });
}

function fetchPostComments(postId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, text: 'Great post!' },
        { id: 2, text: 'Thanks for sharing' }
      ]);
    }, 100);
  });
}

// 请实现以下函数：
// 1. 获取用户信息
// 2. 获取该用户的所有文章
// 3. 获取第一篇文章的评论
// 4. 返回包含用户信息、文章数量和第一篇文章评论数的对象

async function getUserSummary(userId) {
  // 你的代码
}

// 测试
getUserSummary(1).then(console.log);`,
      solution: `// 解决方案 1: 使用 async/await
async function getUserSummary(userId) {
  try {
    // 获取用户信息
    const user = await fetchUser(userId);

    // 获取用户文章
    const posts = await fetchUserPosts(userId);

    // 如果有文章，获取第一篇文章的评论
    let firstPostComments = [];
    if (posts.length > 0) {
      firstPostComments = await fetchPostComments(posts[0].id);
    }

    return {
      user: user,
      postsCount: posts.length,
      firstPostCommentsCount: firstPostComments.length,
      firstPostComments: firstPostComments
    };
  } catch (error) {
    console.error('Error fetching user summary:', error);
    throw error;
  }
}

// 解决方案 2: 使用 Promise 链
function getUserSummaryWithPromiseChain(userId) {
  let userData = {};

  return fetchUser(userId)
    .then(user => {
      userData.user = user;
      return fetchUserPosts(userId);
    })
    .then(posts => {
      userData.postsCount = posts.length;
      if (posts.length > 0) {
        return fetchPostComments(posts[0].id);
      }
      return [];
    })
    .then(comments => {
      userData.firstPostCommentsCount = comments.length;
      userData.firstPostComments = comments;
      return userData;
    })
    .catch(error => {
      console.error('Error fetching user summary:', error);
      throw error;
    });
}

// 解决方案 3: 并行处理（当可能时）
async function getUserSummaryOptimized(userId) {
  try {
    // 并行获取用户信息和文章
    const [user, posts] = await Promise.all([
      fetchUser(userId),
      fetchUserPosts(userId)
    ]);

    // 获取第一篇文章的评论（依赖于文章数据）
    let firstPostComments = [];
    if (posts.length > 0) {
      firstPostComments = await fetchPostComments(posts[0].id);
    }

    return {
      user: user,
      postsCount: posts.length,
      firstPostCommentsCount: firstPostComments.length,
      firstPostComments: firstPostComments
    };
  } catch (error) {
    console.error('Error fetching user summary:', error);
    throw error;
  }
}`,
      hints: [
        '考虑使用 async/await 简化异步代码',
        '注意错误处理',
        '思考哪些请求可以并行执行',
        '处理边界情况（如用户没有文章）'
      ],
      keyPoints: [
        'async/await vs Promise 链的使用',
        'Promise.all 并行处理',
        '错误处理的重要性',
        '异步代码的可读性优化'
      ]
    },

    // ES6+ 特性题
    {
      id: 'es6-001',
      title: 'ES6 解构赋值',
      description: '使用解构赋值简化代码',
      type: 'coding',
      difficulty: 'beginner',
      category: 'fundamentals',
      subcategory: 'ES6+新特性',
      timeEstimate: 15,
      tags: ['ES6', '解构赋值', 'JavaScript'],
      starterCode: `// 给定数据
const user = {
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
  address: {
    street: '123 Main St',
    city: 'New York',
    country: 'USA'
  },
  hobbies: ['reading', 'gaming', 'cooking']
};

const users = [
  { id: 1, name: 'Alice', age: 25 },
  { id: 2, name: 'Bob', age: 30 },
  { id: 3, name: 'Charlie', age: 35 }
];

// 请使用解构赋值完成以下任务：

// 1. 提取用户的 name, email 和 city
const { /* 你的代码 */ } = user;

// 2. 提取前两个用户，剩余用户放到 others 数组中
const [/* 你的代码 */] = users;

// 3. 创建一个函数，接收用户对象，返回格式化的地址字符串
function formatAddress(/* 你的参数解构 */) {
  // 你的代码
}

// 4. 使用默认值处理可能不存在的属性
const { phone = 'Not provided' /* 你的代码 */ } = user;`,
      solution: `// 1. 提取用户的 name, email 和 city
const { name, email, address: { city } } = user;

// 2. 提取前两个用户，剩余用户放到 others 数组中
const [firstUser, secondUser, ...others] = users;

// 3. 创建一个函数，接收用户对象，返回格式化的地址字符串
function formatAddress({ address: { street, city, country } }) {
  return \`\${street}, \${city}, \${country}\`;
}

// 或者使用嵌套解构的另一种写法
function formatAddressAlt(user) {
  const { address: { street, city, country } } = user;
  return \`\${street}, \${city}, \${country}\`;
}

// 4. 使用默认值处理可能不存在的属性
const { phone = 'Not provided', website = 'No website' } = user;

// 额外示例：数组解构与对象解构结合
const [{ name: firstName }] = users; // 获取第一个用户的名字

// 函数参数解构示例
function getUserInfo({ name, email, address: { city } = {} } = {}) {
  return \`\${name} from \${city} - \${email}\`;
}

// 重命名解构
const { name: userName, email: userEmail } = user;

// 计算属性名解构
const prop = 'name';
const { [prop]: dynamicValue } = user;`,
      hints: [
        '嵌套解构使用冒号语法：{ address: { city } }',
        '数组解构使用方括号和展开运算符',
        '可以在解构时使用默认值',
        '函数参数也可以使用解构'
      ],
      keyPoints: [
        '对象解构与数组解构的语法差异',
        '嵌套解构的使用方法',
        '默认值的设置',
        '重命名和剩余参数的使用'
      ]
    },

    {
      id: 'es6-002',
      title: 'ES6 模块系统',
      description: '理解 ES6 import/export 的使用',
      type: 'multiple-choice',
      difficulty: 'intermediate',
      category: 'fundamentals',
      subcategory: 'ES6+新特性',
      timeEstimate: 8,
      tags: ['ES6', '模块', 'import', 'export'],
      options: [
        {
          id: 'a',
          text: 'export default 可以在一个模块中使用多次',
          isCorrect: false,
          explanation: '每个模块只能有一个默认导出'
        },
        {
          id: 'b',
          text: 'import * as obj 会创建一个包含所有导出的对象',
          isCorrect: true,
          explanation: '命名空间导入会创建一个对象，包含所有具名导出'
        },
        {
          id: 'c',
          text: 'import 语句必须在文件顶部，不能在函数内部',
          isCorrect: false,
          explanation: '动态 import() 可以在任何地方使用'
        },
        {
          id: 'd',
          text: 'export { name as newName } 会重命名导出',
          isCorrect: true,
          explanation: '可以使用 as 关键字重命名导出'
        }
      ],
      explanation: 'ES6 模块系统提供了静态的导入导出机制，支持具名导出、默认导出、重命名、命名空间导入等多种方式。',
      keyPoints: [
        '默认导出 vs 具名导出',
        '动态导入 import() 函数',
        '重命名导入导出',
        '命名空间导入'
      ],
      followUpQuestions: [
        '什么时候使用默认导出，什么时候使用具名导出？',
        '动态导入有什么优势？',
        '如何处理循环依赖？'
      ]
    }
  ]
};