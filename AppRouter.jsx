import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LandingPage from './pages/landingpage/LandingPage';
import LoginPage from './pages/LoginPage';
import CategoriesPage from './pages/CategoriesPage';
import MyaccountwrapperPage from './pages/myaccount/MyaccountwrapperPage';

import Searchmoviepage from './pages/Searchmoviepage';
import SingleMoviePage from './pages/SingleMoviePage';
import Browsepage from './pages/browsepage/Browsepage';
import MyMoviesPage from './pages/MyMoviesPage';
import { useUserdetails } from './components/zustand/useUserdetails';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Loadingeffect from './components/shared/Loadingeffect'
import Movieplayer from './pages/Movieplayer'

const Stack = createNativeStackNavigator();

const getData = async () => {
  try {
    const user_info = await AsyncStorage.getItem('user_info');
    const access_token = await AsyncStorage.getItem('access_token');
    const data = {
      user_info: user_info,
      access_token: access_token,
    };
    return data;
  } catch (e) {
    console.log(e);
    return {
      user_info: null,
      access_token: null,
    };
  }
};

function AuthStack() {
  return (
    <Stack.Navigator
      initialRouteName="Landing"
      screenOptions={{
        headerShown: false
      }}
    >
      <Stack.Screen name="Landing" component={LandingPage} />
      <Stack.Screen name="Login" component={LoginPage} />
      <Stack.Screen name="Singlemovie" component={SingleMoviePage} />
      <Stack.Screen name="Movieplayer" component={Movieplayer} />
    </Stack.Navigator>
  );
}

function AuthenticatedStack() {
  return (
    <Stack.Navigator
      initialRouteName="Browse"
      screenOptions={{
        headerShown: false
      }}
    >
      <Stack.Screen name="Browse" component={Browsepage} />
      <Stack.Screen name="Categories" component={CategoriesPage} />
      <Stack.Screen name="Myaccount" component={MyaccountwrapperPage} />
      <Stack.Screen name="searchmovie" component={Searchmoviepage} />
      <Stack.Screen name="Singlemovie" component={SingleMoviePage} />
      <Stack.Screen name="Mymovies" component={MyMoviesPage} />
      <Stack.Screen name="Movieplayer" component={Movieplayer} />
    </Stack.Navigator>
  );
}

const AppRouter = () => {

  const { userInfo, updateAuthDetails } = useUserdetails();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuthStatus = async () => {
      setIsLoading(true);

      if (userInfo === null) {
        try {
          const data = await getData();
          console.log(data.user_info, 'data---user_info in router');

          if (data.user_info !== null && data.access_token !== null) {
            const userData = JSON.parse(data.user_info);
            updateAuthDetails(userData, data.access_token);
            setIsAuthenticated(true);
          } else {
            setIsAuthenticated(false);
          }
        } catch (error) {
          console.log(error);
          setIsAuthenticated(false);
        }
      } else {
        // User info exists in state, user is authenticated
        setIsAuthenticated(true);
      }
      setIsLoading(false);
    };

    checkAuthStatus();
  }, [userInfo, updateAuthDetails]);

  // Show loading screen while checking authentication
  if (isLoading) {
    return <Loadingeffect />;
  }

  return isAuthenticated ? <AuthenticatedStack /> : <AuthStack />;
};

export default AppRouter;
