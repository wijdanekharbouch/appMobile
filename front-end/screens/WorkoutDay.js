import { useState, useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, Modal, Image, Animated, StyleSheet } from "react-native";
import api from "../services/api";
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';

const HERO_HEIGHT = 260;

export default function WorkoutDay({ route }) {

    const { day, exercises } = route.params;
    console.log(exercises);

    const [selectedExercise, setSelectedExercise] = useState(null);
    const [completedExercises, setCompletedExercises] = useState([]);

    // Ref d'animation pour le parallax du Hero (n'affecte aucune donnée métier)
    const scrollY = useRef(new Animated.Value(0)).current;

    const completeExercise = async (exerciseId) => {
        try {
            const userData = await AsyncStorage.getItem('user');
            const user = JSON.parse(userData);
            await api.post('/workout-progress', {
                user_id: user.id,
                exercise_id: exerciseId
            });

            getProgress();
        } catch (error) {
            console.log(error.response?.data);
        }
    }

    const getProgress = async () => {
        try {
            const userData = await AsyncStorage.getItem('user');
            const user = JSON.parse(userData);
            const res = await api.get(`/workout-progress/${user.id}`);
            setCompletedExercises(res.data);
        } catch (error) {
            console.log(error.response?.data);
        }
    };


    useEffect(() => {
        getProgress();
    }, []);

    // --- Valeurs dérivées pour l'affichage uniquement (aucune nouvelle donnée réseau) ---
    const dayTotal = exercises.length;
    const dayCompletedCount = exercises.filter(
        (item) => completedExercises.includes(item.exercice.id)
    ).length;
    const dayProgressPct = dayTotal > 0 ? (dayCompletedCount / dayTotal) * 100 : 0;
    // const heroImageUri = exercises[0]?.exercice?.image
    // const heroImageUri = 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&q=80'
    //     ? `http://192.168.1.106:8000/images/${exercises[0].exercice.image}`
    //     : null;

    const heroScale = scrollY.interpolate({
        inputRange: [-150, 0],
        outputRange: [1.35, 1],
        extrapolateRight: 'clamp',
    });

    return (
        <View style={styles.root}>
            <Animated.ScrollView
                style={styles.container}
                contentContainerStyle={styles.scrollContent}
                onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
                    { useNativeDriver: true }
                )}
                scrollEventThrottle={16}
                showsVerticalScrollIndicator={false}
            >
                {/* Hero Header */}
                <View style={styles.hero}>
                    <Animated.Image
                        source={require('../assets/photo-sport.jpg')}
                        style={[styles.heroImage, { transform: [{ scale: heroScale }] }]}
                    />
                    <LinearGradient
                        colors={['rgba(17,20,15,0.15)', 'rgba(17,20,15,0.6)', '#11140f']}
                        locations={[0, 0.55, 1]}
                        style={styles.heroGradient}
                    />

                    <View style={styles.heroContent}>
                        <Text style={styles.dayTitle}>Jour {day}</Text>

                        <View style={styles.heroProgressRow}>
                            <View style={styles.heroProgressTrack}>
                                <View style={[styles.heroProgressFill, { width: `${dayProgressPct}%` }]} />
                            </View>
                            <Text style={styles.heroProgressText}>{dayCompletedCount}/{dayTotal}</Text>
                        </View>
                    </View>
                </View>

                {/* Sheet de contenu */}
                <View style={styles.sheet}>

                    {exercises.map((item, index) => {
                        const isDone = completedExercises.includes(item.exercice.id);
                        return (
                            <TouchableOpacity
                                key={index}
                                onPress={() => setSelectedExercise(item)}
                                style={styles.exerciseCard}
                                activeOpacity={0.9}
                            >
                                <View style={styles.exerciseImageWrapper}>
                                    <Image
                                        source={{ uri: `http://192.168.1.106:8000/images/${item.exercice.image}` }}
                                        style={styles.exerciseImage}
                                    />
                                    <LinearGradient
                                        colors={['transparent', 'rgba(17,20,15,0.7)']}
                                        style={styles.exerciseImageOverlay}
                                    />
                                    <View style={styles.badgeRow}>
                                        {!!item.exercice.muscle_group && (
                                            <View style={styles.badge}>
                                                <Text style={styles.badgeText}>{item.exercice.muscle_group}</Text>
                                            </View>
                                        )}
                                        {!!item.exercice.defficulty && (
                                            <View style={[styles.badge, styles.badgeDark]}>
                                                <Text style={styles.badgeText}>{item.exercice.defficulty}</Text>
                                            </View>
                                        )}
                                    </View>
                                </View>

                                <View style={styles.exerciseBody}>
                                    <View style={styles.exerciseTitleRow}>
                                        <Text style={styles.exerciseName}>{item.exercice.name}</Text>
                                        <View style={styles.menuDot}>
                                            <Ionicons name="ellipsis-horizontal" size={16} color="#c2c9b9" />
                                        </View>
                                    </View>

                                    <View style={styles.statsRow}>
                                        <View style={styles.statItem}>
                                            <Text style={styles.statLabel}>SETS</Text>
                                            <Text style={styles.statValue}>{item.sets}</Text>
                                        </View>
                                        <View style={styles.statItem}>
                                            <Text style={styles.statLabel}>REPS</Text>
                                            <Text style={styles.statValue}>{item.reps}</Text>
                                        </View>
                                        {!!item.rest_time && (
                                            <View style={styles.statItem}>
                                                <Text style={styles.statLabel}>REST</Text>
                                                <Text style={styles.statValue}>{item.rest_time}s</Text>
                                            </View>
                                        )}
                                    </View>

                                    {isDone ? (
                                        <View style={styles.doneButton}>
                                            <Ionicons name="checkmark-circle" size={18} color="#133800" />
                                            <Text style={styles.doneButtonText}>Terminé</Text>
                                        </View>
                                    ) : (
                                        <TouchableOpacity
                                            onPress={() => completeExercise(item.exercice.id)}
                                            style={styles.completeButton}
                                        >
                                            <Text style={styles.completeButtonText}>Marquer terminé</Text>
                                        </TouchableOpacity>
                                    )}
                                </View>

                            </TouchableOpacity>
                        );
                    })}

                </View>

            </Animated.ScrollView>

            <Modal
                visible={selectedExercise !== null}
                animationType="slide"
            >

                <Animated.ScrollView style={styles.modalContainer} contentContainerStyle={styles.modalContent}>

                    {selectedExercise && (

                        <View>

                            {selectedExercise.exercice.image && (
                                <Image
                                    source={{ uri: `http://192.168.1.106:8000/images/${selectedExercise.exercice.image}` }}
                                    style={styles.modalImage}
                                />
                            )}

                            <Text style={styles.modalTitle}>{selectedExercise.exercice.name}</Text>

                            {!!selectedExercise.exercice.description && (
                                <Text style={styles.modalDescription}>{selectedExercise.exercice.description}</Text>
                            )}

                            <View style={styles.infoGrid}>
                                <View style={styles.infoItem}>
                                    <Text style={styles.infoLabel}>Muscle</Text>
                                    <Text style={styles.infoValue}>{selectedExercise.exercice.muscle_group}</Text>
                                </View>
                                <View style={styles.infoItem}>
                                    <Text style={styles.infoLabel}>Difficulté</Text>
                                    <Text style={styles.infoValue}>{selectedExercise.exercice.defficulty}</Text>
                                </View>
                                <View style={styles.infoItem}>
                                    <Text style={styles.infoLabel}>Type</Text>
                                    <Text style={styles.infoValue}>{selectedExercise.exercice.type}</Text>
                                </View>
                                <View style={styles.infoItem}>
                                    <Text style={styles.infoLabel}>Calories</Text>
                                    <Text style={styles.infoValue}>{selectedExercise.exercice.calories_burn}</Text>
                                </View>
                                <View style={styles.infoItem}>
                                    <Text style={styles.infoLabel}>Durée</Text>
                                    <Text style={styles.infoValue}>{selectedExercise.exercice.duration}</Text>
                                </View>
                            </View>

                            <View style={styles.modalStatsRow}>
                                <View style={styles.modalStatBox}>
                                    <Text style={styles.modalStatValue}>{selectedExercise.sets}</Text>
                                    <Text style={styles.modalStatLabel}>Séries</Text>
                                </View>
                                <View style={styles.modalStatBox}>
                                    <Text style={styles.modalStatValue}>{selectedExercise.reps}</Text>
                                    <Text style={styles.modalStatLabel}>Répétitions</Text>
                                </View>
                                <View style={styles.modalStatBox}>
                                    <Text style={styles.modalStatValue}>{selectedExercise.rest_time}s</Text>
                                    <Text style={styles.modalStatLabel}>Repos</Text>
                                </View>
                            </View>

                            <TouchableOpacity
                                onPress={() => setSelectedExercise(null)}
                                style={styles.closeButton}
                            >
                                <Text style={styles.closeButtonText}>Fermer</Text>
                            </TouchableOpacity>

                        </View>

                    )}

                </Animated.ScrollView>

            </Modal>

        </View>
    )
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: "#11140f",
    },
    container: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 40,
    },
    hero: {
        height: HERO_HEIGHT,
        overflow: "hidden",
        justifyContent: "flex-end",
    },
    heroImage: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        width: '100%',
        height: HERO_HEIGHT + 60,
    },
    heroGradient: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    heroContent: {
        paddingHorizontal: 20,
        paddingBottom: 24,
        paddingTop: 56,
    },
    dayTitle: {
        fontSize: 32,
        fontWeight: "800",
        color: "#fff",
        marginBottom: 16,
    },
    heroProgressRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    heroProgressTrack: {
        flex: 1,
        height: 8,
        borderRadius: 999,
        backgroundColor: "rgba(255,255,255,0.2)",
        overflow: "hidden",
    },
    heroProgressFill: {
        height: "100%",
        backgroundColor: "#a2d582",
        borderRadius: 999,
    },
    heroProgressText: {
        fontSize: 13,
        fontWeight: "700",
        color: "#fff",
    },
    sheet: {
        backgroundColor: "#11140f",
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        marginTop: -28,
        paddingHorizontal: 20,
        paddingTop: 28,
    },
    exerciseCard: {
        backgroundColor: "#1e201b",
        borderRadius: 22,
        marginBottom: 18,
        borderWidth: 1,
        borderColor: "#282b25",
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 4,
    },
    exerciseImageWrapper: {
        position: "relative",
    },
    exerciseImage: {
        width: '100%',
        height: 220,
    },
    exerciseImageOverlay: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 80,
    },
    badgeRow: {
        position: "absolute",
        bottom: 12,
        left: 12,
        flexDirection: "row",
        gap: 8,
    },
    badge: {
        backgroundColor: "rgba(162,213,130,0.9)",
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 999,
    },
    badgeDark: {
        backgroundColor: "rgba(17,20,15,0.75)",
    },
    badgeText: {
        fontSize: 11,
        fontWeight: "700",
        color: "#133800",
    },
    exerciseBody: {
        padding: 18,
    },
    exerciseTitleRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 14,
    },
    exerciseName: {
        fontSize: 19,
        fontWeight: "700",
        color: "#e2e3da",
        flex: 1,
    },
    menuDot: {
        width: 28,
        height: 28,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#42493d",
        alignItems: "center",
        justifyContent: "center",
    },
    statsRow: {
        flexDirection: "row",
        gap: 24,
        marginBottom: 16,
    },
    statItem: {},
    statLabel: {
        fontSize: 11,
        fontWeight: "700",
        letterSpacing: 0.5,
        color: "#8c9384",
        marginBottom: 2,
    },
    statValue: {
        fontSize: 16,
        fontWeight: "700",
        color: "#a2d582",
    },
    completeButton: {
        height: 46,
        borderRadius: 12,
        backgroundColor: "#a2d582",
        alignItems: "center",
        justifyContent: "center",
    },
    completeButtonText: {
        fontSize: 14,
        fontWeight: "700",
        color: "#133800",
    },
    doneButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        height: 46,
        borderRadius: 12,
        backgroundColor: "rgba(162,213,130,0.18)",
        borderWidth: 1,
        borderColor: "#a2d582",
    },
    doneButtonText: {
        fontSize: 14,
        fontWeight: "700",
        color: "#a2d582",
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
    modalImage: {
        width: '100%',
        height: 250,
        borderRadius: 20,
    },
    modalTitle: {
        fontSize: 25,
        fontWeight: "700",
        color: "#e2e3da",
        marginTop: 16,
        marginBottom: 8,
    },
    modalDescription: {
        fontSize: 14,
        color: "#c2c9b9",
        lineHeight: 20,
        marginBottom: 20,
    },
    infoGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        backgroundColor: "#1e201b",
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
    },
    infoItem: {
        width: '50%',
        marginBottom: 14,
    },
    infoLabel: {
        fontSize: 11,
        color: "#8c9384",
        marginBottom: 2,
    },
    infoValue: {
        fontSize: 15,
        fontWeight: "600",
        color: "#e2e3da",
    },
    modalStatsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        backgroundColor: "#1e201b",
        borderRadius: 16,
        padding: 16,
        marginBottom: 24,
    },
    modalStatBox: {
        alignItems: "center",
    },
    modalStatValue: {
        fontSize: 18,
        fontWeight: "700",
        color: "#a2d582",
        marginBottom: 2,
    },
    modalStatLabel: {
        fontSize: 11,
        color: "#8c9384",
    },
    closeButton: {
        backgroundColor: "#b3261e",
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