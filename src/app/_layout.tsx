import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={{ padding: 16 }}>
        <Text>Welcome to the App</Text>
        <TextInput
          placeholder="Search City..."
          placeholderTextColor="#999"
          style={{
            borderWidth: 1,
            borderColor: "#ccc",
            borderRadius: 8,
            padding: 10,
            marginTop: 16,
          }}
        />

        <TouchableOpacity>
          <Text
          onPress={()=>alert("Searching...")}
          style={{
            backgroundColor: "#007AFF",
            color: "#fff",
            padding: 10,
            borderRadius: 8,
            alignItems: "center",
            textAlign: "center",
            marginTop: 16,
          }}
          >Search</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
