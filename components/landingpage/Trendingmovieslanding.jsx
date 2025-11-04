// import React from 'react'
// import { View, Text, ImageBackground, Pressable, ScrollView, Dimensions, Image, Animated } from 'react-native';
// import { useState, useEffect } from 'react';
// import Sectionheading from '../shared/Sectionheading';
// import MovieThumbnail from '../shared/Moviethumbnail';
// import Movieapi from '../api/Movieapi';

// const Trendingmovieslanding = () => {

//   const [trendingMoviesList, setTrendingMoviesList] = useState([]);
//   const [isLoadingEffect, setIsLoadingEffect] = useState(true);
//   const [errorMessage, setErrorMessage] = useState(null);

//   const fetchTrendingMovies = async () => {
//     setIsLoadingEffect(true);
//     Movieapi.get("trendingmovieslanding")
//       .then((response) => {
//         let data = response.data;
//         if (data.status === "error") {
//           let finalresponse = {
//             message: data.message,
//             server_res: data,
//           };
//           setErrorMessage(finalresponse);
//           setIsLoadingEffect(false);
//           return false;
//         }
//         setErrorMessage("");
//         setIsLoadingEffect(false);
//         setTrendingMoviesList(data.trending_movie_details || []);
//         return false;
//       })
//       .catch((error) => {
//         let finalresponse;
//         if (error.response !== undefined) {
//           finalresponse = {
//             message: error.message,
//             server_res: error.response.data,
//           };
//         } else {
//           finalresponse = {
//             message: error.message,
//             server_res: null,
//           };
//         }
//         setErrorMessage(finalresponse);
//         setIsLoadingEffect(false);
//         return false;
//       });
//   };

//   useEffect(() => {
//     fetchTrendingMovies();
//   }, []);

//   const handleMoviePress = (movie) => {
//     console.log('Movie pressed:', movie.title);
//     // Example navigation: navigation.navigate('MovieDetails', { movie });
//   };

//   return (
//     <View className="relative">
//       <View className="absolute top-0 w-full" style={{ height: '80%', backgroundColor: '#0a0a0a' }} />
//       <View className="absolute bottom-0 w-full " style={{ height: '20%', backgroundColor: '#702728' }} />
//       <View className="mx-6 mb-3">
//         <Sectionheading title="Trending Movies" />
//       </View>
//       <ScrollView
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         contentContainerStyle={{ alignItems: 'center', paddingLeft: 24 }}
//       >
//         {trendingMoviesList.map((movie, idx) => (
//           <MovieThumbnail
//             key={idx}
//             source={movie.main_thumbnail}
//             alt={movie.title}
//             style={{ width: 160, height: 250 }}
//             onPress={() => handleMoviePress(movie)}
//           />
//         ))}
//       </ScrollView>
//     </View>
//   )
// }

// export default Trendingmovieslanding

import React, { useEffect, useState, useCallback, memo } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";
import LottieView from "lottie-react-native";
import Movieapi from "../api/Movieapi";
import Sectionheading from "../shared/Sectionheading";
import MovieThumbnail from "../shared/Moviethumbnail";
import Errorpanelcardview from "../shared/Errorpanelcardview";
import { useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");

const Trendingmovieslanding = () => {
  const [isLoadingEffect, setIsLoadingEffect] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [trendingMoviesList, setTrendingMoviesList] = useState([]);
  const navigation = useNavigation();

  const fetchTrendingMovies = useCallback(async () => {
    try {
      setErrorMessage(null);
      setIsLoadingEffect(true);

      const res = await Movieapi.get("trendingmovieslanding");
      const data = res.data;

      if (data.status === "error") {
        throw new Error(data.message);
      }

      setTrendingMoviesList(data?.trending_movie_details || []);
    } catch (err) {
      setErrorMessage({
        status: "error",
        message: err.message || "Failed to fetch trending movies.",
      });
    } finally {
      setIsLoadingEffect(false);
    }
  }, []);

  useEffect(() => {
    fetchTrendingMovies();
  }, [fetchTrendingMovies]);

  const handleMoviePress = useCallback((movie) => {
    navigation.navigate('Singlemovie', { uuid: movie.uuid });
  }, []);

  return (
    <View className="relative">
      {/* ✅ Background split */}
      <View
        className="absolute top-0 w-full"
        style={{ height: "80%", backgroundColor: "#0a0a0a" }}
      />
      <View
        className="absolute bottom-0 w-full"
        style={{ height: "20%", backgroundColor: "#702728" }}
      />

      {/* ✅ Section heading */}
      <View className="mx-6 mb-3">
        <Sectionheading title="Trending Movies" />
      </View>

      {/* ✅ Loading skeleton */}
      {isLoadingEffect ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingLeft: 24 }}
        >
          {[1, 2, 3, 4, 5].map((item) => (
            <View
              key={item}
              className="w-[160px] h-[250px] mr-3 rounded-md overflow-hidden"
            >
              <LottieView
                source={require("../../public/assets/skeleton.json")}
                autoPlay
                loop
                style={{ width: "100%", height: "100%" }}
              />
            </View>
          ))}
        </ScrollView>
      ) : errorMessage ? (
        // ✅ Error display
        <View className="px-6">
          <Errorpanelcardview
            errorMessages={errorMessage}
            retry={fetchTrendingMovies}
          />
        </View>
      ) : trendingMoviesList.length === 0 ? (
        // ✅ No movies fallback
        <View className="flex justify-center items-center w-full bg-[#222] h-[200px] mt-6 rounded-lg mx-6">
          <Text className="text-lg font-bold text-white">
            No Trending Movies Found.
          </Text>
        </View>
      ) : (
        // ✅ Movie thumbnails
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            alignItems: "center",
            paddingLeft: 24,
            paddingRight: 16,
          }}
        >
          {trendingMoviesList.map((movie, idx) => (
            <MovieThumbnail
              key={`landing-trending-${idx}`}
              source={movie.main_thumbnail}
              alt={movie.title}
              style={{ width: 160, height: 250 }}
              onPress={() => handleMoviePress(movie)}
            />
          ))}
        </ScrollView>
      )}
    </View>
  );
};

export default memo(Trendingmovieslanding);
