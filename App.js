import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import ActivityIndicator2 from './Components/ActivityIndicator2';
import Button1 from './Components/Button1';
import Flatlist1 from './Components/Flatlist1';
import Flatlist2 from './Components/Flatlist2'; 

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.title}>React Native Component Examples</Text>

          {/* Activity Indicator Section */}
          <View style={styles.section}>
            <Text style={styles.subtitle}>Activity Indicators</Text>
            <ActivityIndicator2 />
          </View>

          {/* Buttons Section */}
          <View style={styles.section}>
            <Text style={styles.subtitle}>Buttons</Text>
            <Button1 />
          </View>

          {/* FlatList 1 Section */}
          <View style={styles.section}>
            <Text style={styles.subtitle}>FlatList Example 1</Text>
            <Flatlist1 />
          </View>

          {/* FlatList 2 Section (Selectable Items) */}
          <View style={styles.section}>
            <Text style={styles.subtitle}>FlatList Example 2 (Selectable)</Text>
            <Flatlist2 />
          </View>

          <StatusBar style="auto" />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingVertical: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 10,
  },
  section: {
    marginBottom: 40,
    width: '90%',
    alignItems: 'center',
  },
});
