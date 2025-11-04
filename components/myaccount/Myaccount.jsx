import React, {
  useState,
  useCallback,
  useRef,
  useEffect,
  createRef,
} from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import Animated, {
  useAnimatedStyle,
  withTiming,
  interpolateColor,
} from 'react-native-reanimated';
import {
  IconHeadphones,
  IconQuestionMark,
  IconFileText,
  IconUser,
  IconFileDescription,
  IconShieldLock,
  IconLogin,
  IconBuildingBank,
  IconUsersGroup,
  IconDeviceAnalytics,
  IconTransactionRupee,
} from '@tabler/icons-react-native';
import AboutUs from './Aboutus';
import ContactUs from './Contactus';
import FAQs from './Faq';
import AllPlans from './Allplans';
import TermsOfUse from './Terms';
import PrivacyPolicy from './Privacypolicy';
import Bankaccountdetails from './Bankaccountdetails';
import Affiliate from './Affiliate';
import Devicedetails from './Devicedetails';
import Paymenthistory from './Paymenthistory';
import { useUserdetails } from '../zustand/useUserdetails';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BackHandler } from 'react-native';

const accountMenu = [
  { id: 1, label: "Contact Us", icon: "headset", component: "contact" },
  { id: 2, label: "FAQ's", icon: "comment-question-outline", component: "faqs" },
  { id: 3, label: "All Plans", icon: "file-document-outline", component: "plans" },
  { id: 4, label: "About Us", icon: "account-outline", component: "about" },
  { id: 5, label: "Terms of use", icon: "file-document-edit-outline", component: "terms" },
  { id: 6, label: "Privacy Policy", icon: "shield-lock-outline", component: "privacy" },
  { id: 7, label: "Affiliate Program", icon: "IconUsersGroup", component: "affiliate" },
  { id: 8, label: "Bank Accounts", icon: "bank-outline", component: "mybankaccounts" },
  { id: 9, label: "Device Details", icon: "IconDeviceAnalytics", component: "Devicedetails" },
  { id: 10, label: "Payment History", icon: "paymenthistory", component: "paymenthistory" },
  { id: 11, label: "LogOut", icon: "login", component: "logout" },
];

const CircleButton = React.forwardRef(
  ({ item, onPress, isFocused, onFocus, onBlur, hasTVPreferredFocus }, ref) => {
    const animatedStyle = useAnimatedStyle(() => {
      const animationConfig = { duration: 200 };
      const backgroundColor = interpolateColor(
        isFocused ? 1 : 0,
        [0, 1],
        ['#D9D0C4', '#7a1717'],
      );
      return {
        transform: [
          { scale: withTiming(isFocused ? 1.08 : 1, animationConfig) },
        ],
        backgroundColor: withTiming(backgroundColor, animationConfig),
      };
    });

    const renderIcon = color => {
      switch (item.icon) {
        case 'headset':
          return <IconHeadphones size={30} color={color} />;
        case 'comment-question-outline':
          return <IconQuestionMark size={30} color={color} />;
        case 'file-document-outline':
          return <IconFileText size={30} color={color} />;
        case 'account-outline':
          return <IconUser size={30} color={color} />;
        case 'file-document-edit-outline':
          return <IconFileDescription size={30} color={color} />;
        case 'shield-lock-outline':
          return <IconShieldLock size={30} color={color} />;
        case 'IconDeviceAnalytics':
          return <IconDeviceAnalytics size={30} color={color} />;
        case 'IconUsersGroup':
          return <IconUsersGroup size={30} color={color} />;
        case 'login':
          return <IconLogin size={30} color={color} />;
        case 'bank-outline':
          return <IconBuildingBank size={30} color={color} />;
        case 'paymenthistory':
          return <IconTransactionRupee size={30} color={color} />;
        default:
          return null;
      }
    };

    const iconColor = isFocused ? '#fff' : '#000';
    const textColor = isFocused ? '#fff' : '#000';

    return (
      <Pressable
        ref={ref}
        hasTVPreferredFocus={hasTVPreferredFocus}
        onFocus={onFocus}
        onBlur={onBlur}
        onPress={() => onPress(item)}
        style={styles.circleButtonContainer}
      >
        <Animated.View style={[styles.circleButton, animatedStyle]}>
          {renderIcon(iconColor)}
          <Text style={[styles.circleText, { color: textColor }]}>
            {item.label}
          </Text>
        </Animated.View>
      </Pressable>
    );
  },
);


