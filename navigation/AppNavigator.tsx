// navigation/AppNavigator.tsx
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createStackNavigator } from '@react-navigation/stack';
import { AppDispatch, RootState } from '../store/store';
import { clearUser, fetchUserProfile } from '../store/userSlice';
import { getToken, removeToken } from '../services/storage';

// Import all screens
import SplashScreen from '../pages/SplashScreen';
import WalkthroughScreen from '../pages/WalkthroughScreen';
import AuthScreen from '../pages/AuthScreen';
import SignInScreen from '../pages/SignInScreen';
import SignUpScreen from '../pages/SignUpScreen';
import ForgotPasswordScreen from '../pages/ForgotPasswordScreen';
import OtpVerificationScreen from '../pages/OtpVerificationScreen';
import ResetPasswordScreen from '../pages/ResetPasswordScreen';
import OverviewDetailsScreen from '../pages/OverviewDetailsScreen';
import OnboardingFlow from '../pages/OnboardingFlow';
import HomePage from '../pages/HomePage';
import SearchPage from '../pages/SearchPage';
import ProfilePage from '../pages/ProfilePage';
import GeneralPolicyScreen from '../pages/generalPolicy';
import PolicyDetailPage from '../components/PolicyDetailPage';
import NotificationPage from '../pages/NotificationPage';
import MyCourse from '../pages/MyCourse';
import CourseDetailsPage from '../pages/CourseDetailsPage';
import VideoDetailsPage from '../pages/VideoDetailsPage';
import CourseVideoPage from '../pages/CourseVideoPage';
import YoutubeTypePlayer from '../pages/YoutubeTypePlayer';
import CategorySubjectsPage from '../pages/CategorySubjectsPage';
import SubjectTeachersPage from '../pages/SubjectTeachersPage';
import TutorDetailPage from '../pages/TutorDetailPage';
import MyScheduled from '../pages/MyScheduled';
import OpenLibrary from '../components/OpenLibrary';
import MainTabNavigator from './MainTabNavigator';

const Stack = createStackNavigator();

