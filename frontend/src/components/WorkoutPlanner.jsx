import React, { useState } from 'react';
// import { User } from '@supabase/supabase-js';
import {
  Plus,
  Play,
  Edit,
  Trash2,
  Clock,
  Target,
  Calendar,
  Save,
  Dumbbell
} from 'lucide-react';

// interface WorkoutPlannerProps {
//   user: User;
// }

const WorkoutPlanner = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [isCreating, setIsCreating] = useState(false);
  const [workoutName, setWorkoutName] = useState('');
  // const [selectedExercises, setSelectedExercises] = useState<any[]>([]);
  const [selectedExercises, setSelectedExercises] = useState([]);

  const workoutTemplates = [
    {
      id: 1,
      name: 'Push Day',
      exercises: ['Bench Press', 'Shoulder Press', 'Tricep Dips', 'Push-ups'],
      duration: 60,
      difficulty: 'Intermediate'
    },
    {
      id: 2,
      name: 'Pull Day',
      exercises: ['Pull-ups', 'Barbell Rows', 'Bicep Curls', 'Face Pulls'],
      duration: 55,
      difficulty: 'Intermediate'
    },
    {
      id: 3,
      name: 'Leg Day',
      exercises: ['Squats', 'Deadlifts', 'Lunges', 'Calf Raises'],
      duration: 70,
      difficulty: 'Advanced'
    },
    {
      id: 4,
      name: 'Full Body HIIT',
      exercises: ['Burpees', 'Mountain Climbers', 'Jump Squats', 'Plank'],
      duration: 30,
      difficulty: 'Beginner'
    }
  ];

  const recentWorkouts = [
    { name: 'Push Day', date: '2025-01-19', completed: true },
    { name: 'Pull Day', date: '2025-01-17', completed: true },
    { name: 'Leg Day', date: '2025-01-15', completed: true },
  ];

  const handleCreateWorkout = () => {
    setIsCreating(true);
    setWorkoutName('');
    setSelectedExercises([]);
  };

  const handleSaveWorkout = () => {
    // Implementation for saving workout
    console.log('Saving workout:', workoutName, selectedExercises);
    setIsCreating(false);
  };

  return (
    <div className='bg-background-dark text-neutral-100'>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-neutral-100 mb-2">Workout Planner</h1>
            <p className="text-neutral-100">Create and manage your workout routines</p>
          </div>
          <button
            onClick={handleCreateWorkout}
            className="mt-4 md:mt-0 inline-flex items-center px-4 py-2 bg-primary hover:bg-primary/40
             text-white rounded-lg font-medium transition-colors duration-200"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Workout
          </button>
        </div>

        {isCreating && (
          <div className="bg-background-light rounded-xl shadow-sm border border-neutral-300 p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Create New Workout</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Workout Name
                </label>
                <input
                  type="text"
                  value={workoutName}
                  onChange={(e) => setWorkoutName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter workout name"
                />
              </div>
              <div className="flex space-x-4">
                <button
                  onClick={handleSaveWorkout}
                  className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors duration-200"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Workout
                </button>
                <button
                  onClick={() => setIsCreating(false)}
                  className="px-4 py-2 text-gray-700 hover:text-gray-900 border border-neutral-300 rounded-lg font-medium transition-colors duration-200"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Workout Templates */}
          <div className="lg:col-span-2">
            <div className="bg-background-light rounded-xl shadow-sm border border-neutral-300">
              <div className="px-6 py-4 border-b border-neutral-300">
                <h2 className="text-lg font-semibold text-gray-900">Workout Templates</h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {workoutTemplates.map((template) => (
                    <div key={template.id} className="border border-neutral-300 rounded-lg p-4 hover:shadow-[0_0_20px_theme('colors.primary')] 
               transition-shadow duration-200">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-gray-900">{template.name}</h3>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${template.difficulty === 'Beginner'
                          ? 'bg-green-100 text-green-800'
                          : template.difficulty === 'Intermediate'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                          }`}>
                          {template.difficulty}
                        </span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600 mb-3">
                        <Clock className="w-4 h-4 mr-1" />
                        {template.duration} min
                        <Target className="w-4 h-4 ml-4 mr-1" />
                        {template.exercises.length} exercises
                      </div>
                      <div className="mb-4">
                        <p className="text-sm text-gray-600 mb-2">Exercises:</p>
                        <div className="flex flex-wrap gap-1">
                          {template.exercises.slice(0, 3).map((exercise, index) => (
                            <span key={index} className="px-2 py-1 bg-gray-100 text-xs text-gray-700 rounded">
                              {exercise}
                            </span>
                          ))}
                          {template.exercises.length > 3 && (
                            <span className="px-2 py-1 bg-gray-100 text-xs text-gray-700 rounded">
                              +{template.exercises.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button className="flex-1 inline-flex items-center justify-center px-3 py-2 bg-primary hover:bg-primary/40 text-white text-sm rounded-lg font-medium transition-colors duration-200">
                          <Play className="w-4 h-4 mr-2" />
                          Start
                        </button>
                        <button className="px-3 py-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg transition-colors duration-200">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="px-3 py-2 text-red-600 hover:text-red-800 border border-red-300 rounded-lg transition-colors duration-200">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Recent Workouts & Quick Actions */}
          <div className="space-y-6">
            {/* Recent Workouts */}
            <div className="bg-background-light rounded-xl shadow-sm border border-neutral-300">
              <div className="px-6 py-4 border-b border-neutral-300">
                <h2 className="text-lg font-semibold text-neutral-800">Recent Workouts</h2>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  {recentWorkouts.map((workout, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-neutral-100 
                       rounded-lg border border-neutral-200 
                       hover:shadow-[0_0_12px_theme('colors.primary')] 
                       hover:border-primary transition-all duration-200"
                    >
                      <div className="flex items-center">
                        <div className="bg-primary/10 rounded-full p-2 mr-3">
                          <Dumbbell className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-neutral-800">{workout.name}</p>
                          <p className="text-sm text-neutral-600">{workout.date}</p>
                        </div>
                      </div>
                      <div className="bg-primary/10 rounded-full p-2 hover:bg-primary/20 transition-colors duration-200 cursor-pointer">
                        <Play className="w-4 h-4 text-primary" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>


            <div className="bg-background-light rounded-xl shadow-sm border border-neutral-300">
              <div className="px-6 py-4 border-b border-neutral-300">
                <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
              </div>
              <div className="p-6 space-y-3">
                <button className="w-full flex items-center justify-center px-4 py-3 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg font-medium transition-colors duration-200">
                  <Calendar className="w-5 h-5 mr-2 text-primary" />
                  Schedule Workout
                </button>
                <button className="w-full flex items-center justify-center px-4 py-3 bg-green-50 hover:bg-green-100 text-green-700 rounded-lg font-medium transition-colors duration-200">
                  <Target className="w-5 h-5 mr-2" />
                  Quick Workout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkoutPlanner;