import { useEffect, useState } from "react";
import { Modal, Text, TextInput, TouchableOpacity, View, ScrollView, StyleSheet } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from "@react-navigation/native";
import api from "../services/api";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';
import axios from "axios";
import Svg, { Circle } from "react-native-svg";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Meals({ navigation, route }) {
    const [user, setUser] = useState(null);
    const [meal, setMeal] = useState([]);
    const [goal, setGoal] = useState('');
    const [consom, setConsom] = useState('');
    const [restant, setRestant] = useState('');
    const [selectedDate, setSelectedDate] = useState(
        new Date().toISOString().split('T')[0]
    );
    // const [updatedMeal , setUpdatedMeal]=useState(null);
    const [selectedMeal, setSelectedMeal] = useState(null);
    const [newQuantity, setNewQuantity] = useState('');
    const [sumcaloriesRepas, setSumCaloriesRepas] = useState({});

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


    const getMeal = async () => {
        try {
            const res = await api.get(`/fitness-meal/${user.id}?date=${selectedDate}`);
            setMeal(res.data.meals);
            setConsom(res.data.consumed);
            setSumCaloriesRepas(res.data.repas_totals);
            console.log(res.data);
            console.log(JSON.stringify(res.data.meals, null, 2));
        } catch (error) {
            console.log(error.response.data);
        }
    }

    const getGoal = async () => {
        try {
            const res = await api.get(`/fitness-bmi/${user.id}`);
            setGoal(res.data.goal);
        } catch (error) {
            console.log(error);
        }
    }

    const updateMeal = async (id, data) => {
        try {
            const res = await api.put(`/fitness-meal/${id}`, data);
            setSelectedMeal(res.data);
        } catch (error) {
            console.log(error.response.data);
        }

    }


    const deleteMeal = async (id) => {
        try {
            const res = await api.delete(`/fitness-meal/${id}`);
            getMeal();
        } catch (error) {
            console.log(error.response.data);
        }
    }

    useEffect(() => {
        getUser();
    }, []);

    useEffect(() => {
        setRestant(goal - consom);
    }, [goal, consom]);


    useFocusEffect(
        useCallback(() => {
            if (user) {
                getMeal();
                getGoal();
            }
        }, [selectedDate, user])
    );

    // --- Valeurs dérivées pour l'affichage (design uniquement, aucune nouvelle donnée réseau) ---
    const goalNum = parseFloat(goal) || 0;
    const restantNum = parseFloat(restant) || 0;
    const ringSize = 96;
    const strokeWidth = 9;
    const radius = (ringSize - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const ringPercent = goalNum > 0 ? Math.min(Math.max(restantNum / goalNum, 0), 1) : 0;
    const strokeDashoffset = circumference * (1 - ringPercent);

    const todayIso = new Date().toISOString().split('T')[0];
    const isToday = selectedDate === todayIso;
    const formattedDate = (() => {
        try {
            const d = new Date(selectedDate + 'T00:00:00');
            const str = d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
            return str.charAt(0).toUpperCase() + str.slice(1);
        } catch (e) {
            return selectedDate;
        }
    })();

    const mealSections = [
        { key: 'petit_dejeuner', filterValue: 'petit déjeuner', title: 'Petit déjeuner', total: sumcaloriesRepas.petit_dejeuner, emptyText: 'Ajouter le petit déjeuner' },
        { key: 'dejeuner', filterValue: 'déjeuner', title: 'Déjeuner', total: sumcaloriesRepas.dejeuner, emptyText: 'Ajouter le déjeuner' },
        { key: 'diner', filterValue: 'dîner', title: 'Dîner', total: sumcaloriesRepas.diner, emptyText: 'Ajouter le dîner' },
        { key: 'snack', filterValue: 'Snack', title: 'Snack', total: sumcaloriesRepas.snack, emptyText: 'Ajouter snack' },
    ];

    const renderMealItem = (item) => (
        <TouchableOpacity
            key={item.id}
            style={styles.mealItemCard}
            onPress={() => {
                if (item.recipe) {
                    navigation.navigate('DetailRecipe', {
                        recipeId: item.recipe.id,
                        fromJournal: true
                    });
                } else {
                    setSelectedMeal(item);
                    setNewQuantity(item.quantity.toString());
                }
            }}
        >
            <View style={styles.mealItemIcon}>
                <Ionicons name="restaurant-outline" size={20} color="#a2d582" />
            </View>

            <View style={styles.mealItemBody}>
                <Text style={styles.mealItemName} numberOfLines={1}>
                    {item.food?.name || item.recipe?.nom}
                </Text>
                <Text style={styles.mealItemMeta}>
                    {item.food ? `${item.quantity}${item.food.portion ? ' ' + item.food.portion : ''} • ` : ''}
                    {
                        item.food
                            ? Math.round(
                                item.food.calories *
                                (item.quantity / item.food.reference_portion)
                            )
                            : item.recipe?.calories
                    } kcal
                </Text>
            </View>

            <TouchableOpacity onPress={() => deleteMeal(item.id)} style={styles.trashButton}>
                <Ionicons name="trash-outline" size={20} color="#c2c9b9" />
            </TouchableOpacity>
        </TouchableOpacity>
    );

    return (
        // <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        <SafeAreaView
                edges={["left", "right"]}
                style={{flex: 1,backgroundColor: "#11140f",}}
                >
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{
                    paddingHorizontal: 20,
                     paddingTop: 20,
                    paddingBottom: 100, 
                    }}
                >
            {/* En-tête */}
            <View style={styles.header}>
                <Text style={styles.brand}>Sehtifit</Text>
                <TouchableOpacity style={styles.bellButton}>
                    <Ionicons name="notifications-outline" size={20} color="#e2e3da" />
                </TouchableOpacity>
            </View>

            {/* Navigation de date */}
            {isToday && <Text style={styles.eyebrow}>AUJOURD'HUI</Text>}
            <View style={styles.dateRow}>
                <TouchableOpacity onPress={() => {
                    const d = new Date(selectedDate);
                    d.setDate(d.getDate() - 1);
                    setSelectedDate(d.toISOString().split('T')[0]);
                }}>
                    <Ionicons name="chevron-back" size={22} color="#c2c9b9" />
                </TouchableOpacity>

                <Text style={styles.dateText}>{formattedDate}</Text>

                <TouchableOpacity onPress={() => {
                    const d = new Date(selectedDate);
                    d.setDate(d.getDate() + 1);
                    setSelectedDate(d.toISOString().split('T')[0]);
                }}>
                    <Ionicons name="chevron-forward" size={22} color="#c2c9b9" />
                </TouchableOpacity>
            </View>

            {/* Résumé calorique */}
            <View style={styles.summaryCard}>
                <View style={styles.summaryLeft}>
                    <Text style={styles.summaryLabel}>OBJECTIF</Text>
                    <Text style={styles.summaryValue}>{Math.round(goal) || 0} kcal</Text>

                    <View style={{ height: 16 }} />

                    <Text style={styles.summaryLabel}>ALIMENTS</Text>
                    <Text style={styles.summaryValueSmall}>{consom || 0} kcal</Text>
                </View>

                <View style={styles.ringWrapper}>
                    <Svg width={ringSize} height={ringSize}>
                        <Circle
                            stroke="#282b25"
                            fill="none"
                            cx={ringSize / 2}
                            cy={ringSize / 2}
                            r={radius}
                            strokeWidth={strokeWidth}
                        />
                        <Circle
                            stroke="#a2d582"
                            fill="none"
                            cx={ringSize / 2}
                            cy={ringSize / 2}
                            r={radius}
                            strokeWidth={strokeWidth}
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            strokeLinecap="round"
                            rotation="-90"
                            origin={`${ringSize / 2}, ${ringSize / 2}`}
                        />
                    </Svg>
                    <View style={styles.ringCenter}>
                        <Text style={styles.ringNumber}>{Math.round(restant) || 0}</Text>
                        <Text style={styles.ringUnit}>RESTANT</Text>
                    </View>
                </View>
            </View>

            {/* Sections repas */}
            {mealSections.map((section) => {
                const items = meal.filter(item => item.meal_type === section.filterValue);

                return (
                    <View key={section.key} style={styles.section}>
                        <View style={styles.sectionHeaderRow}>
                            <Text style={styles.sectionTitle}>{section.title}</Text>
                            <Text style={styles.sectionTotal}>{section.total || 0} kcal</Text>
                        </View>

                        {items.length > 0 ? (
                            items.map(renderMealItem)
                        ) : (
                            <View style={styles.emptyState}>
                                <Ionicons name="restaurant-outline" size={26} color="#8c9384" />
                                <Text style={styles.emptyStateText}>
                                    {section.key === 'diner' ? 'Aucun repas enregistré' : 'Pas encore de collation'}
                                </Text>
                                <TouchableOpacity onPress={() => navigation.navigate('Search', {
                                    mealType: section.filterValue,
                                    selectedDate: selectedDate,
                                })}>
                                    <Text style={styles.emptyStateLink}>{section.emptyText}</Text>
                                </TouchableOpacity>
                            </View>
                        )}

                        <View style={styles.addButtonsRow}>
                            <TouchableOpacity
                                style={styles.addPrimaryButton}
                                onPress={() => navigation.navigate('Search', {
                                    mealType: section.filterValue,
                                    selectedDate: selectedDate,
                                })}
                            >
                                <Ionicons name="add" size={18} color="#133800" />
                                <Text style={styles.addPrimaryButtonText}>Ajouter aliment</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.addSecondaryButton}
                                onPress={() => navigation.navigate('Recipes', {
                                    mealType: section.filterValue
                                })}
                            >
                                <Ionicons name="book-outline" size={16} color="#e2e3da" />
                                <Text style={styles.addSecondaryButtonText}>Recette</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                );
            })}

            {/* Modal édition repas */}
            <Modal visible={selectedMeal != null} animationType="slide">
                <View style={styles.modalContainer}>
                    <ScrollView contentContainerStyle={styles.modalContent}>
                        <Text style={styles.modalTitle}>
                            {selectedMeal?.food?.name || selectedMeal?.recipe?.nom}
                        </Text>

                        <View style={styles.modalStatsGrid}>
                            <View style={styles.modalStatItem}>
                                <Text style={styles.modalStatLabel}>Calories</Text>
                                <Text style={styles.modalStatValue}>
                                    {selectedMeal?.food?.calories || selectedMeal?.recipe?.calories}
                                </Text>
                            </View>
                            <View style={styles.modalStatItem}>
                                <Text style={styles.modalStatLabel}>Protéines</Text>
                                <Text style={styles.modalStatValue}>{selectedMeal?.food?.protein}g</Text>
                            </View>
                            <View style={styles.modalStatItem}>
                                <Text style={styles.modalStatLabel}>Glucides</Text>
                                <Text style={styles.modalStatValue}>{selectedMeal?.food?.carbs}g</Text>
                            </View>
                            <View style={styles.modalStatItem}>
                                <Text style={styles.modalStatLabel}>Lipides</Text>
                                <Text style={styles.modalStatValue}>{selectedMeal?.food?.fats}g</Text>
                            </View>
                        </View>

                        <Text style={styles.modalPortionText}>
                            Portion : {selectedMeal?.food?.portion}
                        </Text>

                        <Text style={styles.modalLabel}>Nombre de portions</Text>
                        <TextInput
                            style={styles.modalInput}
                            keyboardType="numeric"
                            value={newQuantity}
                            onChangeText={setNewQuantity}
                            placeholderTextColor="#8c9384"
                        />

                        <TouchableOpacity
                            style={styles.saveButton}
                            onPress={async () => {
                                await updateMeal(selectedMeal.id, {
                                    quantity: newQuantity
                                });
                                setSelectedMeal(null);
                                getMeal();
                            }}
                        >
                            <Text style={styles.saveButtonText}>Enregistrer</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.closeButton} onPress={() => setSelectedMeal(null)}>
                            <Text style={styles.closeButtonText}>Fermer</Text>
                        </TouchableOpacity>
                    </ScrollView>
                </View>
            </Modal>

        </ScrollView>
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
        paddingTop: 60,
        paddingBottom: 40,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20,
    },
    brand: {
        fontSize: 24,
        fontWeight: "700",
        color: "#a2d582",
    },
    bellButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#1e201b",
        alignItems: "center",
        justifyContent: "center",
    },
    eyebrow: {
        fontSize: 12,
        fontWeight: "700",
        letterSpacing: 1,
        color: "#a2d582",
        textAlign: "center",
        marginBottom: 4,
    },
    dateRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 20,
    },
    dateText: {
        fontSize: 20,
        fontWeight: "700",
        color: "#e2e3da",
    },
    summaryCard: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#1e201b",
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: "#282b25",
    },
    summaryLeft: {
        flex: 1,
    },
    summaryLabel: {
        fontSize: 11,
        fontWeight: "700",
        letterSpacing: 1,
        color: "#8c9384",
        marginBottom: 4,
    },
    summaryValue: {
        fontSize: 22,
        fontWeight: "700",
        color: "#e2e3da",
    },
    summaryValueSmall: {
        fontSize: 18,
        fontWeight: "700",
        color: "#e2e3da",
    },
    ringWrapper: {
        alignItems: "center",
        justifyContent: "center",
    },
    ringCenter: {
        position: "absolute",
        alignItems: "center",
    },
    ringNumber: {
        fontSize: 22,
        fontWeight: "700",
        color: "#e2e3da",
    },
    ringUnit: {
        fontSize: 9,
        color: "#8c9384",
        letterSpacing: 0.5,
        marginTop: 2,
    },
    section: {
        marginBottom: 28,
    },
    sectionHeaderRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 19,
        fontWeight: "700",
        color: "#e2e3da",
    },
    sectionTotal: {
        fontSize: 13,
        color: "#8c9384",
    },
    mealItemCard: {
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
    mealItemIcon: {
        width: 44,
        height: 44,
        borderRadius: 10,
        backgroundColor: "rgba(162,213,130,0.12)",
        alignItems: "center",
        justifyContent: "center",
    },
    mealItemBody: {
        flex: 1,
    },
    mealItemName: {
        fontSize: 15,
        fontWeight: "700",
        color: "#e2e3da",
        marginBottom: 2,
    },
    mealItemMeta: {
        fontSize: 12,
        color: "#8c9384",
    },
    trashButton: {
        padding: 4,
    },
    emptyState: {
        borderWidth: 1,
        borderColor: "#282b25",
        borderStyle: "dashed",
        borderRadius: 16,
        alignItems: "center",
        paddingVertical: 24,
        marginBottom: 12,
        gap: 8,
    },
    emptyStateText: {
        fontSize: 14,
        color: "#c2c9b9",
    },
    emptyStateLink: {
        fontSize: 14,
        fontWeight: "700",
        color: "#a2d582",
    },
    addButtonsRow: {
        flexDirection: "row",
        gap: 10,
    },
    addPrimaryButton: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        height: 48,
        borderRadius: 12,
        backgroundColor: "#a2d582",
    },
    addPrimaryButtonText: {
        fontSize: 13,
        fontWeight: "700",
        color: "#133800",
    },
    addSecondaryButton: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        height: 48,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#42493d",
    },
    addSecondaryButtonText: {
        fontSize: 13,
        fontWeight: "700",
        color: "#e2e3da",
    },
    modalContainer: {
        flex: 1,
        backgroundColor: "#11140f",
    },
    modalContent: {
        padding: 20,
        paddingTop: 60,
        paddingBottom: 40,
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
    },
    closeButtonText: {
        fontSize: 15,
        fontWeight: "700",
        color: "#e2e3da",
    },
});