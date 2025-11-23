import React, { useState } from 'react';
// import { User } from '@supabase/supabase-js';
// import { supabase } from '../App';
import {
  User as UserIcon,
  Mail,
  Calendar,
  Target,
  Activity,
  Settings,
  Camera,
  Save,
  Edit
} from 'lucide-react';
import StaticField from './customComponents/StaticField';
import InputField from './customComponents/InputField';
import EditableChips from './customComponents/EditableChips';
import SelectField from './customComponents/SelectField';

// interface ProfileProps {
//   user: User;
// }

// const Profile: React.FC<ProfileProps> = ({ user }) => {
const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    fullName: `${user?.firstName} ${user?.lastName}` || '',
    email: user.email || '',
    age: 25,
    height: 175,
    currentWeight: 75,
    targetWeight: 70,
    fitnessLevel: 'intermediate',
    goals: ['weight_loss', 'muscle_gain'],
    preferredWorkoutDays: ['monday', 'wednesday', 'friday']
  });

  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    try {
      // Update user metadata
      const { error } = await supabase.auth.updateUser({
        data: {
          full_name: profile.fullName,
          age: profile.age,
          height: profile.height,
          current_weight: profile.currentWeight,
          target_weight: profile.targetWeight,
          fitness_level: profile.fitnessLevel,
          goals: profile.goals,
          preferred_workout_days: profile.preferredWorkoutDays
        }
      });

      if (error) throw error;

      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateBMI = () => {
    const heightInMeters = profile.height / 100;
    return (profile.currentWeight / (heightInMeters * heightInMeters)).toFixed(1);
  };

  // const getBMICategory = (bmi: number) => {
  //   if (bmi < 18.5) return { category: 'Underweight', color: 'text-blue-600' };
  //   if (bmi < 25) return { category: 'Normal', color: 'text-green-600' };
  //   if (bmi < 30) return { category: 'Overweight', color: 'text-yellow-600' };
  //   return { category: 'Obese', color: 'text-red-600' };
  // };

  const getBMICategory = (bmi) => {
    if (bmi < 18.5) return { category: 'Underweight', color: 'text-blue-600' };
    if (bmi < 25) return { category: 'Normal', color: 'text-green-600' };
    if (bmi < 30) return { category: 'Overweight', color: 'text-yellow-600' };
    return { category: 'Obese', color: 'text-red-600' };
  };


  const bmi = parseFloat(calculateBMI());
  const bmiInfo = getBMICategory(bmi);

  const fitnessLevels = ['beginner', 'intermediate', 'advanced'];
  const fitnessGoals = [
    { id: 'weight_loss', label: 'Weight Loss' },
    { id: 'muscle_gain', label: 'Muscle Gain' },
    { id: 'endurance', label: 'Endurance' },
    { id: 'strength', label: 'Strength' },
    { id: 'flexibility', label: 'Flexibility' },
  ];

  const weekDays = [
    { id: 'monday', label: 'Monday' },
    { id: 'tuesday', label: 'Tuesday' },
    { id: 'wednesday', label: 'Wednesday' },
    { id: 'thursday', label: 'Thursday' },
    { id: 'friday', label: 'Friday' },
    { id: 'saturday', label: 'Saturday' },
    { id: 'sunday', label: 'Sunday' },
  ];

  return (
    <div className='bg-background-dark'>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-100 mb-2">Profile</h1>
          <p className="text-neutral-300">Manage your personal information and fitness preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Summary */}
          <div className="bg-background-light rounded-xl shadow-sm border border-neutral-200 p-6">
            {/* Profile Picture & Info */}
            <div className="text-center mb-6">
              <div className="relative inline-block">
                {/* Avatar Circle */}
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-primary/20 shadow-sm">
                  <UserIcon className="w-12 h-12 text-primary" />
                </div>
                {/* Upload Button */}
                <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-md border border-neutral-200 hover:bg-neutral-50 transition">
                  <Camera className="w-4 h-4 text-neutral-600" />
                </button>
              </div>
              <h2 className="text-xl font-semibold text-neutral-900">{profile.fullName}</h2>
              <p className="text-neutral-600">{profile.email}</p>
            </div>

            {/* BMI Card */}
            <div className="space-y-4">
              <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-200">
                <h3 className="font-medium text-neutral-900 mb-2">BMI Calculator</h3>
                <div className="text-center">
                  <div className="text-3xl font-bold text-neutral-900 mb-1">{calculateBMI()}</div>
                  <div className={`text-sm font-medium ${bmiInfo.color}`}>{bmiInfo.category}</div>
                </div>
              </div>

              {/* Weight Info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-neutral-50 rounded-lg border border-neutral-200">
                  <div className="text-lg font-semibold text-neutral-900">{profile.currentWeight} kg</div>
                  <div className="text-sm text-neutral-600">Current</div>
                </div>
                <div className="text-center p-3 bg-primary/10 rounded-lg border border-primary/20">
                  <div className="text-lg font-semibold text-primary">{profile.targetWeight} kg</div>
                  <div className="text-sm text-neutral-600">Target</div>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="lg:col-span-2">
            <div className="bg-background-light rounded-xl shadow-sm border border-neutral-200">
              {/* Header */}
              <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-neutral-900">Personal Information</h2>
                <button
                  onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
                  disabled={loading}
                  className={`inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg shadow-sm transition-colors duration-200 disabled:opacity-50 
          ${isEditing ? "bg-green-600 hover:bg-green-700" : "bg-primary hover:bg-primary/90"} text-white`}
                >
                  {loading ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  ) : isEditing ? (
                    <Save className="w-4 h-4 mr-2" />
                  ) : (
                    <Edit className="w-4 h-4 mr-2" />
                  )}
                  {loading ? "Saving..." : isEditing ? "Save Changes" : "Edit Profile"}
                </button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {/* Basic Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InputField
                    label="Full Name"
                    value={profile.fullName}
                    isEditing={isEditing}
                    icon={<UserIcon className="w-5 h-5 text-primary mr-2" />}
                    onChange={(val) => setProfile({ ...profile, fullName: val })}
                  />
                  <StaticField
                    label="Email"
                    value={profile.email}
                    icon={<Mail className="w-5 h-5 text-primary mr-2" />}
                  />
                  <InputField
                    label="Age"
                    type="number"
                    value={profile.age}
                    isEditing={isEditing}
                    icon={<Calendar className="w-5 h-5 text-primary mr-2" />}
                    onChange={(val) => setProfile({ ...profile, age: parseInt(val) })}
                    suffix="years"
                  />
                  <InputField
                    label="Height"
                    type="number"
                    value={profile.height}
                    isEditing={isEditing}
                    icon={<Activity className="w-5 h-5 text-primary mr-2" />}
                    onChange={(val) => setProfile({ ...profile, height: parseInt(val) })}
                    suffix="cm"
                  />
                </div>

                {/* Fitness Info */}
                <div>
                  <h3 className="text-lg font-medium text-neutral-900 mb-4">Fitness Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <InputField
                      label="Current Weight (kg)"
                      type="number"
                      value={profile.currentWeight}
                      isEditing={isEditing}
                      onChange={(val) =>
                        setProfile({ ...profile, currentWeight: parseInt(val) })
                      }
                    />
                    <InputField
                      label="Target Weight (kg)"
                      type="number"
                      value={profile.targetWeight}
                      isEditing={isEditing}
                      onChange={(val) =>
                        setProfile({ ...profile, targetWeight: parseInt(val) })
                      }
                    />
                    <SelectField
                      label="Fitness Level"
                      options={fitnessLevels}
                      value={profile.fitnessLevel}
                      isEditing={isEditing}
                      onChange={(val) => setProfile({ ...profile, fitnessLevel: val })}
                    />
                  </div>

                  {/* Goals */}
                  <EditableChips
                    label="Fitness Goals"
                    isEditing={isEditing}
                    selected={profile.goals}
                    options={fitnessGoals}
                    // options={fitnessGoals.map((g)=> g.label)}
                    onChange={(updated) => setProfile({ ...profile, goals: updated })}
                    activeColor="bg-primary/10 text-primary border border-primary/20"
                  />

                  {/* Workout Days */}
                  <EditableChips
                    label="Preferred Workout Days"
                    isEditing={isEditing}
                    selected={profile.preferredWorkoutDays}
                    options={weekDays}
                    onChange={(updated) =>
                      setProfile({ ...profile, preferredWorkoutDays: updated })
                    }
                    activeColor="bg-green-100 text-green-800 border border-green-200"
                  />
                </div>

                {/* Cancel Button */}
                {isEditing && (
                  <div className="flex justify-end space-x-4 pt-6 border-t border-neutral-200">
                    <button
                      onClick={() => setIsEditing(false)}
                      className="px-4 py-2 text-neutral-700 hover:text-neutral-900 border border-neutral-300 rounded-lg font-medium transition-colors duration-200"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;