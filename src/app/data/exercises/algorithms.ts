import { ExerciseCategory } from '../types';

export const algorithmsCategory: ExerciseCategory = {
  id: 'algorithms',
  title: '算法与数据结构',
  description: '常见算法题及前端相关的数据结构应用',
  icon: '🧮',
  color: 'green',
  subcategories: ['数组与字符串', '链表与树', '动态规划', '前端算法应用'],
  exercises: [
    // 数组与字符串
    {
      id: 'algo-001',
      title: '两数之和',
      description: '给定一个整数数组和一个目标值，找出数组中和为目标值的两个数',
      type: 'algorithm',
      difficulty: 'beginner',
      category: 'algorithms',
      subcategory: '数组与字符串',
      timeEstimate: 15,
      tags: ['数组', '哈希表', 'LeetCode'],
      constraints: [
        '2 <= nums.length <= 10^4',
        '-10^9 <= nums[i] <= 10^9',
        '-10^9 <= target <= 10^9',
        '只会存在一个有效答案'
      ],
      examples: [
        {
          input: 'nums = [2,7,11,15], target = 9',
          output: '[0,1]',
          explanation: '因为 nums[0] + nums[1] == 9 ，返回 [0, 1]'
        },
        {
          input: 'nums = [3,2,4], target = 6',
          output: '[1,2]'
        }
      ],
      starterCode: `function twoSum(nums: number[], target: number): number[] {
  // 你的代码
}`,
      solution: `// 解法 1: 暴力法 O(n^2)
function twoSumBruteForce(nums: number[], target: number): number[] {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }
  return [];
}

// 解法 2: 哈希表 O(n) - 推荐
function twoSum(nums: number[], target: number): number[] {
  const map = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (map.has(complement)) {
      return [map.get(complement)!, i];
    }

    map.set(nums[i], i);
  }

  return [];
}

// 时间复杂度: O(n)
// 空间复杂度: O(n)`,
      hints: [
        '可以使用哈希表存储已遍历的数字',
        '对于每个数字，查找 target - nums[i] 是否存在',
        '一次遍历即可完成'
      ],
      keyPoints: [
        '哈希表的应用',
        '时间换空间的优化思路',
        '单次遍历的巧妙设计'
      ],
      followUpQuestions: [
        '如果数组是有序的，如何优化？',
        '如果需要返回所有可能的组合呢？',
        '三数之和如何解决？'
      ]
    },

    {
      id: 'algo-002',
      title: '最长公共前缀',
      description: '编写一个函数来查找字符串数组中的最长公共前缀',
      type: 'algorithm',
      difficulty: 'beginner',
      category: 'algorithms',
      subcategory: '数组与字符串',
      timeEstimate: 20,
      tags: ['字符串', '数组'],
      examples: [
        {
          input: '["flower","flow","flight"]',
          output: '"fl"'
        },
        {
          input: '["dog","racecar","car"]',
          output: '""',
          explanation: '输入不存在公共前缀'
        }
      ],
      starterCode: `function longestCommonPrefix(strs: string[]): string {
  // 你的代码
}`,
      solution: `// 解法 1: 横向扫描
function longestCommonPrefix(strs: string[]): string {
  if (strs.length === 0) return '';

  let prefix = strs[0];

  for (let i = 1; i < strs.length; i++) {
    while (strs[i].indexOf(prefix) !== 0) {
      prefix = prefix.substring(0, prefix.length - 1);
      if (prefix === '') return '';
    }
  }

  return prefix;
}

// 解法 2: 纵向扫描
function longestCommonPrefixVertical(strs: string[]): string {
  if (strs.length === 0) return '';

  for (let i = 0; i < strs[0].length; i++) {
    const char = strs[0][i];

    for (let j = 1; j < strs.length; j++) {
      if (i === strs[j].length || strs[j][i] !== char) {
        return strs[0].substring(0, i);
      }
    }
  }

  return strs[0];
}

// 解法 3: 分治法
function longestCommonPrefixDivide(strs: string[]): string {
  if (strs.length === 0) return '';

  function commonPrefix(left: string, right: string): string {
    const minLength = Math.min(left.length, right.length);
    for (let i = 0; i < minLength; i++) {
      if (left[i] !== right[i]) {
        return left.substring(0, i);
      }
    }
    return left.substring(0, minLength);
  }

  function divideConquer(strs: string[], left: number, right: number): string {
    if (left === right) {
      return strs[left];
    }

    const mid = Math.floor((left + right) / 2);
    const leftPrefix = divideConquer(strs, left, mid);
    const rightPrefix = divideConquer(strs, mid + 1, right);

    return commonPrefix(leftPrefix, rightPrefix);
  }

  return divideConquer(strs, 0, strs.length - 1);
}`,
      hints: [
        '可以先找第一个字符串作为基准',
        '逐个字符比较所有字符串',
        '遇到不匹配就停止'
      ],
      keyPoints: [
        '多种解法的对比',
        '边界条件处理',
        '字符串操作'
      ]
    },

    // 链表与树
    {
      id: 'algo-003',
      title: '反转链表',
      description: '反转一个单链表',
      type: 'algorithm',
      difficulty: 'beginner',
      category: 'algorithms',
      subcategory: '链表与树',
      timeEstimate: 20,
      tags: ['链表', '指针'],
      examples: [
        {
          input: 'head = [1,2,3,4,5]',
          output: '[5,4,3,2,1]'
        }
      ],
      starterCode: `class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}

function reverseList(head: ListNode | null): ListNode | null {
  // 你的代码
}`,
      solution: `class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}

// 解法 1: 迭代
function reverseList(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null;
  let curr: ListNode | null = head;

  while (curr !== null) {
    const nextTemp = curr.next; // 保存下一个节点
    curr.next = prev;           // 反转指针
    prev = curr;                // 移动 prev
    curr = nextTemp;            // 移动 curr
  }

  return prev;
}

// 解法 2: 递归
function reverseListRecursive(head: ListNode | null): ListNode | null {
  // 基础情况
  if (head === null || head.next === null) {
    return head;
  }

  // 递归反转剩余链表
  const newHead = reverseListRecursive(head.next);

  // 反转当前节点
  head.next.next = head;
  head.next = null;

  return newHead;
}

// 时间复杂度: O(n)
// 空间复杂度: 迭代 O(1)，递归 O(n)`,
      hints: [
        '需要保存前一个节点和下一个节点',
        '注意指针的更新顺序',
        '递归方法要注意栈溢出'
      ],
      keyPoints: [
        '指针操作技巧',
        '迭代 vs 递归',
        '空间复杂度分析'
      ]
    },

    {
      id: 'algo-004',
      title: '二叉树的层序遍历',
      description: '给定一个二叉树，返回其按层序遍历得到的节点值',
      type: 'algorithm',
      difficulty: 'intermediate',
      category: 'algorithms',
      subcategory: '链表与树',
      timeEstimate: 25,
      tags: ['树', 'BFS', '队列'],
      examples: [
        {
          input: 'root = [3,9,20,null,null,15,7]',
          output: '[[3],[9,20],[15,7]]'
        }
      ],
      starterCode: `class TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
  constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
    this.val = val === undefined ? 0 : val;
    this.left = left === undefined ? null : left;
    this.right = right === undefined ? null : right;
  }
}

function levelOrder(root: TreeNode | null): number[][] {
  // 你的代码
}`,
      solution: `class TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
  constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
    this.val = val === undefined ? 0 : val;
    this.left = left === undefined ? null : left;
    this.right = right === undefined ? null : right;
  }
}

// 解法 1: BFS（广度优先搜索）
function levelOrder(root: TreeNode | null): number[][] {
  if (root === null) return [];

  const result: number[][] = [];
  const queue: TreeNode[] = [root];

  while (queue.length > 0) {
    const levelSize = queue.length;
    const currentLevel: number[] = [];

    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift()!;
      currentLevel.push(node.val);

      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }

    result.push(currentLevel);
  }

  return result;
}

// 解法 2: DFS（深度优先搜索）
function levelOrderDFS(root: TreeNode | null): number[][] {
  const result: number[][] = [];

  function dfs(node: TreeNode | null, level: number) {
    if (node === null) return;

    if (result.length === level) {
      result.push([]);
    }

    result[level].push(node.val);

    dfs(node.left, level + 1);
    dfs(node.right, level + 1);
  }

  dfs(root, 0);
  return result;
}

// 时间复杂度: O(n)
// 空间复杂度: O(n)`,
      hints: [
        '使用队列进行 BFS',
        '记录每一层的节点数',
        'DFS 也可以实现，需要记录层级'
      ],
      keyPoints: [
        'BFS vs DFS 的应用',
        '队列的使用',
        '层级信息的记录'
      ]
    },

    // 动态规划
    {
      id: 'algo-005',
      title: '爬楼梯',
      description: '假设你正在爬楼梯。需要 n 阶你才能到达楼顶。每次你可以爬 1 或 2 个台阶。有多少种不同的方法可以爬到楼顶？',
      type: 'algorithm',
      difficulty: 'beginner',
      category: 'algorithms',
      subcategory: '动态规划',
      timeEstimate: 20,
      tags: ['动态规划', '递归'],
      examples: [
        {
          input: 'n = 2',
          output: '2',
          explanation: '有两种方法：1+1 或 2'
        },
        {
          input: 'n = 3',
          output: '3',
          explanation: '有三种方法：1+1+1, 1+2, 2+1'
        }
      ],
      starterCode: `function climbStairs(n: number): number {
  // 你的代码
}`,
      solution: `// 解法 1: 动态规划
function climbStairs(n: number): number {
  if (n <= 2) return n;

  const dp: number[] = new Array(n + 1);
  dp[1] = 1;
  dp[2] = 2;

  for (let i = 3; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }

  return dp[n];
}

// 解法 2: 空间优化的动态规划
function climbStairsOptimized(n: number): number {
  if (n <= 2) return n;

  let prev2 = 1;
  let prev1 = 2;

  for (let i = 3; i <= n; i++) {
    const current = prev1 + prev2;
    prev2 = prev1;
    prev1 = current;
  }

  return prev1;
}

// 解法 3: 递归（带记忆化）
function climbStairsMemo(n: number): number {
  const memo: Map<number, number> = new Map();

  function climb(n: number): number {
    if (n <= 2) return n;
    if (memo.has(n)) return memo.get(n)!;

    const result = climb(n - 1) + climb(n - 2);
    memo.set(n, result);
    return result;
  }

  return climb(n);
}

// 时间复杂度: O(n)
// 空间复杂度: O(1) (优化版本)`,
      hints: [
        '这是斐波那契数列的变形',
        '到达第 n 阶的方法数 = 到达第 n-1 阶的方法数 + 到达第 n-2 阶的方法数',
        '可以用变量替代数组优化空间'
      ],
      keyPoints: [
        '动态规划的状态转移',
        '空间优化技巧',
        '记忆化递归'
      ]
    },

    // 前端算法应用
    {
      id: 'algo-006',
      title: '实现防抖函数（Debounce）',
      description: '实现一个防抖函数，在事件被触发 n 秒后再执行回调，如果在这 n 秒内又被触发，则重新计时',
      type: 'coding',
      difficulty: 'intermediate',
      category: 'algorithms',
      subcategory: '前端算法应用',
      timeEstimate: 20,
      tags: ['防抖', '闭包', '前端优化'],
      starterCode: `function debounce(func: Function, wait: number): Function {
  // 你的实现
}

// 使用示例
const handleSearch = debounce((value: string) => {
  console.log('Searching for:', value);
}, 300);

// 测试
handleSearch('a');
handleSearch('ab');
handleSearch('abc'); // 只有这个会执行`,
      solution: `// 基础版本
function debounce(func: Function, wait: number): Function {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return function (this: any, ...args: any[]) {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, wait);
  };
}

// 完整版本（支持立即执行和取消）
function debounceAdvanced(
  func: Function,
  wait: number,
  options: { leading?: boolean; trailing?: boolean; maxWait?: number } = {}
) {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;
  let lastCallTime = 0;
  let lastInvokeTime = 0;
  let result: any;

  const { leading = false, trailing = true, maxWait } = options;

  function invokeFunc(time: number) {
    const args = lastArgs;
    const thisArg = lastThis;

    lastArgs = lastThis = undefined;
    lastInvokeTime = time;
    result = func.apply(thisArg, args);
    return result;
  }

  function shouldInvoke(time: number) {
    const timeSinceLastCall = time - lastCallTime;
    const timeSinceLastInvoke = time - lastInvokeTime;

    return (
      lastCallTime === 0 ||
      timeSinceLastCall >= wait ||
      (maxWait !== undefined && timeSinceLastInvoke >= maxWait)
    );
  }

  function leadingEdge(time: number) {
    lastInvokeTime = time;
    timeoutId = setTimeout(timerExpired, wait);
    return leading ? invokeFunc(time) : result;
  }

  function trailingEdge(time: number) {
    timeoutId = null;

    if (trailing && lastArgs) {
      return invokeFunc(time);
    }
    lastArgs = lastThis = undefined;
    return result;
  }

  function timerExpired() {
    const time = Date.now();
    if (shouldInvoke(time)) {
      return trailingEdge(time);
    }
    timeoutId = setTimeout(timerExpired, remainingWait(time));
  }

  function remainingWait(time: number) {
    const timeSinceLastCall = time - lastCallTime;
    const timeSinceLastInvoke = time - lastInvokeTime;
    const timeWaiting = wait - timeSinceLastCall;

    return maxWait !== undefined
      ? Math.min(timeWaiting, maxWait - timeSinceLastInvoke)
      : timeWaiting;
  }

  let lastArgs: any;
  let lastThis: any;

  function debounced(this: any, ...args: any[]) {
    const time = Date.now();
    const isInvoking = shouldInvoke(time);

    lastArgs = args;
    lastThis = this;
    lastCallTime = time;

    if (isInvoking) {
      if (timeoutId === null) {
        return leadingEdge(lastCallTime);
      }
      if (maxWait) {
        timeoutId = setTimeout(timerExpired, wait);
        return invokeFunc(lastCallTime);
      }
    }
    if (timeoutId === null) {
      timeoutId = setTimeout(timerExpired, wait);
    }
    return result;
  }

  debounced.cancel = function () {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }
    lastInvokeTime = 0;
    lastArgs = lastCallTime = lastThis = timeoutId = undefined;
  };

  debounced.flush = function () {
    return timeoutId === null ? result : trailingEdge(Date.now());
  };

  return debounced;
}

// 使用示例
const handleSearch = debounce((value: string) => {
  console.log('Searching for:', value);
}, 300);

// React Hook 版本
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}`,
      hints: [
        '使用闭包保存定时器 ID',
        '每次调用时清除之前的定时器',
        '考虑 this 指向和参数传递',
        '可以添加立即执行和取消功能'
      ],
      keyPoints: [
        '闭包的应用',
        '定时器的管理',
        'this 指向处理',
        '高阶函数设计'
      ]
    },

    {
      id: 'algo-007',
      title: '实现节流函数（Throttle）',
      description: '实现一个节流函数，规定在一个单位时间内，只能触发一次函数',
      type: 'coding',
      difficulty: 'intermediate',
      category: 'algorithms',
      subcategory: '前端算法应用',
      timeEstimate: 20,
      tags: ['节流', '闭包', '前端优化'],
      starterCode: `function throttle(func: Function, wait: number): Function {
  // 你的实现
}`,
      solution: `// 时间戳版本（立即执行）
function throttleTimestamp(func: Function, wait: number): Function {
  let previous = 0;

  return function (this: any, ...args: any[]) {
    const now = Date.now();

    if (now - previous >= wait) {
      func.apply(this, args);
      previous = now;
    }
  };
}

// 定时器版本（延迟执行）
function throttleTimer(func: Function, wait: number): Function {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return function (this: any, ...args: any[]) {
    if (!timeoutId) {
      timeoutId = setTimeout(() => {
        func.apply(this, args);
        timeoutId = null;
      }, wait);
    }
  };
}

// 完整版本（结合时间戳和定时器）
function throttle(
  func: Function,
  wait: number,
  options: { leading?: boolean; trailing?: boolean } = {}
): Function {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;
  let previous = 0;
  let result: any;

  const { leading = true, trailing = true } = options;

  function later(this: any, args: any[]) {
    previous = options.leading === false ? 0 : Date.now();
    timeoutId = null;
    result = func.apply(this, args);
  }

  function throttled(this: any, ...args: any[]) {
    const now = Date.now();

    if (!previous && leading === false) {
      previous = now;
    }

    const remaining = wait - (now - previous);

    if (remaining <= 0 || remaining > wait) {
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
      previous = now;
      result = func.apply(this, args);
    } else if (!timeoutId && trailing !== false) {
      timeoutId = setTimeout(() => later.call(this, args), remaining);
    }

    return result;
  }

  throttled.cancel = function () {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    previous = 0;
    timeoutId = null;
  };

  return throttled;
}

// 使用示例
const handleScroll = throttle(() => {
  console.log('Scroll event:', window.scrollY);
}, 200);

window.addEventListener('scroll', handleScroll);

// React Hook 版本
function useThrottle<T>(value: T, interval: number): T {
  const [throttledValue, setThrottledValue] = useState(value);
  const lastExecuted = useRef(Date.now());

  useEffect(() => {
    if (Date.now() >= lastExecuted.current + interval) {
      lastExecuted.current = Date.now();
      setThrottledValue(value);
    } else {
      const timerId = setTimeout(() => {
        lastExecuted.current = Date.now();
        setThrottledValue(value);
      }, interval);

      return () => clearTimeout(timerId);
    }
  }, [value, interval]);

  return throttledValue;
}`,
      hints: [
        '可以使用时间戳或定时器实现',
        '时间戳版本会立即执行',
        '定时器版本会延迟执行',
        '可以结合两者实现更完整的功能'
      ],
      keyPoints: [
        '时间戳 vs 定时器实现',
        '首次执行和尾部执行的控制',
        '取消功能的实现',
        '实际应用场景'
      ]
    },

    {
      id: 'algo-008',
      title: '深拷贝实现',
      description: '实现一个深拷贝函数，支持各种数据类型',
      type: 'coding',
      difficulty: 'advanced',
      category: 'algorithms',
      subcategory: '前端算法应用',
      timeEstimate: 30,
      tags: ['深拷贝', '递归', '数据类型'],
      starterCode: `function deepClone(obj: any): any {
  // 你的实现
}`,
      solution: `// 基础版本
function deepCloneBasic(obj: any): any {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  if (obj instanceof Date) {
    return new Date(obj);
  }

  if (obj instanceof Array) {
    return obj.map(item => deepCloneBasic(item));
  }

  const clonedObj: any = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      clonedObj[key] = deepCloneBasic(obj[key]);
    }
  }

  return clonedObj;
}

// 完整版本（处理循环引用和各种类型）
function deepClone(obj: any, hash = new WeakMap()): any {
  // 处理 null 和基本类型
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  // 处理循环引用
  if (hash.has(obj)) {
    return hash.get(obj);
  }

  // 处理 Date
  if (obj instanceof Date) {
    return new Date(obj);
  }

  // 处理 RegExp
  if (obj instanceof RegExp) {
    return new RegExp(obj);
  }

  // 处理 Map
  if (obj instanceof Map) {
    const cloneMap = new Map();
    hash.set(obj, cloneMap);
    obj.forEach((value, key) => {
      cloneMap.set(key, deepClone(value, hash));
    });
    return cloneMap;
  }

  // 处理 Set
  if (obj instanceof Set) {
    const cloneSet = new Set();
    hash.set(obj, cloneSet);
    obj.forEach(value => {
      cloneSet.add(deepClone(value, hash));
    });
    return cloneSet;
  }

  // 处理 Array
  if (Array.isArray(obj)) {
    const cloneArr: any[] = [];
    hash.set(obj, cloneArr);
    obj.forEach((item, index) => {
      cloneArr[index] = deepClone(item, hash);
    });
    return cloneArr;
  }

  // 处理普通对象
  const cloneObj: any = Object.create(Object.getPrototypeOf(obj));
  hash.set(obj, cloneObj);

  // 拷贝可枚举和不可枚举属性
  Reflect.ownKeys(obj).forEach(key => {
    cloneObj[key] = deepClone(obj[key], hash);
  });

  return cloneObj;
}

// 使用结构化克隆算法（现代浏览器）
function deepCloneStructured<T>(obj: T): T {
  return structuredClone(obj);
}

// 测试
const original = {
  name: 'John',
  age: 30,
  hobbies: ['reading', 'gaming'],
  address: {
    city: 'New York',
    country: 'USA'
  },
  date: new Date(),
  regex: /test/gi,
  map: new Map([['key', 'value']]),
  set: new Set([1, 2, 3])
};

// 添加循环引用
original.self = original;

const cloned = deepClone(original);
console.log(cloned);
console.log(cloned === original); // false
console.log(cloned.address === original.address); // false
console.log(cloned.self === cloned); // true`,
      hints: [
        '使用 WeakMap 处理循环引用',
        '区分不同的数据类型分别处理',
        '考虑 Symbol 类型的键',
        '可以使用 structuredClone API'
      ],
      keyPoints: [
        '循环引用的处理',
        '各种数据类型的克隆',
        'WeakMap 的使用',
        '原型链的保持'
      ],
      followUpQuestions: [
        'JSON.parse(JSON.stringify()) 的局限性是什么？',
        '如何处理函数的拷贝？',
        'structuredClone 的优缺点？'
      ]
    }
  ]
};