// import React, { useState, useEffect } from 'react';
// import { View, ScrollView, TextInput, Text, Pressable } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import Sidebar from '../components/Sidebar';
// import { IconSearch } from '@tabler/icons-react-native';
// import { useNavigation } from '@react-navigation/native';
// import Movieapi from '../components/api/Movieapi'
// import MovieThumbnail from '../components/shared/Moviethumbnail';
// import Errorpanelcardview from '../components/shared/Errorpanelcardview';
// import LottieView from 'lottie-react-native';

// const keyboardRows = [
//     ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
//     ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
//     ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', '@'],
//     ['z', 'x', 'c', 'v', 'b', 'n', 'm', '␣', '.', '⌫']
// ];

// const Searchmoviepage = () => {
//     const [searchQuery, setSearchQuery] = useState('');
//     const [focusedButton, setFocusedButton] = useState("textinput");
//     const navigation = useNavigation();

//     const handleKeyPress = (key) => {
//         if (key === '⌫') {
//             setSearchQuery(prev => prev.slice(0, -1));
//         } else if (key === '␣') {
//             // create space in search query
//             setSearchQuery(prev => prev + " ");
//         }
//         else {
//             setSearchQuery(prev => prev + key);
//         }
//     };

//     const handleMoviePress = (movie) => {
//         console.log('Movie pressed:', movie.title);
//         navigation.navigate('Singlemovie');
//     };

//     const [searchResults, setSearchResults] = useState([]);
//     const [page, setPage] = useState(1);
//     const [hasMore, setHasMore] = useState(false);
//     const [totalCount, setTotalCount] = useState(0);
//     const limit = 4;
//     const [isLoadingEffect, setIsLoadingEffect] = useState(false);
//     const [errorMessage, setErrorMessage] = useState('');

//     useEffect(() => {
//         setPage(1);
//         setSearchResults([]);
//     }, [searchQuery]);

//     const fetchMovies = async () => {
//         setIsLoadingEffect(true);
//         setErrorMessage('');

//         try {
//             const endpoint = searchQuery.trim() === ''
//                 ? `getsearchmovies?page=${page}&limit=${limit}&random=true`
//                 : `getsearchmovies?query=${encodeURIComponent(searchQuery)}&page=${page}&limit=${limit}`;

//             const response = await Movieapi.get(endpoint);
//             const data = response.data;

//             if (data.status === 'success') {
//                 setSearchResults((prev) => {
//                     // For page 1, replace results
//                     // if (page === 1) {
//                     //   return data.results;
//                     // }
//                     // For subsequent pages, filter out duplicates and append
//                     const existingIds = new Set(prev.map(movie => movie.id));
//                     const newMovies = data.results.filter(movie => !existingIds.has(movie.id));
//                     return [...prev, ...newMovies];
//                 });

//                 // Calculate hasMore based on the updated count
//                 const currentCount = page === 1 ? data.results.length : searchResults.length + data.results.length;
//                 setHasMore(data.totalcount > currentCount);
//                 setTotalCount(data.totalcount);
//             } else {
//                 setErrorMessage('No results found');
//                 setSearchResults([]);
//                 setHasMore(false);
//                 setTotalCount(0);
//             }
//         } catch (error) {
//             setErrorMessage('An error occurred while fetching movies');
//             console.error('Error fetching movies:', error);
//             setSearchResults([]);
//             setHasMore(false);
//             setTotalCount(0);
//         } finally {
//             setIsLoadingEffect(false);
//         }
//     };

//     useEffect(() => {
//         fetchMovies();
//     }, [searchQuery, page]);

//     const handleLoadMore = () => {
//         if (!isLoadingEffect && hasMore) {
//             setPage((prevPage) => prevPage + 1);
//         }
//     };

//     return (
//         <LinearGradient
//             colors={['#000000', '#5B0203']}
//             className="flex-1 flex-row"
//         >
//             <Sidebar />

