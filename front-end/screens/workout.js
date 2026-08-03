import React, { useEffect, useRef, useState } from "react";
import { useFocusEffect } from '@react-navigation/native';
import { Text, TouchableOpacity, Image, View, Animated, StyleSheet, ActivityIndicator } from "react-native";
import api from "../services/api";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Image de couverture placeholder — remplacez par une image hébergée chez vous
const HERO_IMAGE = 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&q=80';
const HERO_HEIGHT = 320;

export default function Workout() {
    const navigation = useNavigation();
    const [user, setUser] = useState(null);
    const [planWorkout, setPlanWorkout] = useState(null);
    // const [selectedExercice,setSelectedExercice]=useState(null);
    const [days, setDays] = useState({});
    const [completedExercises, setCompletedExercises] = useState([]);

    // Ref d'animation pour le parallax du Hero (n'affecte aucune donnée métier)
    const scrollY = useRef(new Animated.Value(0)).current;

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

    const getWorkout = async (id) => {
        try {
            const res = await api.get(`/fitnesss-workout/${id}`);
            setPlanWorkout(res.data.workout);
            setDays(res.data.days);
            console.log(res.data);

        } catch (error) {
            console.log(error.response.data);
        }
    }


    const getProgress = async (id) => {

        try {

            const res = await api.get(`/workout-progress/${id}`);

            setCompletedExercises(res.data);

        } catch (error) {

            console.log(error.response?.data);

        }

    }

    useEffect(() => {
        getUser();
    }, []);

    // useEffect(() => {
    //     if (user) {
    //         getWorkout(user.id);
    //     }
    // }, [user]);

    useFocusEffect(
        React.useCallback(() => {

            if (user) {
                getWorkout(user.id);
                getProgress(user.id);
            }

        }, [user])
    );


    const trainingDays = planWorkout?.training_days;

    const totalExercises =
        Object.values(days)
            .flat()
            .length;

    const completedCount =
        completedExercises.length;

    const progress =
        totalExercises > 0
            ? (completedCount / totalExercises) * 100
            : 0;

    let weekSchedule = {};

    if (trainingDays === 2) {
        weekSchedule = {
            1: days[1],
            3: days[2]
        };
    }

    else if (trainingDays === 3) {
        weekSchedule = {
            1: days[1],
            3: days[2],
            5: days[3]
        };
    }

    else if (trainingDays === 4) {
        weekSchedule = {
            1: days[1],
            2: days[2],
            4: days[3],
            5: days[4]
        };
    }

    // --- Valeurs dérivées pour l'affichage uniquement (aucune nouvelle donnée réseau) ---
    const heroScale = scrollY.interpolate({
        inputRange: [-150, 0],
        outputRange: [1.35, 1],
        extrapolateRight: 'clamp',
    });
    const heroTranslate = scrollY.interpolate({
        inputRange: [0, HERO_HEIGHT],
        outputRange: [0, -HERO_HEIGHT / 3],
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
                        source={{ uri: HERO_IMAGE }}
                        style={[
                            styles.heroImage,
                            { transform: [{ scale: heroScale }, { translateY: heroTranslate }] },
                        ]}
                    />
                    <LinearGradient
                        colors={['rgba(17,20,15,0.15)', 'rgba(17,20,15,0.55)', '#11140f']}
                        locations={[0, 0.55, 1]}
                        style={styles.heroGradient}
                    />

                    <View style={styles.heroTopRow}>
                        <Text style={styles.brand}>Sehtifit</Text>
                        <TouchableOpacity style={styles.bellButton}>
                            <Ionicons name="notifications-outline" size={20} color="#fff" />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.heroContent}>
                        {planWorkout ? (
                            <>
                                {!!planWorkout.level && (
                                    <Text style={styles.eyebrow}>{planWorkout.level.toUpperCase()} PROGRAM</Text>
                                )}
                                <Text style={styles.heroTitle}>{planWorkout.title}</Text>

                                <View style={styles.tagRow}>
                                    {!!planWorkout.goal && (
                                        <View style={styles.tag}>
                                            <Ionicons name="flag-outline" size={12} color="#fff" />
                                            <Text style={styles.tagText}>{planWorkout.goal}</Text>
                                        </View>
                                    )}
                                    {!!planWorkout.training_days && (
                                        <View style={styles.tag}>
                                            <Ionicons name="calendar-outline" size={12} color="#fff" />
                                            <Text style={styles.tagText}>{planWorkout.training_days} jours/semaine</Text>
                                        </View>
                                    )}
                                </View>

                                <View style={styles.heroProgressRow}>
                                    <View style={styles.heroProgressTrack}>
                                        <View style={[styles.heroProgressFill, { width: `${progress}%` }]} />
                                    </View>
                                    <Text style={styles.heroProgressText}>{completedCount}/{totalExercises}</Text>
                                </View>
                            </>
                        ) : (
                            <View style={styles.loadingBox}>
                                <ActivityIndicator size="large" color="#a2d582" />
                                <Text style={styles.loadingText}>chargement...</Text>
                            </View>
                        )}
                    </View>
                </View>

                {/* Sheet de contenu qui "monte" au-dessus du Hero */}
                <View style={styles.sheet}>

                    {!!planWorkout?.description && (
                        <Text style={styles.description}>{planWorkout.description}</Text>
                    )}

                    <Text style={styles.sectionTitle}>Weekly Schedule</Text>

                    {[1, 2, 3, 4, 5, 6, 7].map((day) => {

                        const isWorkoutDay = weekSchedule[day];
                        const dayExercises = isWorkoutDay || [];
                        const dayTotal = dayExercises.length;
                        const dayCompleted = dayExercises.filter(
                            (ex) => completedExercises.includes(ex.exercice.id)
                        ).length;
                        const dayProgressPct = dayTotal > 0 ? (dayCompleted / dayTotal) * 100 : 0;

                        return (
                            <TouchableOpacity
                                key={day}
                                style={[styles.dayCard, !isWorkoutDay && styles.dayCardRest]}
                                disabled={!isWorkoutDay}
                                activeOpacity={0.85}
                                onPress={() => {
                                    if (isWorkoutDay) {
                                        navigation.navigate('WorkoutDay', {
                                            day: day,
                                            exercises: weekSchedule[day]
                                        });
                                    }
                                }}
                            >
                                <View style={styles.dayCardLeft}>
                                    <Text style={styles.dayCardLabel}>JOUR</Text>
                                    <Text style={styles.dayCardNumber}>{day}</Text>
                                </View>

                                <View style={styles.dayCardBody}>
                                    {isWorkoutDay ? (
                                        <>
                                            <Text style={styles.dayCardTitle}>{dayTotal} exercices</Text>
                                            <View style={styles.miniProgressTrack}>
                                                <View style={[styles.miniProgressFill, { width: `${dayProgressPct}%` }]} />
                                            </View>
                                            <Text style={styles.dayCardSub}>{dayCompleted}/{dayTotal} terminés</Text>
                                        </>
                                    ) : (
                                        <View style={styles.restRow}>
                                            <Ionicons name="moon-outline" size={16} color="#8c9384" />
                                            <Text style={styles.restText}>Jour de repos</Text>
                                        </View>
                                    )}
                                </View>

                                {isWorkoutDay ? (
                                    <View style={styles.startButton}>
                                        <Text style={styles.startButtonText}>Commencer</Text>
                                        <Ionicons name="chevron-forward" size={16} color="#133800" />
                                    </View>
                                ) : (
                                    <Ionicons name="chevron-forward" size={20} color="#282b25" />
                                )}
                            </TouchableOpacity>
                        );
                    })}
                </View>

            </Animated.ScrollView>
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
        justifyContent: "space-between",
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
    heroTopRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingTop: 56,
    },
    brand: {
        fontSize: 22,
        fontWeight: "700",
        color: "#fff",
    },
    bellButton: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: "rgba(255,255,255,0.15)",
        alignItems: "center",
        justifyContent: "center",
    },
    heroContent: {
        paddingHorizontal: 20,
        paddingBottom: 24,
    },
    eyebrow: {
        fontSize: 12,
        fontWeight: "700",
        letterSpacing: 1.2,
        color: "#a2d582",
        marginBottom: 6,
    },
    heroTitle: {
        fontSize: 28,
        fontWeight: "800",
        color: "#fff",
        marginBottom: 14,
    },
    tagRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
        marginBottom: 16,
    },
    tag: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        backgroundColor: "rgba(255,255,255,0.12)",
        paddingHorizontal: 12,
        paddingVertical: 7,
        borderRadius: 999,
    },
    tagText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#fff",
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
    loadingBox: {
        alignItems: "center",
        paddingVertical: 20,
        gap: 12,
    },
    loadingText: {
        color: "#fff",
        fontSize: 14,
    },
    sheet: {
        backgroundColor: "#11140f",
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        marginTop: -28,
        paddingHorizontal: 20,
        paddingTop: 28,
    },
    description: {
        fontSize: 14,
        color: "#c2c9b9",
        lineHeight: 21,
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 19,
        fontWeight: "700",
        color: "#e2e3da",
        marginBottom: 16,
    },
    dayCard: {
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
        backgroundColor: "#1e201b",
        borderRadius: 20,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: "#282b25",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 3,
    },
    dayCardRest: {
        opacity: 0.6,
    },
    dayCardLeft: {
        width: 52,
        alignItems: "center",
    },
    dayCardLabel: {
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 1,
        color: "#8c9384",
    },
    dayCardNumber: {
        fontSize: 26,
        fontWeight: "800",
        color: "#e2e3da",
    },
    dayCardBody: {
        flex: 1,
    },
    dayCardTitle: {
        fontSize: 15,
        fontWeight: "700",
        color: "#e2e3da",
        marginBottom: 8,
    },
    miniProgressTrack: {
        height: 6,
        borderRadius: 999,
        backgroundColor: "#282b25",
        overflow: "hidden",
        marginBottom: 6,
    },
    miniProgressFill: {
        height: "100%",
        backgroundColor: "#a2d582",
        borderRadius: 999,
    },
    dayCardSub: {
        fontSize: 12,
        color: "#8c9384",
    },
    restRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },
    restText: {
        fontSize: 14,
        color: "#8c9384",
    },
    startButton: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        backgroundColor: "#a2d582",
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 12,
    },
    startButtonText: {
        fontSize: 12,
        fontWeight: "700",
        color: "#133800",
    },
});