import React, { useState, useEffect } from 'react';
// import { User } from '@supabase/supabase-js';
import {
  Calendar,
  TrendingUp,
  Target,
  Clock,
  Activity,
  Award,
  Flame,
  Zap,
  Dumbbell
} from 'lucide-react';

// interface DashboardProps {
//   user: User;
// }

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [stats, setStats] = useState({
    totalWorkouts: 15,
    thisWeek: 3,
    streak: 5,
    totalTime: 1250, // minutes
    avgDuration: 83,
    bestStreak: 12,
    currentWeight: 75,
    targetWeight: 70
  });

  const recentWorkouts = [
    { name: 'Push Day', date: '2025-01-19', duration: 85, exercises: 6 },
    { name: 'Pull Day', date: '2025-01-17', duration: 78, exercises: 5 },
    { name: 'Leg Day', date: '2025-01-15', duration: 95, exercises: 7 },
  ];

  const achievements = [
    { name: 'First Workout', icon: Award, color: 'text-yellow-500', unlocked: true },
    { name: 'Week Warrior', icon: Flame, color: 'text-orange-500', unlocked: true },
    { name: 'Consistency King', icon: Target, color: 'text-green-500', unlocked: false },
    { name: 'Iron Will', icon: Zap, color: 'text-purple-500', unlocked: false },
  ];

  // return (
  //   <div className="max-w-7xl mx-auto px-4 py-8">
  //     <div className="mb-8">
  //       <h1 className="text-3xl font-bold text-gray-900 mb-2">
  //         Welcome back, {user?.firstName || 'Fitness Enthusiast'}!
  //         {/* Welcome back, { 'Fitness Enthusiast'}! */}
  //       </h1>
  //       <p className="text-gray-600">Here's your fitness progress at a glance</p>
  //     </div>

  //     {/* Quick Stats Grid */}
  //     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
  //       <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
  //         <div className="flex items-center">
  //           <div className="bg-blue-100 rounded-lg p-3">
  //             <Activity className="w-6 h-6 text-blue-600" />
  //           </div>
  //           <div className="ml-4">
  //             <p className="text-sm font-medium text-gray-600">Total Workouts</p>
  //             <p className="text-2xl font-bold text-gray-900">{stats.totalWorkouts}</p>
  //           </div>
  //         </div>
  //       </div>

  //       <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
  //         <div className="flex items-center">
  //           <div className="bg-green-100 rounded-lg p-3">
  //             <Calendar className="w-6 h-6 text-green-600" />
  //           </div>
  //           <div className="ml-4">
  //             <p className="text-sm font-medium text-gray-600">This Week</p>
  //             <p className="text-2xl font-bold text-gray-900">{stats.thisWeek}</p>
  //           </div>
  //         </div>
  //       </div>

  //       <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
  //         <div className="flex items-center">
  //           <div className="bg-orange-100 rounded-lg p-3">
  //             <Flame className="w-6 h-6 text-orange-600" />
  //           </div>
  //           <div className="ml-4">
  //             <p className="text-sm font-medium text-gray-600">Current Streak</p>
  //             <p className="text-2xl font-bold text-gray-900">{stats.streak} days</p>
  //           </div>
  //         </div>
  //       </div>

  //       <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
  //         <div className="flex items-center">
  //           <div className="bg-purple-100 rounded-lg p-3">
  //             <Clock className="w-6 h-6 text-purple-600" />
  //           </div>
  //           <div className="ml-4">
  //             <p className="text-sm font-medium text-gray-600">Total Time</p>
  //             <p className="text-2xl font-bold text-gray-900">{Math.floor(stats.totalTime / 60)}h {stats.totalTime % 60}m</p>
  //           </div>
  //         </div>
  //       </div>
  //     </div>

  //     <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
  //       {/* Recent Workouts */}
  //       <div className="lg:col-span-2">
  //         <div className="bg-white rounded-xl shadow-sm border border-gray-100">
  //           <div className="px-6 py-4 border-b border-gray-100">
  //             <h2 className="text-lg font-semibold text-gray-900">Recent Workouts</h2>
  //           </div>
  //           <div className="p-6">
  //             <div className="space-y-4">
  //               {recentWorkouts.map((workout, index) => (
  //                 <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
  //                   <div className="flex items-center">
  //                     <div className="bg-blue-100 rounded-lg p-2 mr-3">
  //                       <Dumbbell className="w-5 h-5 text-blue-600" />
  //                     </div>
  //                     <div>
  //                       <h3 className="font-medium text-gray-900">{workout.name}</h3>
  //                       <p className="text-sm text-gray-600">{workout.date}</p>
  //                     </div>
  //                   </div>
  //                   <div className="text-right">
  //                     <p className="text-sm font-medium text-gray-900">{workout.duration} min</p>
  //                     <p className="text-xs text-gray-500">{workout.exercises} exercises</p>
  //                   </div>
  //                 </div>
  //               ))}
  //             </div>
  //             <button className="w-full mt-4 text-center text-blue-600 hover:text-blue-700 font-medium py-2 px-4 rounded-lg border border-blue-200 hover:bg-blue-50 transition-colors duration-200">
  //               View All Workouts
  //             </button>
  //           </div>
  //         </div>
  //       </div>

  //       {/* Achievements & Goals */}
  //       <div className="space-y-6">
  //         {/* Goals */}
  //         <div className="bg-white rounded-xl shadow-sm border border-gray-100">
  //           <div className="px-6 py-4 border-b border-gray-100">
  //             <h2 className="text-lg font-semibold text-gray-900">Goals</h2>
  //           </div>
  //           <div className="p-6 space-y-4">
  //             <div>
  //               <div className="flex justify-between items-center mb-2">
  //                 <span className="text-sm font-medium text-gray-700">Weight Goal</span>
  //                 <span className="text-sm text-gray-500">{stats.currentWeight}kg → {stats.targetWeight}kg</span>
  //               </div>
  //               <div className="w-full bg-gray-200 rounded-full h-2">
  //                 <div className="bg-blue-600 h-2 rounded-full" style={{ width: '60%' }}></div>
  //               </div>
  //             </div>
  //             <div>
  //               <div className="flex justify-between items-center mb-2">
  //                 <span className="text-sm font-medium text-gray-700">Weekly Workouts</span>
  //                 <span className="text-sm text-gray-500">{stats.thisWeek}/4</span>
  //               </div>
  //               <div className="w-full bg-gray-200 rounded-full h-2">
  //                 <div className="bg-green-600 h-2 rounded-full" style={{ width: '75%' }}></div>
  //               </div>
  //             </div>
  //           </div>
  //         </div>

  //         {/* Achievements */}
  //         <div className="bg-white rounded-xl shadow-sm border border-gray-100">
  //           <div className="px-6 py-4 border-b border-gray-100">
  //             <h2 className="text-lg font-semibold text-gray-900">Achievements</h2>
  //           </div>
  //           <div className="p-6">
  //             <div className="grid grid-cols-2 gap-4">
  //               {achievements.map((achievement, index) => {
  //                 const Icon = achievement.icon;
  //                 return (
  //                   <div
  //                     key={index}
  //                     className={`text-center p-4 rounded-lg border-2 ${
  //                       achievement.unlocked
  //                         ? 'border-yellow-200 bg-yellow-50'
  //                         : 'border-gray-200 bg-gray-50'
  //                     }`}
  //                   >
  //                     <Icon className={`w-8 h-8 mx-auto mb-2 ${achievement.unlocked ? achievement.color : 'text-gray-400'}`} />
  //                     <p className={`text-sm font-medium ${achievement.unlocked ? 'text-gray-900' : 'text-gray-500'}`}>
  //                       {achievement.name}
  //                     </p>
  //                   </div>
  //                 );
  //               })}
  //             </div>
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   </div>
  // );

  return (
    <div className="bg-background-dark text-neutral-100" >
      <div className="max-w-7xl mx-auto px-4 py-8 ">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">
            Welcome back, {user?.firstName || 'Fitness Enthusiast'}!
          </h1>
          <p className="text-neutral-300">Here's your fitness progress at a glance</p>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-background-light rounded-xl shadow p-6 border border-neutral-300 hover:shadow-[0_0_20px_theme('colors.primary')] transition-shadow duration-200">
            <div className="flex items-center ">
              <div className="bg-primary/20 rounded-lg p-3">
                <Activity className="w-6 h-6 text-primary" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-neutral-600">Total Workouts</p>
                <p className="text-2xl font-bold text-neutral-800">{stats.totalWorkouts}</p>
              </div>
            </div>
          </div>

          <div className="bg-background-light rounded-xl shadow p-6 border border-neutral-300 hover:shadow-[0_0_20px_theme('colors.primary')] transition-shadow duration-200">
            <div className="flex items-center">
              <div className="bg-primary/20 rounded-lg p-3">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-neutral-600">This Week</p>
                <p className="text-2xl font-bold text-neutral-800">{stats.thisWeek}</p>
              </div>
            </div>
          </div>

          <div className="bg-background-light rounded-xl shadow p-6 border border-neutral-300 hover:shadow-[0_0_20px_theme('colors.primary')] transition-shadow duration-200">
            <div className="flex items-center">
              <div className="bg-primary/20 rounded-lg p-3">
                <Flame className="w-6 h-6 text-primary" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-neutral-600">Current Streak</p>
                <p className="text-2xl font-bold text-neutral-800">{stats.streak} days</p>
              </div>
            </div>
          </div>

          <div className="bg-background-light rounded-xl shadow p-6 border border-neutral-300 hover:shadow-[0_0_20px_theme('colors.primary')] transition-shadow duration-200">
            <div className="flex items-center">
              <div className="bg-primary/20 rounded-lg p-3">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-neutral-600">Total Time</p>
                <p className="text-2xl font-bold text-neutral-800">
                  {Math.floor(stats.totalTime / 60)}h {stats.totalTime % 60}m
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Replace other sections (Recent Workouts, Goals, Achievements) with the same pattern:
        - bg-background-light instead of bg-white
        - border-neutral-300 instead of border-gray-100
        - text-primary / text-neutral-600 / text-neutral-800 instead of gray/blue */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Workouts */}
          <div className="lg:col-span-2">
            <div className="bg-background-light rounded-xl shadow-sm border border-neutral-300">
              {/* Header */}
              <div className="px-6 py-4 border-b border-neutral-300">
                <h2 className="text-lg font-semibold text-neutral-800">Recent Workouts</h2>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="space-y-4">
                  {recentWorkouts.map((workout, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-neutral-100 rounded-lg 
                       border border-neutral-200 hover:border-primary 
                       hover:bg-primary/5 transition-all duration-200"
                    >
                      <div className="flex items-center">
                        <div className="bg-primary/20 rounded-lg p-2 mr-3">
                          <Dumbbell className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-medium text-neutral-800">{workout.name}</h3>
                          <p className="text-sm text-neutral-600">{workout.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-neutral-800">{workout.duration} min</p>
                        <p className="text-xs text-neutral-600">{workout.exercises} exercises</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Button */}
                <button
                  className="w-full mt-4 text-center bg-primary font-medium py-2 px-4 
                   rounded-lg border border-primary/30 
                   hover:bg-primary/70
                   transition-colors duration-200"
                >
                  View All Workouts
                </button>
              </div>
            </div>
          </div>

          {/* Achievements & Goals */}
          <div className="space-y-6">
            {/* Goals */}
            <div className="bg-background-light rounded-xl shadow-sm border border-neutral-300">
              <div className="px-6 py-4 border-b border-neutral-300">
                <h2 className="text-lg font-semibold text-gray-900">Goals</h2>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Weight Goal</span>
                    <span className="text-sm text-gray-500">{stats.currentWeight}kg → {stats.targetWeight}kg</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Weekly Workouts</span>
                    <span className="text-sm text-gray-500">{stats.thisWeek}/4</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-background-light rounded-xl shadow-sm border border-neutral-300">
              <div className="px-6 py-4 border-b border-neutral-300">
                <h2 className="text-lg font-semibold text-gray-900">Achievements</h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4">
                  {achievements.map((achievement, index) => {
                    const Icon = achievement.icon;
                    return (
                      <div
                        key={index}
                        className={`text-center p-4 rounded-lg border-2 ${achievement.unlocked
                          ? 'border-yellow-200 bg-yellow-50'
                          : 'border-gray-200 bg-gray-50'
                          }`}
                      >
                        <Icon className={`w-8 h-8 mx-auto mb-2 ${achievement.unlocked ? achievement.color : 'text-gray-400'}`} />
                        <p className={`text-sm font-medium ${achievement.unlocked ? 'text-gray-900' : 'text-gray-500'}`}>
                          {achievement.name}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );

};

export default Dashboard;