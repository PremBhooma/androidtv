import React, { useCallback, useState } from 'react';
import { Image, StyleSheet, TouchableOpacity } from 'react-native';

// --- Movie Poster Component with Focus ---
const MoviePoster = ({ poster, onFocus, onBlur }) => {
    const [isFocused, setIsFocused] = useState(false);

    const handleFocus = useCallback(() => {
        setIsFocused(true);
        onFocus && onFocus();
    }, [onFocus]);

    const handleBlur = useCallback(() => {
        setIsFocused(false);
        onBlur && onBlur();
    }, [onBlur]);

    // Use a large scale for TV focus effect
    const scaleStyle = isFocused ? { transform: [{ scale: 1.08 }] } : {};
    const shadowStyle = isFocused ? styles.focusedShadow : {};

    return (
        <TouchableOpacity
            onFocus={handleFocus}
            onBlur={handleBlur}
            activeOpacity={0.9}
            className={`w-[258px] h-[138px] mr-3 overflow-hidden transition-all duration-300`}
            style={[scaleStyle, shadowStyle]}
        >
            <Image
                source={{ uri: poster.uri }}
                className="w-full h-full"
                resizeMode="cover"
            />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    // Custom drop shadow for the focus effect (simulating the TV glow)
    focusedShadow: {
        shadowColor: '#FFFFFF',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 15,
        elevation: 10, // For Android TV
    },
});

export default MoviePoster