// Auth Stack - Completely separate from main app
const AuthStack = ({ onAuthSuccess }: { onAuthSuccess: () => void }) => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash">
        {(props: any) => (
          <SplashScreen
            {...props}
            onComplete={() => props.navigation.navigate('Walkthrough')}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="Walkthrough">
        {(props: any) => (
          <WalkthroughScreen
            {...props}
            onComplete={() => props.navigation.navigate('Auth')}
            onSkip={() => props.navigation.navigate('Auth')}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="Auth">
        {(props: any) => (
          <AuthScreen
            {...props}
            onSignIn={() => props.navigation.navigate('SignIn')}
            onSignUp={() => props.navigation.navigate('SignUp')}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="SignIn">
        {(props: any) => (
          <SignInScreen
            {...props}
            onBack={() => props.navigation.goBack()}
            onSignIn={() => {
              // After successful login, re-check auth status
              onAuthSuccess();
            }}
            onForgotPassword={() => props.navigation.navigate('ForgotPassword')}
            onSignUp={() => props.navigation.navigate('SignUp')}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="SignUp">
        {(props: any) => (
          <SignUpScreen
            {...props}
            onBack={() => props.navigation.goBack()}
            onSignUp={() => {
              // After successful signup, re-check auth status
              onAuthSuccess();
            }}
            onSignIn={() => props.navigation.navigate('SignIn')}
            onNavigateToOnboarding={() => props.navigation.navigate('Onboarding')}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="ForgotPassword">
        {(props: any) => (
          <ForgotPasswordScreen
            {...props}
            onBack={() => props.navigation.goBack()}
            onOtpVerification={(email: string) => 
              props.navigation.navigate('OtpVerification', { email })
            }
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="OtpVerification">
        {(props: any) => {
          const email = props.route?.params?.email ?? '';
          return (
            <OtpVerificationScreen 
              {...props} 
              email={email}
              onBack={() => props.navigation.goBack()}
              onVerifySuccess={() => 
                props.navigation.navigate('ResetPassword', { email })
              }
            />
          );
        }}
      </Stack.Screen>
      <Stack.Screen name="ResetPassword">
        {(props: any) => (
          <ResetPasswordScreen
            {...props}
            email={props.route?.params?.email || ''}
            onBack={() => props.navigation.goBack()}
            onResetSuccess={() => props.navigation.navigate('SignIn')}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="OverviewDetails">
        {(props: any) => (
          <OverviewDetailsScreen
            {...props}
            onBack={() => props.navigation.goBack()}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="Onboarding">
        {(props: any) => (
          <OnboardingFlow
            {...props}
            navigation={props.navigation}
            onBack={() => props.navigation.goBack()}
            onComplete={() => onAuthSuccess()}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
};

// Main App Stack - Flat structure, no nesting
const MainAppStack = ({ onLogout }: { onLogout: () => void }) => {
  return (
    <Stack.Navigator 
      screenOptions={{ 
        headerShown: false,
        animation: 'fade', // Simpler animation for better performance
      }}
    >
      {/* Main Tab Navigator as first screen */}
      <Stack.Screen name="MainTabs">
        {(props) => <MainTabNavigator {...props} onLogout={onLogout} />}
      </Stack.Screen>
      
      {/* All other screens at the same level */}
      <Stack.Screen name="GeneralPolicy">
        {(props: any) => (
          <GeneralPolicyScreen
            {...props}
            onBack={() => props.navigation.goBack()}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="PolicyDetail">
        {(props: any) => (
          <PolicyDetailPage
            {...props}
            title={props.route?.params?.title || 'Policy'}
            content={props.route?.params?.content || 'Policy content'}
            onBack={() => props.navigation.goBack()}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="Notifications">
        {(props: any) => (
          <NotificationPage
            {...props}
            onBack={() => props.navigation.goBack()}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="MyCourse">
        {(props: any) => (
          <MyCourse
            {...props}
            onBack={() => props.navigation.goBack()}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="CourseDetails">
        {(props: any) => (
          <CourseDetailsPage
            {...props}
            onBack={() => props.navigation.goBack()}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="VideoDetailsPage">
        {(props: any) => (
          <VideoDetailsPage
            {...props}
            onBack={() => props.navigation.goBack()}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="CourseVideoPage">
        {(props: any) => (
          <CourseVideoPage
            {...props}
            onBack={() => props.navigation.goBack()}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="YoutubeTypePlayer">
        {(props: any) => (
          <YoutubeTypePlayer
            {...props}
            onBack={() => props.navigation.goBack()}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="CategorySubjects">
        {(props: any) => (
          <CategorySubjectsPage
            {...props}
            categoryMainImage={props.route?.params?.categoryMainImage || ''}
            tutors={props.route?.params?.tutors || []}
            onBack={() => props.navigation.goBack()}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="SubjectTeachersPage">
        {(props: any) => (
          <SubjectTeachersPage
            {...props}
            subjectTitle={props.route?.params?.subjectTitle || 'Subject'}
            teachers={props.route?.params?.teachers || []}
            onBack={() => props.navigation.goBack()}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="TutorDetailPage">
        {(props: any) => (
          <TutorDetailPage
            {...props}
            tutor={props.route?.params?.tutor}
            onBack={() => props.navigation.goBack()}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="MyScheduled">
        {(props: any) => (
          <MyScheduled
            {...props}
            onBack={() => props.navigation.goBack()}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="OpenLibrary">
        {(props: any) => (
          <OpenLibrary
            {...props}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
};

// Main App Navigator
const AppNavigator = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = await getToken();
      setIsAuthenticated(!!token);
      if (token) {
        dispatch(fetchUserProfile());
      }
    } catch (error) {
      setIsAuthenticated(false);
    }
  };

  const handleLogout = async () => {
    await removeToken();
    setIsAuthenticated(false);
    dispatch(clearUser());
  };

  // Show nothing while checking auth status
  if (isAuthenticated === null) {
    return null;
  }

  return (
    <>
      {!isAuthenticated ? (
        <AuthStack onAuthSuccess={checkAuthStatus} />
      ) : (
        <MainAppStack onLogout={handleLogout} />
      )}
    </>
  );
};

export default AppNavigator;