const Myaccount = () => {
  const { resetAuthdetails } = useUserdetails();
  const [isLogoutLoading, setIsLogoutLoading] = useState(false);
  const navigation = useNavigation();
  const [currentScreen, setCurrentScreen] = useState('main');
  const [resetKey, setResetKey] = useState(0);
  const [focusedItem, setFocusedItem] = useState(null);

  const itemRefs = useRef(accountMenu.map(() => createRef()));
  const focusTimerRef = useRef(null);
  const gridRef = useRef(null);

  // Grid configuration
  const GRID_COLS = 3;
  const totalItems = accountMenu.length;

  // Navigation functions
  const navigateFocus = direction => {
    if (focusedItem === null) return;

    const currentIndex = accountMenu.findIndex(item => item.id === focusedItem);
    let newIndex = currentIndex;

    switch (direction) {
      case 'up':
        newIndex = Math.max(0, currentIndex - GRID_COLS);
        break;
      case 'down':
        newIndex = Math.min(totalItems - 1, currentIndex + GRID_COLS);
        break;
      case 'left':
        newIndex = Math.max(0, currentIndex - 1);
        break;
      case 'right':
        newIndex = Math.min(totalItems - 1, currentIndex + 1);
        break;
    }

    if (newIndex !== currentIndex && itemRefs.current[newIndex]?.current) {
      itemRefs.current[newIndex].current.focus();
    }
  };

  // Handle key events for TV remote
  const handleKeyPress = event => {
    const { eventKey, eventType } = event;

    if (eventType === 'up') {
      navigateFocus('up');
    } else if (eventType === 'down') {
      navigateFocus('down');
    } else if (eventType === 'left') {
      navigateFocus('left');
    } else if (eventType === 'right') {
      navigateFocus('right');
    } else if (eventType === 'select') {
      // Handle select press on focused item
      const focusedIndex = accountMenu.findIndex(
        item => item.id === focusedItem,
      );
      if (focusedIndex !== -1) {
        handleMenuClick(accountMenu[focusedIndex]);
      }
    }
  };

  useEffect(() => {
    const onBackPress = () => {
      if (currentScreen !== 'main') {
        handleBack(); // go back to MyAccount main screen
        return true;  // prevent default exit behavior
      }
      return false;   // allow default behavior (exit app)
    };

    const backHandler = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () => backHandler.remove();
  }, [currentScreen]);

  useFocusEffect(
    useCallback(() => {
      setCurrentScreen('main');
      setResetKey(prevKey => prevKey + 1);

      // Set focus to first item when screen gains focus
      const focusTimer = setTimeout(() => {
        if (itemRefs.current[0]?.current) {
          itemRefs.current[0].current.focus();
        }
      }, 200);

      return () => {
        if (focusTimerRef.current) clearTimeout(focusTimerRef.current);
        focusTimerRef.current = focusTimer;
      };
    }, []),
  );

  const handleLogOut = useCallback(async () => {
    setIsLogoutLoading(true);
    try {
      await Promise.all([
        AsyncStorage.removeItem('user_info'),
        AsyncStorage.removeItem('access_token'),
      ]);

      resetAuthdetails();
    } catch (error) {
      console.error('Error removing data from AsyncStorage:', error);
    } finally {
      setIsLogoutLoading(false);
    }
  }, [resetAuthdetails, navigation]);

  const handleMenuClick = item => {
    if (item.component === 'logout') {
      handleLogOut();
    } else {
      setCurrentScreen(item.component);
    }
  };

  const handleBack = () => {
    setCurrentScreen('main');
    // Refocus on the first item when returning to main screen
    setTimeout(() => {
      if (itemRefs.current[0]?.current) {
        itemRefs.current[0].current.focus();
      }
    }, 100);
  };

  // Render the appropriate screen based on currentScreen state
  const renderScreen = () => {
    switch (currentScreen) {
      case 'about':
        return <AboutUs onBack={handleBack} />;
      case 'contact':
        return <ContactUs onBack={handleBack} />;
      case 'faqs':
        return <FAQs onBack={handleBack} />;
      case 'plans':
        return <AllPlans onBack={handleBack} />;
      case 'terms':
        return <TermsOfUse onBack={handleBack} />;
      case 'privacy':
        return <PrivacyPolicy onBack={handleBack} />;
      case 'affiliate':
        return <Affiliate onBack={handleBack} />;
      case 'Devicedetails':
        return <Devicedetails onBack={handleBack} />;
      case 'login':
        return renderMainScreen();
      case 'mybankaccounts':
        return <Bankaccountdetails onBack={handleBack} />;
      case 'paymenthistory':
        return <Paymenthistory onBack={handleBack} />;
      default:
        return renderMainScreen();
    }
  };

  const renderMainScreen = () => (
    <View style={styles.container} key={resetKey} onKeyPress={handleKeyPress}>
      <ScrollView contentContainerStyle={styles.scrollContent} ref={gridRef}>
        <Text style={styles.heading}>My Account</Text>
        <View style={styles.gridContainer}>
          {accountMenu.map((item, index) => (
            <CircleButton
              ref={itemRefs.current[index]}
              key={item.id}
              item={item}
              onPress={handleMenuClick}
              isFocused={focusedItem === item.id}
              onFocus={() => setFocusedItem(item.id)}
              onBlur={() => { }}
              hasTVPreferredFocus={index === 0}
            />
          ))}
        </View>
        <Text style={styles.footer}>
          Visit <Text style={styles.link}>https://uat.bookmytheatre.com</Text>{' '}
          for more information
        </Text>
      </ScrollView>
    </View>
  );

  return renderScreen();
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    flexGrow: 1,
  },
  heading: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 25,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    gap: 35,
  },
  circleButtonContainer: {
    marginBottom: 30,
  },
  circleButton: {
    width: 110,
    height: 110,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
  circleText: {
    fontWeight: '600',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 6,
  },
  footer: {
    color: '#fff',
    textAlign: 'right',
    alignSelf: 'flex-end',
    marginTop: 30,
    fontSize: 13,
  },
  link: {
    color: '#d94b4b',
  },
});

export default Myaccount;