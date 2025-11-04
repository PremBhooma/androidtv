import React from 'react';
import { View, Text, Pressable } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';

const GradientCard = React.forwardRef(({
    item,
    onFocus,
    onBlur,
    onPress,
    isFocused,
    isLastItem,
}, ref) => {
    const animationConfig = { duration: 100 };

    const containerAnimatedStyle = useAnimatedStyle(() => {
        return {
            borderWidth: withTiming(isFocused ? 2 : 0, animationConfig),
            borderColor: withTiming(isFocused ? '#c02628' : 'transparent', animationConfig),
        };
    });

    const imageAnimatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: withTiming(isFocused ? 1.05 : 1, animationConfig) }],
        };
    });

    return (
        <Pressable
            ref={ref}
            onFocus={onFocus}
            onBlur={onBlur}
            onPress={onPress}
            nextFocusRight={isLastItem ? undefined : 0}
        >
            <Animated.View style={containerAnimatedStyle} className="h-[140px] w-80 mr-6">
                <LinearGradient
                    colors={['rgba(192, 38, 40, 0.7)', '#282828']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    className="flex-1 flex-row items-center p-1 gap-3.5"
                >
                    <Animated.Image
                        source={item.image}
                        className="w-[55%] h-full"
                        resizeMode="cover"
                        style={imageAnimatedStyle}
                    />
                    <View className="w-[45%] justify-center items-start">
                        <Text className="text-white text-[26px] font-extrabold italic">
                            {item.name}
                        </Text>
                    </View>
                </LinearGradient>
            </Animated.View>
        </Pressable>
    );
});

export default GradientCard;