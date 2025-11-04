// import React, { useState, useRef, useEffect, useCallback } from "react";
// import {
//   View,
//   Text,
//   ImageBackground,
//   Pressable,
//   Dimensions,
//   Image,
// } from "react-native";
// import LinearGradient from "react-native-linear-gradient";
// import Svg, { Path, Defs, LinearGradient as SvgGradient, Stop } from "react-native-svg";
// import LottieView from "lottie-react-native";
// import Movieapi from "../../components/api/Movieapi";
// import Errorpanelcardview from "../../components/shared/Errorpanelcardview";

// const { width } = Dimensions.get("window");

// const HeroSection = ({ navigation }) => {
//   const [focusedButton, setFocusedButton] = useState(null);
//   const [movieCarouselList, setMovieCarouselList] = useState([]);
//   const [currentMovie, setCurrentMovie] = useState(null);
//   const [isLoadingEffect, setIsLoadingEffect] = useState(true);
//   const [errorMessage, setErrorMessage] = useState(null);
//   const isMounted = useRef(true);

//   const fetchMoviesCarousel = useCallback(async () => {
//     try {
//       setErrorMessage(null);
//       setIsLoadingEffect(true);

//       const res = await Movieapi.get("getlandingmoviescarousel");
//       const data = res.data;

//       if (data.status === "error") {
//         throw new Error(data.message);
//       }

//       if (data.movies_carousel_details?.length > 0) {
//         setMovieCarouselList(data.movies_carousel_details);
//         setCurrentMovie(data.movies_carousel_details[0]);
//       } else {
//         throw new Error("No movies found for carousel.");
//       }
//     } catch (err) {
//       setErrorMessage({
//         status: "error",
//         message: err.message || "Failed to fetch carousel movies.",
//       });
//     } finally {
//       setIsLoadingEffect(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchMoviesCarousel();
//   }, [fetchMoviesCarousel]);

//   useEffect(() => {
//     isMounted.current = true;
//     return () => {
//       isMounted.current = false;
//     };
//   }, []);

//   const safeSetFocusedButton = (value) => {
//     if (isMounted.current) setFocusedButton(value);
//   };

//   return (
//     <View className="relative w-full bg-[#0a0a0a] overflow-hidden">
//       {/* ✅ Loading Skeleton */}
//       {isLoadingEffect ? (
//         <View className="w-full h-[500px] justify-center items-center">
//           <LottieView
//             source={require("../../public/assets/skeleton.json")}
//             autoPlay
//             loop
//             style={{ width: width, height: 500 }}
//           />
//         </View>
//       ) : errorMessage ? (
//         // ✅ Error Panel
//         <View className="w-full h-[500px] justify-center px-6">
//           <Errorpanelcardview
//             errorMessages={errorMessage}
//             retry={fetchMoviesCarousel}
//           />
//         </View>
//       ) : !currentMovie ? (
//         // ✅ Fallback for no data
//         <View className="flex justify-center items-center w-full bg-[#222] h-[500px] rounded-lg">
//           <Text className="text-white text-lg font-bold">
//             No Carousel Movies Found.
//           </Text>
//         </View>
//       ) : (
//         // ✅ Actual Hero Section
//         <>
//           <ImageBackground
//             source={{ uri: currentMovie?.main_banner }}
//             className="w-full h-[500px] justify-start"
//             resizeMode="cover"
//           >
//             {/* Gradient Overlay */}
//             <LinearGradient
//               colors={["#000000", "rgba(0,0,0,0.5)", "transparent"]}
//               start={{ x: 0.3, y: 0 }}
//               end={{ x: 1, y: 0 }}
//               className="absolute top-0 left-0 right-0 h-full"
//             />

//             {/* Content */}
//             <View className="flex-1 px-6 pt-10 pb-[60px]">
//               {/* Logo */}
//               <Image
//                 source={require("../../public/assets/logo.png")}
//                 style={{ width: 100, height: 40, resizeMode: "contain" }}
//                 className="mb-4 ml-[-10px]"
//               />

