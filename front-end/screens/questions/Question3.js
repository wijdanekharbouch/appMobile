import { useState } from "react";
import { ScrollView, Text, TextInput, TouchableOpacity, View, StyleSheet } from "react-native";
import api from "../../services/api";
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Question3({ navigation, route }) {
    const insets = useSafeAreaInsets();
    const [goal, setGoal] = useState('');
    const [activityLevel, setActivityLevel] = useState('');
    const [trainingDays, setTrainingDays] = useState('');
    const { name, age, gender, height, weight, goalWeight } = route.params;

    const handleQuestion3 = async () => {
        navigation.navigate('Question4', {
            name,
            age,
            gender,
            height,
            weight,
            goalWeight,
            goal,
            activityLevel,
            trainingDays
        });
    }

    const goals = [
        { value: 'lose_weight', label: 'perdre du poids', description: 'Brûler les graisses et affiner votre silhouette avec précision.', icon: 'trending-down-outline' },
        { value: 'gain_weight', label: 'prendre du poids', description: 'Augmenter la force et la masse musculaire maigre.', icon: 'barbell-outline' },
        { value: 'maintain_weight', label: 'maintenir poids', description: 'Stabiliser son poids actuel tout en améliorant sa vitalité.', icon: 'scale-outline' },
    ];

    const activityLevels = [
        { value: 'beginner', label: 'Pas trés actif' },
        { value: 'intermediate', label: 'Actif' },
        { value: 'advanced', label: 'Trés actif' },
    ];

    return (
        <SafeAreaView
            edges={["top", "bottom", "left", "right"]}
            style={{flex: 1,backgroundColor: "#11140f",}}
        >
        <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>

            {/* En-tête */}
            <View style={styles.topRow}>
                <Text style={styles.brand}>Sehtifit</Text>
                <TouchableOpacity onPress={() => navigation.navigate('Question2', {
                    name,
                    age,
                    gender,
                    height,
                    weight,
                    goalWeight,
                })}>
                    <Ionicons name="close" size={26} color="#a2d582" />
                </TouchableOpacity>
            </View>

            <View style={styles.titleRow}>
                <Text style={styles.headline}>Vos Objectifs</Text>
                <Text style={styles.stepLabel}>Étape 3 sur 4</Text>
            </View>
            <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: '75%' }]} />
            </View>

            {/* Objectif principal */}
            <View style={styles.content}>
                <Text style={styles.sectionLabel}>VOTRE OBJECTIF PRINCIPAL</Text>
                {goals.map((item) => (
                    <TouchableOpacity
                        key={item.value}
                        style={[styles.goalCard, goal === item.value && styles.goalCardSelected]}
                        onPress={() => setGoal(item.value)}
                        activeOpacity={0.85}
                    >
                        <View style={styles.goalIconBox}>
                            <Ionicons name={item.icon} size={22} color="#a2d582" />
                        </View>
                        <View style={styles.goalTextBox}>
                            <Text style={styles.goalTitle}>{item.label}</Text>
                            <Text style={styles.goalDescription}>{item.description}</Text>
                        </View>
                        <View style={[styles.radioOuter, goal === item.value && styles.radioOuterSelected]}>
                            {goal === item.value && <View style={styles.radioInner} />}
                        </View>
                    </TouchableOpacity>
                ))}

                {/* Niveau d'activité */}
                <Text style={[styles.sectionLabel, { marginTop: 24 }]}>NIVEAU D'ACTIVITÉ</Text>
                <View style={styles.segmentRow}>
                    {activityLevels.map((item) => (
                        <TouchableOpacity
                            key={item.value}
                            style={[styles.segmentButton, activityLevel === item.value && styles.segmentButtonSelected]}
                            onPress={() => setActivityLevel(item.value)}
                            activeOpacity={0.85}
                        >
                            <Text style={[styles.segmentText, activityLevel === item.value && styles.segmentTextSelected]}>
                                {item.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Jours d'entraînement */}
                <Text style={[styles.sectionLabel, { marginTop: 24 }]}>JOURS D'ENTRAÎNEMENT / SEMAINE</Text>
                <TextInput
                    style={styles.input}
                    placeholder="3 jours"
                    placeholderTextColor="#8c9384"
                    keyboardType="numeric"
                    onChangeText={setTrainingDays}
                />
            </View>

            {/* Bouton continuer */}
            <View style={[
                styles.footer,
                { paddingBottom: insets.bottom + 20 }
            ]}>
                <TouchableOpacity style={styles.continueButton} activeOpacity={0.85} onPress={handleQuestion3}>
                    <Text style={styles.continueButtonText}>Continuer</Text>
                    <Ionicons name="arrow-forward" size={20} color="#133800" />
                </TouchableOpacity>
            </View>
        </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#11140f",
    },
    scrollContent: {
        // paddingTop: 60,
        // paddingBottom: 40,
        paddingTop: 25,
        flexGrow: 1,
    },
    topRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    brand: {
        fontSize: 24,
        fontWeight: "700",
        color: "#a2d582",
    },
    titleRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        marginBottom: 12,
    },
    headline: {
        fontSize: 22,
        fontWeight: "700",
        color: "#e2e3da",
    },
    stepLabel: {
        fontSize: 13,
        fontWeight: "600",
        color: "#a2d582",
    },
    progressTrack: {
        height: 4,
        backgroundColor: "#282b25",
        marginHorizontal: 20,
        borderRadius: 999,
        overflow: "hidden",
        marginBottom: 28,
    },
    progressFill: {
        height: "100%",
        backgroundColor: "#a2d582",
        borderRadius: 999,
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
    },
    sectionLabel: {
        fontSize: 12,
        fontWeight: "700",
        letterSpacing: 1,
        color: "#8c9384",
        marginBottom: 12,
    },
    goalCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#1e201b",
        borderWidth: 1,
        borderColor: "#42493d",
        borderRadius: 12,
        padding: 14,
        marginBottom: 12,
        gap: 12,
    },
    goalCardSelected: {
        borderColor: "#a2d582",
        backgroundColor: "rgba(162,213,130,0.08)",
    },
    goalIconBox: {
        width: 44,
        height: 44,
        borderRadius: 10,
        backgroundColor: "#282b25",
        alignItems: "center",
        justifyContent: "center",
    },
    goalTextBox: {
        flex: 1,
    },
    goalTitle: {
        fontSize: 15,
        fontWeight: "700",
        color: "#e2e3da",
        marginBottom: 2,
    },
    goalDescription: {
        fontSize: 12,
        color: "#c2c9b9",
        lineHeight: 16,
    },
    radioOuter: {
        width: 22,
        height: 22,
        borderRadius: 11,
        borderWidth: 2,
        borderColor: "#42493d",
        alignItems: "center",
        justifyContent: "center",
    },
    radioOuterSelected: {
        borderColor: "#a2d582",
    },
    radioInner: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: "#a2d582",
    },
    segmentRow: {
        flexDirection: "row",
        gap: 10,
    },
    segmentButton: {
        flex: 1,
        height: 48,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#42493d",
        alignItems: "center",
        justifyContent: "center",
    },
    segmentButtonSelected: {
        borderColor: "#a2d582",
        backgroundColor: "rgba(162,213,130,0.08)",
    },
    segmentText: {
        fontSize: 13,
        fontWeight: "600",
        color: "#c2c9b9",
    },
    segmentTextSelected: {
        color: "#a2d582",
    },
    input: {
        height: 56,
        borderRadius: 12,
        backgroundColor: "#1e201b",
        paddingHorizontal: 16,
        color: "#e2e3da",
        fontSize: 16,
    },
    footer: {
        paddingHorizontal: 20,
        marginTop: 35,
        // paddingTop: 24,
        // paddingBottom: 20,
    },
    continueButton: {
        height: 56,
        borderRadius: 12,
        backgroundColor: "#a2d582",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    continueButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#133800",
    },
});