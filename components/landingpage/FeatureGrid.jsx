// import React from 'react';
// import { View, Text, StyleSheet } from 'react-native';

// const features = [
//     {
//         icon: '🚀',
//         title: 'Stream. Share. Earn. Power in your hands',
//         desc: 'Share a Movie and earn 30% of the net revenue when someone watches via your link. Get paid quarterly, 90% each term and a 10% bonus every March 31st.',
//     },
//     {
//         icon: '🌍',
//         title: 'Fair prices, Everywhere. Cinema Without Borders.',
//         desc: 'Your location should never limit your passion for cinema. Our genbased pricing ensures world-class films are affordable and accessible.',
//     },
//     {
//         icon: '💸',
//         title: 'Your Wallet is Legit. Instant, Clear, Secure.',
//         desc: 'No delays. Track every rupee in real-time through our blockchain-secured wallet. Total trust. Always transparent.',
//     },
//     {
//         icon: '🎬',
//         title: 'Back Creators. Shape Tomorrow',
//         desc: 'Each ticket you help move is more than a number. It’s direct support to those making cinema happen. A creator-powered revolution.',
//     },
// ];

// const FeatureGrid = () => {
//     console.log("FeatureGrid Rendered")
//     return (
//         <View style={styles.section}>
//             <Text style={styles.heading}>Why Book My Theatre?</Text>
//             <View style={styles.grid}>
//                 {features.map((f, idx) => (
//                     <View key={idx} style={styles.card}>
//                         <Text style={styles.icon}>{f.icon}</Text>
//                         <Text style={styles.title}>{f.title}</Text>
//                         <Text style={styles.desc}>{f.desc}</Text>
//                     </View>
//                 ))}
//             </View>
//         </View>
//     )
// }



// const styles = StyleSheet.create({
//     section: {
//         marginTop: 24,
//         paddingHorizontal: 24,
//     },
//     heading: {
//         color: '#fff',
//         fontSize: 22,
//         fontWeight: 'bold',
//         marginBottom: 16,
//     },
//     grid: {
//         flexDirection: 'row',
//         flexWrap: 'wrap',
//         justifyContent: 'space-between',
//     },
//     card: {
//         backgroundColor: '#1a0707',
//         borderRadius: 16,
//         padding: 18,
//         width: '48%',
//         marginBottom: 16,
//     },
//     icon: {
//         fontSize: 32,
//         marginBottom: 8,
//     },
//     title: {
//         color: '#ffcc00',
//         fontSize: 16,
//         fontWeight: 'bold',
//         marginBottom: 6,
//     },
//     desc: {
//         color: '#fff',
//         fontSize: 14,
//     },
// });

// export default FeatureGrid;

import React from 'react';
import { View, Text } from 'react-native';
import Sectionheading from '../shared/Sectionheading';

const features = [
    {
        icon: '🚀',
        title: 'Stream. Share. Earn. Power in your hands',
        desc: 'With Book My Theater, Share a Movie and earn 30% of the net revenue when someone watches via your link (post transaction and servers fees). our patented model ensures you get paid quarterly, 90% each term and a 10% bonus every march 31st.',
    },
    {
        icon: '🌍',
        title: 'Fair prices, Everywhere. Cinema Without Borders.',
        desc: 'Your location should never limit your passion for cinema. Our genbased pricing ensures that whether you’ re in new york or nairobi, watching world-class films is affordable and accessible, respecting local economies without compromising quality.',
    },
    {
        icon: '💸',
        title: 'Your Wallet is Legit. Instant, Clear, Secure.',
        desc: 'No delays. No fine print. Track every rupee in real-time through our blockchain- secured wallet. View earnings, see transaction, and withdraw on your terms. Total control Total trust. Always transparent.',
    },
    {
        icon: '🎬',
        title: 'Back Creators. Shape Tomorrow',
        desc: 'Each ticket you help move is more than a number. It’s direct support to those making cinema happen.This is more than streaming. It’s a creator-powered revolution.',
    },
];

const FeatureGrid = () => {
    console.log("FeatureGrid Rendered");

    return (
        <View className="mt-6 px-6">
            <Sectionheading
                title="Why Book My Theatre?"
            />
            <View>
                <View className="flex-row flex-wrap justify-between">
                    {features.map((f, idx) => (
                        <View
                            key={idx}
                            className="flex flex-col items-center bg-[#eee6e6] rounded-2xl p-[18px] w-[23%] mb-4"
                        >
                            <Text className="text-[20px] mb-2 text-[#772728]">
                                {f.icon}
                            </Text>
                            <Text className="text-[#000] text-base text-center font-bold mb-1.5">
                                {f.title}
                            </Text>
                            <Text className="text-black/50 text-[14px]  text-justify">
                                {f.desc}
                            </Text>
                        </View>
                    ))}
                </View>
            </View>

        </View>
    );
};

export default FeatureGrid;
