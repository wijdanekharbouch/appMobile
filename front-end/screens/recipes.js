import { useEffect, useState } from "react";
import { Text, TouchableOpacity, View, Alert, Modal, TextInput, Image, ScrollView, StyleSheet } from "react-native";
import api from "../services/api";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';


export default function Recipes({ navigation, route }) {
    const [recipes, setRecipes] = useState([]);
    const [userId, setUserId] = useState(null);

    const [editModal, setEditModal] = useState(false);
    const [selectedRecipe, setSelectedRecipe] = useState(null);
    const [nom, setNom] = useState('');
    const [description, setDescription] = useState('');

    const mealType = route.params?.mealType;


    const getUser = async () => {
        try {
            const userData = await AsyncStorage.getItem('user');
            if (userData) {
                const user = JSON.parse(userData);
                setUserId(user.id);
            }

        } catch (error) {
            console.log(error);
        }
    }


    const allRecipes = async (id) => {
        try {
            const res = await api.get(`/fitness-recipe/${id}`);
            setRecipes(res.data);
            console.log(res.data);
        } catch (error) {
            console.log(error.response?.data);
        }
    }

    const openEditModal = (recipe) => {
        setSelectedRecipe(recipe);
        setNom(recipe.nom);
        setDescription(recipe.description);
        setEditModal(true);
    }

    const updateRecipe = async () => {
        try {
            const data = {
                nom,
                description
            };

            await api.put(`/fitness-recipe/${selectedRecipe.id}`, data);
            setEditModal(false);
            allRecipes(userId);
        } catch (error) {
            console.log(error.response?.data);
        }
    }


    const deleteRecipe = async (recipeId) => {
        try {
            await api.delete(`/fitness-recipe/${recipeId}`);
            allRecipes(userId);
        } catch (error) {
            console.log(error.response?.data);
        }
    }


    const confirmDelete = (recipeId) => {
        Alert.alert("Suppression", "Voulez-vous supprimer cette recette ?",
            [
                {
                    text: "Annuler"
                },
                {
                    text: "Supprimer",
                    onPress: () => deleteRecipe(recipeId)
                }
            ]
        );
    }

    useEffect(() => {
        getUser();
    }, []);

    // useEffect(()=>{
    //     if(userId){
    //         allRecipes(userId);
    //     }
    // },[userId]);
    useFocusEffect(
        useCallback(() => {
            if (userId) {
                allRecipes(userId);
            }
        }, [userId])
    );

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>

                {/* En-tête */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="chevron-back" size={24} color="#e2e3da" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Mes repas</Text>
                    <View style={{ width: 40 }} />
                </View>

                {recipes.length === 0 && (
                    <View style={styles.emptyState}>
                        <Ionicons name="restaurant-outline" size={28} color="#8c9384" />
                        <Text style={styles.emptyStateText}>Aucune recette enregistrée</Text>
                    </View>
                )}

                {recipes.map((recipe) => (
                    <View key={recipe.id} style={styles.recipeCard}>

                        <TouchableOpacity
                            style={styles.recipeCardMain}
                            onPress={() => navigation.navigate("DetailRecipe", { recipeId: recipe.id, mealType: mealType })}
                        >
                            <Image
                                source={{ uri: recipe.image }}
                                style={styles.recipeImage}
                            />
                            <Text style={styles.recipeName} numberOfLines={2}>{recipe.nom}</Text>
                        </TouchableOpacity>

                        <View style={styles.recipeActions}>
                            <TouchableOpacity onPress={() => openEditModal(recipe)} style={styles.actionButton}>
                                <Ionicons name="create-outline" size={20} color="#a2d582" />
                            </TouchableOpacity>

                            <TouchableOpacity onPress={() => confirmDelete(recipe.id)} style={styles.actionButton}>
                                <Ionicons name="trash-outline" size={20} color="#e07a7a" />
                            </TouchableOpacity>
                        </View>

                    </View>
                ))}

                <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => navigation.navigate('CreateMeal')}
                >
                    <Ionicons name="add" size={20} color="#133800" />
                    <Text style={styles.addButtonText}>Ajouter recette</Text>
                </TouchableOpacity>

            </ScrollView>

            {/* Modal édition recette */}
            <Modal visible={editModal} animationType="slide">
                <View style={styles.modalContainer}>
                    <Text style={styles.modalTitle}>Modifier recette</Text>

                    <Text style={styles.modalLabel}>Nom</Text>
                    <TextInput
                        style={styles.modalInput}
                        value={nom}
                        onChangeText={setNom}
                        placeholder="Nom"
                        placeholderTextColor="#8c9384"
                    />

                    <Text style={styles.modalLabel}>Description</Text>
                    <TextInput
                        style={[styles.modalInput, { height: 100, textAlignVertical: 'top', paddingTop: 14 }]}
                        value={description}
                        onChangeText={setDescription}
                        placeholder="Description"
                        placeholderTextColor="#8c9384"
                        multiline
                    />

                    <TouchableOpacity style={styles.saveButton} onPress={updateRecipe}>
                        <Text style={styles.saveButtonText}>Enregistrer</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.closeButton} onPress={() => setEditModal(false)}>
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
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 40,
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
        fontSize: 18,
        fontWeight: "700",
        color: "#e2e3da",
    },
    emptyState: {
        alignItems: "center",
        paddingVertical: 40,
        gap: 10,
    },
    emptyStateText: {
        fontSize: 14,
        color: "#c2c9b9",
    },
    recipeCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#1e201b",
        borderRadius: 16,
        padding: 12,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: "#282b25",
    },
    recipeCardMain: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
        gap: 12,
    },
    recipeImage: {
        width: 72,
        height: 72,
        borderRadius: 12,
    },
    recipeName: {
        flex: 1,
        fontSize: 15,
        fontWeight: "700",
        color: "#e2e3da",
    },
    recipeActions: {
        flexDirection: "row",
        gap: 8,
    },
    actionButton: {
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: "#282b25",
        alignItems: "center",
        justifyContent: "center",
    },
    addButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        height: 56,
        borderRadius: 14,
        backgroundColor: "#a2d582",
        marginTop: 8,
    },
    addButtonText: {
        fontSize: 15,
        fontWeight: "700",
        color: "#133800",
    },
    modalContainer: {
        flex: 1,
        backgroundColor: "#11140f",
        padding: 20,
        paddingTop: 60,
    },
    modalTitle: {
        fontSize: 22,
        fontWeight: "700",
        color: "#e2e3da",
        marginBottom: 24,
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
    },
    closeButtonText: {
        fontSize: 15,
        fontWeight: "700",
        color: "#e2e3da",
    },
});