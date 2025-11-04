import React from 'react';
import { View, ActivityIndicator, StyleSheet, Text } from 'react-native';

function Loadingeffect() {
    return (
        <View className="flex-1 items-center justify-center absolute w-full h-full bg-black/30 z-[1000]">
            <View className='flex flex-col items-center justify-center bg-[#fff] p-10 gap-y-3 rounded-lg w-[500px]'>
                <ActivityIndicator size="large" color="#621012" />
                <Text className="font-semibold text-[#000]">Please Wait....</Text>
            </View>
        </View>
    );
}

export default Loadingeffect;

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.7)', // Black with opacity
        position: 'absolute',
        width: '100%',
        height: '100%',
        zIndex: 100,
    },
});
