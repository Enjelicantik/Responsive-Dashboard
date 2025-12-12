import {
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const BREAKPOINTS = {
  tablet: 768,
  largeTablet: 1024
};

const featureCards = [
  {
    title: "Dashboard",
    description: "Ringkasan singkat performa bisnis Anda.",
    icon: "view-dashboard-outline",
  },
  {
    title: "Calendar",
    description: "Atur jadwal meeting dan to-do secara terstruktur.",
    icon: "calendar-month-outline",
  },
  {
    title: "Tasks",
    description: "Lacak progres tugas tim secara real-time.",
    icon: "check-circle-outline",
  },
  {
    title: "Messages",
    description: "Komunikasi cepat antar anggota tim.",
    icon: "message-text-outline",
  },
];

export default function HomeScreen() {
  const { width, height } = useWindowDimensions();
  const isTablet = width >= BREAKPOINTS.tablet && width < BREAKPOINTS.largeTablet;
  const isLargeTablet = width >= BREAKPOINTS.largeTablet;
  const isLandscape = width > height;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={[
          styles.container,
          isTablet ? styles.containerTablet : styles.containerMobile,
          isLandscape && styles.containerLandscape,
        ]}
      >
        <View style={[
          styles.hero,
          isTablet ? styles.heroTablet : styles.heroMobile,
          isLandscape && styles.heroLandscape,
        ]}>
          <Text style={styles.overline}>
            {isTablet ? "Tablet" : "Mobile"} View - {isLandscape ? "Landscape" : "Portrait"}
          </Text>
          <Text style={styles.title}>Dashboard Responsive</Text>
          <Text style={styles.subtitle}>
            Contoh layout yang otomatis menyesuaikan tampilan tablet & ponsel.
          </Text>
        </View>

        <View
          style={[
            styles.cardGrid,
            isTablet ? styles.cardGridTablet : styles.cardGridMobile,
            isLandscape && styles.cardGridLandscape,
          ]}
        >
          {featureCards.map((card) => (
            <View
              key={card.title}
              style={[
                styles.card,
                isLargeTablet
                  ? styles.cardLargeTablet
                  : isTablet ? styles.cardTablet : styles.cardMobile,
                isLandscape && styles.cardLandscape,
              ]}
            >
              <Icon
                name={card.icon}
                size={isLargeTablet ? 48 : isTablet ? 40 : 32}
                color="#8AB4FF"
                style={{ marginBottom: 12 }}
              />
              <Text style={styles.cardTitle}>{card.title}</Text>
              <Text style={styles.cardDesc}>{card.description}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    containerLandscape: {
      flexDirection: "row",
      alignItems: "flex-start",
      justifyContent: "center",
    },
    heroLandscape: {
      flex: 1,
      marginRight: 24,
    },
    cardGridLandscape: {
      flex: 2,
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 24,
      justifyContent: "flex-start",
    },
    cardLandscape: {
      minWidth: 220,
      maxWidth: 320,
      flexBasis: "40%",
    },
  safeArea: {
    flex: 1,
    backgroundColor: "#0B1120",
  },
  container: {
    flexGrow: 1,
    gap: 24,
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  containerMobile: {
    alignItems: "stretch",
  },
  containerTablet: {
    maxWidth: 960,
    alignSelf: "center",
  },
  hero: {
    borderRadius: 24,
    padding: 24,
    backgroundColor: "#111C33",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
  },
  heroMobile: {
    alignItems: "flex-start",
  },
  heroTablet: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 24,
  },
  overline: {
    color: "#8AB4FF",
    letterSpacing: 1,
    fontSize: 12,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "700",
  },
  subtitle: {
    color: "#B8C6E3",
    fontSize: 16,
    marginTop: 8,
  },
  cardGrid: {
    flexWrap: "wrap",
  },
  cardGridMobile: {
    flexDirection: "column",
    gap: 12,
  },
  cardGridTablet: {
    flexDirection: "row",
    gap: 16,
    justifyContent: "space-between",
  },
  card: {
    flexGrow: 1,
    borderRadius: 20,
    padding: 20,
    backgroundColor: "#162544",
  },
  cardMobile: {
    width: "100%",
  },
  cardTablet: {
    width: "48%",
  },
  cardLargeTablet: {
    width: "30%",
  },
  cardTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
  },
  cardDesc: {
    color: "#B8C6E3",
    fontSize: 14,
    lineHeight: 20,
  },

});
