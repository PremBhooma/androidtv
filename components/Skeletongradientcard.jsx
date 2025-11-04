// components/shared/SkeletonGradientCard.js
import React from "react";
import { View } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import LottieView from "lottie-react-native";
import { StyleSheet } from "react-native";

const Skeletongradientcard = ({ isLastItem }) => {
  return (
    <View
      className={`h-[140px] w-80 mr-6 rounded-xl overflow-hidden ${
        isLastItem ? "mr-0" : "mr-6"
      }`}
    >
      {/* Gradient background to match real card */}
      <LinearGradient
        colors={["#3a3a3a", "#1e1e1e"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="flex-1 flex-row items-center p-1 gap-3.5 rounded-xl overflow-hidden"
      >
        {/* Left image placeholder */}
        <View className="w-[55%] h-full rounded-lg overflow-hidden bg-[#222]">
        </View>

        {/* Right text placeholder */}
        <View className="w-[45%] h-[60%] justify-center rounded-lg overflow-hidden bg-[#333]">
        </View>
      </LinearGradient>
    </View>
  );
};

export default Skeletongradientcard;
