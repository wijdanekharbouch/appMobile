import { useState } from "react";
import { Text, TouchableOpacity, View, StyleSheet } from "react-native";
import api from "../../services/api";
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from "react-native-safe-area-context";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Question4({ navigation, route }) {
    const insets = useSafeAreaInsets();
    const [mealPlanning, setMealPlanning] = useState('');
    const { name, age, gender, goal, height, weight, goalWeight, activityLevel, trainingDays } = route.params;

    const handleQuestion4 = async () => {
        try {
            const userData = await AsyncStorage.getItem('user');
            const user = JSON.parse(userData);
            console.log(user);

            const res = await api.post('/user-profile', {
                user_id: user.id,
                username: name,
                age,
                gender,
                height,
                weight,
                goal_weight: goalWeight,
                goal,
                activity_level: activityLevel,
                training_days: trainingDays,
                meal_planning: mealPlanning
            });
            console.log(res.data);
            alert("votre profile est enregistré");
            navigation.navigate('NavTabs');
        } catch (error) {
            console.log(error.response?.data);
            console.log(error);
        }
    }

    const options = [
        { value: 'never', label: 'Jamais', icon: 'close-circle-outline' },
        { value: 'sometimes', label: 'Raremenr', icon: 'time-outline' },
        { value: 'often', label: 'fréquemment', icon: 'repeat-outline' },
        { value: 'always', label: 'Toujours', icon: 'checkmark-circle-outline' },
    ];

    return (
        <SafeAreaView
            edges={["top", "bottom", "left", "right"]}
            style={{flex: 1,backgroundColor: "#11140f",}}
        >
        <View style={styles.container}>

            {/* En-tête */}
            <View style={styles.topRow}>
                <Text style={styles.brand}>Sehtifit</Text>
                <TouchableOpacity onPress={() => navigation.navigate('Question3', {
                    name,
                    age,
                    gender,
                    height,
                    weight,
                    goalWeight,
                    goal,
                    activityLevel,
                    trainingDays
                })}>
                    <Ionicons name="close" size={26} color="#a2d582" />
                </TouchableOpacity>
            </View>

            <View style={styles.titleRow}>
                <Text style={styles.headline}>Vos Habitudes</Text>
                <Text style={styles.stepLabel}>Étape 4 sur 4</Text>
            </View>
            <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: '100%' }]} />
            </View>

            <View style={styles.content}>
                <Text style={styles.subtitle}>A quelle fréquence planifiez-vous vos repas à l'avance ?</Text>

                {options.map((item) => (
                    <TouchableOpacity
                        key={item.value}
                        style={[styles.optionCard, mealPlanning === item.value && styles.optionCardSelected]}
                        onPress={() => setMealPlanning(item.value)}
                        activeOpacity={0.85}
                    >
                        <Ionicons
                            name={item.icon}
                            size={22}
                            color={mealPlanning === item.value ? "#a2d582" : "#c2c9b9"}
                        />
                        <Text style={[styles.optionLabel, mealPlanning === item.value && styles.optionLabelSelected]}>
                            {item.label}
                        </Text>
                        <View style={[styles.radioOuter, mealPlanning === item.value && styles.radioOuterSelected]}>
                            {mealPlanning === item.value && <View style={styles.radioInner} />}
                        </View>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Bouton continuer */}
            <View style={[
                styles.footer,
                { paddingBottom: insets.bottom + 20 }
            ]}>
                <TouchableOpacity style={styles.continueButton} activeOpacity={0.85} onPress={handleQuestion4}>
                    <Text style={styles.continueButtonText}>Terminer</Text>
                    <Ionicons name="checkmark" size={20} color="#133800" />
                </TouchableOpacity>
            </View>
        </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#11140f",
        // paddingTop: 60,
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
    subtitle: {
        fontSize: 18,
        fontWeight: "600",
        color: "#e2e3da",
        marginBottom: 24,
        lineHeight: 24,
    },
    optionCard: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        height: 60,
        borderRadius: 12,
        backgroundColor: "#1e201b",
        borderWidth: 1,
        borderColor: "#42493d",
        paddingHorizontal: 16,
        marginBottom: 12,
    },
    optionCardSelected: {
        borderColor: "#a2d582",
        backgroundColor: "rgba(162,213,130,0.08)",
    },
    optionLabel: {
        flex: 1,
        fontSize: 15,
        fontWeight: "600",
        color: "#c2c9b9",
    },
    optionLabelSelected: {
        color: "#e2e3da",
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
    footer: {
        paddingHorizontal: 20,
        paddingVertical: 20,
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