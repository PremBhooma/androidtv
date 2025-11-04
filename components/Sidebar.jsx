import React, { useState, useEffect, createRef, useRef } from 'react';
import { View, Pressable, Image } from 'react-native';
import logo_white from '../public/logo_white.png';
import {
  IconCategory,
  IconHome,
  IconSearch,
  IconUser,
} from '@tabler/icons-react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Animated, {
  useAnimatedStyle,
  withTiming,
  interpolateColor,
} from 'react-native-reanimated';
import { useUserdetails } from './zustand/useUserdetails';

const SidebarItem = React.forwardRef(
  ({ name, isFocused, onFocus, onBlur, isSelected, navigate, hasTVPreferredFocus }, ref) => {
    const navigation = useNavigation();

    const isHighlighted = isFocused || isSelected;

    const animatedStyle = useAnimatedStyle(() => {
      const animationConfig = { duration: 200 };
      const backgroundColor = interpolateColor(
        isHighlighted ? 1 : 0,
        [0, 1],
        ['transparent', 'rgba(255, 255, 255, 0.2)'],
      );
      return {
        transform: [
          { scale: withTiming(isHighlighted ? 1.1 : 1, animationConfig) },
        ],
        backgroundColor: withTiming(backgroundColor, animationConfig),
      };
    });

    const renderIcon = color => {
      if (name === 'Search') return <IconSearch size={24} color={color} />;
      if (name === 'Home') return <IconHome size={24} color={color} />;
      if (name === 'Categories')
        return <IconCategory size={24} color={color} />;
      return <IconUser size={24} color={color} />;
    };

    const iconColor = isHighlighted ? '#c02628' : 'white';

    return (
      <Pressable
        hasTVPreferredFocus={hasTVPreferredFocus}
        ref={ref}
        onFocus={onFocus}
        onBlur={onBlur}
        onPress={() => {
          if (navigate === 'Myaccount') {
            navigation.reset({ index: 0, routes: [{ name: 'Myaccount' }] });
          } else {
            navigation.navigate(navigate);
          }
        }}
        className="w-full items-center p-1"
      >
        <Animated.View style={animatedStyle} className="p-4 rounded-lg">
          {renderIcon(iconColor)}
        </Animated.View>
      </Pressable>
    );
  },
);

const Sidebar = () => {
  const route = useRoute();
  const currentRouteName = route.name;
  const [focusedItem, setFocusedItem] = useState(null);
  const userInfo = useUserdetails(state => state.userInfo);
  const navItems = [
    {
      name: 'Search',
      navigate: 'searchmovie',
      routeNames: ['searchmovie'],
    },
    { name: 'Home', navigate: 'Browse', routeNames: ['Browse', 'Home'] },
    { name: 'Categories', navigate: 'Categories', routeNames: ['Categories'] },
    { name: 'Profile', navigate: 'Myaccount', routeNames: ['Myaccount'] },
  ];

  const itemRefs = React.useRef(navItems.map(() => createRef()));
  const focusTimerRef = useRef(null);

  useEffect(() => {
    if (focusTimerRef.current) clearTimeout(focusTimerRef.current);

    const selectedIndex = navItems.findIndex(item =>
      item.routeNames.includes(currentRouteName),
    );

    if (selectedIndex !== -1) {
      const focusTimer = setTimeout(() => {
        itemRefs.current[selectedIndex]?.current?.focus();
      }, 150); // A small delay ensures the UI is ready for focus
      focusTimerRef.current = focusTimer;
    }
  }, [currentRouteName]);

  return (
    <View className="w-24 bg-transparent overflow-hidden items-center">
      <Image
        source={logo_white}
        className="w-20 h-10 mx-auto mb-10 mt-3"
        resizeMode="contain"
      />

      {
        userInfo !== null &&
        <View className="items-center pb-8">
          {navItems.map((item, index) => {
            const isSelected = item.routeNames.includes(currentRouteName);

            return (
              <SidebarItem
                ref={itemRefs.current[index]}
                key={item.name}
                name={item.name}
                isFocused={focusedItem === item.name}
                onFocus={() => setFocusedItem(item.name)}
                onBlur={() => setFocusedItem(null)}
                isSelected={isSelected}
                navigate={item.navigate}
                hasTVPreferredFocus={isSelected}
              />
            );
          })}
        </View>
      }
    </View>
  );
};

export default Sidebar;
