import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from '@clerk/expo';
import { useRouter } from 'expo-router';

export default function Profile() {

  const router = useRouter();

  const {signOut} = useAuth();

  const handleSignout = async ()=>{

    try{
      await signOut();
      router.replace("/sign-in");
    }catch(error){
      console.error("Eroor signing out:", error);
    }
  }

  return (
    <SafeAreaView className="flex-1 p-4 bg-white">
        <Text>Profile</Text>

        <TouchableOpacity
        onPress={handleSignout}
        >
          <Text>Sign Out</Text>
        </TouchableOpacity>
    </SafeAreaView>
  )
}