//               {/* Title */}
//               <Text
//                 className="text-white text-5xl font-bold mb-4"
//                 style={{
//                   textShadowColor: "rgba(0, 0, 0, 0.8)",
//                   textShadowOffset: { width: 2, height: 2 },
//                   textShadowRadius: 10,
//                 }}
//               >
//                 {currentMovie?.title || "..."}
//               </Text>

//               {/* Description */}
//               <Text
//                 className="text-white text-sm leading-[22px] mb-5 max-w-[500px]"
//                 style={{
//                   textShadowColor: "rgba(0, 0, 0, 0.8)",
//                   textShadowOffset: { width: 1, height: 1 },
//                   textShadowRadius: 5,
//                 }}
//               >
//                 {currentMovie?.short_description || "No description available."}
//               </Text>

//               {/* Tags */}
//               <View className="flex-row flex-wrap items-center mb-6">
//                 {currentMovie?.categories?.map((tag, i) => (
//                   <Text
//                     key={i}
//                     className="bg-white/20 text-white rounded px-2.5 py-1 mr-2 mb-2 text-xs font-semibold"
//                   >
//                     {tag?.name}
//                   </Text>
//                 ))}
//               </View>

//               {/* Buttons */}
//               <View className="flex-row items-center mt-2">
//                 {/* Play */}
//                 <Pressable
//                   focusable={true}
//                   onFocus={() => safeSetFocusedButton("play")}
//                   onBlur={() => safeSetFocusedButton(null)}
//                   className={`cusror-pointer rounded-md px-7 py-2.5 mr-3 flex-row items-center justify-center ${focusedButton === "play"
//                     ? "bg-[#E13B3F] border-2 border-[#c0bba4]"
//                     : "bg-[#C1272D]"
//                     }`}
//                   onPress={() => navigation.navigate("Singlemovie", { uuid: currentMovie.uuid })}
//                 >
//                   <Text className="text-white text-base mr-2">▶</Text>
//                   <Text className="text-white font-bold text-base">Play</Text>
//                 </Pressable>

//                 {/* Trailer */}
//                 <Pressable
//                   focusable={true}
//                   onFocus={() => safeSetFocusedButton("login")}
//                   onBlur={() => safeSetFocusedButton(null)}
//                   className={`cursor-pointer rounded-md px-5 py-2.5 mr-3 ${focusedButton === "login"
//                     ? "bg-gray-500 border-2 border-[#c0bba4]"
//                     : "bg-gray-600/80"
//                     }`}
//                   onPress={() => navigation.navigate("Login")}
//                 >
//                   <Text className="text-white text-base font-semibold">
//                     Login
//                   </Text>
//                 </Pressable>

//               </View>
//             </View>
//           </ImageBackground>

//           {/* Gradient Curve */}
//           <View className="mt-[50px]">
//             <View style={{ position: "absolute", bottom: 0, width, height: 120 }}>
//               <Svg height="120" width={width} viewBox={`0 0 ${width} 120`}>
//                 <Defs>
//                   <SvgGradient id="grad" x1="0" y1="0" x2="1" y2="0">
//                     <Stop offset="0" stopColor="#C02628" stopOpacity="1" />
//                     <Stop offset="1" stopColor="#DFD6C5" stopOpacity="1" />
//                   </SvgGradient>
//                 </Defs>

//                 <Path
//                   d={`M0,60 Q${width / 2},120 ${width},60`}
//                   stroke="url(#grad)"
//                   strokeWidth="3"
//                   fill="none"
//                 />
//               </Svg>
//             </View>
//           </View>
//         </>
//       )}
//     </View>
//   );
// };

// export default HeroSection;


import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  View,
  Text,
  ImageBackground,
  Pressable,
  Dimensions,
  Image,
  Animated,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Svg, { Path, Defs, LinearGradient as SvgGradient, Stop } from "react-native-svg";
