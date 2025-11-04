import { View, Text, ImageBackground, Pressable, Image, Animated, ScrollView } from "react-native";
import React, { useCallback, useEffect, useRef, useState } from "react";
import LinearGradient from "react-native-linear-gradient";
import LottieView from "lottie-react-native";
import Errorpanelcardview from "../shared/Errorpanelcardview";
import Movieapi from "../api/Movieapi";
import { useNavigation } from "@react-navigation/native";

const Browse = () => {
  const [focusedButton, setFocusedButton] = useState(null);
  const [movieCarouselList, setMovieCarouselList] = useState([]);
  const [currentMovie, setCurrentMovie] = useState(null);
  const [isLoadingEffect, setIsLoadingEffect] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const shimmerAnim = useState(new Animated.Value(0))[0];

  const navigation = useNavigation();
  
  // Shimmer animation effect
  useEffect(() => {
    const animateShimmer = () => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(shimmerAnim, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: true,
          }),
          Animated.timing(shimmerAnim, {
            toValue: 0,
            duration: 1500,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    if (isLoadingEffect) {
      animateShimmer();
    } else {
      shimmerAnim.setValue(0);
    }
  }, [isLoadingEffect, shimmerAnim]);

  
  
const ShimmerSkeleton = ({ width, height, borderRadius = 0, style = {} }) => {
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(shimmerAnim, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const translateX = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-width, width],
  });

  return (
    <View
      style={[
        {
          width,
          height,
          backgroundColor: "#1a1a1a",
          borderRadius,
          overflow: "hidden",
        },
        style,
      ]}
    >
      {/* Base background */}
      <View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "#2a2a2a",
        }}
      />

      {/* Moving shimmer overlay */}
      <Animated.View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          transform: [{ translateX }],
        }}
      >
        <LinearGradient
          colors={["transparent", "rgba(255,255,255,0.3)", "transparent"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ flex: 1 }}
        />
      </Animated.View>
    </View>
  );
};

  
  
  
  const fetchMoviesCarousel = useCallback(async () => {
    try {
      setErrorMessage(null);
      setIsLoadingEffect(true);

      const res = await Movieapi.get("getmoviescouroselbrowse");
      const data = res.data;

      if (data.status === "error") throw new Error(data.message);

      if (
        !data.movies_carousel_browse_details ||
        data.movies_carousel_browse_details.length === 0
      ) {
        setMovieCarouselList([]);
        setCurrentMovie(null);
      } else {
        setMovieCarouselList(data.movies_carousel_browse_details);
        setCurrentMovie(data.movies_carousel_browse_details[0]);
      }
    } catch (err) {
      setErrorMessage({
        status: "error",
        message: err.message || "Failed to load carousel movies.",
      });
    } finally {
      setIsLoadingEffect(false);
    }
  }, []);

  useEffect(() => {
    fetchMoviesCarousel();
  }, [fetchMoviesCarousel]);

  const handleMovieSelect = useCallback((movie) => {
    setCurrentMovie(movie);
  }, []);

    const handleMoviePress = movie => {
    navigation.navigate('Singlemovie', { uuid: movie.uuid });
  };

  // ✅ Professional Netflix-style skeleton loading
  if (isLoadingEffect) {
    return (
      <View className="relative overflow-hidden w-full bg-gray-900">
        {/* Main banner skeleton */}
        <View className="w-full h-[400px] justify-end pb-[40px] bg-gray-900">
          {/* Background overlay skeleton */}
          <LinearGradient
            colors={["rgba(0,0,0,0.8)", "rgba(0,0,0,0.4)", "transparent"]}
            start={{ x: 0, y: 1 }}
            end={{ x: 0, y: 0 }}
            className="absolute top-0 left-0 right-0 bottom-0"
          />
          
          {/* Bottom gradient */}
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.9)"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            className="absolute bottom-0 left-0 right-0 h-48"
          />

          {/* Skeleton content */}
          <View className="px-6 pb-12 max-w-[600px]">
            {/* Title skeleton */}
            <ShimmerSkeleton width={320} height={48} borderRadius={4} style={{ marginBottom: 12 }} />
            
            {/* Description skeleton */}
            <View className="flex flex-col gap-2 w-full mb-6 space-y-3">
              <ShimmerSkeleton width={320} height={16} borderRadius={4} />
              <ShimmerSkeleton width={280} height={16} borderRadius={4} />
              <ShimmerSkeleton width={250} height={16} borderRadius={4} />
            </View>

            {/* Categories skeleton */}
            <View className="flex-row flex-wrap items-center mb-8">
              {[1, 2, 3].map((item) => (
                <ShimmerSkeleton
                  key={item}
                  width={70}
                  height={28}
                  borderRadius={14}
                  style={{ marginRight: 8, marginBottom: 8 }}
                />
              ))}
            </View>

            {/* Buttons skeleton */}
            <View className="flex-row items-center">
              {/* Play button skeleton */}
              <ShimmerSkeleton 
                width={100} 
                height={42} 
                borderRadius={6} 
                style={{ marginRight: 12 }} 
              />
              
              {/* Trailer button skeleton */}
              <ShimmerSkeleton 
                width={85} 
                height={42} 
                borderRadius={6} 
                style={{ marginRight: 12 }} 
              />
              
              {/* Add button skeleton */}
              <ShimmerSkeleton 
                width={42} 
                height={42} 
                borderRadius={21} 
              />
            </View>
          </View>
        </View>
      </View>
    );
  }

  // ✅ Error message
  if (errorMessage) {
    return (
      <View className="px-6 mt-4">
        <Errorpanelcardview
          errorMessages={errorMessage}
          retry={fetchMoviesCarousel}
        />
      </View>
    );
  }

  // ✅ No movies fallback
  if (!currentMovie) {
    return (
      <View className="w-full h-[400px] justify-center items-center bg-black/80">
        <Text className="text-white text-lg font-semibold">
          No movies available.
        </Text>
      </View>
    );
  }

  // ✅ Main content
  return (
    <View className="relative overflow-hidden w-full">
      <ImageBackground
        source={{ uri: `${currentMovie?.main_banner}` }}
        className="w-full h-[400px] justify-end pb-[40px]"
        resizeMode="cover"
      >
        {/* Top-right dark overlay */}
        <LinearGradient
          colors={[
            "rgba(0,0,0,0.95)",
            "rgba(0,0,0,0.7)",
            "rgba(0,0,0,0.3)",
            "transparent",
          ]}
          start={{ x: 0.5, y: 0.5 }}
          end={{ x: 0.7, y: 0.5 }}
          className="absolute top-0 left-0 right-0 bottom-0"
        />

        {/* Bottom fade */}
        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.8)"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          className="absolute bottom-0 left-0 right-0 h-40"
        />

        {/* Content */}
        <View className="px-6 pb-12 max-w-[600px]">
          <Text
            className="text-white text-5xl font-bold mb-3 tracking-wider"
            style={{
              textShadowColor: "rgba(0,0,0,0.9)",
              textShadowOffset: { width: 2, height: 3 },
              textShadowRadius: 8,
              letterSpacing: 1,
            }}
          >
            {currentMovie.title}
          </Text>

          <Text
            className="text-gray-200 text-sm leading-5 mb-4 max-w-[450px]"
            style={{
              textShadowColor: "rgba(0,0,0,0.8)",
              textShadowOffset: { width: 1, height: 1 },
              textShadowRadius: 4,
            }}
            numberOfLines={3}
          >
            {currentMovie.description}
          </Text>

          <View className="flex-row flex-wrap items-center mb-6">
            {currentMovie?.categories?.map((tag, i) => (
              <Text
                key={i}
                className="bg-white/20 text-white rounded px-2.5 py-1 mr-2 mb-2 text-xs font-semibold"
              >
                {tag?.name}
              </Text>
            ))}
          </View>

          {/* Buttons */}
          <View className="flex-row items-center">
            {/* Play */}
            <Pressable
              focusable={true}
              onFocus={() => setFocusedButton("play")}
              onBlur={() => setFocusedButton(null)}
              className={`rounded-md px-7 py-2.5 mr-3 flex-row items-center justify-center ${
                focusedButton === "play"
                  ? "bg-[#E13B3F] border-2 border-[#c0bba4]"
                  : "bg-[#C1272D]"
              }`}
              onPress={() => handleMoviePress(currentMovie)}
            >
              <Text className="text-white text-lg font-bold mr-2">▶</Text>
              <Text className="text-white font-bold text-base">Play</Text>
            </Pressable>

            {/* Trailer */}
            <Pressable
              focusable={true}
              onFocus={() => setFocusedButton("trailer")}
              onBlur={() => setFocusedButton(null)}
              className={`rounded-md px-5 py-2.5 mr-3 ${
                focusedButton === "trailer"
                  ? "bg-gray-500 border-2 border-[#c0bba4]"
                  : "bg-gray-600/80"
              }`}
              onPress={() => handleMoviePress(currentMovie)}
            >
              <Text className="text-white text-base font-semibold">Trailer</Text>
            </Pressable>

            {/* Add */}
            <Pressable
              focusable={true}
              onFocus={() => setFocusedButton("add")}
              onBlur={() => setFocusedButton(null)}
              className={`w-10 h-10 rounded-full border-2 items-center justify-center ${
                focusedButton === "add"
                  ? "border-[#c0bba4] bg-gray-700"
                  : "border-gray-400 bg-black/40"
              }`}
              onPress={() => handleMoviePress(currentMovie)}
            >
              <Text className="text-white text-2xl font-light leading-none mt-[-2px]">
                +
              </Text>
            </Pressable>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

export default Browse;