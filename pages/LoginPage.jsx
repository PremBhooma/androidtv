import React, { useState, useCallback, useEffect, useRef } from 'react';
import { View, Text, Pressable, TextInput, ImageBackground, TouchableOpacity, Modal } from 'react-native';
import background_login from '../public/background_login.png';
import login_qr from '../public/login_qr.png';
import { Image } from 'react-native-tvos';
import login_logo from '../public/login_logo.png'
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Authapi from '../components/api/Authapi';
import { useUserdetails } from '../components/zustand/useUserdetails';
// hee

// --- Helper Component: Book My Theatre Header ---
const BookMyTheatreHeader = () => (
  <View className="absolute top-4 right-8 z-10">
    <Image
      source={login_logo}
      style={{ resizeMode: 'contain', width: 150, height: 80 }}
    />
  </View>
);

// --- Login Screen Component (Manual Focus) ---
const LoginPage = ({ navigation }) => {
  const { updateAuthDetails } = useUserdetails(); // Assuming a context for auth details
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [focusedElement, setFocusedElement] = useState(null); // Tracks the currently focused element
  const [isOtpModalVisible, setIsOtpModalVisible] = useState(false);
  const [isForgotPasswordModalVisible, setIsForgotPasswordModalVisible] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [verifycode, setVerifycode] = useState('');
  const [qrCodeUrl, setQrCodeUrl] = useState(null);
  const isAuthenticatedRef = useRef(false); // Track if user is authenticated to stop polling
  const [isSessionTimeoutModalVisible, setIsSessionTimeoutModalVisible] = useState(false);
  const [countdown, setCountdown] = useState(10);
  const sessionTimeoutRef = useRef(null);
  const countdownIntervalRef = useRef(null);

  const handleInputChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errorMessage) {
      setErrorMessage(null);
    }
  };

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  console.log("formData pas", formData.password)
  const validateForm = useCallback(() => {
    if (!formData.email || !formData.password) {
      setErrorMessage({ message: 'Email and password are required.' });
      return false;
    }
    if (!emailPattern.test(formData.email)) {
      setErrorMessage({ message: 'Please enter a valid email address.' });
      return false;
    }
    return true;
  }, [formData.email, formData.password, emailPattern]);

  const fetchQRCode = async () => {
    try {
      const qrCodeResponse = await Authapi.get('/generateqrcode');
      const qrCodeUrl = qrCodeResponse.data.qrCode;
      const verifyQRCode = qrCodeResponse.data.verifycode;
      setQrCodeUrl(qrCodeUrl);
      setVerifycode(verifyQRCode);

      // Reset session timeout - 10 minutes (600000ms)
      if (sessionTimeoutRef.current) {
        clearTimeout(sessionTimeoutRef.current);
      }
      sessionTimeoutRef.current = setTimeout(() => {
        setIsSessionTimeoutModalVisible(true);
        setCountdown(10);
        startCountdown();
      // }, 12000); // 10 minutes
      }, 600000); // 10 minutes
    } catch (error) {
      console.error(error);
    }
  };

  const startCountdown = () => {
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
    }

    countdownIntervalRef.current = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(countdownIntervalRef.current);
          handleRefreshQRCode();
          return 10;
        }
        return prev - 1;
      });
    }, 1000); // Update every second
  };

  const handleRefreshQRCode = () => {
    setIsSessionTimeoutModalVisible(false);
    setCountdown(10);
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
    }
    fetchQRCode(); // Generate new QR code and verify code
  };

  const handleCheckVerifyCode = async () => {
    // Stop polling if already authenticated
    if (isAuthenticatedRef.current) return;
    

    try {
      const response = await Authapi.post('verifyqrcode', { verifycode });
      const responseData = response.data;
      console.log("response data", responseData)
      if (responseData.status === 'success') {
        isAuthenticatedRef.current = true; // Stop further polling
        await Promise.all([
          AsyncStorage.setItem('access_token', responseData.access_token),
          AsyncStorage.setItem('user_info', JSON.stringify(responseData.user_details)),
        ]);
        updateAuthDetails(responseData.user_details, responseData.access_token);
        // Navigation happens automatically when AppRouter detects authentication change
      } else if (responseData.status !== 'pending') {
        // Only show error if it's not pending status
        setErrorMessage({ message: responseData.message });
      }
    } catch (error) {
      console.error('QR verification error:', error);
      // Don't show error message for polling failures to avoid UI clutter
    }
  };


  const handleLogin = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);

    // Validate form
    if (!validateForm()) {
      setIsLoading(false);
      return;
    }

    const data = {
      emailOrPhone: formData.email,
      password: formData.password,
      isEmail: true, // Since we are only using email for now
    };

    try {
      // Mocking API call for demonstration
      const response = await Authapi.post('/user/signin', data);
      const responseData = response.data;

      if (responseData?.user_details?.is_deactivated === true) {
        setErrorMessage({
          message: 'Your account is deactivated. Please contact support.',
        });
        return;
      }

      if (
        responseData.status === 'error' ||
        responseData.status === 'error_user_not_found' ||
        responseData.status === 'error_invalid_password'
      ) {
        setErrorMessage({ message: responseData.message });
        return;
      }

      if (responseData.requiresOtp) {
        setIsOtpModalVisible(true);
        setIsLoading(false);
        return;
      }

      // Store tokens and user info
      await Promise.all([
        AsyncStorage.setItem('access_token', responseData.access_token),
        AsyncStorage.setItem('user_info', JSON.stringify(responseData.user_details))
      ]);

      updateAuthDetails(responseData.user_details, responseData.access_token);
      // navigation.navigate('Browse');
    } catch (error) {
      setErrorMessage({ message: 'Something went wrong. Please try again later' });
    } finally {
      setIsLoading(false);
    }
  }, [formData, validateForm, navigation]);

  const handleFocus = (elementName) => {
    setFocusedElement(elementName);
  };

  const handleBlur = () => setFocusedElement(null);

  const animationConfig = { duration: 100 };

  // Animated style for the Login Button
  const loginButtonAnimatedStyle = useAnimatedStyle(() => { // NOSONAR
    const isFocused = focusedElement === 'loginBtn';
    return {
      transform: [{ scale: withTiming(isFocused ? 1.05 : 1, animationConfig) }],
      borderColor: withTiming(isFocused ? '#ffffff' : 'transparent', animationConfig),
      borderWidth: 2,
    };
  });

  useEffect(() => {
    fetchQRCode();

    // Cleanup timeouts and intervals on unmount
    return () => {
      if (sessionTimeoutRef.current) {
        clearTimeout(sessionTimeoutRef.current);
      }
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
      }
    };
  }, []);

  // Poll QR code verification status every 2 seconds
  useEffect(() => {
    if (!verifycode) return; // Don't start polling until we have a verify code

    const interval = setInterval(() => {
      handleCheckVerifyCode();
    }, 2000); // Poll every 2 seconds

    // Cleanup: clear interval when component unmounts or verifycode changes
    return () => {
      clearInterval(interval);
    };
  }, [verifycode]);

  return (
    <ImageBackground
      source={background_login}
      className="flex-1"
      resizeMode="cover"
    >
      <View className="flex-1">
        <View className="absolute inset-0 bg-black opacity-70" />
        <BookMyTheatreHeader />

        <Modal
          animationType="fade"
          transparent={true}
          visible={isOtpModalVisible}
          onRequestClose={() => {
            setIsOtpModalVisible(false);
          }}
        >
          <View className="flex-1 justify-center items-center bg-black/60">
            <View className="bg-gray-800 p-10 rounded-lg w-1/2 items-center border border-gray-600">
              <Text className="text-white text-2xl text-center mb-8 font-semibold">
                Please complete the signup process in mobile app or browser to login here
              </Text>
              <Pressable
                hasTVPreferredFocus={true}
                onFocus={() => handleFocus('modalOkBtn')}
                onBlur={handleBlur}
                onPress={() => setIsOtpModalVisible(false)}
                className={`bg-red-700 py-3 px-12 rounded-md ${focusedElement === 'modalOkBtn' ? 'border-2 border-white' : ''}`}
              >
                <Text className="text-white font-bold text-lg">OK</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
        <Modal
          animationType="fade"
          transparent={true}
          visible={isForgotPasswordModalVisible}
          onRequestClose={() => {
            setIsForgotPasswordModalVisible(false);
          }}
        >
          <View className="flex-1 justify-center items-center bg-black/60">
            <View className="bg-gray-800 p-10 rounded-lg w-1/2 items-center border border-gray-600">
              <Text className="text-white text-2xl text-center mb-8 font-semibold">
                Forgot your password? {'\n'}Reset it using your browser at{'\n'}
                <Text className="underline">https://uat.bookmytheatre.com/login.</Text>
              </Text>
              <Pressable
                hasTVPreferredFocus={true}
                onFocus={() => handleFocus('modalOkBtn')}
                onBlur={handleBlur}
                onPress={() => setIsForgotPasswordModalVisible(false)}
                className={`bg-red-700 py-3 px-12 rounded-md ${focusedElement === 'modalOkBtn' ? 'border-2 border-white' : ''}`}
              >
                <Text className="text-white font-bold text-lg">OK</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
        <Modal
          animationType="fade"
          transparent={true}
          visible={isSessionTimeoutModalVisible}
          onRequestClose={() => {
            // Prevent closing modal by back button
          }}
        >
          <View className="flex-1 justify-center items-center bg-black/80">
            <View className="bg-gray-800 p-10 rounded-lg w-1/2 items-center border-2 border-red-600">
              <Text className="text-red-500 text-3xl font-bold text-center mb-4">
                ⏱️ Session Timed Out
              </Text>
              <Text className="text-white text-2xl text-center mb-6 font-semibold">
                Your session has expired after 10 minutes of inactivity.
              </Text>
              <Text className="text-gray-300 text-xl text-center mb-8">
                A new QR code will be generated automatically in{' '}
                <Text className="text-red-500 font-bold text-2xl">{countdown}</Text> seconds...
              </Text>
              <View className="bg-gray-700 h-2 w-full rounded-full overflow-hidden">
                <View
                  className="bg-red-600 h-full"
                  style={{ width: `${(countdown / 10) * 100}%` }}
                />
              </View>
            </View>
          </View>
        </Modal>
        <View className="flex-1 flex-row pt-6">
          <View className="flex-1 p-16 justify-center ">
            <Text className="text-white text-4xl font-bold mb-3 self-center">Login to your account</Text>
            <Text className="text-white text-xl font-semibold mb-2 self-center">Scan QR code</Text>
            <Text className="text-gray-300 text-md mb-4 self-center">
              Use your mobile device's camera or a QR scanner to get started.
            </Text>

            <Image
              source={qrCodeUrl ? { uri: qrCodeUrl } : null}
              style={{ resizeMode: 'contain', width: '100%', height: 200 }}
            />

            <View className="mt-6 items-center">
              {/* <View className="flex-row justify-center bg-[#1e1e1e] px-6 py-4 rounded-xl border border-gray-600">
                {verifycode
                  ?.match(/.{1,2}/g) // split into 2-character groups
                  ?.map((group, index) => (
                    <Text
                      key={index}
                      className="text-white text-4xl font-extrabold tracking-widest mx-1"
                      style={{
                        fontFamily: 'monospace',
                        letterSpacing: 6,
                      }}
                    >
                      {group}
                      {index < 3 && (
                        <Text className="text-[#c02628] text-4xl font-extrabold">-</Text>
                      )}
                    </Text>
                  ))}
              </View> */}

              <View className="flex-row justify-center bg-[#1e1e1e] px-6 py-4 rounded-xl border border-gray-600">
                
                <Text
                      // key={index}
                      className="text-white text-4xl font-extrabold tracking-widest mx-1"
                      style={{
                        fontFamily: 'monospace',
                        letterSpacing: 6,
                      }}
                    >
                      {verifycode}
                    </Text>
              </View>

              <Text className="text-gray-400 text-base mt-3 text-center">
                Enter this code on your mobile device to verify the TV login.
              </Text>
            </View>

            <Text className="text-gray-400 text-base mt-4">
              Keep the QR code clearly visible. This page will automatically update, when the connection is established
            </Text>
          </View>
          <View className="flex-1 p-16 justify-center border-l border-gray-700/50">
            <Text className="text-white text-2xl font-semibold mb-4">
              Get started with your email.
            </Text>
            <Text className="text-gray-300 text-lg mb-6">
              Please enter your email and password to continue.
            </Text>

            <View
              className={`flex-row items-center pb-3 mb-10 border-b-2 ${focusedElement === 'email' ? 'border-red-700' : 'border-gray-400'}`}
            >
              <TextInput
                onFocus={() => handleFocus('email')}
                onBlur={handleBlur}
                className="flex-1 text-white text-xl p-0"
                placeholder="Enter Email Address"
                placeholderTextColor="#9ca3af"
                value={formData.email}
                onChangeText={(text) => handleInputChange('email', text)}
                selectTextOnFocus={true}
                showSoftInputOnFocus={true}
                keyboardType="email-address"

              />
            </View>
            <View
              className={`flex-row items-center pb-3 mb-3 border-b-2 ${focusedElement === 'password' ? 'border-red-700' : 'border-gray-400'}`}
            >
              <TextInput
                onFocus={() => handleFocus('password')}
                onBlur={handleBlur}
                className="flex-1 text-white text-xl p-0"
                placeholder="Enter Password"
                placeholderTextColor="#9ca3af"
                value={formData.password}
                onChangeText={(text) => handleInputChange('password', text)}
                secureTextEntry={!isPasswordVisible}
                selectTextOnFocus={true}
              />
              <Pressable
                onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                onFocus={() => handleFocus('passwordToggle')}
                onBlur={handleBlur}
                className={`ml-3 p-2 rounded ${focusedElement === 'passwordToggle' ? 'bg-red-700' : 'bg-transparent'}`}
              >
                <Text className="text-white text-2xl font-bold">
                  {isPasswordVisible ? '👁️' : '👁️‍🗨️'}
                </Text>
              </Pressable>
            </View>

            {errorMessage && (
              <Text className="text-red-500 text-lg mb-4">
                {errorMessage.message}
              </Text>
            )}

            <Pressable
              onPress={() => setIsForgotPasswordModalVisible(true)}
              onFocus={() => handleFocus('forgotPassword')}
              onBlur={handleBlur}
            >
              <Text
                className={`${focusedElement === 'forgotPassword' ? "text-[#c02628]" : 'text-gray-400'} font-semibold mb-6 ml-auto`}
              // style={{
              //   textShadowColor: '#fff',
              //   textShadowOffset: { width: 0.2, height: 0.2 },
              //   textShadowRadius: 0.2,
              // }}
              >
                Forgot password?
              </Text>
            </Pressable>

            <Pressable
              onPress={handleLogin}
              onFocus={() => handleFocus('loginBtn')}
              onBlur={handleBlur}
              disabled={isLoading}
            >
              <Animated.View style={loginButtonAnimatedStyle} className="bg-red-700 py-4 rounded-md shadow-2xl">
                <Text className="text-white text-xl font-bold text-center">
                  {isLoading ? 'Logging in...' : 'Login'}
                </Text>
              </Animated.View>
            </Pressable>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
};

export default LoginPage;