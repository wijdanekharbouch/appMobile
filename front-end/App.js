import { View } from "react-native";
import RegisterAuth from "./screens/auth/register-auth";
import LoginAuth from "./screens/auth/login-auth";
import Home from "./screens/home";
import Index2 from "./screens/index2";
import Question1 from "./screens/questions/Question1";
import Question2 from "./screens/questions/Question2";
import Question3 from "./screens/questions/Question3";
import Question4 from "./screens/questions/Question4";
import Workout from "./screens/workout";
import Food from "./screens/food";
import Meals from "./screens/meal";
import Search from "./screens/search";
import CreateMeal from "./screens/createMeal";
import AddIngredient from "./screens/addIngredientsTorecipe";
import Recipes from "./screens/recipes";
import DetailRecipe from "./screens/detailsRecipe";
import Profile from "./screens/profile";
import WorkoutDay from "./screens/WorkoutDay";
import EditProfile from "./screens/EditProfile";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from "react";
import SplashScreen from "./screens/SplashScreen";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

export default function App() {
    
    const [loading,setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => {
        setLoading(false);
        },3000);
    },[]);

  if (loading) {
    return <SplashScreen />;
}



    function NavTabs() {
        const insets = useSafeAreaInsets();
        return (
            <Tab.Navigator initialRouteName="Index2" safeAreaInsets={{ bottom: 0 }}
                screenOptions={({ route }) => ({
                    headerShown: false,
                    tabBarIcon: ({ focused, color, size }) => {
                        let iconName;

                        if (route.name === "Index2") {
                            iconName = focused ? "home" : "home-outline";
                        } else if (route.name === "Workout") {
                            iconName = focused ? "barbell" : "barbell-outline";
                        }  else if (route.name === "Meals") {
                            iconName = focused ? "book" : "book-outline";
                        }
                        else if (route.name === "Food") {
                            iconName = focused ? "restaurant" : "restaurant-outline";
                        } 
                        else if (route.name === "Profile") {
                            iconName = focused ? "person" : "person-outline";
                        }

                        return <Ionicons name={iconName} size={size} color={color} />;
                    },
                    tabBarLabel: (() => {
                        if (route.name === "Index2") return "Home";
                        if (route.name === "Workout") return "Workouts";
                        if (route.name === "Meals") return "Journal";
                        if (route.name === "Food") return "Nutrition";
                        if (route.name === "Profile") return "Profile";
                        return route.name;
                    })(),
                    tabBarActiveTintColor: "#a2d582",
                    tabBarInactiveTintColor: "#8c9384",
                    tabBarStyle: {
                        backgroundColor: "#11140f",
                        borderTopWidth: 1,
                        borderTopColor: "#282b25",
                        height: 60 + insets.bottom,
                        paddingTop: 6,
                        paddingBottom:
                        insets.bottom > 0
                        ? insets.bottom
                        : 10,
                
                    },
                    tabBarLabelStyle: {
                        fontSize: 11,
                        fontWeight: "600",
                    },
                })}
            >

                <Tab.Screen name="Index2" component={Index2} />
                <Tab.Screen name="Workout" component={Workout} />
                <Tab.Screen name="Meals" component={Meals} />
                <Tab.Screen name="Food" component={Food} />
                <Tab.Screen name="Profile" component={Profile} />
            </Tab.Navigator>
        )
    }

    return (
        <SafeAreaProvider>
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }} >
                <Stack.Screen initialRouteName="Home" name="Home" component={Home} />
                <Stack.Screen name="RegisterAuth" component={RegisterAuth} />
                <Stack.Screen name="LoginAuth" component={LoginAuth} />
                <Stack.Screen name="NavTabs" component={NavTabs} />
                <Stack.Screen name="Question1" component={Question1} />
                <Stack.Screen name="Question2" component={Question2} />
                <Stack.Screen name="Question3" component={Question3} />
                <Stack.Screen name="Question4" component={Question4} />
                <Stack.Screen name="Search" component={Search} />
                <Stack.Screen name="CreateMeal" component={CreateMeal} />
                <Stack.Screen name="AddIngredient" component={AddIngredient} />
                <Stack.Screen name="Recipes" component={Recipes} />
                <Stack.Screen name="DetailRecipe" component={DetailRecipe} />
                <Stack.Screen name="WorkoutDay" component={WorkoutDay} />
                <Stack.Screen name="EditProfile" component={EditProfile} />
            </Stack.Navigator>
        </NavigationContainer>
        </SafeAreaProvider>
    )
}