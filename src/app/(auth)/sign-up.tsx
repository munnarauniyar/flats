import { useAuth, useSignUp } from "@clerk/expo";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function SignUp() {
  const { signUp, errors, fetchStatus } = useSignUp();
  const { isSignedIn } = useAuth();

  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");

  const isLoading = fetchStatus === "fetching";

  if(signUp.status === "complete" || isSignedIn)
  {
    return null;
  }


  const onVerifyPress = async ()=>{
    await signUp.verifications.verifyEmailCode({
      code,
    });

    if(signUp.status === "complete"){
       await signUp.finalize({
        navigate: ({decorateUrl})=>{
          const url = decorateUrl("/");
          router.replace(url as any);
        },
       })
    }


  }

  const onSignUpPress = async () => {
    const {error} = await signUp.password({
      emailAddress: email,
      password,
      firstName,
      lastName
    })

    if(error){
      alert(error.message)
      return;
    }

    if(!error) await signUp.verifications.sendEmailCode();
  };

  if(
    signUp.status === "missing_requirements" &&
    signUp.unverifiedFields.includes("email_address") &&
    signUp.missingFields.length === 0
  ){
   return( <View className="flex-1 px-6 py-12 justify-center">
        <Image
          source={require("../../../assets/images/flats.png")}
          className="w-32 h-16  mb-8"
          resizeMode="contain"
        />

        <Text className="text-3xl font-bold text-gray-800 mb-2">
          Verify your Account {""}
        </Text>
        <Text className="text-gray-500 mb-8">We sent an email to {email}</Text>

        
          <TextInput
            className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-4"
            value={code}
            onChangeText={setCode}
            keyboardType="number-pad"
            placeholder="Enter Verification Code"
            placeholderTextColor="#9CA3AF"
          />

          {errors.fields.code &&(
            <Text className="text-red-500 mb-4">
              {errors.fields.code.message}
            </Text>
          )}

          <TouchableOpacity
        onPress={onVerifyPress}
        disabled={isLoading}
        className="w-full bg-blue-600 rounded-xl items-center py-4 mb-4">

          {isLoading ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
            ):
            (<Text className="text-white font-bold text-base">Verify Code</Text>
          )}

        </TouchableOpacity>

        <TouchableOpacity
        onPress={()=> signUp.verifications.sendEmailCode()}
        className="py-2"
        >
          <Text className="text-blue-600">I need a new code</Text>
        </TouchableOpacity>
    
        </View>
  );}







  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      className="bg-white"
      keyboardShouldPersistTaps="handled"
    >
      <View className="flex-1 px-6 py-12 justify-center">
        <Image
          source={require("../../../assets/images/flats.png")}
          className="w-32 h-16  mb-8"
          resizeMode="contain"
        />

        <Text className="text-3xl font-bold text-gray-800 mb-2">
          Create Account
        </Text>
        <Text className="text-gray-500 mb-8">Find your dream home today</Text>

        <View className="flex-row gap-3 mb-4">
          <TextInput
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3"
            value={firstName}
            onChangeText={setFirstName}
            placeholder="First Name"
            placeholderTextColor="#9CA3AF"
          />
          <TextInput
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3"
            value={lastName}
            onChangeText={setLastName}
            placeholder="Last Name"
            placeholderTextColor="#9CA3AF"
          />
        </View>
        <TextInput
          className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-4"
          value={email}
          onChangeText={setEmail}
          placeholder="Email"
          placeholderTextColor="#9CA3AF"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {errors.fields.emailAddress && (
          <Text className="text-red-500 mb-4">
            {errors.fields.emailAddress.message}
          </Text>
        )}

        <TextInput
          className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-4"
          placeholder="Password"
          placeholderTextColor="#9CA3AF"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {errors.fields.password && (
          <Text className="text-red-500 mb-4">
            {errors.fields.password.message}
          </Text>
        )}

        <TouchableOpacity
        onPress={onSignUpPress}
        disabled={isLoading}
        className="w-full bg-blue-600 rounded-xl items-center py-4 mb-4">

          {isLoading ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
            ):
            (<Text className="text-white font-bold text-base">Sign UP</Text>
          )}

        </TouchableOpacity>

        <View className="flex-row justify-center">
            <Text className="text-gray-500">Already have an account? </Text>
            <Link href="/sign-in">
            <Text className="text-blue-600 font-semibold">Sign In</Text>
            </Link>
        </View>

        <View nativeID="clerk-captcha" />
      </View>
    </ScrollView>
  );
}
