import { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import api from "../services/api";
import { Modal } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from '@expo/vector-icons';

export default function Search({ navigation, route }) {
    const [user, setUser] = useState(null);
    const [aliments, setAliments] = useState([]);
    const [search, setSearch] = useState('');
    const [selectAliment, setSelectAliment] = useState(null);
    const [quantity, setQuantity] = useState('');
    const { mealType, selectedDate } = route.params;
    const [activeTab, setActiveTab] = useState('all');

    const filterAliment = async (text) => {
        setSearch(text);
        const res = await api.get(`/fitness-search?search=${text}`);
        setAliments(res.data)
    }

    const getUser = async () => {
        try {
            const userData = await AsyncStorage.getItem('user');
            if (userData) {
                const parseUser = JSON.parse(userData);
                setUser(parseUser);
            }
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getUser();
    }, []);


    const handleAddMeal = async () => {
        try {
            const data = {
                user_id: user.id,
                food_name: selectAliment.name,
                meal_type: mealType,
                quantity: quantity,
                date: selectedDate,
            }
            console.log(data);

            const res = await api.post('/fitness-meal/', data);
            console.log(res.data);
            navigation.goBack();
        } catch (error) {
            console.log(error.response?.data);
            console.log(error.response?.status);
            console.log(error.message);
        }
    }

    return (
        <View style={styles.container}>

            {/* En-tête */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="#e2e3da" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{mealType}</Text>
                <View style={{ width: 40 }} />
            </View>

            {/* Barre de recherche */}
            <View style={styles.searchWrapper}>
                <Ionicons name="search-outline" size={20} color="#8c9384" />
                <TextInput
                    style={styles.searchInput}
                    placeholder="rechercher aliment"
                    placeholderTextColor="#8c9384"
                    value={search}
                    onChangeText={filterAliment}
                />
            </View>

            {/* Onglets */}
            <View style={styles.tabRow}>
                <TouchableOpacity
                    style={[styles.tabButton, activeTab === 'all' && styles.tabButtonActive]}
                    onPress={() => setActiveTab('all')}
                >
                    <Text style={[styles.tabText, activeTab === 'all' && styles.tabTextActive]}>Tous</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.tabButton, activeTab === 'meals' && styles.tabButtonActive]}
                    onPress={() => setActiveTab('meals')}
                >
                    <Text style={[styles.tabText, activeTab === 'meals' && styles.tabTextActive]}>Mes repas</Text>
                </TouchableOpacity>
            </View>

            {/* Liste "Tous" */}
            {activeTab === 'all' && (
                <View style={styles.list}>
                    {aliments.map((aliment) => (
                        <TouchableOpacity
                            key={aliment.id}
                            style={styles.alimentCard}
                            onPress={() => setSelectAliment(aliment)}
                        >
                            <View style={styles.alimentIcon}>
                                <Ionicons name="nutrition-outline" size={18} color="#a2d582" />
                            </View>
                            <Text style={styles.alimentName}>{aliment.name}</Text>
                            <Ionicons name="add-circle-outline" size={22} color="#8c9384" />
                        </TouchableOpacity>
                    ))}
                </View>
            )}

            {/* Onglet "Mes repas" */}
            {activeTab === 'meals' && (
                <View style={styles.list}>
                    <TouchableOpacity
                        style={styles.mealsActionRow}
                        onPress={() => navigation.navigate('CreateMeal')}
                    >
                        <View style={styles.alimentIcon}>
                            <Ionicons name="add-outline" size={18} color="#a2d582" />
                        </View>
                        <Text style={styles.alimentName}>Ajouter repas</Text>
                        <Ionicons name="chevron-forward" size={18} color="#8c9384" />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.mealsActionRow}
                        onPress={() => navigation.navigate('Recipes')}
                    >
                        <View style={styles.alimentIcon}>
                            <Ionicons name="bookmark-outline" size={18} color="#a2d582" />
                        </View>
                        <Text style={styles.alimentName}>Mes repas enregistrés</Text>
                        <Ionicons name="chevron-forward" size={18} color="#8c9384" />
                    </TouchableOpacity>
                </View>
            )}

            {/* Modal détail aliment */}
            <Modal visible={selectAliment != null} animationType="slide">
                <View style={styles.modalContainer}>
                    <Text style={styles.modalMealType}>{mealType}</Text>

                    {selectAliment && (
                        <>
                            <Text style={styles.modalTitle}>{selectAliment.name}</Text>

                            <View style={styles.modalStatsGrid}>
                                <View style={styles.modalStatItem}>
                                    <Text style={styles.modalStatLabel}>Calories</Text>
                                    <Text style={styles.modalStatValue}>{selectAliment.calories}</Text>
                                </View>
                                <View style={styles.modalStatItem}>
                                    <Text style={styles.modalStatLabel}>Protéines</Text>
                                    <Text style={styles.modalStatValue}>{selectAliment.protein}g</Text>
                                </View>
                                <View style={styles.modalStatItem}>
                                    <Text style={styles.modalStatLabel}>Glucides</Text>
                                    <Text style={styles.modalStatValue}>{selectAliment.carbs}g</Text>
                                </View>
                                <View style={styles.modalStatItem}>
                                    <Text style={styles.modalStatLabel}>Lipides</Text>
                                    <Text style={styles.modalStatValue}>{selectAliment.fats}g</Text>
                                </View>
                            </View>

                            <Text style={styles.modalPortionText}>Portion : {selectAliment.portion}</Text>

                            <Text style={styles.modalLabel}>Nombre de portions</Text>
                            <TextInput
                                style={styles.modalInput}
                                keyboardType="numeric"
                                value={quantity}
                                onChangeText={setQuantity}
                                placeholderTextColor="#8c9384"
                            />

                            <TouchableOpacity style={styles.saveButton} onPress={handleAddMeal}>
                                <Text style={styles.saveButtonText}>Enregistrer</Text>
                            </TouchableOpacity>
                        </>
                    )}

                    <TouchableOpacity style={styles.closeButton} onPress={() => setSelectAliment(null)}>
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
        fontSize: 18,
        fontWeight: "700",
        color: "#e2e3da",
        textTransform: "capitalize",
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
    tabRow: {
        flexDirection: "row",
        gap: 10,
        marginBottom: 20,
    },
    tabButton: {
        paddingHorizontal: 18,
        paddingVertical: 10,
        borderRadius: 999,
        backgroundColor: "#1e201b",
        borderWidth: 1,
        borderColor: "#282b25",
    },
    tabButtonActive: {
        backgroundColor: "#a2d582",
        borderColor: "#a2d582",
    },
    tabText: {
        fontSize: 13,
        fontWeight: "600",
        color: "#c2c9b9",
    },
    tabTextActive: {
        color: "#133800",
    },
    list: {
        marginBottom: 20,
    },
    alimentCard: {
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
    alimentIcon: {
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: "rgba(162,213,130,0.12)",
        alignItems: "center",
        justifyContent: "center",
    },
    alimentName: {
        flex: 1,
        fontSize: 15,
        fontWeight: "600",
        color: "#e2e3da",
    },
    mealsActionRow: {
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
    modalContainer: {
        flex: 1,
        backgroundColor: "#11140f",
        padding: 20,
        paddingTop: 60,
    },
    modalMealType: {
        fontSize: 12,
        fontWeight: "700",
        letterSpacing: 1,
        color: "#a2d582",
        textTransform: "uppercase",
        marginBottom: 8,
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