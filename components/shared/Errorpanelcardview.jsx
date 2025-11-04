
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { AlertCircle } from "lucide-react-native";

function Errorpanelcardview({ errorMessages, retry }) {
  if (!errorMessages) return null;

  return (
    <View className="bg-red-500/10 border border-red-400 rounded-lg p-4 mt-4">
      <View className="flex-row items-center">
        <AlertCircle size={22} color="#FF4444" />
        <Text className="ml-2 text-red-400 font-semibold flex-1">
          {typeof errorMessages === "string"
            ? errorMessages
            : "Something went wrong. Please try again later."}
        </Text>
      </View>

      {retry && (
        <TouchableOpacity
          className="mt-3 bg-red-500 px-3 py-2 rounded-lg self-end"
          onPress={retry}
        >
          <Text className="text-white font-medium">Retry</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

export default Errorpanelcardview;
