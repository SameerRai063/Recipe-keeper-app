import { StyleSheet, Text, View, ScrollView, Image } from 'react-native';
import React, { useEffect } from 'react';
import { useNavigation } from 'expo-router';

const ButterChicken = () => {
  const butterChickenRecipe = {
    image: require('../assets/ButterChicken.png'), // Replace with actual image
    title: 'Butter Chicken',
    description:
      'Butter Chicken is a rich and creamy North Indian curry made with marinated chicken simmered in a buttery tomato sauce. It’s mildly spiced, full of flavor, and best enjoyed with naan or rice.',
    serves: 4,
    cookTime: 45,
    ingredients: [
      '500g boneless chicken (cubed)',
      '1/2 cup plain yogurt',
      '1 tbsp ginger-garlic paste',
      '1 tsp chili powder',
      '1/2 tsp turmeric',
      'Salt to taste',
      '2 tbsp butter',
      '1 chopped onion',
      '2 chopped tomatoes',
      '1/2 cup fresh cream',
      '1 tsp garam masala',
      '1 tbsp sugar (optional)',
      'Coriander leaves for garnish',
    ],
    steps: [
      { text: 'Marinate the chicken with yogurt, ginger-garlic paste, chili powder, turmeric, and salt. Let it rest for 30 minutes.' },
      { text: 'Cook the marinated chicken in a pan until lightly browned and set aside.' },
      { text: 'In the same pan, melt butter and sauté onions until golden.' },
      { text: 'Add chopped tomatoes and cook until soft. Blend this mixture into a smooth paste.' },
      { text: 'Return the paste to the pan. Add cream, garam masala, sugar, and simmer for 5 minutes.' },
      { text: 'Add the cooked chicken to the sauce and simmer for 10 minutes.' },
      { text: 'Garnish with coriander leaves and serve hot with naan or rice.' },
    ],
  };

  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      title: 'Recipe',
      headerStyle: {
        backgroundColor: '#f97316',
      },
      headerTintColor: '#fff',
      headerTitleStyle: {
        fontSize: 24,
        fontWeight: 'bold',
      },
    });
  }, [navigation]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {butterChickenRecipe.image && (
        <Image source={butterChickenRecipe.image} style={styles.image} />
      )}
      <Text style={styles.title}>{butterChickenRecipe.title}</Text>
      <Text style={styles.description}>{butterChickenRecipe.description}</Text>

      <View style={styles.infoRow}>
        <Text style={styles.infoItem}>Serves: {butterChickenRecipe.serves}</Text>
        <Text style={styles.infoItem}>Cook Time: {butterChickenRecipe.cookTime} mins</Text>
      </View>

      <Text style={styles.sectionTitle}>Ingredients</Text>
      {butterChickenRecipe.ingredients.map((ing, i) => (
        <Text key={i} style={styles.listItem}>• {ing}</Text>
      ))}

      <Text style={styles.sectionTitle}>Steps</Text>
      {butterChickenRecipe.steps.map((step, i) => (
        <View key={i} style={styles.stepContainer}>
          <Text style={styles.stepNumber}>{i + 1}</Text>
          <Text style={styles.stepText}>{step.text}</Text>
        </View>
      ))}
      <View style={{ marginBottom: 60 }}></View>
    </ScrollView>
  );
};

export default ButterChicken;

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#fff' },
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
});
