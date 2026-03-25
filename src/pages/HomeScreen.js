import React from "react";
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
} from "react-native";
import AssociationDetails from "../components/AssociationDetails";

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4FA" />
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          isMobile && styles.scrollContentMobile,
        ]}
        showsVerticalScrollIndicator={false}
      >
        <AssociationDetails />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F3F4FA",
  },

  scrollContent: {
    flexGrow: 1,
    paddingVertical: 28,
    paddingHorizontal: 20,
  },

  scrollContentMobile: {
    paddingVertical: 18,
    paddingHorizontal: 12,
  },
});