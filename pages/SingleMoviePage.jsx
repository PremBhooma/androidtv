import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  Pressable,
  ActivityIndicator,
  Image,
  Modal,
  Alert,
  RefreshControl,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ArrowLeft, Play, ShoppingBag, Send } from 'lucide-react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import Movieapi from '../components/api/Movieapi';
import Moviestatapi from '../components/api/Moviestatapi';
import { useUserdetails } from '../components/zustand/useUserdetails';
import { useLocationStore } from '../components/zustand/useLocationStore';
import Config from '../config';
import Errorpanelcardview from '../components/shared/Errorpanelcardview';
import IndividialMovieCard from '../components/Individualmoviecard';
import IndividialCardSkeleton from '../components/Individualcardskeleton';
import Sidebar from '../components/Sidebar';
import Sectionheading from '../components/shared/Sectionheading';

// Skeleton Components
const SkeletonLoader = ({ width, height, borderRadius = 4 }) => (
  <View
    style={{
      width,
      height,
      backgroundColor: '#333',
      borderRadius,
      opacity: 0.6,
    }}
  />
);

// const MovieHeaderSkeleton = () => (
//   <View className="flex-row items-center gap-2 px-4 py-3 bg-black">
//     <SkeletonLoader width={80} height={40} borderRadius={8} />
//     <SkeletonLoader width={200} height={24} borderRadius={4} style={{ marginLeft: 12 }} />
//   </View>
// );

const MoviePosterSkeleton = () => (
  <View className="w-full h-[500px]">
    <SkeletonLoader width="100%" height="100%" borderRadius={0} />
    <View className="absolute inset-0 bg-black/50" />
  </View>
);

const MovieInfoSkeleton = () => (
  <View className="px-4 pt-6">
    <SkeletonLoader width="60%" height={32} borderRadius={4} />
    <View className="mt-2 mb-4">
      <SkeletonLoader width="40%" height={20} borderRadius={4} />
    </View>
    <View className="flex-row gap-4 mb-6">
      <SkeletonLoader width={100} height={40} borderRadius={8} />
      <SkeletonLoader width={100} height={40} borderRadius={8} />
    </View>
    <View className="flex-row mr-8">
      <View className="flex-1">
        <SkeletonLoader width="80%" height={20} borderRadius={4} />
        <SkeletonLoader width="60%" height={20} borderRadius={4} style={{ marginTop: 8 }} />
      </View>
      <View className="flex-1">
        <SkeletonLoader width="80%" height={20} borderRadius={4} />
        <View className="flex-row gap-4 mt-4">
          {[...Array(3)].map((_, i) => (
            <View key={i} className="items-center w-20">
              <SkeletonLoader width={64} height={64} borderRadius={32} />
              <SkeletonLoader width={60} height={16} borderRadius={4} style={{ marginTop: 8 }} />
            </View>
          ))}
        </View>
      </View>
    </View>
  </View>
);

const MainLoadingScreen = () => (
  <LinearGradient
    colors={['#000000', '#5B0203']}
    start={{ x: 0, y: 0 }}
    end={{ x: 0, y: 1 }}
    className="flex-1 flex-row"
  >
    <Sidebar />
    <View className="flex-1">
      {/* <MovieHeaderSkeleton /> */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <MoviePosterSkeleton />
        <MovieInfoSkeleton />
        <View className="w-full flex flex-row flex-wrap gap-4 mt-10 mb-5 px-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <IndividialCardSkeleton key={index} />
          ))}
        </View>
      </ScrollView>
    </View>
  </LinearGradient>
);

