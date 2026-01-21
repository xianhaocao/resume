'use client';

import React, { useState, useMemo } from 'react';
import {
  exerciseBookData,
  getExerciseBookStats
} from '../data/exerciseBookData';
import { Exercise, DifficultyLevel } from '../data/types';

export default function ExerciseBook() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyLevel | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSolution, setShowSolution] = useState(false);

  const stats = getExerciseBookStats();

  // 筛选练习
  const filteredExercises = useMemo(() => {
    let exercises = selectedCategory
      ? exerciseBookData.find(cat => cat.id === selectedCategory)?.exercises || []
      : exerciseBookData.flatMap(cat =>
          cat.exercises.map(ex => ({ ...ex, categoryTitle: cat.title }))
        );

    if (difficultyFilter !== 'all') {
      exercises = exercises.filter(ex => ex.difficulty === difficultyFilter);
    }

    if (searchQuery) {
      exercises = exercises.filter(ex =>
        ex.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ex.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ex.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    return exercises;
  }, [selectedCategory, difficultyFilter, searchQuery]);

  const getDifficultyColor = (difficulty: DifficultyLevel) => {
    const colors = {
      beginner: 'bg-green-100 text-green-800',
      intermediate: 'bg-yellow-100 text-yellow-800',
      advanced: 'bg-red-100 text-red-800',
    };
    return colors[difficulty];
  };

  const getTypeIcon = (type: string) => {
    const icons = {
      'multiple-choice': '📝',
      'coding': '💻',
      'algorithm': '🧮',
      'project': '🚀',
      'scenario': '🎭',
    };
    return icons[type as keyof typeof icons] || '📄';
  };

  if (selectedExercise) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-4xl mx-auto">
          {/* 返回按钮 */}
          <button
            onClick={() => {
              setSelectedExercise(null);
              setShowSolution(false);
            }}
            className="mb-6 flex items-center text-blue-600 hover:text-blue-800"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            返回练习列表
          </button>

          {/* 练习详情 */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {getTypeIcon(selectedExercise.type)} {selectedExercise.title}
                </h1>
                <p className="text-gray-600 text-lg">{selectedExercise.description}</p>
              </div>
              <div className="flex flex-col items-end space-y-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(selectedExercise.difficulty)}`}>
                  {selectedExercise.difficulty}
                </span>
                {selectedExercise.timeEstimate && (
                  <span className="text-sm text-gray-500">
                    ⏱️ {selectedExercise.timeEstimate} 分钟
                  </span>
                )}
              </div>
            </div>

            {/* 标签 */}
            <div className="flex flex-wrap gap-2 mb-6">
              {selectedExercise.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* 示例 */}
            {selectedExercise.examples && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">示例</h3>
                {selectedExercise.examples.map((example, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg mb-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <strong>输入:</strong>
                        <pre className="mt-1 text-sm">{example.input}</pre>
                      </div>
                      <div>
                        <strong>输出:</strong>
                        <pre className="mt-1 text-sm">{example.output}</pre>
                      </div>
                    </div>
                    {example.explanation && (
                      <p className="mt-2 text-sm text-gray-600">{example.explanation}</p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* 选择题选项 */}
            {selectedExercise.type === 'multiple-choice' && selectedExercise.options && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">选择正确答案</h3>
                <div className="space-y-3">
                  {selectedExercise.options.map((option) => (
                    <div
                      key={option.id}
                      className={`p-4 border rounded-lg cursor-pointer hover:bg-gray-50 ${
                        showSolution && option.isCorrect
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-300'
                      }`}
                    >
                      <div className="flex items-start">
                        <span className="font-medium mr-3">{option.id.toUpperCase()}.</span>
                        <div className="flex-1">
                          <p>{option.text}</p>
                          {showSolution && option.explanation && (
                            <p className="mt-2 text-sm text-gray-600">{option.explanation}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 代码区域 */}
            {(selectedExercise.type === 'coding' || selectedExercise.type === 'algorithm') && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">代码实现</h3>
                {selectedExercise.starterCode && (
                  <div className="mb-4">
                    <h4 className="font-medium mb-2">起始代码</h4>
                    <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                      <code>{selectedExercise.starterCode}</code>
                    </pre>
                  </div>
                )}
              </div>
            )}

            {/* 提示 */}
            {selectedExercise.hints && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">💡 提示</h3>
                <ul className="space-y-2">
                  {selectedExercise.hints.map((hint, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-blue-500 mr-2">•</span>
                      <span className="text-gray-700">{hint}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 操作按钮 */}
            <div className="flex justify-between items-center">
              <button
                onClick={() => setShowSolution(!showSolution)}
                className={`px-6 py-2 rounded-lg font-medium ${
                  showSolution
                    ? 'bg-gray-500 text-white hover:bg-gray-600'
                    : 'bg-blue-500 text-white hover:bg-blue-600'
                }`}
              >
                {showSolution ? '隐藏答案' : '查看答案'}
              </button>

              {selectedExercise.relatedTopics && (
                <div className="text-sm text-gray-500">
                  相关主题: {selectedExercise.relatedTopics.join(', ')}
                </div>
              )}
            </div>

            {/* 解答和说明 */}
            {showSolution && (
              <div className="mt-8 border-t pt-6">
                {selectedExercise.solution && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-3">📝 参考解答</h3>
                    <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                      <code>{selectedExercise.solution}</code>
                    </pre>
                  </div>
                )}

                {selectedExercise.explanation && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-3">🔍 详细解释</h3>
                    <p className="text-gray-700 leading-relaxed">{selectedExercise.explanation}</p>
                  </div>
                )}

                {selectedExercise.keyPoints && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-3">🎯 关键要点</h3>
                    <ul className="space-y-2">
                      {selectedExercise.keyPoints.map((point, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-green-500 mr-2">✓</span>
                          <span className="text-gray-700">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedExercise.followUpQuestions && (
                  <div>
                    <h3 className="text-lg font-semibold mb-3">🤔 延伸思考</h3>
                    <ul className="space-y-2">
                      {selectedExercise.followUpQuestions.map((question, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-orange-500 mr-2">?</span>
                          <span className="text-gray-700">{question}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 头部 */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            📚 前端练习册
          </h1>
          <p className="text-gray-600 text-lg mb-6">
            全面的前端开发练习与实战案例，提升你的编程技能
          </p>

          {/* 统计信息 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{stats.totalCategories}</div>
              <div className="text-blue-800 text-sm">分类</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{stats.totalExercises}</div>
              <div className="text-green-800 text-sm">练习题</div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">{stats.totalTimeEstimate}</div>
              <div className="text-yellow-800 text-sm">总时长(分钟)</div>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">{stats.averageTimePerExercise}</div>
              <div className="text-purple-800 text-sm">平均时长(分钟)</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* 筛选器 */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="搜索练习题..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value as DifficultyLevel | 'all')}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">所有难度</option>
              <option value="beginner">初级</option>
              <option value="intermediate">中级</option>
              <option value="advanced">高级</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* 侧边栏 - 分类列表 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold mb-4">分类</h2>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                    selectedCategory === null
                      ? 'bg-blue-100 text-blue-700'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  全部练习
                </button>
                {exerciseBookData.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center">
                      <span className="mr-2">{category.icon}</span>
                      <div>
                        <div className="font-medium">{category.title}</div>
                        <div className="text-sm text-gray-500">
                          {category.exercises.length} 道题
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 主内容 - 练习列表 */}
          <div className="lg:col-span-3">
            <div className="grid gap-6">
              {filteredExercises.map((exercise) => (
                <div
                  key={exercise.id}
                  className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => setSelectedExercise(exercise)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {getTypeIcon(exercise.type)} {exercise.title}
                      </h3>
                      <p className="text-gray-600 mb-3">{exercise.description}</p>

                      <div className="flex flex-wrap gap-2 mb-3">
                        {exercise.tags.slice(0, 3).map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded"
                          >
                            {tag}
                          </span>
                        ))}
                        {exercise.tags.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded">
                            +{exercise.tags.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col items-end space-y-2 ml-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(exercise.difficulty)}`}>
                        {exercise.difficulty}
                      </span>
                      {exercise.timeEstimate && (
                        <span className="text-sm text-gray-500">
                          ⏱️ {exercise.timeEstimate} 分钟
                        </span>
                      )}
                    </div>
                  </div>

                  {exercise.subcategory && (
                    <div className="text-sm text-gray-500">
                      📂 {exercise.subcategory}
                    </div>
                  )}
                </div>
              ))}

              {filteredExercises.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-gray-400 text-lg mb-2">😔 没有找到匹配的练习</div>
                  <p className="text-gray-500">尝试调整搜索条件或选择其他分类</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}