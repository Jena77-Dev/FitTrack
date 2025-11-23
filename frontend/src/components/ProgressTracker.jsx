import React, { useState } from 'react';
// import { User } from '@supabase/supabase-js';
import {
  TrendingUp,
  Calendar,
  Target,
  Award,
  BarChart3,
  LineChart,
  Activity,
  Clock
} from 'lucide-react';

// interface ProgressTrackerProps {
//   user: User;
// }

const ProgressTracker = ({ user }) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('month');
  const [selectedMetric, setSelectedMetric] = useState('workouts');

  const progressData = {
    workouts: {
      current: 15,
      previous: 12,
      change: 25,
      chartData: [8, 12, 15, 18, 22, 25, 15]
    },
    weight: {
      current: 75,
      previous: 77,
      change: -2.6,
      chartData: [77, 76.5, 76, 75.8, 75.5, 75.2, 75]
    },
    strength: {
      current: 85,
      previous: 80,
      change: 6.25,
      chartData: [80, 81, 82, 83, 84, 85, 85]
    }
  };

  const achievements = [
    { name: 'First Workout', date: '2025-01-01', icon: Target },
    { name: 'Week Warrior', date: '2025-01-07', icon: Calendar },
    { name: 'Consistency King', date: '2025-01-14', icon: Award },
  ];

  const weeklyStats = [
    { day: 'Mon', workouts: 1, duration: 45 },
    { day: 'Tue', workouts: 0, duration: 0 },
    { day: 'Wed', workouts: 1, duration: 60 },
    { day: 'Thu', workouts: 0, duration: 0 },
    { day: 'Fri', workouts: 1, duration: 50 },
    { day: 'Sat', workouts: 1, duration: 70 },
    { day: 'Sun', workouts: 0, duration: 0 },
  ];

  const bodyMetrics = [
    { name: 'Weight', value: '75 kg', change: -2, target: '70 kg' },
    { name: 'Body Fat', value: '15%', change: -1.2, target: '12%' },
    { name: 'Muscle Mass', value: '45 kg', change: 1.5, target: '48 kg' },
    { name: 'BMI', value: '22.1', change: -0.5, target: '21.0' },
  ];

  const getChangeColor = (change) => {
    if (change > 0) return 'text-green-600';
    if (change < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  const getChangeIcon = (change) => {
    if (change > 0) return '↗';
    if (change < 0) return '↘';
    return '→';
  };

  return (
    <div className='bg-background-dark'>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-100 mb-2">Progress Tracker</h1>
          <p className="text-neutral-300">Monitor your fitness journey and celebrate achievements</p>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Total Workouts */}
          <div className="bg-background-light rounded-xl border border-neutral-200 p-6 
          hover:shadow-[0_0_20px_theme('colors.primary')] transition-shadow duration-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-neutral-800">Total Workouts</h3>
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <div className="flex items-baseline">
              <span className="text-3xl font-bold text-neutral-900">15</span>
              <span className={`ml-2 text-sm font-medium ${getChangeColor(25)}`}>
                {getChangeIcon(25)} 25%
              </span>
            </div>
            <p className="text-sm text-neutral-600 mt-1">vs last month</p>
          </div>

          {/* Current Weight */}
          <div className="bg-background-light rounded-xl border border-neutral-200 p-6 shadow-sm hover:shadow-[0_0_20px_theme('colors.primary')] transition-shadow duration-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-neutral-800">Current Weight</h3>
              <Target className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex items-baseline">
              <span className="text-3xl font-bold text-neutral-900">75 kg</span>
              <span className={`ml-2 text-sm font-medium ${getChangeColor(-2.6)}`}>
                {getChangeIcon(-2.6)} 2.6%
              </span>
            </div>
            <p className="text-sm text-neutral-600 mt-1">Goal: 70 kg</p>
          </div>

          {/* Strength Index */}
          <div className="bg-background-light rounded-xl border border-neutral-200 p-6 shadow-sm hover:shadow-[0_0_20px_theme('colors.primary')] transition-shadow duration-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-neutral-800">Strength Index</h3>
              <Activity className="w-6 h-6 text-orange-600" />
            </div>
            <div className="flex items-baseline">
              <span className="text-3xl font-bold text-neutral-900">85</span>
              <span className={`ml-2 text-sm font-medium ${getChangeColor(6.25)}`}>
                {getChangeIcon(6.25)} 6.3%
              </span>
            </div>
            <p className="text-sm text-neutral-600 mt-1">vs last month</p>
          </div>
        </div>


        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Progress Chart */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="px-6 py-4 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">Progress Overview</h2>
                  <div className="flex space-x-2">
                    <select
                      value={selectedMetric}
                      onChange={(e) => setSelectedMetric(e.target.value)}
                      className="text-sm border border-gray-300 rounded px-2 py-1"
                    >
                      <option value="workouts">Workouts</option>
                      <option value="weight">Weight</option>
                      <option value="strength">Strength</option>
                    </select>
                    <select
                      value={selectedTimeframe}
                      onChange={(e) => setSelectedTimeframe(e.target.value)}
                      className="text-sm border border-gray-300 rounded px-2 py-1"
                    >
                      <option value="week">This Week</option>
                      <option value="month">This Month</option>
                      <option value="year">This Year</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="p-6">
                {/* Simple chart representation */}
                <div className="h-64 flex items-end justify-between space-x-2">
                  {progressData[selectedMetric].chartData.map((value, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center">
                      <div
                        className="w-full bg-primary rounded-t"
                        style={{
                          height: `${(value / Math.max(...progressData[selectedMetric].chartData)) * 200
                            }px`
                        }}
                      ></div>
                      <span className="text-xs text-gray-600 mt-2">
                        {selectedTimeframe === 'week'
                          ? ['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]
                          : index + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Weekly Activity */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 mt-6">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="text-lg font-semibold text-gray-900">Weekly Activity</h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-7 gap-2">
                  {weeklyStats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="text-sm font-medium text-gray-700 mb-2">{stat.day}</div>
                      <div className={`h-16 rounded-lg flex items-center justify-center text-sm font-medium ${stat.workouts > 0
                        ? 'bg-primary text-neutral-800'
                        : 'bg-gray-100 text-gray-400'
                        }`}>
                        {stat.workouts > 0 ? `${stat.workouts}` : '-'}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {stat.duration > 0 ? `${stat.duration}min` : ''}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Body Metrics & Achievements */}
          <div className="space-y-6">
            {/* Body Metrics */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="text-lg font-semibold text-gray-900">Body Metrics</h2>
              </div>
              <div className="p-6 space-y-4">
                {bodyMetrics.map((metric, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{metric.name}</p>
                      <p className="text-sm text-gray-600">Target: {metric.target}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">{metric.value}</p>
                      <p className={`text-sm ${getChangeColor(metric.change)}`}>
                        {getChangeIcon(metric.change)} {Math.abs(metric.change)}%
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Achievements */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="text-lg font-semibold text-gray-900">Recent Achievements</h2>
              </div>
              <div className="p-6 space-y-4">
                {achievements.map((achievement, index) => {
                  const Icon = achievement.icon;
                  return (
                    <div key={index} className="flex items-center p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="bg-yellow-100 rounded-lg p-2 mr-3">
                        <Icon className="w-5 h-5 text-yellow-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{achievement.name}</p>
                        <p className="text-sm text-gray-600">{achievement.date}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;