//             <View className="flex-1">
//                 <View className="flex-row h-[35%] bg-transparent">
//                     <View className="flex flex-row gap-3 pt-5 justify-start px-5 w-full">
//                         <View className="relative w-[40%]">
//                             <TextInput
//                                 placeholder='Search movies...'
//                                 placeholderTextColor={'#999'}
//                                 placeholderClassName='text-[10px]'
//                                 focusable={true}
//                                 onFocus={() => setFocusedButton("textinput")}
//                                 onBlur={() => setFocusedButton(null)}
//                                 value={searchQuery}
//                                 onChangeText={setSearchQuery}
//                                 showSoftInputOnFocus={false}
//                                 autoFocus={true} // Additional auto-focus prop
//                                 selectTextOnFocus={true}
//                                 className={`bg-white p-2 rounded-sm text-lg border border-gray-700 pl-12 pr-12 ${focusedButton === "textinput" ? 'border-[#000]' : ''}`}
//                             />

//                             {/* Search Icon - Left */}
//                             <View className="absolute left-3 top-3">
//                                 <IconSearch size={20} color="#737373" />
//                             </View>
//                         </View>
//                         <View className="w-[50%] p-3 bg-[#1d2228]">
//                             <View className="gap-2">
//                                 {keyboardRows.map((row, rowIndex) => (
//                                     <View
//                                         key={rowIndex}
//                                         className="flex-row gap-1.5"
//                                     >
//                                         {row.map((key, keyIndex) => (
//                                             <Pressable
//                                                 key={keyIndex}
//                                                 onPress={() => handleKeyPress(key)}
//                                                 focusable={true}
//                                                 onFocus={() => setFocusedButton(key)}
//                                                 onBlur={() => setFocusedButton(null)}
//                                                 className={`
//                                                 bg-[#2A3139] p-2 rounded w-[30px] h-[33px] items-center justify-center flex-1
//                                                 ${key === '⌫' ? 'bg-[#5B0203] flex-2' : ''} ${focusedButton === key ? 'bg-white' : ''}
//                                             `}
//                                             >
//                                                 <Text className={`text-sm font-bold ${focusedButton === key ? ' text-black' : 'text-white'}`}>
//                                                     {key}
//                                                 </Text>
//                                             </Pressable>
//                                         ))}
//                                     </View>
//                                 ))}
//                             </View>
//                         </View>
//                     </View>
//                 </View>

//                 {/* Bottom Section - Movies Grid */}
//                 <View className="h-[65%]">
//                     <ScrollView contentContainerStyle={{ padding: 15 }}>
//                         <View className="flex-row flex-wrap justify-start gap-y-4">
//                             {isLoadingEffect ? (
//                                 <ScrollView
//                                     horizontal
//                                     showsHorizontalScrollIndicator={false}
//                                     contentContainerStyle={{ paddingLeft: 24 }}
//                                 >
//                                     {[1, 2, 3, 4, 5].map((item) => (
//                                         <View
//                                             key={item}
//                                             className="w-[120px] h-[180px] rounded-lg overflow-hidden mr-2"
//                                         >
//                                             <LottieView
//                                                 source={require("../public/assets/skeleton.json")}
//                                                 autoPlay
//                                                 loop
//                                                 style={{ width: "100%", height: "100%" }}
//                                             />
//                                         </View>
//                                     ))}
//                                 </ScrollView>
//                             ) : errorMessage ? (
//                                 <View className="px-6 w-full">
//                                     <Errorpanelcardview
//                                         errorMessages={errorMessage}
//                                         retry={fetchMovies}
//                                     />
//                                 </View>
//                             ) : searchResults.length === 0 ? (
//                                 <View className="flex flex-row justify-center items-center h-[150px] bg-[#222] w-full">
//                                     <Text className="text-white font-semibold">No movies found.</Text>
//                                 </View>
//                             ) : (
//                                 searchResults.map((item, index) => (
//                                     <View
//                                         key={item.id}
//                                         className="w-[120px] h-[180px] rounded-lg overflow-hidden"
//                                     >
//                                         <MovieThumbnail
//                                             key={item.id}
//                                             source={item.main_thumbnail}
//                                             alt={item.title}
//                                             style={{ width: 160, height: 250 }}
//                                             onPress={() => handleMoviePress(item)}
//                                         />
//                                     </View>
//                                 )
//                                 )
//                             )}
//                         </View>
//                         {hasMore && searchResults.length > 0 && !isLoadingEffect && (
//                             <View className="flex justify-center items-center mt-8">
//                                 <Pressable
//                                     onPress={handleLoadMore}
//                                     // className={`bg-[#E50914] hover:bg-[#c40812] text-white py-3 px-6 rounded-md w-[30%]`}
//                                     className={`rounded-md px-7 py-2.5 mr-3 flex-row items-center justify-center ${focusedButton === 'loadmorebutton'
//                                         ? 'bg-[#E13B3F] border-2 border-[#c0bba4]'
//                                         : 'bg-[#C1272D]'
//                                         }`}
//                                     disabled={isLoadingEffect}
//                                     focusable={true}
//                                     onFocus={() => setFocusedButton("loadmorebutton")}
//                                     onBlur={() => setFocusedButton(null)}
//                                 >
//                                     <Text className='text-white text-center'> Load More</Text>
//                                 </Pressable>
//                             </View>
//                         )}
//                     </ScrollView>
//                 </View>
//             </View>
//         </LinearGradient>
//     );
// };

