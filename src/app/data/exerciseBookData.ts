import { ExerciseCategory } from './types';
import { fundamentalsCategory } from './exercises/fundamentals';
import { frameworksCategory } from './exercises/frameworks';
import { engineeringCategory } from './exercises/engineering';
import { algorithmsCategory } from './exercises/algorithms';
import { projectsCategory } from './exercises/projects';

export const exerciseBookData: ExerciseCategory[] = [
  fundamentalsCategory,
  frameworksCategory,
  engineeringCategory,
  algorithmsCategory,
  projectsCategory,
];

// 导出练习册统计信息
export const getExerciseBookStats = () => {
  const totalExercises = exerciseBookData.reduce(
    (sum, category) => sum + category.exercises.length,
    0
  );

  const difficultyStats = exerciseBookData
    .flatMap(category => category.exercises)
    .reduce(
      (stats, exercise) => {
        stats[exercise.difficulty] = (stats[exercise.difficulty] || 0) + 1;
        return stats;
      },
      {} as Record<string, number>
    );

  const typeStats = exerciseBookData
    .flatMap(category => category.exercises)
    .reduce(
      (stats, exercise) => {
        stats[exercise.type] = (stats[exercise.type] || 0) + 1;
        return stats;
      },
      {} as Record<string, number>
    );

  const totalTimeEstimate = exerciseBookData
    .flatMap(category => category.exercises)
    .reduce((sum, exercise) => sum + (exercise.timeEstimate || 0), 0);

  return {
    totalCategories: exerciseBookData.length,
    totalExercises,
    difficultyStats,
    typeStats,
    totalTimeEstimate,
    averageTimePerExercise: Math.round(totalTimeEstimate / totalExercises),
  };
};

// 根据难度筛选练习
export const getExercisesByDifficulty = (difficulty: 'beginner' | 'intermediate' | 'advanced') => {
  return exerciseBookData
    .flatMap(category =>
      category.exercises
        .filter(exercise => exercise.difficulty === difficulty)
        .map(exercise => ({ ...exercise, categoryTitle: category.title }))
    );
};

// 根据类型筛选练习
export const getExercisesByType = (type: string) => {
  return exerciseBookData
    .flatMap(category =>
      category.exercises
        .filter(exercise => exercise.type === type)
        .map(exercise => ({ ...exercise, categoryTitle: category.title }))
    );
};

// 根据标签搜索练习
export const searchExercisesByTag = (tag: string) => {
  return exerciseBookData
    .flatMap(category =>
      category.exercises
        .filter(exercise =>
          exercise.tags.some(exerciseTag =>
            exerciseTag.toLowerCase().includes(tag.toLowerCase())
          )
        )
        .map(exercise => ({ ...exercise, categoryTitle: category.title }))
    );
};

// 获取推荐的学习路径
export const getLearningPath = (level: 'beginner' | 'intermediate' | 'advanced') => {
  const pathMap = {
    beginner: [
      'HTML/CSS基础',
      'JavaScript基础',
      'ES6+新特性',
      'React基础',
      'Vue.js',
      '数组与字符串算法',
    ],
    intermediate: [
      'React进阶',
      'TypeScript',
      '状态管理',
      '链表与树算法',
      '构建工具',
      '组件设计',
    ],
    advanced: [
      '性能优化',
      '架构设计',
      '工程实践',
      '动态规划',
      '前端算法应用',
      '微前端',
    ],
  };

  const subcategories = pathMap[level];

  return exerciseBookData
    .flatMap(category =>
      category.exercises
        .filter(exercise =>
          subcategories.includes(exercise.subcategory || '') ||
          exercise.difficulty === level
        )
        .map(exercise => ({ ...exercise, categoryTitle: category.title }))
    )
    .sort((a, b) => (a.timeEstimate || 0) - (b.timeEstimate || 0));
};