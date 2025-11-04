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

const Comingsoon = () => {
  const navigation = useNavigation();

  const [comingSoonMovies, setComingSoonMovies] = useState([]);
  const [isLoadingEffect, setIsLoadingEffect] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  // ✅ Fetch Coming Soon Movies
  const fetchComingSoonMovies = useCallback(async () => {
    try {
      setErrorMessage(null);
      setIsLoadingEffect(true);

      const res = await Movieapi.get("coming-soon-movies");
      const data = res.data;

      if (data.status === "error") throw new Error(data.message);

      const movies = data?.coming_soon_movies || [];

      if (movies.length === 0) {
        setComingSoonMovies([]);
      } else {
        setComingSoonMovies(movies);
      }
    } catch (err) {
      setErrorMessage({
        status: "error",
        message: err.message || "Failed to load coming soon movies.",
      });
    } finally {
      setIsLoadingEffect(false);
    }
  }, []);
  

  useEffect(() => {
    fetchComingSoonMovies();
  }, [fetchComingSoonMovies]);

  const handleMoviePress = useCallback(
    (movie) => {
      console.log("Movie pressed:", movie.title);
      navigation.navigate("Singlemovie", { uuid: movie.uuid });
    },
    [navigation]
  );

  return (
    <View className="relative my-3">
      {/* ✅ Section Heading */}
      <View className="mx-6 mb-3">
        <Sectionheading title="Coming Soon" />
      </View>

      {/* ✅ Loading Skeleton Effect */}
      {isLoadingEffect ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ alignItems: "center", paddingLeft: 24 }}
        >
          {[1, 2, 3, 4, 5].map((item) => (
            <View
              key={item}
              className="w-[160px] h-[250px] mr-3 rounded-md overflow-hidden bg-[#1a1a1a]"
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
        // ✅ Error Panel Card View (same as Latestrelease)
        <View className="px-6">
          <Errorpanelcardview
            errorMessages={errorMessage}
            retry={fetchComingSoonMovies}
          />
        </View>
      ) : comingSoonMovies.length === 0 ? (
        // ✅ Empty State
        <View className="flex justify-center items-center w-full bg-[transparent] h-[200px] mt-6 rounded-lg mx-6">
          <Text className="text-lg font-bold text-white">
            No Coming Soon Movies Found.
          </Text>
        </View>
      ) : (
        // ✅ Movies Scroll List
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            alignItems: "center",
            paddingLeft: 24,
            paddingRight: 16,
          }}
        >
          {comingSoonMovies.map((movie, idx) => (
            <Moviethumbnail
              key={`coming-soon-movie-${idx}`}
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

export default memo(Comingsoon);
