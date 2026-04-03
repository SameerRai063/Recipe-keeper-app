import { StyleSheet, Text, View ,ScrollView,Image,} from 'react-native';
import React, { useEffect } from 'react';
import { useNavigation } from 'expo-router';
import * as FileSystem from 'expo-file-system';
import { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Alert } from 'react-native';
import { Link } from 'expo-router';
const Myrecipes = () => {
  const navigation = useNavigation();
const [recipes, setRecipes] = useState([]);
const router = useRouter();

  useEffect(() => {
    navigation.setOptions({
      title: 'My Recipes',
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
useEffect(() => {
  navigation.setOptions({
    title: 'My Recipes',
    headerStyle: {
      backgroundColor: '#f97316',
    },
    headerTintColor: '#fff',
    headerTitleStyle: {
      fontSize: 24,
      fontWeight: 'bold',
    },
  });

  loadRecipes();
}, []);

const loadRecipes = async () => {
  try {
    const files = await FileSystem.readDirectoryAsync(FileSystem.documentDirectory);
    const recipeFiles = files.filter((file) => file.startsWith('recipe_') && file.endsWith('.json'));

    const loadedRecipes = [];

    for (const fileName of recipeFiles) {
      const content = await FileSystem.readAsStringAsync(FileSystem.documentDirectory + fileName);
      const json = JSON.parse(content);
      loadedRecipes.push({ ...json, id: fileName.replace('.json', '') });
    }

    setRecipes(loadedRecipes.reverse()); // newest first
  } catch (err) {
    console.error('Error loading recipes:', err);
  }
};
const handleMenu = (id) => {
  Alert.alert(
    'Options',
    'Choose an action',
    [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => handleDelete(id),
      },
    ],
    { cancelable: true }
  );
};

const handleDelete = async (id) => {
  const fileUri = FileSystem.documentDirectory + id + '.json';
  try {
    await FileSystem.deleteAsync(fileUri, { idempotent: true });
    setRecipes((prev) => prev.filter((r) => r.id !== id));
  } catch (error) {
    console.error('Error deleting file:', error);
    alert('Failed to delete recipe.');
  }
};

  return (
    <View style={styles.wrapper}>
<ScrollView style={styles.container}>
  
  {recipes.map((recipe, index) => (
    <View key={index} style={styles.card}>
      {/* 3-dot menu */}
      <TouchableOpacity
        style={styles.menuButton}
        onPress={() => handleMenu(recipe.id)}
      >
        <Ionicons name="trash-outline" size={22} color="red" />

      </TouchableOpacity>

      {/* Card Content */}
      <TouchableOpacity
        style={styles.cardContent}
        onPress={() => router.push(`/recipe/${recipe.id}`)}
      >
        <Image
          source={
            recipe.image ? { uri: recipe.image } : require('../assets/icon.png')
          }
          style={styles.cardImage}
        />
        <View style={styles.textContainer}>
          <Text style={styles.cardTitle}>{recipe.title || 'Untitled Recipe'}</Text>
          <Text style={styles.cardDescription}>
            {recipe.description?.slice(0, 80) || 'No description provided.'}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  ))}
<View style={{marginBottom:60,}}></View>
</ScrollView>
    <Link href="/Add" asChild>
      <TouchableOpacity style={styles.addButton}>
        <Text style={styles.addButtonText}>+ Add a New Recipe</Text>
      </TouchableOpacity>
    </Link></View>


  );
};

export default Myrecipes;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
cardImage: {
  width: 100,
  height: 100,
  borderRadius: 8,
  resizeMode: 'cover',
  marginRight: 12,
},
cardTitle: {
  fontSize: 18,
  fontWeight: 'bold',
  marginBottom: 4,
  flexWrap: 'wrap',
},

cardDescription: {
  fontSize: 14,
  color: '#444',
  flexWrap: 'wrap',
},
textContainer: {
  flex: 1,
},
card: {
  backgroundColor: '#fef3c7',
  borderRadius: 12,
  padding: 10,
  marginBottom: 20,
  elevation: 2,
  position: 'relative',
},
cardContent: {
  flexDirection: 'row',
  alignItems: 'center',
},
menuButton: {
  position: 'absolute',
  top: 8,
  right: 8,
  zIndex: 2,
  padding: 6,
},
  addButton: {
  backgroundColor: '#f97316', // same orange as header/footer
  paddingVertical: 14,
  marginHorizontal: 16,
  borderRadius: 10,
  alignItems: 'center',
  marginBottom: 60, // space above footer
  position: 'absolute',
  bottom: 70,  // a bit above footer which has paddingBottom: 47
  left: 16,
  right: 16,
  elevation: 4,
  shadowColor: '#000',
  shadowOpacity: 0.3,
  shadowOffset: { width: 0, height: 2 },
  shadowRadius: 4,
},

addButtonText: {
  color: 'white',
  fontSize: 16,
  fontWeight: 'bold',
},
wrapper: {
  flex: 1,
},

});
