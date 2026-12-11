import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

const tabs = [
  { name: "home", title: "Home", icon: "home" },
  { name: "search", title: "Search", icon: "search" },
  { name: "saved", title: "Saved", icon: "heart" },
  { name: "profile", title: "Profile", icon: "person" },
] as const;


export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: "#2563eb" }}>
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name={tab.icon} color={color} size={size} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}