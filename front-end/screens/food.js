import { useEffect, useState } from "react";
import { Image, Text, View, TouchableOpacity, Modal, ScrollView, StyleSheet } from "react-native";
import api from "../services/api";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from "react-native-safe-area-context";

export default function Food() {
    const [user, setUser] = useState(null);
    const [recipes, setRecipes] = useState([]);
    const [selectedRecipe, setSelectedRecipe] = useState(null);

    // Etat local pour le filtre par type de repas (ajout purement visuel,
    // ne modifie ni l'appel API ni la donnée récupérée)
    const [activeFilter, setActiveFilter] = useState('Tous');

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

    const getFood = async (id) => {
        try {
            const res = await api.get(`/fitness-recommended-recipes/${id}`);
            setRecipes(res.data.recipes);
            console.log(res.data);
        } catch (error) {
            console.log(error.response.data);
        }
    }

    useEffect(() => {
        getUser();
    }, []);

    useEffect(() => {
        if (user) {
            getFood(user.id);
        }
    }, [user])

    // Valeurs dérivées pour l'affichage (design uniquement)
    const mealTypes = ['Tous', ...new Set(recipes.map(r => r.meal_type).filter(Boolean))];
    const filteredRecipes = activeFilter === 'Tous'
        ? recipes
        : recipes.filter(r => r.meal_type === activeFilter);

    const hero = filteredRecipes[0];
    const gridRecipes = filteredRecipes.slice(1);

    return (
        <View style={styles.container}>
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
                    <View style={{ width: 36 }} />
                    <Text style={styles.brand}>Sehtifit</Text>
                    <TouchableOpacity style={styles.bellButton}>
                        <Ionicons name="notifications-outline" size={18} color="#a2d582" />
                    </TouchableOpacity>
                </View>

                <Text style={styles.eyebrow}>TODAY'S PICK</Text>
                <View style={styles.titleRow}>
                    <Text style={styles.headline}>des recettes recommandé</Text>
                </View>

                {/* Recette vedette */}
                {hero && (
                    <TouchableOpacity
                        style={styles.heroCard}
                        activeOpacity={0.9}
                        onPress={() => setSelectedRecipe(hero)}
                    >
                        <Image
                            source={{ uri: `http://192.168.1.106:8000/images/recipes/${hero.image}` }}
                            style={styles.heroImage}
                        />
                        <View style={styles.heroOverlay}>
                            {!!hero.meal_type && (
                                <View style={styles.heroTag}>
                                    <Text style={styles.heroTagText}>{hero.meal_type}</Text>
                                </View>
                            )}
                            <Text style={styles.heroTitle}>{hero.name}</Text>
                            <View style={styles.heroMetaRow}>
                                <Ionicons name="flame-outline" size={14} color="#e2e3da" />
                                <Text style={styles.heroMetaText}>{hero.calories} kcal</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                )}

                {/* Filtres */}
                {mealTypes.length > 1 && (
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={styles.filterRow}
                    >
                        {mealTypes.map((type) => (
                            <TouchableOpacity
                                key={type}
                                style={[styles.filterPill, activeFilter === type && styles.filterPillActive]}
                                onPress={() => setActiveFilter(type)}
                            >
                                <Text style={[styles.filterText, activeFilter === type && styles.filterTextActive]}>
                                    {type}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                )}

                {/* Grille de recettes */}
                <Text style={styles.sectionTitle}>Toutes les recettes</Text>
                <View style={styles.grid}>
                    {gridRecipes.map(recipe => (
                        <TouchableOpacity
                            key={recipe.id}
                            onPress={() => setSelectedRecipe(recipe)}
                            style={styles.gridCard}
                            activeOpacity={0.85}
                        >
                            <View style={styles.gridImageWrapper}>
                                <Image
                                    source={{ uri: `http://192.168.1.106:8000/images/recipes/${recipe.image}` }}
                                    style={styles.gridImage}
                                />
                                <View style={styles.calorieBadge}>
                                    <Text style={styles.calorieBadgeText}>{recipe.calories} kcal</Text>
                                </View>
                            </View>
                            <Text style={styles.gridTitle} numberOfLines={1}>{recipe.name}</Text>
                            {!!recipe.meal_type && <Text style={styles.gridTag}>{recipe.meal_type}</Text>}
                        </TouchableOpacity>
                    ))}
                </View>

            </ScrollView>

            {/* Modal détail recette */}
            <Modal
                visible={selectedRecipe !== null}
                animationType="slide"
            >
                <View style={styles.modalContainer}>
                    <ScrollView contentContainerStyle={styles.modalScrollContent}>
                        {selectedRecipe && (
                            <View>
                                <Image
                                    source={{ uri: `http://192.168.1.106:8000/images/recipes/${selectedRecipe.image}` }}
                                    style={styles.modalImage}
                                />

                                <Text style={styles.modalTitle}>{selectedRecipe.name}</Text>

                                <View style={styles.modalStatsRow}>
                                    <View style={styles.modalStatBox}>
                                        <Text style={styles.modalStatValue}>{selectedRecipe.calories}</Text>
                                        <Text style={styles.modalStatLabel}>kcal</Text>
                                    </View>
                                    <View style={styles.modalStatBox}>
                                        <Text style={styles.modalStatValue}>{selectedRecipe.protein}g</Text>
                                        <Text style={styles.modalStatLabel}>Protéines</Text>
                                    </View>
                                    <View style={styles.modalStatBox}>
                                        <Text style={styles.modalStatValue}>{selectedRecipe.carbs}g</Text>
                                        <Text style={styles.modalStatLabel}>Glucides</Text>
                                    </View>
                                    <View style={styles.modalStatBox}>
                                        <Text style={styles.modalStatValue}>{selectedRecipe.fats}g</Text>
                                        <Text style={styles.modalStatLabel}>Lipides</Text>
                                    </View>
                                </View>

                                {!!selectedRecipe.meal_type && (
                                    <Text style={styles.modalMealType}>
                                        Type de repas : <Text style={{ color: '#e2e3da' }}>{selectedRecipe.meal_type}</Text>
                                    </Text>
                                )}

                                <TouchableOpacity
                                    onPress={() => setSelectedRecipe(null)}
                                    style={styles.closeButton}
                                >
                                    <Text style={styles.closeButtonText}>Fermer</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </ScrollView>
                </View>
            </Modal>
            </SafeAreaView>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#11140f',
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    brand: {
        fontSize: 20,
        fontWeight: '700',
        color: '#a2d582',
    },
    bellButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#1e201b',
        alignItems: 'center',
        justifyContent: 'center',
    },
    eyebrow: {
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 1,
        color: '#a2d582',
        marginBottom: 4,
    },
    titleRow: {
        marginBottom: 16,
    },
    headline: {
        fontSize: 24,
        fontWeight: '700',
        color: '#e2e3da',
    },
    heroCard: {
        height: 220,
        borderRadius: 20,
        overflow: 'hidden',
        marginBottom: 16,
        backgroundColor: '#1e201b',
    },
    heroImage: {
        width: '100%',
        height: '100%',
    },
    heroOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 16,
        backgroundColor: 'rgba(17,20,15,0.55)',
    },
    heroTag: {
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(162,213,130,0.85)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
        marginBottom: 8,
    },
    heroTagText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#133800',
    },
    heroTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 6,
    },
    heroMetaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    heroMetaText: {
        fontSize: 13,
        color: '#e2e3da',
    },
    filterRow: {
        marginBottom: 20,
    },
    filterPill: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 999,
        backgroundColor: '#1e201b',
        marginRight: 10,
        borderWidth: 1,
        borderColor: '#282b25',
    },
    filterPillActive: {
        backgroundColor: '#a2d582',
        borderColor: '#a2d582',
    },
    filterText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#c2c9b9',
    },
    filterTextActive: {
        color: '#133800',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#e2e3da',
        marginBottom: 12,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    gridCard: {
        width: '48%',
        marginBottom: 16,
    },
    gridImageWrapper: {
        position: 'relative',
        marginBottom: 8,
    },
    gridImage: {
        width: '100%',
        height: 110,
        borderRadius: 14,
    },
    calorieBadge: {
        position: 'absolute',
        bottom: 8,
        left: 8,
        backgroundColor: 'rgba(17,20,15,0.75)',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 999,
    },
    calorieBadgeText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#a2d582',
    },
    gridTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#e2e3da',
        marginBottom: 2,
    },
    gridTag: {
        fontSize: 11,
        color: '#8c9384',
    },
    modalContainer: {
        flex: 1,
        backgroundColor: '#11140f',
    },
    modalScrollContent: {
        padding: 20,
        paddingTop: 60,
    },
    modalImage: {
        width: '100%',
        height: 250,
        borderRadius: 20,
    },
    modalTitle: {
        fontSize: 26,
        fontWeight: '700',
        color: '#e2e3da',
        marginTop: 16,
        marginBottom: 16,
    },
    modalStatsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: '#1e201b',
        borderRadius: 14,
        padding: 16,
        marginBottom: 16,
    },
    modalStatBox: {
        alignItems: 'center',
    },
    modalStatValue: {
        fontSize: 18,
        fontWeight: '700',
        color: '#a2d582',
        marginBottom: 2,
    },
    modalStatLabel: {
        fontSize: 11,
        color: '#8c9384',
    },
    modalMealType: {
        fontSize: 14,
        color: '#8c9384',
        marginBottom: 24,
    },
    closeButton: {
        backgroundColor: '#b3261e',
        padding: 16,
        borderRadius: 14,
        marginBottom: 20,
    },
    closeButtonText: {
        color: '#fff',
        textAlign: 'center',
        fontWeight: '700',
        fontSize: 15,
    },
});