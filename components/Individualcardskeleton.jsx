import { View } from "react-native";

const Individualcardskeleton = () => (
    <View className="bg-[#2f2f2f] rounded-lg flex-col gap-2 w-44 h-72 mr-4">
        <View className="w-full h-32 bg-gray-700 rounded-t-lg" />
        <View className="p-4">
            <View className="h-4 bg-gray-700 rounded w-3/4 mb-2" />
            <View className="h-3 bg-gray-700 rounded w-1/2 mb-2" />
            <View className="h-3 bg-gray-700 rounded w-full" />
            <View className="h-3 bg-gray-700 rounded w-3/4 mt-1" />
        </View>
    </View>
);

export default Individualcardskeleton;