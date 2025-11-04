import React, { useState } from 'react';
import { View, Text } from 'react-native';

const Sectionheading = ({ title = "Trending Movies" }) => {
    const [textWidth, setTextWidth] = useState(0);

    return (
        <View className="mb-3">
            <View style={{ alignSelf: 'flex-start' }}>
                <Text 
                    className="text-white text-[22px] font-bold"
                    onLayout={(event) => {
                        const { width } = event.nativeEvent.layout;
                        setTextWidth(width);
                    }}
                >
                    {title}
                </Text>
                {/* Underline at 70% of text width */}
                <View 
                    className="h-1 bg-[#D94444] mt-1 rounded-full"
                    style={{ width: textWidth * 0.7 }}
                />
            </View>
        </View>
    );
};

export default Sectionheading;
