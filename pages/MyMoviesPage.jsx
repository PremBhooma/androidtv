import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Sidebar from '../components/Sidebar';
import Moviethumbnail from '../components/shared/Moviethumbnail';

const myMoviesPosters = [
    { id: 1, uri: 'https://res.cloudinary.com/dgwskqa59/image/upload/v1738213386/0-2x3_fwfekf.jpg' },
    { id: 2, uri: 'https://res.cloudinary.com/dgwskqa59/image/upload/v1738213108/0-2x3_cxtynu.jpg' },
    { id: 3, uri: 'https://res.cloudinary.com/dgwskqa59/image/upload/v1738213386/0-2x3_fwfekf.jpg' },
    { id: 4, uri: 'https://res.cloudinary.com/dgwskqa59/image/upload/v1738213108/0-2x3_cxtynu.jpg' },
    { id: 5, uri: 'https://res.cloudinary.com/dgwskqa59/image/upload/v1738213386/0-2x3_fwfekf.jpg' },
    { id: 6, uri: 'https://res.cloudinary.com/dgwskqa59/image/upload/v1738213108/0-2x3_cxtynu.jpg' },
    { id: 7, uri: 'https://res.cloudinary.com/dgwskqa59/image/upload/v1738213386/0-2x3_fwfekf.jpg' },
    { id: 8, uri: 'https://res.cloudinary.com/dgwskqa59/image/upload/v1738213108/0-2x3_cxtynu.jpg' },
    { id: 9, uri: 'https://res.cloudinary.com/dgwskqa59/image/upload/v1738213386/0-2x3_fwfekf.jpg' },
    { id: 10, uri: 'https://res.cloudinary.com/dgwskqa59/image/upload/v1738213108/0-2x3_cxtynu.jpg' },
    { id: 11, uri: 'https://res.cloudinary.com/dgwskqa59/image/upload/v1738213386/0-2x3_fwfekf.jpg' },
    { id: 12, uri: 'https://res.cloudinary.com/dgwskqa59/image/upload/v1738213108/0-2x3_cxtynu.jpg' },
    { id: 7, uri: 'https://res.cloudinary.com/dgwskqa59/image/upload/v1738213386/0-2x3_fwfekf.jpg' },
    { id: 18, uri: 'https://res.cloudinary.com/dgwskqa59/image/upload/v1738213108/0-2x3_cxtynu.jpg' },
    { id: 19, uri: 'https://res.cloudinary.com/dgwskqa59/image/upload/v1738213386/0-2x3_fwfekf.jpg' },
    { id: 110, uri: 'https://res.cloudinary.com/dgwskqa59/image/upload/v1738213108/0-2x3_cxtynu.jpg' },
    { id: 111, uri: 'https://res.cloudinary.com/dgwskqa59/image/upload/v1738213386/0-2x3_fwfekf.jpg' },
    { id: 121, uri: 'https://res.cloudinary.com/dgwskqa59/image/upload/v1738213108/0-2x3_cxtynu.jpg' },
];

const MyMoviesPage = ({ navigation }) => {
    const handleMoviePress = (movie) => {
        navigation.navigate('Singlemovie');
    };

    return (
        <LinearGradient
            colors={['#000000', '#5B0203']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            className="flex-1 flex-row"
        >
            <Sidebar />

            <View className="flex-1">

                <ScrollView contentContainerStyle={{ paddingBottom: 10, paddingTop: 6 }} showsVerticalScrollIndicator={false}>
                    <View className="flex-row justify-between items-center mb-3">
                        <Text className="text-[#c02628] text-2xl font-bold mb-2 ml-3">My Movies</Text>
                        <Text className="text-gray-400 text-lg mr-3">
                            Visit <Text className="text-[#C02628]">https://uat.bookmytheatre.com</Text> for more information
                        </Text>
                    </View>

                    <View className="flex-row flex-wrap gap-y-3 justify-between">
                        {myMoviesPosters.map((poster, index) => (
                            <Moviethumbnail
                                source={poster.uri}
                                alt={"movie"}
                                key={index}
                                onPress={() => handleMoviePress(poster)}
                            />
                        ))}
                    </View>

                </ScrollView>
            </View>
        </LinearGradient>
    );
};

export default MyMoviesPage;