
import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import api from "../services/api";
import { Modal } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

export default function AddIngredient({ route, navigation }) {
    const { recipeId } = route.params;
    console.log(recipeId);

    const [searchIngredient, setSearchIngredient] = useState('');
    const [alimentIngredients, setAlimentIngredients] = useState([]);
    const [selectedIngredients, setSelectedIngredients] = useState(null);
    const [quantity, setQuantity] = useState('');



    const filterIngredient = async (text) => {
        setSearchIngredient(text);
        const res = await api.get(`/fitness-search?search=${text}`);
        setAlimentIngredients(res.data)
    }

    const addIngredientRecette = async () => {
        try {
            const data = {
                food_id: selectedIngredients.id,
                quantity: quantity
            };
            const res = await api.post(`/fitness-recipe-ingredient/${recipeId}`, data);
            console.log(res.data);
            setSelectedIngredients(null);
            setQuantity('');
            setSearchIngredient('');
            setAlimentIngredients([]);
        } catch (error) {
            console.log(error.response?.data);
        }
    }

    return (
        <View style={styles.container}>

            {/* En-tête */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="#e2e3da" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Ajouter des ingrédients</Text>
                <View style={{ width: 40 }} />
            </View>

            {/* Barre de recherche */}
            <View style={styles.searchWrapper}>
                <Ionicons name="search-outline" size={20} color="#8c9384" />
                <TextInput
                    style={styles.searchInput}
                    placeholder="rechercher un ingrédient"
                    placeholderTextColor="#8c9384"
                    value={searchIngredient}
                    onChangeText={filterIngredient}
                />
            </View>

            {/* Résultats */}
            <View style={styles.list}>
                {alimentIngredients.map((alimentIngredient) => (
                    <TouchableOpacity
                        key={alimentIngredient.id}
                        style={styles.ingredientCard}
                        onPress={() => { setSelectedIngredients(alimentIngredient) }}
                    >
                        <View style={styles.ingredientIcon}>
                            <Ionicons name="nutrition-outline" size={18} color="#a2d582" />
                        </View>
                        <Text style={styles.ingredientName}>{alimentIngredient.name}</Text>
                        <Ionicons name="add-circle-outline" size={22} color="#8c9384" />
                    </TouchableOpacity>
                ))}
            </View>

            {/* Modal détail ingrédient */}
            <Modal visible={selectedIngredients != null} animationType="slide">
                <View style={styles.modalContainer}>
                    {selectedIngredients && (
                        <>
                            <Text style={styles.modalTitle}>{selectedIngredients.name}</Text>

                            <View style={styles.modalStatsGrid}>
                                <View style={styles.modalStatItem}>
                                    <Text style={styles.modalStatLabel}>Calories</Text>
                                    <Text style={styles.modalStatValue}>{selectedIngredients.calories}</Text>
                                </View>
                                <View style={styles.modalStatItem}>
                                    <Text style={styles.modalStatLabel}>Protéines</Text>
                                    <Text style={styles.modalStatValue}>{selectedIngredients.protein}g</Text>
                                </View>
                                <View style={styles.modalStatItem}>
                                    <Text style={styles.modalStatLabel}>Glucides</Text>
                                    <Text style={styles.modalStatValue}>{selectedIngredients.carbs}g</Text>
                                </View>
                                <View style={styles.modalStatItem}>
                                    <Text style={styles.modalStatLabel}>Lipides</Text>
                                    <Text style={styles.modalStatValue}>{selectedIngredients.fats}g</Text>
                                </View>
                            </View>

                            <Text style={styles.modalPortionText}>Portion : {selectedIngredients.portion}</Text>

                            <Text style={styles.modalLabel}>Nombre de portions</Text>
                            <TextInput
                                style={styles.modalInput}
                                keyboardType="numeric"
                                value={quantity}
                                onChangeText={setQuantity}
                                placeholderTextColor="#8c9384"
                            />

                            <TouchableOpacity style={styles.saveButton} onPress={addIngredientRecette}>
                                <Text style={styles.saveButtonText}>Enregistrer</Text>
                            </TouchableOpacity>
                        </>
                    )}

                    <TouchableOpacity
                        style={styles.closeButton}
                        onPress={() => { setSelectedIngredients(null); setQuantity(''); }}
                    >
                        <Text style={styles.closeButtonText}>Fermer</Text>
                    </TouchableOpacity>
                </View>
            </Modal>

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#11140f",
        paddingHorizontal: 20,
        paddingTop: 60,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 20,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#1e201b",
        alignItems: "center",
        justifyContent: "center",
    },
    headerTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: "#e2e3da",
    },
    searchWrapper: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        height: 52,
        borderRadius: 14,
        backgroundColor: "#1e201b",
        borderWidth: 1,
        borderColor: "#282b25",
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    searchInput: {
        flex: 1,
        color: "#e2e3da",
        fontSize: 15,
    },
    list: {
        marginBottom: 20,
    },
    ingredientCard: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        backgroundColor: "#1e201b",
        borderRadius: 14,
        padding: 14,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: "#282b25",
    },
    ingredientIcon: {
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: "rgba(162,213,130,0.12)",
        alignItems: "center",
        justifyContent: "center",
    },
    ingredientName: {
        flex: 1,
        fontSize: 15,
        fontWeight: "600",
        color: "#e2e3da",
    },
    modalContainer: {
        flex: 1,
        backgroundColor: "#11140f",
        padding: 20,
        paddingTop: 60,
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: "700",
        color: "#e2e3da",
        marginBottom: 20,
    },
    modalStatsGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        backgroundColor: "#1e201b",
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
    },
    modalStatItem: {
        width: '50%',
        marginBottom: 14,
    },
    modalStatLabel: {
        fontSize: 11,
        color: "#8c9384",
        marginBottom: 2,
    },
    modalStatValue: {
        fontSize: 17,
        fontWeight: "700",
        color: "#e2e3da",
    },
    modalPortionText: {
        fontSize: 14,
        color: "#c2c9b9",
        marginBottom: 20,
    },
    modalLabel: {
        fontSize: 14,
        fontWeight: "600",
        color: "#e2e3da",
        marginBottom: 8,
    },
    modalInput: {
        height: 56,
        borderRadius: 12,
        backgroundColor: "#1e201b",
        borderWidth: 1,
        borderColor: "#42493d",
        paddingHorizontal: 16,
        color: "#e2e3da",
        fontSize: 16,
        marginBottom: 20,
    },
    saveButton: {
        height: 56,
        borderRadius: 12,
        backgroundColor: "#a2d582",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 12,
    },
    saveButtonText: {
        fontSize: 15,
        fontWeight: "700",
        color: "#133800",
    },
    closeButton: {
        height: 56,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#42493d",
        alignItems: "center",
        justifyContent: "center",
        marginTop: "auto",
        marginBottom: 20,
    },
    closeButtonText: {
        fontSize: 15,
        fontWeight: "700",
        color: "#e2e3da",
    },
});