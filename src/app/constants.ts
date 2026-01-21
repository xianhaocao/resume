export interface ProjectProps {
    time: string;
    name: string;
    role: string;
    tech: string;
    description: string;
    content: string[];
}

export interface WorkExperience {
    time: string;
    company: string;
    position: string;
    description?: string;
}

export interface Education {
    time: string;
    school: string;
    major: string;
}

export interface ResumeData {
    name: string;
    title?: string;
    contact: {
        phone: string;
        email: string;
        education: string;
        experience: string;
    };
    avatar?: string;
    personalInfo: string[];
    projects: ProjectProps[];
    workExperience: WorkExperience[];
    education: Education[];
    selfEvaluation?: string;
}

export const personalInfo:string[] = [
    '熟悉HTML、CSS、JavaScript、TypeScript',
    '熟悉Vue2、3, React等前端框架开发',
    '熟悉Next.js等SSR框架开发',
    '熟悉Webpack、Vite等构建工具和具有前端应用性能优化经验，熟悉Gti常见命令，CI/CD工作流',
    '熟悉Langchain大模型应用开发框架，了解Agent、MCP等大模型应用开发知识，具有大模型应用（AIGC）的开发经验',
    '公司组内进行过多次技术分享，例如：《前端常用设计模式》(2022/11/05)、《LangChain快速入门和使用》(2023/07/22)',
    '具有良好的编程习惯，了解函数式编程思想'
]



// Mock 简历数据 1 - 前端开发专家
export const mockResume1: ResumeData = {
    name: '张明',
    title: '高级前端开发工程师',
    contact: {
        phone: '13800138000',
        email: 'zhangming@example.com',
        education: '本科',
        experience: '5年经验'
    },
    personalInfo: [
        '精通React、Vue等主流前端框架',
        '熟悉TypeScript和现代JavaScript开发',
        '具有大型项目架构设计经验',
        '熟悉微前端架构和模块化开发',
        '具备良好的团队管理和沟通能力',
        '持续学习新技术，关注行业发展趋势'
    ],
    projects: [
        {
            time: '2023.01-至今',
            name: '企业级中台系统',
            role: '技术负责人',
            description: '为企业提供统一的中台服务，包含用户管理、权限控制、数据统计等功能',
            tech: 'React、TypeScript、Ant Design、Micro Frontend',
            content: [
                '主导系统架构设计和技术选型',
                '实现微前端架构，支持多团队并行开发',
                '优化系统性能，提升页面加载速度40%',
                '建立代码规范和开发流程'
            ]
        },
        {
            time: '2021.06-2022.12',
            name: '电商平台重构',
            role: '前端负责人',
            description: '对传统电商平台进行现代化重构，提升用户体验和开发效率',
            tech: 'Vue3、Vite、Pinia、Element Plus',
            content: [
                '带领团队完成从Vue2到Vue3的技术升级',
                '引入Vite构建工具，大幅提升开发体验',
                '设计组件库和工具函数库',
                '实现响应式设计和移动端适配'
            ]
        }
    ],
    workExperience: [
        {
            time: '2020.07-至今',
            company: '某互联网公司',
            position: '高级前端开发工程师',
            description: '负责核心业务的前端开发和技术架构设计'
        },
        {
            time: '2019.06-2020.06',
            company: '某科技公司',
            position: '前端开发工程师',
            description: '参与多个项目的前端开发工作'
        }
    ],
    education: [
        {
            time: '2015.09-2019.06',
            school: '某大学',
            major: '计算机科学与技术'
        }
    ],
    selfEvaluation: '技术全面，对前端开发有深入理解；具备良好的沟通能力和团队协作精神；善于解决复杂技术问题，追求代码质量和开发效率。'
};



// Mock 简历数据 2 - 全栈开发工程师
export const mockResume2: ResumeData = {
    name: '李华',
    title: '全栈开发工程师',
    contact: {
        phone: '13900139000',
        email: 'lihua@example.com',
        education: '硕士',
        experience: '4年经验'
    },
    personalInfo: [
        '精通前端React/Vue和Node.js后端开发',
        '熟悉数据库设计和优化',
        '具有DevOps和CI/CD实践经验',
        '熟悉Docker和云原生技术',
        '具备产品思维和业务理解能力',
        '热爱技术分享和开源贡献'
    ],
    projects: [
        {
            time: '2022.03-至今',
            name: '智能数据分析平台',
            role: '全栈开发',
            description: '为企业提供数据分析和可视化服务，支持多种数据源和报表生成',
            tech: 'React、Node.js、PostgreSQL、Docker',
            content: [
                '设计并实现前后端分离架构',
                '开发数据ETL管道和报表引擎',
                '实现实时数据监控和告警功能',
                '部署和维护生产环境'
            ]
        },
        {
            time: '2020.09-2022.02',
            name: '在线教育平台',
            role: '后端开发',
            description: '为教育机构提供在线课程管理和学习系统',
            tech: 'Vue、Express.js、MongoDB、Redis',
            content: [
                '设计数据库结构和API接口',
                '实现用户认证和权限管理系统',
                '开发视频流处理和支付功能',
                '优化系统性能和安全性'
            ]
        }
    ],
    workExperience: [
        {
            time: '2019.08-至今',
            company: '某软件公司',
            position: '全栈开发工程师',
            description: '负责产品全栈开发和系统架构设计'
        }
    ],
    education: [
        {
            time: '2016.09-2019.06',
            school: '某大学',
            major: '软件工程'
        }
    ],
    selfEvaluation: '具备全栈开发能力，能够独立完成项目从0到1的开发；注重代码质量和系统可维护性；善于学习新技术并应用于实际项目中。'
};

// 简历列表
export const resumeList: ResumeData[] = [
    mockResume1,
    mockResume2
];

// Mermaid 图表示例数据
export const mermaidDiagrams: string[] = [
    `flowchart TD
    A[JavaScript 代码执行] --> B{Call Stack 是否为空?}
    B -->|否| C[执行栈顶函数]
    B -->|是| D{Microtasks 队列是否为空?}
    D -->|否| E[执行下一个 Microtask]
    D -->|是| F{Macrotasks 队列是否为空?}
    F -->|否| G[执行下一个 Macrotask]
    F -->|是| H[等待新任务]`,
    `flowchart TD
    A[Promise A+ 规范] --> B[术语定义]
    A --> C[状态要求]
    A --> D[Then 方法]
    A --> E[Promise 解决过程]
    A --> F[术语解释]`,
    `graph TD
    subgraph "原对象"
        A["原对象{name: '张三', age: 20}"]
    end
    subgraph "浅拷贝"
        B["拷贝对象{name: '张三', age: 20}"]
    end
    subgraph "深拷贝"
        C["拷贝对象{name: '张三', age: 20}"]
    end
    A -->|浅拷贝| B
    A -->|深拷贝| C
    style A fill:#f9f,stroke:#333,stroke-width:2px
    style B fill:#9f9,stroke:#333,stroke-width:2px
    style C fill:#99f,stroke:#333,stroke-width:2px`
];

