import { View, Text, TouchableOpacity, Image } from "react-native";
import React from "react";

export default function CategoryCard() {
  return (
    <TouchableOpacity>
      <View className="h-20 w-40 flex-row border border-gray-300 rounded p-1">
        <View className="justify-center">
          {/* <Image source={Sushi} className="w-16 h-16 rounded"/> */}
        </View>
        <View className="items-center flex-1">
          <Text className="text-black font-bold text-lg">Sushi</Text>
          <Text className="text-gray-500 mt-2">3 resturants</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
