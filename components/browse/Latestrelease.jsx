import React, { useEffect, useState, useCallback, memo } from "react";
import {
  View,
  Text,
  ScrollView,
  Dimensions,
} from "react-native";
import LottieView from "lottie-react-native";
import Sectionheading from "../shared/Sectionheading";
import Moviethumbnail from "../shared/Moviethumbnail";
import Errorpanelcardview from "../shared/Errorpanelcardview";
import { useNavigation } from "@react-navigation/native";
import Movieapi from "../api/Movieapi";

const { width } = Dimensions.get("window");

const Latestrelease = () => {
  const navigation = useNavigation();

  const [latestMoviesList, setLatestMoviesList] = useState([]);
  const [isLoadingEffect, setIsLoadingEffect] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  // ✅ Fetch Latest Release Movies
  const fetchLatestMovies = useCallback(async () => {
    try {
      setErrorMessage(null);
      setIsLoadingEffect(true);

      const res = await Movieapi.get("new-on-bookmytheatre-movies");
      const data = res.data;

      if (data.status === "error") throw new Error(data.message);

      const movies = data?.new_on_bookmytheatre_details || [];

      if (movies.length === 0) {
        setLatestMoviesList([]);
      } else {
        setLatestMoviesList(movies);
      }
    } catch (err) {
      setErrorMessage({
        status: "error",
        message: err.message || "Failed to load latest releases.",
      });
    } finally {
      setIsLoadingEffect(false);
    }
  }, []);

  useEffect(() => {
    fetchLatestMovies();
  }, [fetchLatestMovies]);

  const handleMoviePress = useCallback((movie) => {
    console.log("Movie pressed:", movie.title);
    navigation.navigate("Singlemovie", { uuid: movie.uuid });
  }, [navigation]);

  return (
    <View className="relative my-3">
      {/* ✅ Section heading */}
      <View className="mx-6 mb-3">
        <Sectionheading title="Latest Release" />
      </View>

      {/* ✅ Loading state */}
      {isLoadingEffect ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ alignItems: "center", paddingLeft: 24 }}
        >
          {[1, 2, 3, 4, 5 , 6, 7].map((item) => (
            <View
              key={item}
              className="mr-3 overflow-hidden"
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
                style={{ width: "100%", height: "100%",}}
              />
            </View>
          ))}
        </ScrollView>
      ) : errorMessage ? (
        // ✅ Error message panel
        <View className="px-6">
          <Errorpanelcardview
            errorMessages={errorMessage}
            retry={fetchLatestMovies}
          />
        </View>
      ) : latestMoviesList.length === 0 ? (
        // ✅ No data fallback
        <View className="flex justify-center items-center w-full bg-[transparent] h-[200px] mt-6 rounded-lg mx-6">
          <Text className="text-lg font-bold text-white">
            No Latest Releases Found.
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
          {latestMoviesList.map((movie, idx) => (
            <Moviethumbnail
              key={`latest-movie-${idx}`}
              onPress={() => handleMoviePress(movie)}
              source={movie.main_thumbnail}
              alt={movie.title}
              style={{ width: 128, height: 192 }}
            />
          ))}
        </ScrollView>
      )}
    </View>
  );
};

export default memo(Latestrelease);
