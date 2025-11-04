import { View, Image, Pressable, Animated } from 'react-native';
import React, { useRef } from 'react';

const MovieThumbnail = ({ source, style, alt, onPress }) => {
    const defaultStyle = { width: 128, height: 192 };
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
            onPress={onPress}
            className="items-center mr-3 overflow-hidden rounded-lg"
        >
            <Animated.View
                className="rounded-lg overflow-hidden shadow-md bg-white"
                style={{ transform: [{ scale: scaleAnim }] }}
            >
                <Image
                    source={{ uri: source }}
                    style={style ? style : defaultStyle}
                    alt={alt}
                    resizeMode="cover"
                />
            </Animated.View>
        </Pressable>
    );
};

export default MovieThumbnail;