import { View, Text, Image, ScrollView } from 'react-native'
import React from 'react'


export default function SignUp() {
  return <ScrollView contentContainerStyle={{ flexGrow: 1 }} 
  className="bg-white"
  keyboardShouldPersistTaps="handled"
  >
    <View className="flex-1 px-6 py-12 justify-center">
    <Image
    source={require('../../../assets/images/kribb.png')}
    className="w-32 h-16  mb-8"
    resizeMode="contain"
    />
    
    <Text className="text-3xl font-bold text-gray-800 mb-2">Create Account</Text>
    </View>
  </ScrollView>
}