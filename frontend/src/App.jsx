import { useState, useEffect } from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { createBrowserRouter, RouterProvider, Outlet, ScrollRestoration, } from "react-router-dom";
import { Navigate } from 'react-router-dom';
import AuthForm from "./components/AuthForm";
import EmailVerification from "./pages/EmailVerification";
import Dashboard from "./components/Dashboard";
import HeroSection from "./pages/HeroSection";
import { Toaster } from "react-hot-toast";
import { AuthProvider, useAuth } from "./context/authContext";
import Navigation from "./components/Navigation";
import ExerciseDatabase from "./components/ExerciseDatabase";
import Profile from "./components/Profile";
import ProgressTracker from "./components/ProgressTracker";
import WorkoutPlanner from "./components/WorkoutPlanner";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";


const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <Navigation />
      <main className="pt-16">
        {children}
      </main>
    </>
  );
};

const AuthLayout = () => {
  const { isAuthenticated, checkAuth } = useAuth();

  useEffect(() => {
    checkAuth();
  }, [isAuthenticated]);

  return (
    <>
      <ScrollRestoration />
      <Outlet />
    </>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <AuthLayout />,
    children: [
      {
        path: "/",
        element: <Navigate to="/dashboard" replace />,
        // element: <Home />
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "/verify-email/:token",
        element: <EmailVerification />,
      },
      {
        path: "/dashboard",
        element: <ProtectedRoute><Dashboard /></ProtectedRoute>,
      },
      {
        path: "/profile",
        element: <ProtectedRoute><Profile /></ProtectedRoute>,
      },
      {
        path: "/workouts",
        element: <ProtectedRoute><WorkoutPlanner /></ProtectedRoute>,
      },
      {
        path: "/exercises",
        element: <ProtectedRoute><ExerciseDatabase /></ProtectedRoute>,
      },
      {
        path: "/progress",
        element: <ProtectedRoute><ProgressTracker /></ProtectedRoute>,
      }
    ],
  },
]);

function App() {
  return (
    <AuthProvider>

      <RouterProvider router={router} />
      <Toaster />
    </AuthProvider>
  );
}

export default App;