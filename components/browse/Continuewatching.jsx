import React, { useCallback, useRef, useState } from "react";
import {
  ScrollView,
  View,
  Text,
  Image,
  ActivityIndicator,
  Pressable,
  Animated,
} from "react-native";
import { Play } from "lucide-react-native";
import LottieView from "lottie-react-native";
import Moviestatapi from "../api/Moviestatapi";
import { useUserdetails } from "../zustand/useUserdetails";
import Movieapi from "../api/Movieapi";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import Errorpanelcardview from "../shared/Errorpanelcardview";
import Sectionheading from "../shared/Sectionheading";

const Continuewatching = () => {
  const navigation = useNavigation();
  const [isLoadingEffect, setIsLoadingEffect] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [continueMovies, setContinueMovies] = useState([]);
  const [playMovieError, setPlayMovieError] = useState(null);

  const userInfo = useUserdetails((state) => state.userInfo);
  const user_id = userInfo?.id || null;
  const user_uid = userInfo?.uuid || null;

  // --- API: Add Watch History (background)
  const addWatchHistory = useCallback(async (type, watch_time, movie_uid) => {
    try {
      await Moviestatapi.post("/addwatchhistory", {
        user_id,
        movie_uid,
        video_type: type,
        watch_time,
      });
    } catch (error) {
      console.log("Watch history error:", error.message);
    }
  }, [user_id]);

  // --- Play Movie
  const playMovie = useCallback(
    async (movie_uid, language_id) => {
      try {
        setPlayMovieError(null);

        const response = await Moviestatapi.post("/getmovie", {
          movie_uid,
          user_id,
        });

        let data = response.data;
        if (data.status === "error") throw new Error(data.message);

        // Add watch history in background
        addWatchHistory("Movie", data.data.watch_time, movie_uid);

        navigation.navigate("Movieplayer", {
          movie_uuid: movie_uid,
          type: "Movie",
          user_uid,
          language_Id: language_id,
          videoUrl: data.data.movie_url,
          movieWatchTime: data.data.watch_time,
          referenceUid: data.data.reference_uid,
          user_id,
        });
      } catch (error) {
        setPlayMovieError({
          status: "error",
          message: error.message || "Failed to play movie. Please try again.",
        });
      }
    },
    [user_id, user_uid, navigation, addWatchHistory]
  );

  // --- Retry Play Movie
  const retryPlayMovie = useCallback(
    (movie_uid, language_id) => {
      setPlayMovieError(null);
      playMovie(movie_uid, language_id);
    },
    [playMovie]
  );

  // --- Get Continue Watching Movies
  const getContinueMovies = useCallback(async () => {
    try {
      setIsLoadingEffect(true);
      setErrorMessage(null);

      const response = await Movieapi.get("/continue-watching", {
        params: { user_id },
      });

      let data = response.data;
      if (data.status === "error") throw new Error(data.message);

      setContinueMovies(data.continue_movies || []);
    } catch (error) {
      setErrorMessage({
        status: "error",
        message: error.message || "Failed to fetch continue watching movies.",
      });
    } finally {
      setIsLoadingEffect(false);
    }
  }, [user_id]);

  useFocusEffect(
    useCallback(() => {
      getContinueMovies();
    }, [getContinueMovies])
  );

  // --- Subcomponents
  const ProgressBar = React.memo(({ progress }) => (
    <View className="absolute bottom-0 left-0 right-0 h-1 bg-[#fff]">
      <View
        className="h-full bg-[#D22F26]"
        style={{ width: `${progress * 100}%` }}
      />
    </View>
  ));

  const MovieCard = React.memo(({ movie }) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;

    const handleFocus = () => {
      Animated.spring(scaleAnim, {
        toValue: 1.05,
        friction: 6,
        useNativeDriver: true,
      }).start();
    };

    const handleBlur = () => {
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        useNativeDriver: true,
      }).start();
    };

    return (
      <Pressable
        focusable={true}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onPress={() => playMovie(movie.movie_uid, movie.language_id)}
        className="mr-2 rounded-sm overflow-hidden bg-gray-800 relative"
        style={{ width: 128, height: 192 }}
      >
        <Animated.View
          className="w-full h-full"
          style={{ transform: [{ scale: scaleAnim }] }}
        >
          <Image
            source={{ uri: movie.thumbnail }}
            className="w-full h-full"
            resizeMode="cover"
          />
          <View className="absolute inset-0 items-center justify-center">
            <View
              className="w-12 h-12 bg-black/60 rounded-full items-center justify-center"
            >
              <Play size={20} color="white" fill="white" />
            </View>
          </View>
          <View className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/80 to-transparent" />
        </Animated.View>
        <ProgressBar progress={movie.progress} />
      </Pressable>
    );
  });

  // --- Early return if empty
  if (!isLoadingEffect && continueMovies.length === 0 && !errorMessage) {
    return null;
  }

  return (
    <View className="mb-6">

      <View className="mx-6 mb-3">
        <Sectionheading title="Continue Watching" />
      </View>

      {isLoadingEffect ? (
        <View className="flex-row space-x-2  mx-6">
          {[1, 2, 3, 4, 5, 6, 7].map((item) => (
            <View
              key={item}
              className="mr-2 rounded-sm overflow-hidden"
              style={{
                width: 128,
                height: 192,
                borderRadius: 0
              }}
            >
              <LottieView
                source={require("../../public/assets/skeleton.json")}
                autoPlay
                loop
                style={{ width: "100%", height: "100%" }}
              />
            </View>
          ))}
        </View>
      ) : errorMessage ? (
        <Errorpanelcardview errorMessages={errorMessage} retry={getContinueMovies} />
      ) : continueMovies.length === 0 ? (
        <View className="flex flex-row justify-center items-center w-full bg-[#222] h-[200px] mt-6 rounded-lg">
          <Text className="text-lg font-bold text-white">
            No Continue Watching Movies Found.
          </Text>
        </View>
      ) : (
        <>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingRight: 16, paddingLeft: 24 }}
          >
            {continueMovies.map((movie) => (
              <MovieCard key={movie.movie_uid} movie={movie} />
            ))}
          </ScrollView>

          {playMovieError && (
            <View className="mt-4">
              <Errorpanelcardview
                errorMessages={playMovieError}
                retry={retryPlayMovie}
              />
            </View>
          )}
        </>
      )}
    </View>
  );
};

export default React.memo(Continuewatching);