// export default Searchmoviepage;


import React, { useState, useEffect, useCallback } from 'react';
import { View, ScrollView, TextInput, Text, Pressable, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Sidebar from '../components/Sidebar';
import { IconSearch } from '@tabler/icons-react-native';
import { useNavigation } from '@react-navigation/native';
import Movieapi from '../components/api/Movieapi'
import MovieThumbnail from '../components/shared/Moviethumbnail';
import Errorpanelcardview from '../components/shared/Errorpanelcardview';
import LottieView from 'lottie-react-native';

// Regular keyboard layout
const regularKeyboard = [
    ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l", "@"],
    ["?12", "↑", "z", "x", "c", "v", "b", "n", "m", "⌫"],
    ["Space"]
];

// Special characters keyboard layout
const specialCharsKeyboard = [
    ["!", "@", "#", "$", "%", "^", "&", "*", "(", ")"],
    ["-", "_", "=", "+", "[", "]", "{", "}", "|", "\\"],
    [";", ":", "'", "\"", ",", "<", ".", ">", "/", "?"],
    ["?12", "↑", "`", "~", "¡", "™", "£", "¢", "∞", "⌫"],
    ["Space"]
];

const Searchmoviepage = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [focusedButton, setFocusedButton] = useState("textinput");
    const [isCapsLock, setIsCapsLock] = useState(false);
    const [isSpecialChars, setIsSpecialChars] = useState(false);
    const navigation = useNavigation();

    // Get current keyboard based on state
    const getCurrentKeyboard = () => {
        if (isSpecialChars) {
            return specialCharsKeyboard;
        }
        return regularKeyboard;
    };

    const handleKeyPress = (key) => {
        switch (key) {
            case "⌫":
                setSearchQuery((prev) => prev.slice(0, -1));
                break;
            case "Space":
                setSearchQuery((prev) => prev + " ");
                break;
            case "↑": // Caps lock
                setIsCapsLock(!isCapsLock);
                break;
            case "?12": // Special characters toggle
                setIsSpecialChars(!isSpecialChars);
                break;
            default:
                if (key.length === 1) {
                    const finalKey = isCapsLock && !isSpecialChars ? key.toUpperCase() : key;
                    setSearchQuery((prev) => prev + finalKey);
                }
                break;
        }
    };

    const handleMoviePress = useCallback((movie) => {
        navigation.navigate('Singlemovie', { uuid: movie.uuid });
    }, [navigation]);

    const [searchResults, setSearchResults] = useState([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(false);
    const [totalCount, setTotalCount] = useState(0);
    const limit = 50;
    const [isLoadingEffect, setIsLoadingEffect] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [isLoadingMore, setIsLoadingMore] = useState(false);

    useEffect(() => {
        setPage(1);
        setSearchResults([]);
    }, [searchQuery]);

    const fetchMovies = async (isLoadMore = false) => {
        if (isLoadMore) {
            setIsLoadingMore(true);
        } else {
            setIsLoadingEffect(true);
        }
        setErrorMessage('');

        try {
            const currentPage = isLoadMore ? page + 1 : 1;
            const endpoint = searchQuery.trim() === ''
                ? `getsearchmovies?page=${currentPage}&limit=${limit}&random=true`
                : `getsearchmovies?query=${encodeURIComponent(searchQuery)}&page=${currentPage}&limit=${limit}`;

            const response = await Movieapi.get(endpoint);
            const data = response.data;

            if (data.status === 'success') {
                if (isLoadMore) {
                    // For load more, append results
                    const existingIds = new Set(searchResults.map(movie => movie.id));
                    const newMovies = data.results.filter(movie => !existingIds.has(movie.id));
                    setSearchResults(prev => [...prev, ...newMovies]);
                    setPage(currentPage);
                } else {
                    // For initial load, replace results
                    setSearchResults(data.results);
                    setPage(1);
                }

                // Calculate hasMore
                const currentResultsCount = isLoadMore ? searchResults.length + data.results.length : data.results.length;
                setHasMore(data.totalcount > currentResultsCount);
                setTotalCount(data.totalcount);
            } else {
                if (!isLoadMore) {
                    setErrorMessage('No results found');
                    setSearchResults([]);
                }
                setHasMore(false);
                setTotalCount(0);
            }
        } catch (error) {
            if (!isLoadMore) {
                setErrorMessage('An error occurred while fetching movies');
                setSearchResults([]);
            }
            setHasMore(false);
            setTotalCount(0);
            console.error('Error fetching movies:', error);
        } finally {
            if (isLoadMore) {
                setIsLoadingMore(false);
            } else {
                setIsLoadingEffect(false);
            }
        }
    };

    useEffect(() => {
        if (page === 1 && searchResults.length === 0) {
            fetchMovies(false);
        }
    }, [searchQuery, page]);

    const handleScroll = (event) => {
        const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;

        // Check if user has scrolled near the bottom (within 50 pixels)
        const isCloseToBottom = layoutMeasurement.height + contentOffset.y >= contentSize.height - 50;

        if (isCloseToBottom && hasMore && !isLoadingMore && !isLoadingEffect) {
            fetchMovies(true);
        }
    };

    return (
        <LinearGradient
            colors={['#000000', '#5B0203']}
            className="flex-1 flex-row"
        >
            <Sidebar />

            <View className="flex-1">
                <View className="flex-row h-[43%] bg-transparent">
                    <View className="flex flex-row gap-3 pt-5 justify-start px-5 w-full">
                        <View className="relative w-[45%]">
                            <TextInput
                                placeholder='Search movies...'
                                placeholderTextColor={'#999'}
                                placeholderClassName='text-[10px]'
                                focusable={true}
                                onFocus={() => setFocusedButton("textinput")}
                                onBlur={() => setFocusedButton(null)}
                                value={searchQuery}
                                onChangeText={setSearchQuery}
                                showSoftInputOnFocus={false}
                                autoFocus={true}
                                selectTextOnFocus={true}
                                className={`bg-white p-2 rounded-sm text-lg border border-gray-700 pl-12 pr-12 ${focusedButton === "textinput" ? 'border-[#000]' : ''}`}
                            />

                            {/* Search Icon - Left */}
                            <View className="absolute left-3 top-3">
                                <IconSearch size={20} color="#737373" />
                            </View>
                        </View>
                        <View className="w-[50%] p-3 bg-[#1d2228]">
                            <View className="gap-2">
                                {getCurrentKeyboard().map((row, rowIndex) => (
                                    <View
                                        key={rowIndex}
                                        className="flex-row gap-1.5"
                                    >
                                        {row.map((key, keyIndex) => {
                                            let buttonClass = "bg-[#2A3139] p-2 rounded items-center justify-center flex-1";
                                            let buttonStyle = {};

                                            // Special styling for function keys
                                            if (["?12", "↑", "⌫", "Space"].includes(key)) {
                                                buttonClass += " bg-[#5B0203]";
                                            }

                                            // Focus state
                                            if (focusedButton === key) {
                                                buttonClass += " bg-white";
                                            }

                                            // Adjust dimensions for different keys
                                            if (key === "Space") {
                                                buttonStyle.minHeight = 25;
                                            } else {
                                                buttonStyle.minHeight = 33;
                                                buttonStyle.minWidth = 33;
                                            }

                                            return (
                                                <Pressable
                                                    key={keyIndex}
                                                    onPress={() => handleKeyPress(key)}
                                                    focusable={true}
                                                    onFocus={() => setFocusedButton(key)}
                                                    onBlur={() => setFocusedButton(null)}
                                                    style={[
                                                        buttonStyle,
                                                        key === "Space" && { flex: 1 }
                                                    ]}
                                                    className={buttonClass}
                                                >
                                                    <Text className={`text-sm font-bold ${focusedButton === key ? 'text-black' : 'text-white'}`}>
                                                        {key === "↑" && isCapsLock ? "⇧" : key}
                                                    </Text>
                                                </Pressable>
                                            );
                                        })}
                                    </View>
                                ))}
                            </View>
                        </View>
                    </View>
                </View>

                {/* Bottom Section - Movies Grid */}
                <View className="h-[55%]">
                    <ScrollView
                        contentContainerStyle={{ paddingBlock: 15 }}
                        onScroll={handleScroll}
                        scrollEventThrottle={16}
                    >
                        <View className="flex-row flex-wrap justify-start gap-y-4 gap-x-2">
                            {isLoadingEffect ? (
                                <ScrollView
                                    horizontal
                                    showsHorizontalScrollIndicator={false}
                                    contentContainerStyle={{ paddingLeft: 24 }}
                                >
                                    {[1, 2, 3, 4, 5, 6].map((item) => (
                                        <View
                                            key={item}
                                            className="w-[128px] h-[192px] rounded-lg overflow-hidden mr-2"
                                        >
                                            <LottieView
                                                source={require("../public/assets/skeleton.json")}
                                                autoPlay
                                                loop
                                                style={{ width: "100%", height: "100%" }}
                                                resizeMode="cover"
                                            />
                                        </View>
                                    ))}
                                </ScrollView>
                            ) : errorMessage ? (
                                <View className="px-6 w-full">
                                    <Errorpanelcardview
                                        errorMessages={errorMessage}
                                        retry={() => fetchMovies(false)}
                                    />
                                </View>
                            ) : searchResults.length === 0 ? (
                                <View className="flex flex-row justify-center items-center h-[150px] bg-[#222] w-full">
                                    <Text className="text-white font-semibold">No movies found.</Text>
                                </View>
                            ) : (
                                searchResults.map((movie, idx) => (
                                    <MovieThumbnail
                                        key={`search-movie-${idx}`}
                                        onPress={() => handleMoviePress(movie)}
                                        source={movie.main_thumbnail}
                                        alt={movie.title}
                                        style={{ width: 128, height: 192 }}
                                    />
                                ))
                            )}
                        </View>

                        {/* Loading indicator for infinite scroll */}
                        {isLoadingMore && (
                            <View className="flex justify-center items-center mt-4 py-4">
                                <ActivityIndicator size="large" color="#E50914" />
                                <Text className="text-white mt-2">Loading more movies...</Text>
                            </View>
                        )}

                        {/* Show message when all movies are loaded */}
                        {/* {!hasMore && searchResults.length > 0 && (
                            <View className="flex justify-center items-center mt-4 py-4">
                                <Text className="text-gray-400">All movies loaded</Text>
                            </View>
                        )} */}
                    </ScrollView>
                </View>
            </View>
        </LinearGradient>
    );
};

export default Searchmoviepage;