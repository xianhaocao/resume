export interface QuestionAnswer {
  id: number;
  question: string;
  answer: string;
}

export interface Category {
  key: string;
  title: string;
  icon: string;
  questions: QuestionAnswer[];
}

// 练习册相关类型定义
export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';
export type ExerciseType = 'multiple-choice' | 'coding' | 'algorithm' | 'project' | 'scenario';

export interface ExerciseOption {
  id: string;
  text: string;
  isCorrect: boolean;
  explanation?: string;
}

export interface Exercise {
  id: string;
  title: string;
  description: string;
  type: ExerciseType;
  difficulty: DifficultyLevel;
  category: string;
  subcategory?: string;
  timeEstimate?: number; // 估计完成时间（分钟）
  tags: string[];
  detailedDescription?: string;

  // 选择题相关
  options?: ExerciseOption[];

  // 编程题相关
  starterCode?: string;
  solution?: string;
  testCases?: TestCase[];

  // 算法题相关
  constraints?: string[];
  examples?: Example[];

  // 通用
  hints?: string[];
  explanation?: string;
  keyPoints?: string[];
  followUpQuestions?: string[];
  relatedTopics?: string[];
}

export interface TestCase {
  input: unknown;
  expectedOutput: unknown;
  description?: string;
}

export interface Example {
  input: string;
  output: string;
  explanation?: string;
}

export interface ExerciseCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  exercises: Exercise[];
  subcategories?: string[];
}