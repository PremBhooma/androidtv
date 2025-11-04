import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import laughterImg from '../public/laughter.png';
import Sidebar from '../components/Sidebar';
import GradientCard from '../components/GradientCard';
import angerImg from '../public/anger.png';
import courageImg from '../public/courage.png';
import disgustImg from '../public/disgust.png';
import fearImg from '../public/fear.png';
import loveImg from '../public/love.png';
import peaceImg from '../public/peace.png';
import sarrowImg from '../public/sarrow.png';
import wonderImg from '../public/wonder.png';
import Sectionheading from '../components/shared/Sectionheading';
import Moviethumbnail from '../components/shared/Moviethumbnail';
import Movieapi from '../components/api/Movieapi';
import LottieView from 'lottie-react-native';
import Errorpanelcardview from '../components/shared/Errorpanelcardview';
import MovieThumbnail from '../components/shared/Moviethumbnail';
import Skeletongradientcard from '../components/Skeletongradientcard';

const categoryAssets = {
  Laughter: { color: 'rgba(192, 38, 40, 0.7)', image: laughterImg },
  Anger: { color: 'rgba(40, 40, 40, 1)', image: angerImg },
  Courage: { color: 'rgba(192, 38, 40, 0.7)', image: courageImg },
  Disgust: { color: 'rgba(40, 40, 40, 1)', image: disgustImg },
  Fear: { color: 'rgba(192, 38, 40, 0.7)', image: fearImg },
  Love: { color: 'rgba(40, 40, 40, 1)', image: loveImg },
  Peace: { color: 'rgba(192, 38, 40, 0.7)', image: peaceImg },
  Sorrow: { color: 'rgba(40, 40, 40, 1)', image: sarrowImg },
  Wonder: { color: 'rgba(192, 38, 40, 0.7)', image: wonderImg },
};

