import { useEffect, useState } from "react";
import { Text, View, TouchableOpacity, Alert, Image, ScrollView, StyleSheet } from "react-native";
import api from "../services/api";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSafeAreaInsets } from "react-native-safe-area-context";


export default function DetailRecipe({ route, navigation }) {
    const insets = useSafeAreaInsets();
    const { recipeId, mealType, fromJournal } = route.params;
    const [details, setDetails] = useState(null);


    const Alldetails = async () => {
        try {
            const res = await api.get(`/fitness-recipe-detail/${recipeId}`);
            setDetails(res.data);
            console.log(res.data);
        } catch (error) {
            console.log(error.response?.data);
        }
    }



    const addRecipeToJournal = async (mealType) => {
        try {
            const userData = await AsyncStorage.getItem('user');
            const user = JSON.parse(userData);

            const data = {
                user_id: user.id,
                recipe_id: recipeId,
                meal_type: mealType
            };

            console.log(data);
            const res = await api.post('/fitness-add-recipe-journal', data);

            console.log(res.data);

            Alert.alert('Succès', res.data.message);
            // console.log("recipeId =", recipeId);
            // console.log("mealType =", mealType);
            navigation.navigate('NavTabs', {
                screen: 'Meals'
            });

        } catch (error) {
            console.log(error.response?.data);
        }
    }




    useEffect(() => {
        Alldetails();
    }, []);

    return (
        <SafeAreaView
            edges={["top", "bottom", "left", "right"]}
            style={{flex: 1,backgroundColor: "#11140f",}}
        >       
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>

                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="#e2e3da" />
                </TouchableOpacity>

                {details && (
                    <>
                        <Image
                            source={{ uri: details.image }}
                            style={styles.heroImage}
                        />

                        <Text style={styles.title}>{details.nom}</Text>
                        {!!details.description && (
                            <Text style={styles.description}>{details.description}</Text>
                        )}

                        {/* Macros */}
                        <View style={styles.statsGrid}>
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{details.total_calories}</Text>
                                <Text style={styles.statLabel}>Calories</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{details.total_protein}g</Text>
                                <Text style={styles.statLabel}>Protéines</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{details.total_carbs}g</Text>
                                <Text style={styles.statLabel}>Glucides</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{details.total_fats}g</Text>
                                <Text style={styles.statLabel}>Lipides</Text>
                            </View>
                        </View>

                        {/* Ingrédients */}
                        <Text style={styles.sectionTitle}>Ingrédients</Text>
                        <View style={styles.ingredientsCard}>
                            {details.ingredients?.map((ingredient, index) => (
                                <View key={ingredient.id}>
                                    <View style={styles.ingredientRow}>
                                        <View style={styles.ingredientDot} />
                                        <Text style={styles.ingredientText}>
                                            {ingredient.quantity} {ingredient.food.unit} de {ingredient.food.name}
                                        </Text>
                                    </View>
                                    {index < details.ingredients.length - 1 && <View style={styles.ingredientDivider} />}
                                </View>
                            ))}
                        </View>
                    </>
                )}

            </ScrollView>

            {!fromJournal && details && (
                <View style={[
                styles.footer,
                { paddingBottom: insets.bottom + 20 }
            ]}>
                    <TouchableOpacity style={styles.addJournalButton} onPress={() => addRecipeToJournal(mealType)}>
                        <Ionicons name="add-circle-outline" size={20} color="#133800" />
                        <Text style={styles.addJournalButtonText}>Ajouter au journal</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
        </SafeAreaView>
    )

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#11140f",
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 15,
        paddingBottom: 40,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#1e201b",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 16,
    },
    heroImage: {
        width: '100%',
        height: 220,
        borderRadius: 18,
        marginBottom: 16,
    },
    title: {
        fontSize: 24,
        fontWeight: "700",
        color: "#e2e3da",
        marginBottom: 8,
    },
    description: {
        fontSize: 14,
        color: "#c2c9b9",
        lineHeight: 21,
        marginBottom: 20,
    },
    statsGrid: {
        flexDirection: "row",
        justifyContent: "space-between",
        backgroundColor: "#1e201b",
        borderRadius: 16,
        padding: 16,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: "#282b25",
    },
    statItem: {
        alignItems: "center",
    },
    statValue: {
        fontSize: 18,
        fontWeight: "700",
        color: "#a2d582",
        marginBottom: 2,
    },
    statLabel: {
        fontSize: 11,
        color: "#8c9384",
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#e2e3da",
        marginBottom: 12,
    },
    ingredientsCard: {
        backgroundColor: "#1e201b",
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: "#282b25",
    },
    ingredientRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        paddingVertical: 10,
    },
    ingredientDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: "#a2d582",
    },
    ingredientText: {
        fontSize: 14,
        color: "#e2e3da",
    },
    ingredientDivider: {
        height: 1,
        backgroundColor: "#282b25",
    },
    footer: {
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: "#11140f",
        // borderTopWidth: 1,
        // borderTopColor: "#282b25",
    },
    addJournalButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        height: 56,
        borderRadius: 14,
        backgroundColor: "#a2d582",
    },
    addJournalButtonText: {
        fontSize: 15,
        fontWeight: "700",
        color: "#133800",
    },
});