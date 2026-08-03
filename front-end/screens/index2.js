import { useEffect, useState } from "react";
import { Text, TouchableOpacity, View, ScrollView, Image, StyleSheet } from "react-native";
import api from "../services/api";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from "@react-navigation/native";
import Svg, { Circle } from "react-native-svg";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index2({ navigation }) {

    const [user, setUser] = useState(null);

    const [bmi, setBmi] = useState('');
    const [categorie, setCategorie] = useState('');
    const [bmr, setBmr] = useState('');
    const [tdee, setTdee] = useState('');
    const [goal, setGoal] = useState('');
    const [proteine, setProteine] = useState('');
    const [lipide, setLipide] = useState('');
    const [glucide, setGlucide] = useState('');
    const [username, setUserName] = useState('');
    const [avatar, setAvatar] = useState('');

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

    const handleCalories = async (id) => {
        try {
            const res = await api.get(`fitness-bmi/${id}`);
            setBmi(res.data.BMI);
            setCategorie(res.data.categorie);
            setBmr(res.data.bmr);
            setTdee(res.data.tdee);
            setGoal(res.data.goal);
            setProteine(res.data.proteine);
            setLipide(res.data.lipide);
            setGlucide(res.data.glucide);
            setUserName(res.data.username);
            // setAvatar(`http://192.168.1.106:8000/avatars/${res.data.avatar}`);
            if(res.data.avatar){
                setAvatar(`http://192.168.1.106:8000/avatars/${res.data.avatar}`);
            }else{
                setAvatar(null);
            }
            console.log("Avatar =", res.data.avatar);
        } catch (error) {
            console.log(error.response?.data);
        }

        
    }

    useEffect(() => {
        getUser();
    }, []);

    useEffect(() => {
        if (user) {
            handleCalories(user.id);
        }
    }, [user]);

    // --- Valeurs dérivées pour l'affichage (design uniquement, aucune nouvelle donnée réseau) ---
    const bmiNumeric = parseFloat(bmi) || 0;
    const bmiPosition = Math.min(Math.max(((bmiNumeric - 15) / (35 - 15)) * 100, 0), 100);

    const ringSize = 180;
    const strokeWidth = 14;
    const radius = (ringSize - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const bmrNum = parseFloat(bmr) || 0;
    const tdeeNum = parseFloat(tdee) || 0;
    const ringPercent = tdeeNum > 0 ? Math.min(bmrNum / tdeeNum, 1) : 0;
    const strokeDashoffset = circumference * (1 - ringPercent);

    return (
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
                <View style={styles.headerLeft}>
                    {avatar ? (
                        <Image
                            source={{ uri: avatar }}
                            style={styles.avatar}
                        />
                    ) : (
                        <Image
                            source={require('../assets/default-avatar.png')}
                            style={styles.avatar}
                        />
                    )}
                    <View>
                        <Text style={styles.welcomeSmall}>Bonjour</Text>
                        <Text style={styles.welcome}>{username} </Text>
                    </View>
                </View>
                <TouchableOpacity style={styles.bellButton} onPress={()=>alert('je veux le faire immédiatement')}>
                    <Ionicons name="notifications-outline" size={22} color="#e2e3da" />
                </TouchableOpacity>
            </View>

            {/* Carousel */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.slider}
                contentContainerStyle={{ paddingRight: 20 }}
            >
                {/* Workout */}


                    <TouchableOpacity
                        style={styles.sliderCard}
                        onPress={() => navigation.navigate('Workout')}
                    >

                        <Image
                            source={require('../assets/women-gym.jpg')}
                            style={styles.sliderImage}
                        />

                        <View style={styles.sliderGradient}>

                            <View style={styles.sliderBadge}>
                                <Text style={styles.sliderBadgeText}>
                                    Workout
                                </Text>
                            </View>

                            <Text style={styles.sliderTitle}>
                                Programme personnalisé
                            </Text>

                            <Text style={styles.sliderSubtitle}>
                                4 séances cette semaine
                            </Text>

                        </View>

                    </TouchableOpacity>

                {/* Food */}


                <TouchableOpacity
                style={styles.sliderCard}
                activeOpacity={0.85}
                onPress={() => navigation.navigate('Food')}
            >

            <Image
                source={require('../assets/back-recette.jpg')}
                style={styles.sliderImage}
            />

            <View style={styles.sliderGradient}>

                <View style={styles.sliderBadge}>
                    <Text style={styles.sliderBadgeText}>
                        Nutrition
                    </Text>
                </View>

                <Text style={styles.sliderTitle}>
                    Recettes recommandées
                </Text>

                <Text style={styles.sliderSubtitle}>
                    Plans repas adaptés à vos objectifs
                </Text>

            </View>

        </TouchableOpacity>


                <TouchableOpacity
                    style={styles.sliderCard}
                    activeOpacity={0.85}
                    onPress={() => navigation.navigate('Profile')}
                >

    <Image
        source={require('../assets/back-profile.jpg')}
        style={styles.sliderImage}
    />

    <View style={styles.sliderGradient}>

        <View style={styles.sliderBadge}>
            <Text style={styles.sliderBadgeText}>
                Profil
            </Text>
        </View>

        <Text style={styles.sliderTitle}>
            Votre progression
        </Text>

        <Text style={styles.sliderSubtitle}>
            Consultez vos statistiques fitness
        </Text>

    </View>

</TouchableOpacity>
            </ScrollView>

            {/* Calories */}
            <View style={styles.card}>
                <View style={styles.cardHeaderRow}>
                    <Text style={styles.cardTitle}>Besoin calorique</Text>
                    <Ionicons name="flame-outline" size={18} color="#a2d582" />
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
                        <Text style={styles.ringNumber}>{goal || '--'}</Text>
                        <Text style={styles.ringUnit}>KCAL / JOUR</Text>
                    </View>
                </View>

                <View style={styles.divider} />

                <View style={styles.statsRow}>
                    <View style={styles.statItem}>
                        <Text style={styles.statLabel}>Métabolisme (BMR)</Text>
                        <Text style={styles.statValue}>{bmr || '--'}</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statLabel}>Dépense totale (TDEE)</Text>
                        <Text style={styles.statValue}>{tdee || '--'}</Text>
                    </View>
                </View>
            </View>

            {/* IMC */}
            <View style={styles.card}>
                <View style={styles.cardHeaderRow}>
                    <Text style={styles.cardTitle}>Indice IMC</Text>
                    {!!categorie && (
                        <View style={styles.categoryBadge}>
                            <Text style={styles.categoryBadgeText}>{categorie}</Text>
                        </View>
                    )}
                </View>

                <Text style={styles.bigNumber}>{bmi || '--'}</Text>

                <View style={styles.gaugeWrapper}>
                    <View style={styles.gaugeTrack}>
                        <View style={[styles.gaugeSegment, { backgroundColor: '#e0a458' }]} />
                        <View style={[styles.gaugeSegment, { backgroundColor: '#a2d582' }]} />
                        <View style={[styles.gaugeSegment, { backgroundColor: '#e07a7a' }]} />
                    </View>
                    <View style={[styles.gaugeMarker, { left: `${bmiPosition}%` }]} />
                </View>
                <Text style={styles.gaugeVousLabel}>Vous</Text>

                <Text style={styles.helperText}>
                    Votre poids est idéal pour votre taille. Continuez vos efforts !
                </Text>
            </View>

            {/* Macros */}
            <Text style={styles.sectionTitle}>Macronutriments</Text>

            <View style={styles.macroCard}>
                <View style={[styles.macroIconBox, { backgroundColor: 'rgba(224,122,122,0.15)' }]}>
                    <Text style={styles.macroEmoji}>🥩</Text>
                </View>
                <View style={styles.macroTextBox}>
                    <Text style={styles.macroLabel}>Protéines</Text>
                    <Text style={styles.macroValue}>{proteine || '--'}g recommandés</Text>
                </View>
            </View>

            <View style={styles.macroCard}>
                <View style={[styles.macroIconBox, { backgroundColor: 'rgba(224,164,88,0.15)' }]}>
                    <Text style={styles.macroEmoji}>🍞</Text>
                </View>
                <View style={styles.macroTextBox}>
                    <Text style={styles.macroLabel}>Glucides</Text>
                    <Text style={styles.macroValue}>{glucide || '--'}g recommandés</Text>
                </View>
            </View>

            <View style={styles.macroCard}>
                <View style={[styles.macroIconBox, { backgroundColor: 'rgba(162,213,130,0.15)' }]}>
                    <Text style={styles.macroEmoji}>🥑</Text>
                </View>
                <View style={styles.macroTextBox}>
                    <Text style={styles.macroLabel}>Lipides</Text>
                    <Text style={styles.macroValue}>{lipide || '--'}g recommandés</Text>
                </View>
            </View>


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
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 20,
    },
    headerLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
    },
    welcomeSmall: {
        fontSize: 13,
        color: "#c2c9b9",
    },
    welcome: {
        fontSize: 18,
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
    slider: {
        marginBottom: 20,
    },
    sliderCard: {
        // width: 240,
        // height: 150,
        // borderRadius: 20,
        // padding: 16,
        // marginRight: 12,
        // justifyContent: "space-between",
        // borderWidth: 1,
        // borderColor: "#282b25",

        width:260,
    height:170,
    borderRadius:25,
    overflow:'hidden',
    marginRight:15,
    },

    sliderImage:{
    width:'100%',
    height:'100%',
    position:'absolute',
},


sliderGradient:{
    flex:1,
    justifyContent:'flex-end',
    padding:18,
    backgroundColor:'rgba(0,0,0,0.45)',
},
    sliderBadge: {
        alignSelf: "flex-start",
        backgroundColor: "rgba(162,213,130,0.15)",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
    },
    sliderBadgeText: {
        fontSize: 11,
        fontWeight: "700",
        color: "#a2d582",
    },
    sliderIconBox: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: "#282b25",
        alignItems: "center",
        justifyContent: "center",
    },
    sliderTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: "#e2e3da",
    },

    sliderSubtitle:{
    color:'#ddd',
    marginTop:5,
},
    card: {
        backgroundColor: "#1e201b",
        borderRadius: 20,
        padding: 20,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: "#282b25",
    },
    cardHeaderRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 12,
    },
    cardTitle: {
        fontSize: 15,
        fontWeight: "600",
        color: "#c2c9b9",
    },
    ringWrapper: {
        alignItems: "center",
        justifyContent: "center",
        marginVertical: 8,
    },
    ringCenter: {
        position: "absolute",
        alignItems: "center",
    },
    ringNumber: {
        fontSize: 32,
        fontWeight: "700",
        color: "#e2e3da",
    },
    ringUnit: {
        fontSize: 11,
        color: "#8c9384",
        letterSpacing: 1,
        marginTop: 2,
    },
    divider: {
        height: 1,
        backgroundColor: "#282b25",
        marginVertical: 16,
    },
    statsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    statItem: {
        flex: 1,
    },
    statLabel: {
        fontSize: 12,
        color: "#8c9384",
        marginBottom: 4,
    },
    statValue: {
        fontSize: 20,
        fontWeight: "700",
        color: "#e2e3da",
    },
    categoryBadge: {
        backgroundColor: "rgba(162,213,130,0.15)",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
    },
    categoryBadgeText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#a2d582",
    },
    bigNumber: {
        fontSize: 32,
        fontWeight: "700",
        color: "#e2e3da",
        marginBottom: 16,
    },
    gaugeWrapper: {
        marginBottom: 6,
    },
    gaugeTrack: {
        flexDirection: "row",
        height: 6,
        borderRadius: 999,
        overflow: "hidden",
    },
    gaugeSegment: {
        flex: 1,
    },
    gaugeMarker: {
        position: "absolute",
        top: -6,
        width: 2,
        height: 18,
        backgroundColor: "#e2e3da",
        marginLeft: -1,
    },
    gaugeVousLabel: {
        fontSize: 11,
        color: "#c2c9b9",
        textAlign: "center",
        marginBottom: 16,
    },
    helperText: {
        fontSize: 13,
        color: "#c2c9b9",
        lineHeight: 19,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: "700",
        color: "#e2e3da",
        marginBottom: 12,
    },
    macroCard: {
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
        backgroundColor: "#1e201b",
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: "#282b25",
    },
    macroIconBox: {
        width: 48,
        height: 48,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
    },
    macroEmoji: {
        fontSize: 22,
    },
    macroTextBox: {
        flex: 1,
    },
    macroLabel: {
        fontSize: 15,
        fontWeight: "700",
        color: "#e2e3da",
        marginBottom: 2,
    },
    macroValue: {
        fontSize: 13,
        color: "#c2c9b9",
    },
});