// --- Main Screen Component ---
const CategoriesPage = ({ navigation }) => {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [focusedCategory, setFocusedCategory] = useState(null);

  const fetchCategories = async () => {
    try {
      setIsLoading(true);
      setError(null);
      console.log('before API-Call');
      const response = await Movieapi.get('/getallcategories');
      if (response.data && response.data.status === 'success') {
        // Combine API data with local assets
        const formattedCategories = response.data.categories.map(cat => ({
          ...cat,
          ...categoryAssets[cat.name], // Add color and image from our map
        }));
        console.log('Data : ', formattedCategories);
        setCategories(formattedCategories);
        return true;
      } else {
        setError(response.data?.message || 'Failed to fetch categories.');
      }
    } catch (err) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const [categoryName, setCategoryName] = useState('');
  const [singleCategoryMovies, setSingleCategoryMovies] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const limit = 50;
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(false);

  const fetchindividualcategoryMovie = useCallback(
    async (category, pageNum = 1, isLoadMore = false) => {
      if (isLoadMore) {
        setIsLoadingMore(true);
      } else {
        setIsInitialLoading(true);
        setSingleCategoryMovies([]);
      }

      try {
        const response = await Movieapi.get(
          'getindividualcategorymoviesfortv',
          {
            params: {
              category: category,
              limit: limit,
              page: pageNum,
            },
            headers: {
              Accept: 'application/json',
            },
          },
        );
        const data = response.data;

        if (data.status === 'success') {
          if (isLoadMore) {
            setSingleCategoryMovies(prevMovies => {
              const existingIds = new Set(prevMovies.map(movie => movie.id));
              const newMovies = data.movies.filter(
                movie => !existingIds.has(movie.id),
              );
              return [...prevMovies, ...newMovies];
            });
          } else {
            setSingleCategoryMovies(data.movies || []);
          }

          setPage(pageNum);
          setHasMore(pageNum < data.totalPages);
          setErrorMessage('');
        } else if (data.status === 'error') {
          let finalresponse = {
            message: data.message,
            server_res: data,
          };
          setErrorMessage(finalresponse);
          if (!isLoadMore) {
            setSingleCategoryMovies([]);
          }
        }
      } catch (error) {
        let finalresponse;
        if (error.response !== undefined) {
          finalresponse = {
            message: error.message,
            server_res: error.response.data,
          };
        } else {
          finalresponse = {
            message: error.message,
            server_res: null,
          };
        }
        setErrorMessage(finalresponse);
        if (!isLoadMore) {
          setSingleCategoryMovies([]);
        }
      } finally {
        if (isLoadMore) {
          setIsLoadingMore(false);
        } else {
          setIsInitialLoading(false);
        }
      }
    },
    [limit],
  );

  const updateCategoryName = name => {
    setCategoryName(name);
    setPage(1); // Reset to first page when category changes
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    if (categoryName) {
      fetchindividualcategoryMovie(categoryName, 1, false);
    }
  }, [categoryName]);

  // Handle scroll for infinite loading
  const handleScroll = event => {
    const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;

    // Check if user has scrolled near the bottom (within 100 pixels)
    const isCloseToBottom =
      layoutMeasurement.height + contentOffset.y >= contentSize.height - 100;

    if (
      isCloseToBottom &&
      hasMore &&
      !isLoadingMore &&
      !isInitialLoading &&
      categoryName
    ) {
      fetchindividualcategoryMovie(categoryName, page + 1, true);
    }
  };

  const handleMoviePress = movie => {
    navigation.navigate('Singlemovie', { uuid: movie.uuid });
  };

  if (error) {
    return (
      <LinearGradient
        colors={['#000000', '#5B0203']}
        className="flex-1 justify-center items-center"
      >
        <Text className="text-red-500 text-2xl">Error: {error}</Text>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={['#000000', '#5B0203']}
      className="flex-1 flex-row"
      style={{ flex: 1 }}
    >
      {/* === 1. Sticky Sidebar (Navigation) === */}
      <Sidebar />

      {/* === 2. Content Area (Scrollable) === */}
      <View className="flex-1">
        <ScrollView
          contentContainerStyle={{ paddingBottom: 20 }}
          onScroll={handleScroll}
          scrollEventThrottle={16}
        >
          <Text className="text-white text-3xl font-bold mb-4 mt-4 pl-4">
            Categories
          </Text>
          
          {/* === Horizontal Category Icons Row (Top Row) === */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mb-3 ml-0"
            contentContainerStyle={{ paddingLeft: 16 }}
          >
            {isLoading ? (
              // 👇 Skeleton version while loading categories
              <>
                {[1, 2, 3, 4, 5].map((i, index) => (
                  <Skeletongradientcard key={i} isLastItem={index === 4} />
                ))}
              </>
            ) : (
              // 👇 Real category cards after loading
              categories.map((cat, index) => {
                const isFocused = focusedCategory === cat.name;
                const isLastItem = index === categories.length - 1;
                return (
                  <GradientCard
                    key={cat.id}
                    item={cat}
                    isFocused={isFocused}
                    isLastItem={isLastItem}
                    onFocus={() => setFocusedCategory(cat.name)}
                    onBlur={() => setFocusedCategory(null)}
                    onPress={() => updateCategoryName(cat.name)}
                  />
                );
              })
            )}
          </ScrollView>

          {/* === Movie Rows (Dynamic Rows) === */}
          {isLoading ? (
            // 👇 Show skeletons for main content while loading categories
            <View className="mt-4 pl-6 w-full">
              <View className="h-8 w-48 bg-gray-700 rounded mb-4"></View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
              >
                {[1, 2, 3, 4, 5, 6, 7].map(item => (
                  <View
                    key={item}
                    className="w-[128px] h-[192px] rounded-sm overflow-hidden mr-3"
                  >
                    <View className="absolute inset-0 rounded-xl overflow-hidden">
                      <LottieView
                        source={require('../public/assets/skeleton.json')}
                        autoPlay
                        loop
                        style={{ width: '100%', height: '100%' }}
                        resizeMode="cover"
                      />
                    </View>
                  </View>
                ))}
              </ScrollView>
            </View>
          ) : categoryName ? (
            <View className="mt-4 px-6 w-full">
              <Sectionheading title={categoryName} />
              <View className="flex-row flex-wrap justify-start gap-x-2 gap-y-4">
                {isInitialLoading ? (
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                  >
                    {[1, 2, 3, 4, 5, 6].map(item => (
                      <View
                        key={item}
                        className="w-[128px] h-[192px] rounded-sm overflow-hidden mr-3"
                      >
                        <View className="absolute inset-0 rounded-xl overflow-hidden">
                          <LottieView
                            source={require('../public/assets/skeleton.json')}
                            autoPlay
                            loop
                            style={{ width: '100%', height: '100%' }}
                            resizeMode="cover"
                          />
                        </View>
                      </View>
                    ))}
                  </ScrollView>
                ) : errorMessage ? (
                  <View className="px-6 w-full">
                    <Errorpanelcardview
                      errorMessages={errorMessage}
                      retry={() =>
                        fetchindividualcategoryMovie(categoryName, 1, false)
                      }
                    />
                  </View>
                ) : singleCategoryMovies.length === 0 ? (
                  <View className="flex flex-row justify-center items-center h-[150px] bg-[#222] w-full">
                    <Text className="text-white font-semibold">
                      No movies found.
                    </Text>
                  </View>
                ) : (
                  singleCategoryMovies.map((item, index) => (
                    <View
                      key={`${item.id}-${index}`}
                      className="w-[128px] h-[192px] rounded-lg overflow-hidden"
                    >
                      <MovieThumbnail
                        source={item.main_thumbnail}
                        alt={item.title}
                        style={{ width: 128, height: 192 }}
                        onPress={() => handleMoviePress(item)}
                      />
                    </View>
                  ))
                )}
              </View>
              {/* Loading indicator for infinite scroll */}
              {isLoadingMore && (
                <View className="flex justify-center items-center mt-4 py-4">
                  <ActivityIndicator size="large" color="#E50914" />
                  <Text className="text-white mt-2">
                    Loading more movies...
                  </Text>
                </View>
              )}
            </View>
          ) : (
            categories.map(cat => {
              const catMovies = cat.movies;
              return (
                <View key={cat.id} className="mb-3" style={{ paddingLeft: 16 }}>
                  <Sectionheading title={cat.name} />
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {catMovies && catMovies.length > 0 ? (
                      catMovies.map((movie, idx) => (
                        <Moviethumbnail
                          source={movie.main_thumbnail}
                          alt={`${movie.title}-${cat.name}`}
                          key={`${cat.name}-${idx}`}
                          onPress={() => handleMoviePress(movie)}
                        />
                      ))
                    ) : (
                      <View className="flex flex-row justify-center items-center h-[150px] bg-[#222] w-full">
                        <Text className="text-white font-semibold">
                          No movies in this category.
                        </Text>
                      </View>
                    )}
                  </ScrollView>
                </View>
              );
            })
          )}
        </ScrollView>
      </View>
    </LinearGradient>
  );
};

export default CategoriesPage;