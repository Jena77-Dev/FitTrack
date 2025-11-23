import React, { useState } from 'react';
import { Search, Filter, Heart, BookOpen, Target, Zap } from 'lucide-react';
import SquatsImg from "../assets/squats.jpg"

const ExerciseDatabase = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMuscleGroup, setSelectedMuscleGroup] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');

  const muscleGroups = [
    'all', 'chest', 'back', 'shoulders', 'arms', 'legs', 'core', 'cardio'
  ];

  const exercises = [
    {
      id: 1,
      name: 'Push-ups',
      muscleGroup: 'chest',
      difficulty: 'beginner',
      equipment: 'bodyweight',
      description: 'Classic upper body exercise targeting chest, shoulders, and triceps',
      instructions: [
        'Start in plank position with hands shoulder-width apart',
        'Lower body until chest nearly touches ground',
        'Push back up to starting position',
        'Keep core engaged throughout'
      ],
      image: 'https://images.pexels.com/photos/4162449/pexels-photo-4162449.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      name: 'Squats',
      muscleGroup: 'legs',
      difficulty: 'beginner',
      equipment: 'bodyweight',
      description: 'Fundamental lower body exercise for building leg and glute strength',
      instructions: [
        'Stand with feet shoulder-width apart',
        'Lower body by bending knees and hips',
        'Keep chest up and knees in line with toes',
        'Return to starting position'
      ],
      // image: 'https://images.pexels.com/photos/4162452/pexels-photo-4162452.jpeg?auto=compress&cs=tinysrgb&w=400'
      image: SquatsImg
    },
    {
      id: 3,
      name: 'Pull-ups',
      muscleGroup: 'back',
      difficulty: 'intermediate',
      equipment: 'pull-up bar',
      description: 'Excellent upper body exercise for back, biceps, and core strength',
      instructions: [
        'Hang from pull-up bar with palms facing away',
        'Pull body up until chin is over the bar',
        'Lower with control to starting position',
        'Keep core tight throughout'
      ],
      image: 'https://images.pexels.com/photos/4162451/pexels-photo-4162451.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 4,
      name: 'Plank',
      muscleGroup: 'core',
      difficulty: 'beginner',
      equipment: 'bodyweight',
      description: 'Isometric core exercise for building stability and strength',
      instructions: [
        'Start in forearm plank position',
        'Keep body in straight line from head to heels',
        'Engage core and breathe normally',
        'Hold for specified time'
      ],
      image: 'https://images.pexels.com/photos/4162450/pexels-photo-4162450.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 5,
      name: 'Deadlift',
      muscleGroup: 'back',
      difficulty: 'advanced',
      equipment: 'barbell',
      description: 'Compound movement for building overall strength and muscle mass',
      instructions: [
        'Stand with feet hip-width apart, bar over mid-foot',
        'Grip bar with hands outside legs',
        'Keep chest up, drive through heels to lift',
        'Stand tall, then lower with control'
      ],
      image: 'https://images.pexels.com/photos/4162448/pexels-photo-4162448.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 6,
      name: 'Shoulder Press',
      muscleGroup: 'shoulders',
      difficulty: 'intermediate',
      equipment: 'dumbbells',
      description: 'Vertical pushing movement for shoulder and tricep development',
      instructions: [
        'Hold dumbbells at shoulder height',
        'Press weights overhead until arms are straight',
        'Lower with control to starting position',
        'Keep core engaged throughout'
      ],
      image: 'https://images.pexels.com/photos/4162447/pexels-photo-4162447.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const filteredExercises = exercises.filter(exercise => {
    const matchesSearch = exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exercise.muscleGroup.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMuscleGroup = selectedMuscleGroup === 'all' || exercise.muscleGroup === selectedMuscleGroup;
    const matchesDifficulty = selectedDifficulty === 'all' || exercise.difficulty === selectedDifficulty;

    return matchesSearch && matchesMuscleGroup && matchesDifficulty;
  });

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getDifficultyIcon = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return Target;
      case 'intermediate': return BookOpen;
      case 'advanced': return Zap;
      default: return Target;
    }
  };

  return (
    <div className='bg-background-dark '>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-100 mb-2">Exercise Database</h1>
          <p className="text-neutral-300">Discover and learn proper form for hundreds of exercises</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-background-light rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search exercises..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <select
              value={selectedMuscleGroup}
              onChange={(e) => setSelectedMuscleGroup(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {muscleGroups.map(group => (
                <option key={group} value={group}>
                  {group === 'all' ? 'All Muscle Groups' : group.charAt(0).toUpperCase() + group.slice(1)}
                </option>
              ))}
            </select>

            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Difficulties</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
        </div>

        {/* Exercise Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExercises.map(exercise => {
            const DifficultyIcon = getDifficultyIcon(exercise.difficulty);
            return (
              <div key={exercise.id} className="bg-background-light rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-200">
                <div className="relative">
                  <img
                    src={exercise.image}
                    alt={exercise.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <button className="p-2 bg-background-light rounded-full shadow-sm hover:bg-red-50 transition-colors duration-200">
                      <Heart className="w-5 h-5 text-gray-400 hover:text-red-500" />
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{exercise.name}</h3>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(exercise.difficulty)}`}>
                      <DifficultyIcon className="w-3 h-3 mr-1" />
                      {exercise.difficulty}
                    </span>
                  </div>

                  <div className="flex items-center text-sm text-gray-600 mb-3">
                    <span className="capitalize">{exercise.muscleGroup}</span>
                    <span className="mx-2">•</span>
                    <span className="capitalize">{exercise.equipment}</span>
                  </div>

                  <p className="text-sm text-gray-700 mb-4">{exercise.description}</p>

                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-gray-900">Instructions:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {exercise.instructions.slice(0, 2).map((instruction, index) => (
                        <li key={index} className="flex">
                          <span className="mr-2 text-blue-600">•</span>
                          {instruction}
                        </li>
                      ))}
                    </ul>
                    {exercise.instructions.length > 2 && (
                      <button className="text-primary hover:text-primary text-sm font-medium">
                        View full instructions
                      </button>
                    )}
                  </div>

                  <div className="mt-4 flex space-x-2">
                    <button className="flex-1 bg-primary hover:bg-primary/50 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors duration-200">
                      Add to Workout
                    </button>
                    <button className="px-4 py-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg bg-gray-100 transition-colors duration-200">
                      <BookOpen className="w-4 h-4 text-primary " />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredExercises.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No exercises found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExerciseDatabase;