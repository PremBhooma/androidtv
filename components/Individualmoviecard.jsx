import React, { useState, useCallback } from "react";
import {
    View,
    Text,
    Image,
    Pressable,
} from "react-native";
import {
    Play,
} from "lucide-react-native";
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';

const Individualmoviecard = ({ movie, navigation }) => {
    const [isFocused, setIsFocused] = useState(false);

    const handleFocus = useCallback(() => setIsFocused(true), []);
    const handleBlur = useCallback(() => setIsFocused(false), []);

    // Animated style for the card container
    const cardAnimatedStyle = useAnimatedStyle(() => ({
        borderColor: withTiming(
            isFocused ? '#c02628' : 'transparent',
            { duration: 200 }
        ),
        borderWidth: isFocused ? 2 : 0,
    }));

    // Animated style for the play button
    const playButtonAnimatedStyle = useAnimatedStyle(() => ({
        backgroundColor: withTiming(
            isFocused ? '#c02628' : '#5b5b5b',
            { duration: 200 }
        ),
    }));

    return (
        <Pressable
            onPress={() => navigation.navigate("Singlemovie", { uuid: movie.uuid })}
            onFocus={handleFocus}
            onBlur={handleBlur}
        >
            <Animated.View
                style={cardAnimatedStyle}
                className="bg-[#2f2f2f] rounded-lg flex-col w-44 mr-2 overflow-hidden h-[280px]"
            >
                <Image
                    source={{ uri: movie.main_banner || "https://via.placeholder.com/300x400" }}
                    className="w-full h-32 rounded-t-lg"
                    resizeMode="cover"
                />
                <View className="p-2 flex-col gap-2 flex-1">
                    <Text className="text-white text-sm font-medium" numberOfLines={1}>
                        {movie.title}
                    </Text>
                    <Text className="text-white/90 text-xs font-['Poppins']" numberOfLines={1}>
                        {new Date(movie.release_date).getFullYear()} •{" "}
                        <Text className="text-white font-[300]">
                            {movie?.duration && movie.duration.includes(":")
                                ? `${parseInt(movie.duration.split(":")[0], 10)}h ${parseInt(movie.duration.split(":")[1], 10)}m`
                                : "---"}
                        </Text>
                        {movie?.languages?.length > 0 && (
                            <>
                                {" • "}
                                {movie.languages.join(", ")}
                            </>
                        )}
                    </Text>
                    <Text className="text-white/80 text-xs font-['Poppins']" numberOfLines={3}>
                        {movie.short_description || "No description available."}
                    </Text>
                </View>
                <View className="pb-4 px-4">
                    <Animated.View
                        style={playButtonAnimatedStyle}
                        className="w-full h-10 rounded-lg flex-row items-center justify-center"
                    >
                        <Text className="text-white text-sm font-semibold mr-2">Play Now</Text>
                        <Play size={16} color="white" />
                    </Animated.View>
                </View>
            </Animated.View>
        </Pressable>
    );
};

export default Individualmoviecard;

// import React, { useState, useCallback } from "react";
// import {
//     View,
//     Text,
//     Image,
//     Pressable,
// } from "react-native";
// import {
//     Play,
// } from "lucide-react-native";
// import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';

// const Individualmoviecard = ({ movie, navigation }) => {
//     const [isFocused, setIsFocused] = useState(false);

//     const handleFocus = useCallback(() => setIsFocused(true), []);
//     const handleBlur = useCallback(() => setIsFocused(false), []);

//     // Animated style for the card container
//     const cardAnimatedStyle = useAnimatedStyle(() => ({
//         transform: [
//             { scale: withTiming(isFocused ? 1.08 : 1, { duration: 200 }) }
//         ],
//         borderColor: withTiming(
//             isFocused ? '#ffffff' : 'transparent',
//             { duration: 200 }
//         ),
//         borderWidth: isFocused ? 2 : 0,
//     }));

//     // Animated style for the play button
//     const playButtonAnimatedStyle = useAnimatedStyle(() => ({
//         backgroundColor: withTiming(
//             isFocused ? '#c02628' : '#5b5b5b',
//             { duration: 200 }
//         ),
//     }));

//     return (
//         <Pressable
//             onPress={() => navigation.navigate("Singlemovie", { uuid: movie.uuid })}
//             onFocus={handleFocus}
//             onBlur={handleBlur}
//         >
//             <Animated.View
//                 style={cardAnimatedStyle}
//                 className="bg-[#2f2f2f] rounded-lg flex-col gap-2 w-44 mr-2 overflow-hidden"
//             >
//                 <Image
//                     source={{ uri: movie.main_banner || "https://via.placeholder.com/300x400" }}
//                     className="w-full h-32 rounded-t-lg"
//                     resizeMode="cover"
//                 />
//                 <View className="p-2 flex-col gap-2">
//                     <Text className="text-white text-sm font-medium">
//                         {movie.title.length > 15 ? `${movie.title.slice(0, 10)}...` : movie.title}
//                     </Text>
//                     <Text className="text-white/90 text-xs font-['Poppins']">
//                         {new Date(movie.release_date).getFullYear()} •{" "}
//                         <Text className="text-white font-[300]">
//                             {movie?.duration && movie.duration.includes(":")
//                                 ? `${parseInt(movie.duration.split(":")[0], 10)}h ${parseInt(movie.duration.split(":")[1], 10)}m`
//                                 : "---"}
//                         </Text>
//                         {movie?.languages?.length > 0 && (
//                             <>
//                                 {" • "}
//                                 {movie.languages.join(", ")}
//                             </>
//                         )}
//                     </Text>
//                     <Text className="text-white/80 text-xs font-['Poppins'] line-clamp-3">
//                         {movie.short_description || "No description available."}
//                     </Text>
//                 </View>
//                 <View className="pb-4 px-4 mt-auto">
//                     <Animated.View
//                         style={playButtonAnimatedStyle}
//                         className="w-full h-10 rounded-lg flex-row items-center justify-center px-3"
//                     >
//                         <Text className="text-white text-sm font-semibold mr-2">Play Now</Text>
//                         <Play size={16} color="white" />
//                     </Animated.View>
//                 </View>
//             </Animated.View>
//         </Pressable>
//     );
// };

// export default Individualmoviecard;