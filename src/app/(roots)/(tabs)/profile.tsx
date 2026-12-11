import { View, Text } from 'react-native'
import React from 'react'
import { SafeAreaView } from "react-native-safe-area-context";

export default function Profile() {
  return (
    <SafeAreaView className="flex-1 p-4 bg-white">
        <Text>Profile</Text>
    </SafeAreaView>
  )
}