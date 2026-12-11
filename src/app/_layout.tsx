import { FlatList, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../../global.css"

export default function RootLayout() {

  const properties =[
    {id:1, title:"2bhk Apartment", city:"New York", price: "$2000"},
    {id:2, title:"3bhk Apartment", city:"Los Angeles", price: "$3000"},
    {id:3, title:"4bhk Apartment", city:"Chicago", price: "$4000"},
    {id:4, title:"2bhk Apartment", city:"New York", price: "$2000"},
    {id:5, title:"3bhk Apartment", city:"Los Angeles", price: "$3000"},
    {id:6, title:"4bhk Apartment", city:"Chicago", price: "$4000"},
    {id:7, title:"2bhk Apartment", city:"New York", price: "$2000"},
    {id:8, title:"3bhk Apartment", city:"Los Angeles", price: "$3000"},
    {id:9, title:"4bhk Apartment", city:"Chicago", price: "$4000"},
  ]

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

          <FlatList 
          data={properties} 
          keyExtractor={(item)=> item.id} 
          contentContainerStyle={{ padding: 16 }}
          renderItem={({item})=>(
            <View style={{ marginBottom: 16 , padding: 16, backgroundColor: "#f0f0f0", borderWidth:1,borderColor: "#ccc", borderRadius: 8 }}>
              <Text style={{fontWeight:"bold"}}>{item.title}</Text>
              <Text style={{color: "#666"}}>{item.city}</Text>
              <Text style={{color: "#2563eb"}}>{item.price}</Text>
            </View>
          )}
          />

          

     
    </SafeAreaView>
  );
}