const SingleMoviePage = ({ route, navigation }) => {
  const { uuid } = route.params || {};
  const movie_uid = uuid;

  // State Management
  const [movieDetails, setMovieDetails] = useState(null);
  const [castDetails, setCastDetails] = useState([]);
  const [movieCarouselList, setMovieCarouselList] = useState([]);
  const [userMoviePermission, setUserMoviePermission] = useState(false);
  const [isTrailerExists, setIsTrailerExists] = useState(true);
  const [isMovieExists, setIsMovieExists] = useState(true);
  const [languageId, setLanguageId] = useState(null);
  const [focusedButton, setFocusedButton] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [showBuyModal, setShowBuyModal] = useState(false);

  // Loading States
  const [isMainLoading, setIsMainLoading] = useState(true);
  const [isMovieDetailsLoading, setIsMovieDetailsLoading] = useState(true);
  const [isCastLoading, setIsCastLoading] = useState(true);
  const [isTrailerMovieCheckLoading, setIsTrailerMovieCheckLoading] = useState(true);
  const [isUserMoviePermissionLoading, setIsUserMoviePermissionLoading] = useState(true);
  const [isPlayActionLoading, setIsPlayActionLoading] = useState(false);

  // Error States
  const [mainError, setMainError] = useState('');
  const [playMovieError, setPlayMovieError] = useState('');
  const [playTrailerError, setPlayTrailerError] = useState('');

  // User and Location
  const userInfo = useUserdetails(state => state.userInfo);
  const user_id = userInfo?.id || null;
  const user_uid = userInfo?.uuid || null;
  const userAffiliateCode = userInfo?.affiliateCode || null;
  console.log('User Details from Zustand:', userInfo);
  const isLogged = useUserdetails(state => state.isLogged);
  const { location } = useLocationStore();
  const country = location?.country || userInfo?.country_name;

  // Focus Management
  const handleFocus = useCallback(buttonName => setFocusedButton(buttonName), []);
  const handleBlur = useCallback(() => setFocusedButton(null), []);

  // Animated Styles for All Buttons
  const animatedStyle = (buttonName) =>
    useAnimatedStyle(() => ({
      transform: [{ scale: withTiming(focusedButton === buttonName ? 1.05 : 1, { duration: 200 }) }],
      borderColor: withTiming(
        focusedButton === buttonName ? '#ffffff' : '#c02628',
        { duration: 200 },
      ),
      borderWidth: focusedButton === buttonName ? 2 : 1,
    }));

  const backButtonAnimatedStyle = animatedStyle('back');
  const refreshButtonAnimatedStyle = animatedStyle('refresh');
  const playButtonAnimatedStyle = animatedStyle('play');
  const trailerButtonAnimatedStyle = animatedStyle('trailer');
  const buyButtonAnimatedStyle = animatedStyle('buy');
  const shareButtonAnimatedStyle = animatedStyle('share');
  const descriptionButtonAnimatedStyle = animatedStyle('description');
  const closeBuyModalButtonAnimatedStyle = animatedStyle('closeBuyModal');

  // API Functions
  const fetchMovieDetails = useCallback(async () => {
    if (!movie_uid) return;
    try {
      setIsMovieDetailsLoading(true);
      const response = await Movieapi.get(`movie/${movie_uid}`);
      const data = response.data;
      if (data.status === 'error') {
        setMainError({ message: data.message, server_res: data });
        return;
      }
      setMovieDetails(data.movie_details);
      setMainError('');
    } catch (error) {
      setMainError({
        message: error.response?.data?.message || error.message || 'Failed to fetch movie details',
        server_res: error.response?.data || null,
      });
    } finally {
      setIsMovieDetailsLoading(false);
    }
  }, [movie_uid]);

  const fetchCastAndCrewDetails = useCallback(async () => {
    if (!movie_uid) return;
    try {
      setIsCastLoading(true);
      const response = await Movieapi.get(`getcastdetails/${movie_uid}`);
      const data = response.data;
      if (data.status === 'error') {
        setMainError({ message: data.message, server_res: data });
        return;
      }
      setCastDetails(data.cast_details || []);
      setMainError('');
    } catch (error) {
      setMainError({
        message: error.response?.data?.message || error.message || 'Failed to fetch cast details',
        server_res: error.response?.data || null,
      });
    } finally {
      setIsCastLoading(false);
    }
  }, [movie_uid]);

  const checkForTrailerAndMovie = useCallback(async () => {
    if (!movie_uid) return;
    try {
      setIsTrailerMovieCheckLoading(true);
      const response = await Moviestatapi.get('checkformovieandtrailer', {
        params: { movie_uid },
      });
      const data = response.data;
      if (data.status === 'error') {
        throw new Error(data.message);
      }
      setIsMovieExists(data.ismovieexists);
      setIsTrailerExists(data.istrailerexists);
      setLanguageId(data.language_id);
      setMainError('');
    } catch (error) {
      setMainError({
        message: error.response?.data?.message || error.message || 'Failed to check movie and trailer',
        server_res: error.response?.data || null,
      });
    } finally {
      setIsTrailerMovieCheckLoading(false);
    }
  }, [movie_uid]);

  const fetchUserMoviePermission = useCallback(async () => {
    if (!user_uid || !movie_uid) {
      setIsUserMoviePermissionLoading(false);
      return;
    }
    try {
      setIsUserMoviePermissionLoading(true);
      const response = await Movieapi.get('/getusermoviepermission', {
        params: { user_uid, movie_uid },
      });
      const data = response.data;
      if (data.status === 'errorMessage') {
        throw new Error(data.message);
      }
      setUserMoviePermission(data?.isMovieInUserMovies || false);
      setMainError('');
    } catch (error) {
      setMainError({
        message: error.response?.data?.message || error.message || 'Failed to fetch user movie permission',
        server_res: error.response?.data || null,
      });
    } finally {
      setIsUserMoviePermissionLoading(false);
    }
  }, [user_uid, movie_uid]);

  const fetchMoviesCarousel = useCallback(async () => {
    try {
      const response = await Movieapi.get('getmoviescourosel');
      const data = response.data;
      if (data.status === 'error') {
        setMainError({ message: data.message, server_res: data });
        return;
      }
      setMovieCarouselList(data.movies_carousel_details || []);
      setMainError('');
    } catch (error) {
      setMainError({
        message: error.response?.data?.message || error.message || 'Failed to fetch movie carousel',
        server_res: error.response?.data || null,
      });
    }
  }, []);

  const retryMainData = useCallback(async () => {
    setMainError('');
    setIsMainLoading(true);
    await Promise.all([
      fetchMovieDetails(),
      fetchCastAndCrewDetails(),
      checkForTrailerAndMovie(),
      fetchUserMoviePermission(),
      fetchMoviesCarousel(),
    ]);
  }, [
    fetchMovieDetails,
    fetchCastAndCrewDetails,
    checkForTrailerAndMovie,
    fetchUserMoviePermission,
    fetchMoviesCarousel,
  ]);

  // Action Handlers
  const playMovie = useCallback(async () => {
    if (!user_id || !movie_uid) {
      Alert.alert('Error', 'User information is missing');
      return;
    }
    try {
      setIsPlayActionLoading(true);
      setPlayMovieError('');
      const response = await Moviestatapi.post('/getmovie', {
        movie_uid,
        user_id,
      });
      const data = response.data;
      if (data.status === 'error') {
        throw new Error(data.message);
      }
      addWatchHistory('Movie', data.data.watch_time);
      navigation.navigate('Movieplayer', {
        movie_uuid: movie_uid,
        type: 'Movie',
        user_uid,
        language_Id: languageId,
        videoUrl: data.data.movie_url,
        movieWatchTime: data.data.watch_time,
        referenceUid: data.data.reference_uid,
        user_id,
      });
    } catch (error) {
      setPlayMovieError({
        message: error.response?.data?.message || error.message || 'Failed to play movie',
        server_res: error.response?.data || null,
      });
    } finally {
      setIsPlayActionLoading(false);
    }
  }, [user_id, movie_uid, user_uid, languageId, navigation]);

  const playTrailer = useCallback(async () => {
    // if (!user_id || !movie_uid) {
    //   Alert.alert('Error', 'User information is missing');
    //   return;
    // }
    try {
      setIsPlayActionLoading(true);
      setPlayTrailerError('');
      const response = await Moviestatapi.post('/gettrailer', {
        movie_uid,
        user_id,
      });
      const data = response.data;
      if (data.status === 'error') {
        throw new Error(data.message);
      }
      addWatchHistory('Trailer', 0);
      navigation.navigate('Movieplayer', {
        movie_uuid: movie_uid,
        type: 'Trailer',
        user_uid,
        language_Id: languageId,
        videoUrl: data.trailer_url,
        movieWatchTime: 0,
        referenceUid: data.reference_uid,
        user_id,
      });
    } catch (error) {
      setPlayTrailerError({
        message: error.response?.data?.message || error.message || 'Failed to play trailer',
        server_res: error.response?.data || null,
      });
    } finally {
      setIsPlayActionLoading(false);
    }
  }, [user_id, movie_uid, user_uid, languageId, navigation]);

  const addWatchHistory = useCallback(async (type, watch_time) => {
    if (!user_id || !movie_uid) return;
    try {
      await Moviestatapi.post('/addwatchhistory', {
        user_id,
        movie_uid,
        video_type: type,
        watch_time,
      });
    } catch (error) {
      console.error('Failed to add watch history:', error);
    }
  }, [user_id, movie_uid]);

  const handleBuyNow = useCallback(() => {
    if (!isLogged) {
      navigation.navigate('Login');
      return;
    }
    setShowBuyModal(true);
  }, [isLogged, navigation]);

  const handleShare = useCallback(async () => {
    if (!movieDetails) return;
    try {
      const shareTitle = movieDetails.title || 'Check out this movie!';
      const shareDescription = movieDetails.short_description || 'Watch this amazing movie!';
      const shareUrl = `${Config.app_url}/movie/${movieDetails.uuid}?affiliate=${userAffiliateCode}`;
      console.log('Share URL:', `${shareTitle}\n${shareDescription}\n${shareUrl}`);
      Alert.alert('Share', 'Share URL copied to console (TV implementation pending).');
    } catch (error) {
      Alert.alert('Error', 'Failed to share movie');
    }
  }, [movieDetails, userAffiliateCode]);

  const retryPlayMovie = useCallback(() => {
    setPlayMovieError('');
    playMovie();
  }, [playMovie]);

  const retryPlayTrailer = useCallback(() => {
    setPlayTrailerError('');
    playTrailer();
  }, [playTrailer]);

  // const onRefresh = useCallback(async () => {
  //   setRefreshing(true);
  //   await retryMainData();
  //   setRefreshing(false);
  // }, [retryMainData]);

  // Main Data Loading
  useEffect(() => {
    if (movie_uid) {
      retryMainData();
    }
  }, [movie_uid, retryMainData]);

  // Update Main Loading State
  useEffect(() => {
    const allLoaded =
      !isMovieDetailsLoading &&
      !isCastLoading &&
      !isTrailerMovieCheckLoading &&
      !isUserMoviePermissionLoading;
    if (allLoaded) {
      const timer = setTimeout(() => {
        setIsMainLoading(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [
    isMovieDetailsLoading,
    isCastLoading,
    isTrailerMovieCheckLoading,
    isUserMoviePermissionLoading,
  ]);

  const MovieDescription = ({ description }) => {
    const [expanded, setExpanded] = useState(false);
    return (
      <View className="mb-6">
        <Text className="text-gray-200 text-lg leading-relaxed">
          <Text className="font-bold">Description:</Text>{' '}
          <Text numberOfLines={expanded ? undefined : 2}>{description}</Text>
        </Text>
        <Pressable
          onPress={() => setExpanded(!expanded)}
          onFocus={() => handleFocus('description')}
          onBlur={handleBlur}
          className="self-start"
        >
          {/* <Animated.View
            style={descriptionButtonAnimatedStyle}
            className="py-2 px-4 rounded-md"
          > */}
          <Text className="text-[#c02628] text-base font-semibold">
            {expanded ? 'Read Less' : 'Read More'}
          </Text>
          {/* </Animated.View> */}
        </Pressable>
      </View>
    );
  };

  if (isMainLoading || !movieDetails) {
    return <MainLoadingScreen />;
  }

  if (mainError && !movieDetails) {
    return (
      <LinearGradient
        colors={['#000000', '#5B0203']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        className="flex-1 flex-row"
      >
        <Sidebar />
        <View className="flex-1 justify-center items-center px-4">
          <Errorpanelcardview errorMessages={mainError} retry={retryMainData} />
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={['#000000', '#5B0203']}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      className="flex-1 flex-row"
    >
      <Sidebar />
      <View className="flex-1">
        {/* Header */}
        {/* <View className="flex-row items-center px-4 py-3">
          <Pressable
            onPress={() => navigation?.goBack()}
            onFocus={() => handleFocus('back')}
            onBlur={handleBlur}
            className="mr-4"
          >
            <Animated.View
              style={backButtonAnimatedStyle}
              className="bg-[#c02628] p-2 rounded-md"
            >
              <ArrowLeft size={24} color="white" />
            </Animated.View>
          </Pressable>
          <Text className="text-white text-2xl font-semibold flex-1" numberOfLines={1}>
            {movieDetails?.title || 'Loading...'}
          </Text>
          
        </View> */}

        <ScrollView
          showsVerticalScrollIndicator={false}
        // refreshControl={
        //   <RefreshControl
        //     refreshing={refreshing}
        //     onRefresh={onRefresh}
        //     tintColor="#c02628"
        //     colors={['#c02628']}
        //   />
        // }
        >
          {/* Movie Banner */}
          <ImageBackground
            source={{
              uri: movieDetails?.main_banner || movieDetails?.main_thumbnail || 'https://via.placeholder.com/1280x720',
            }}
            className="w-full h-[500px] justify-end"
            resizeMode="cover"
          >
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.8)']}
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
              className="absolute inset-0"
            />
            <View className="px-4 pb-10">
              <Text className="text-white text-5xl font-bold mb-4">
                {movieDetails?.title}
              </Text>
              <View className="flex-row items-center flex-wrap gap-4">
                {isTrailerExists && (
                  <Pressable
                    onPress={playTrailer}
                    onFocus={() => handleFocus('trailer')}
                    onBlur={handleBlur}
                    disabled={isPlayActionLoading}
                  >
                    <Animated.View
                      style={trailerButtonAnimatedStyle}
                      className="flex-row items-center bg-black/30 border px-6 py-3 rounded-md"
                    >
                      {isPlayActionLoading ? (
                        <ActivityIndicator size="small" color="#ffffff" />
                      ) : (
                        <>
                          <Play size={20} color="white" />
                          <Text className="text-white text-lg font-bold ml-2">Trailer</Text>
                        </>
                      )}
                    </Animated.View>
                  </Pressable>
                )}
                {movieDetails?.status !== 'Schedule' && (
                  <>
                    {isLogged && userMoviePermission && isMovieExists ? (
                      <>
                        <Pressable
                          onPress={playMovie}
                          onFocus={() => handleFocus('play')}
                          onBlur={handleBlur}
                          disabled={isPlayActionLoading}
                        >
                          <Animated.View
                            style={playButtonAnimatedStyle}
                            className="flex-row items-center bg-[#c02628] px-6 py-3 rounded-md"
                          >
                            {isPlayActionLoading ? (
                              <ActivityIndicator size="small" color="#ffffff" />
                            ) : (
                              <>
                                <Play size={20} color="white" />
                                <Text className="text-white text-lg font-bold ml-2">Play</Text>
                              </>
                            )}
                          </Animated.View>
                        </Pressable>
                      </>
                    )
                      : (
                        <Pressable
                          onPress={handleBuyNow}
                          onFocus={() => handleFocus('buy')}
                          onBlur={handleBlur}
                        >
                          <Animated.View
                            style={buyButtonAnimatedStyle}
                            className="flex-row items-center bg-[#c02628] px-6 py-3 rounded-md"
                          >
                            <ShoppingBag size={20} color="white" />
                            <Text className="text-white text-lg font-bold ml-2">Buy Now</Text>
                          </Animated.View>
                        </Pressable>
                      )
                    }

                    {/* {isLogged && (
                      <Pressable
                        onPress={handleShare}
                        onFocus={() => handleFocus('share')}
                        onBlur={handleBlur}
                      >
                        <Animated.View
                          style={shareButtonAnimatedStyle}
                          className="flex-row items-center bg-black/30 border px-6 py-3 rounded-md"
                        >
                          <Send size={20} color="white" />
                          <Text className="text-white text-lg font-bold ml-2">Share</Text>
                        </Animated.View>
                      </Pressable>
                    )} */}
                  </>
                )}
              </View>
            </View>
          </ImageBackground>

          {/* Error Messages */}
          {playMovieError && (
            <View className="px-4 pt-4">
              <Errorpanelcardview errorMessages={playMovieError} retry={retryPlayMovie} />
            </View>
          )}
          {playTrailerError && (
            <View className="px-4 pt-4">
              <Errorpanelcardview errorMessages={playTrailerError} retry={retryPlayTrailer} />
            </View>
          )}

          {/* Movie Info */}
          <View className='px-4 pt-6'>
            <Sectionheading title="Details" />
          </View>
          <View className="flex-row px-4 ">
            {/* Left Column: Movie Details */}
            <View className="flex-1 mr-8">
              <Text className="text-gray-200 text-md mb-2">
                <Text className="font-bold">
                  Year: {movieDetails?.release_date ? new Date(movieDetails.release_date).getFullYear() : '---'} |{' '}
                  Duration:{' '}
                  {movieDetails?.duration && movieDetails.duration.includes(':')
                    ? `${parseInt(movieDetails.duration.split(':')[0], 10)}h ${parseInt(movieDetails.duration.split(':')[1], 10)}m`
                    : '---'}
                </Text>
              </Text>
              <Text className="text-gray-200 text-md mb-2">
                <Text className="font-bold">Languages:</Text>{' '}
                {movieDetails?.languages?.length > 0 ? movieDetails.languages.join(', ') : '---'}
              </Text>
              <Text className="text-gray-200 text-md mb-2">
                <Text className="font-bold">Genres:</Text>{' '}
                {Array.isArray(movieDetails?.categories)
                  ? movieDetails.categories.map(cat => cat.name).join(', ')
                  : 'N/A'}
              </Text>
              <MovieDescription
                description={movieDetails?.description || movieDetails?.short_description || 'No description available.'}
              />
            </View>

            {/* Right Column: Cast & Crew */}
            <View className="flex-1">
              <Text className="text-white text-xl font-bold mb-3">Cast & Crew</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                className="mb-6"
              >
                {Array.isArray(castDetails) && castDetails.length > 0 ? (
                  castDetails.map(person => (
                    <View key={person.uuid} className="items-center mr-6 w-20">
                      <Image
                        source={{
                          uri: person?.image
                            ? encodeURI(person.image)
                            : 'https://via.placeholder.com/64',
                        }}
                        className="w-16 h-16 rounded-full mb-2 border border-white"
                        resizeMode="cover"
                      />
                      <Text
                        className="text-white text-xs text-center font-semibold"
                        numberOfLines={1}
                      >
                        {person?.name || 'N/A'}
                      </Text>
                      <Text
                        className="text-gray-400 text-xs text-center"
                        numberOfLines={1}
                      >
                        {person?.title || person?.department || 'N/A'}
                      </Text>
                    </View>
                  ))
                ) : (
                  <Text className="text-gray-400 text-base">No cast details available</Text>
                )}
              </ScrollView>
            </View>
          </View>

          {/* More Like This */}
          <View className='px-4 '>
            <Sectionheading title="More Like This" />
          </View>

          <View className="w-full flex flex-row flex-wrap gap-3 mb-5 px-4">
            {movieCarouselList.length === 0
              ? Array.from({ length: 8 }).map((_, index) => (
                <IndividialCardSkeleton key={index} />
              ))
              : movieCarouselList.map(movie => (
                <IndividialMovieCard
                  key={movie.id}
                  movie={movie}
                  navigation={navigation}
                />
              ))}
          </View>
        </ScrollView>

        {/* Buy Now Modal */}
        <Modal
          animationType="fade"
          transparent={true}
          visible={showBuyModal}
          onRequestClose={() => setShowBuyModal(false)}
        >
          <View className="flex-1 justify-center items-center bg-black/60">
            <View className="bg-[#1E1E1E] p-6 rounded-xl w-[80%] max-w-[600px] items-center">
              <Text className="text-white text-md font-semibold mb-4">
                Buy this movie in mobile or web
              </Text>
              <Pressable
                onPress={() => setShowBuyModal(false)}
                onFocus={() => handleFocus('closeBuyModal')}
                onBlur={handleBlur}
              >
                <Animated.View
                  style={closeBuyModalButtonAnimatedStyle}
                  className="bg-[#c02628] px-6 py-3 rounded-md"
                >
                  <Text className="text-white text-lg font-bold">Close</Text>
                </Animated.View>
              </Pressable>
            </View>
          </View>
        </Modal>
      </View>
    </LinearGradient>
  );
};

export default SingleMoviePage;