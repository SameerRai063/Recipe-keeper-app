import { StyleSheet, Text, View,ScrollView,Image } from 'react-native'
import React from 'react'
import { useNavigation } from 'expo-router'
import { useEffect } from 'react'
const Milktea = () => {
  const milkTeaRecipe = {
    image: require('../assets/Milktea.png'),
  title: 'Milk Tea',
  description:
    'Milk tea is a warm, comforting beverage made by brewing black tea and mixing it with milk and sugar. Popular across South Asia and loved globally, it has a rich, smooth flavor and can be enjoyed at any time of the day.',
  serves: 2,
  cookTime: 10,

  ingredients: [
    '1½ cups water',
    '2 tsp black tea leaves or 2 tea bags',
    '1 cup full cream milk (or any milk)',
    '2 tsp sugar (adjust to taste)',
    '1 crushed cardamom pod (optional)',
    '2–3 slices of fresh ginger (optional)',
  ],

  steps: [
    {
      text: 'In a saucepan, bring the water to a boil.',
    },
    {
      text: 'Add black tea leaves (or tea bags), ginger, and cardamom. Let it simmer for 2–3 minutes.',
    },
    {
      text: 'Pour in the milk and sugar. Let it simmer for another 3–4 minutes. Stir occasionally and allow it to come to a gentle boil.',
    },
    {
      text: 'Turn off the heat and strain the tea into cups using a fine sieve.',
    },
    {
      text: 'Enjoy your milk tea hot and fresh!',
    },
  ],
};

    const navigation= useNavigation();
       useEffect(() => {
         navigation.setOptions({
           title: ' Recipe',
           headerStyle: {
             backgroundColor: '#f97316', // orange background
           },
           headerTintColor: '#fff', // white color for back button and title
           headerTitleStyle: {
             fontSize: 24,
             fontWeight: 'bold',
           },
         });
       }, [navigation]);
     
  return (
   <ScrollView contentContainerStyle={styles.container}>
  {milkTeaRecipe.image && (
    <Image source={milkTeaRecipe.image} style={styles.image} />
  )}
  <Text style={styles.title}>{milkTeaRecipe.title}</Text>
  <Text style={styles.description}>{milkTeaRecipe.description}</Text>

  <View style={styles.infoRow}>
    <Text style={styles.infoItem}>Serves: {milkTeaRecipe.serves}</Text>
    <Text style={styles.infoItem}>Cook Time: {milkTeaRecipe.cookTime} mins</Text>
  </View>

  <Text style={styles.sectionTitle}>Ingredients</Text>
  {milkTeaRecipe.ingredients.map((ing, i) => (
    <Text key={i} style={styles.listItem}>• {ing}</Text>
  ))}

  <Text style={styles.sectionTitle}>Steps</Text>
  {milkTeaRecipe.steps.map((step, i) => (
    <View key={i} style={styles.stepContainer}>
      <Text style={styles.stepNumber}>{i + 1}</Text>
      <Text style={styles.stepText}>{step.text}</Text>
    </View>
  ))}
  <View style={{marginBottom:60,}}></View>
</ScrollView>

  )
}

export default Milktea

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#fff' },
  loading: { marginTop: 40, textAlign: 'center' },
  error: { marginTop: 40, textAlign: 'center', color: 'red' },
  image: { width: '100%', height: 200, borderRadius: 12, marginBottom: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#f97316', marginBottom: 8 },
  description: { fontSize: 16, color: '#444', marginBottom: 12 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  infoItem: { fontSize: 14, fontWeight: 'bold', color: '#666' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#f97316', marginVertical: 8 },
  listItem: { fontSize: 16, marginLeft: 8, marginBottom: 4 },
  stepContainer: { marginBottom: 16 },
  stepNumber: {
    backgroundColor: '#f97316',
    color: '#fff',
    borderRadius: 16,
    width: 32,
    height: 32,
    textAlign: 'center',
    lineHeight: 32,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  stepText: { fontSize: 16, color: '#333' },
  stepImage: { width: '100%', height: 180, borderRadius: 8, marginTop: 8 },
});