import Movieapi from "../../components/api/Movieapi";
import Errorpanelcardview from "../../components/shared/Errorpanelcardview";

const { width } = Dimensions.get("window");

const HeroSection = ({ navigation }) => {
  const [focusedButton, setFocusedButton] = useState(null);
  const [movieCarouselList, setMovieCarouselList] = useState([]);
  const [currentMovie, setCurrentMovie] = useState(null);
  const [isLoadingEffect, setIsLoadingEffect] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const isMounted = useRef(true);

  // ✅ Shimmer Skeleton Component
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

  // ✅ Fetch API
  const fetchMoviesCarousel = useCallback(async () => {
    try {
      setErrorMessage(null);
      setIsLoadingEffect(true);

      const res = await Movieapi.get("getlandingmoviescarousel");
      const data = res.data;

      if (data.status === "error") {
        throw new Error(data.message);
      }

      if (data.movies_carousel_details?.length > 0) {
        setMovieCarouselList(data.movies_carousel_details);
        setCurrentMovie(data.movies_carousel_details[0]);
      } else {
        throw new Error("No movies found for carousel.");
      }
    } catch (err) {
      setErrorMessage({
        status: "error",
        message: err.message || "Failed to fetch carousel movies.",
      });
    } finally {
      setIsLoadingEffect(false);
    }
  }, []);

  useEffect(() => {
    fetchMoviesCarousel();
  }, [fetchMoviesCarousel]);

  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);

  const safeSetFocusedButton = (value) => {
    if (isMounted.current) setFocusedButton(value);
  };

  return (
    <View className="relative w-full bg-[#0a0a0a] overflow-hidden">
      {/* ✅ Professional Shimmer Loading Skeleton */}
      {isLoadingEffect ? (
        <View className="relative overflow-hidden w-full bg-gray-900">
          <View className="w-full h-[500px] justify-end pb-[50px] bg-gray-900">
            {/* Gradient overlays */}
            <LinearGradient
              colors={["rgba(0,0,0,0.8)", "rgba(0,0,0,0.4)", "transparent"]}
              start={{ x: 0, y: 1 }}
              end={{ x: 0, y: 0 }}
              className="absolute top-0 left-0 right-0 bottom-0"
            />
            <LinearGradient
              colors={["transparent", "rgba(0,0,0,0.9)"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              className="absolute bottom-0 left-0 right-0 h-48"
            />

            <View className="px-6 pb-12 max-w-[600px]">
              {/* Logo skeleton */}
              <ShimmerSkeleton width={100} height={40} borderRadius={4} style={{ marginBottom: 16 }} />

              {/* Title skeleton */}
              <ShimmerSkeleton width={320} height={48} borderRadius={4} style={{ marginBottom: 12 }} />

              {/* Description skeleton */}
              <View className="flex flex-col gap-2 w-full mb-6 space-y-3">
                <ShimmerSkeleton width={320} height={16} borderRadius={4} />
                <ShimmerSkeleton width={280} height={16} borderRadius={4} />
                <ShimmerSkeleton width={250} height={16} borderRadius={4} />
              </View>

              {/* Tags skeleton */}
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
                <ShimmerSkeleton width={100} height={42} borderRadius={6} style={{ marginRight: 12 }} />
                <ShimmerSkeleton width={85} height={42} borderRadius={6} style={{ marginRight: 12 }} />
                <ShimmerSkeleton width={42} height={42} borderRadius={21} />
              </View>
            </View>
          </View>
        </View>
      ) : errorMessage ? (
        // ✅ Error Panel
        <View className="w-full h-[500px] justify-center px-6">
          <Errorpanelcardview
            errorMessages={errorMessage}
            retry={fetchMoviesCarousel}
          />
        </View>
      ) : !currentMovie ? (
        // ✅ Fallback for no data
        <View className="flex justify-center items-center w-full bg-[#222] h-[500px] rounded-lg">
          <Text className="text-white text-lg font-bold">
            No Carousel Movies Found.
          </Text>
        </View>
      ) : (
        // ✅ Actual Hero Section
        <>
          <ImageBackground
            source={{ uri: currentMovie?.main_banner }}
            className="w-full h-[500px] justify-start"
            resizeMode="cover"
          >
            {/* Gradient Overlay */}
            <LinearGradient
              colors={["#000000", "rgba(0,0,0,0.5)", "transparent"]}
              start={{ x: 0.3, y: 0 }}
              end={{ x: 1, y: 0 }}
              className="absolute top-0 left-0 right-0 h-full"
            />

            {/* Content */}
            <View className="flex-1 px-6 pt-10 pb-[60px]">
              {/* Logo */}
              <Image
                source={require("../../public/assets/logo.png")}
                style={{ width: 100, height: 40, resizeMode: "contain" }}
                className="mb-4 ml-[-10px]"
              />

              {/* Title */}
              <Text
                className="text-white text-5xl font-bold mb-4"
                style={{
                  textShadowColor: "rgba(0, 0, 0, 0.8)",
                  textShadowOffset: { width: 2, height: 2 },
                  textShadowRadius: 10,
                }}
              >
                {currentMovie?.title || "..."}
              </Text>

              {/* Description */}
              <Text
                className="text-white text-sm leading-[22px] mb-5 max-w-[500px]"
                style={{
                  textShadowColor: "rgba(0, 0, 0, 0.8)",
                  textShadowOffset: { width: 1, height: 1 },
                  textShadowRadius: 5,
                }}
              >
                {currentMovie?.short_description || "No description available."}
              </Text>

              {/* Tags */}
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
              <View className="flex-row items-center mt-2">
                {/* Play */}
                <Pressable
                  focusable={true}
                  onFocus={() => safeSetFocusedButton("play")}
                  onBlur={() => safeSetFocusedButton(null)}
                  className={`cusror-pointer rounded-md px-7 py-2.5 mr-3 flex-row items-center justify-center ${
                    focusedButton === "play"
                      ? "bg-[#E13B3F] border-2 border-[#c0bba4]"
                      : "bg-[#C1272D]"
                  }`}
                  onPress={() =>
                    navigation.navigate("Singlemovie", { uuid: currentMovie.uuid })
                  }
                >
                  <Text className="text-white text-base mr-2">▶</Text>
                  <Text className="text-white font-bold text-base">Play</Text>
                </Pressable>

                {/* Login */}
                <Pressable
                  focusable={true}
                  onFocus={() => safeSetFocusedButton("login")}
                  onBlur={() => safeSetFocusedButton(null)}
                  className={`cursor-pointer rounded-md px-5 py-2.5 mr-3 ${
                    focusedButton === "login"
                      ? "bg-gray-500 border-2 border-[#c0bba4]"
                      : "bg-gray-600/80"
                  }`}
                  onPress={() => navigation.navigate("Login")}
                >
                  <Text className="text-white text-base font-semibold">
                    Login
                  </Text>
                </Pressable>
              </View>
            </View>
          </ImageBackground>

          {/* Gradient Curve */}
          <View className="mt-[50px]">
            <View style={{ position: "absolute", bottom: 0, width, height: 120 }}>
              <Svg height="120" width={width} viewBox={`0 0 ${width} 120`}>
                <Defs>
                  <SvgGradient id="grad" x1="0" y1="0" x2="1" y2="0">
                    <Stop offset="0" stopColor="#C02628" stopOpacity="1" />
                    <Stop offset="1" stopColor="#DFD6C5" stopOpacity="1" />
                  </SvgGradient>
                </Defs>
                <Path
                  d={`M0,60 Q${width / 2},120 ${width},60`}
                  stroke="url(#grad)"
                  strokeWidth="3"
                  fill="none"
                />
              </Svg>
            </View>
          </View>
        </>
      )}
    </View>
  );
};

export default HeroSection;