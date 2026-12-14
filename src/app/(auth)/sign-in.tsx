import { useSignIn} from "@clerk/expo";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function SignIn() {
  const { signIn, errors, fetchStatus } = useSignIn();

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");

  const isLoading = fetchStatus === "fetching";

  


  const onVerifyPress = async ()=>{
    await signIn.mfa.verifyEmailCode({
      code,
    });

    if(signIn.status === "complete"){
       await signIn.finalize({
        navigate: ({session,decorateUrl})=>{

          if(session.currentTask)
          {
            console.log(session?.currentTask);
            return;

          }
          const url = decorateUrl("/");
          router.replace(url as any);
        },
       })
    }

  


  }

  const onSignInPress = async () => {
    const {error} = await signIn.password({
      emailAddress: email,
      password,
      
    })

    if(error){
      alert(error.message)
      return;
    }

    if(signIn.status === "complete"){
       await signIn.finalize({
        navigate: ({session,decorateUrl})=>{

          if(session.currentTask)
          {
            console.log(session?.currentTask);
            return;

          }
          const url = decorateUrl("/");
          router.replace(url as any);
        },
       })
    }else if(signIn.status === "needs_second_factor"){
      await signIn.mfa.sendPhoneCode();
    }else if(signIn.status ==="needs_client_trust"){
      const emailCodeFactor = signIn.supportedFirstFactors.find(
        (factor) => factor.strategy === "email_code",
      );

      if(emailCodeFactor)
      {
        await signIn.mfa.sendEmailCode();
      }
    }else{
      console.error("sign in not complete:", signIn);
    };
  }
    

  if(signIn.status === "needs_client_trust")
    {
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
      onPress={()=> signIn.mfa.sendEmailCode()}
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
          Welcome Back
        </Text>
        <Text className="text-gray-500 mb-8">Sign in to your account</Text>

      
        <TextInput
          className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-4"
          value={email}
          onChangeText={setEmail}
          placeholder="Email"
          placeholderTextColor="#9CA3AF"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {errors.fields.identifier && (
          <Text className="text-red-500 mb-4">
            {errors.fields.identifier.message}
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
        onPress={onSignInPress}
        disabled={isLoading}
        className="w-full bg-blue-600 rounded-xl items-center py-4 mb-4">

          {isLoading ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
            ):
            (<Text className="text-white font-bold text-base">Sign In</Text>
          )}

        </TouchableOpacity>

        <View className="flex-row justify-center">
            <Text className="text-gray-500">Don&apos;t have an account? </Text>
            <Link href="/sign-up">
            <Text className="text-blue-600 font-semibold">Sign Up</Text>
            </Link>
        </View>

        <View nativeID="clerk-captcha" />
      </View>
    </ScrollView>
  );
}
