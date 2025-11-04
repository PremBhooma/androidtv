import React, { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import Sidebar from '../../components/Sidebar';
import Myaccount from '../../components/myaccount/Myaccount';

const MyaccountwrapperPage = () => {
  // Add a key to force re-mounting of the Myaccount component
  const [navigationKey, setNavigationKey] = useState(0);

  // This effect runs when the screen comes into focus.
  useFocusEffect(
    useCallback(() => {
      // Incrementing the key will cause the Myaccount component to re-mount.
      setNavigationKey(prevKey => prevKey + 1);
    }, [])
  );

  return (
    <LinearGradient colors={['#000000', '#5B0203']} style={{ flex: 1, flexDirection: 'row' }}>
      {/* Sidebar is now always visible on this page and its sub-pages */}
      <Sidebar />

      {/* The key prop ensures the component resets when navigating back to this screen */}
      <Myaccount key={navigationKey} />
    </LinearGradient>
  );
};

export default MyaccountwrapperPage;