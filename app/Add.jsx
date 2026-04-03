import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, Image } from 'react-native';
import React, { useEffect } from 'react';
import { useNavigation } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';
import { useRouter } from 'expo-router';
const Add = () => {
  const [image, setImage] = useState(null);

  const [title, setTitle] = useState('');
const [description, setDescription] = useState('');
const [serves, setServes] = useState('');
const [cookTime, setCookTime] = useState('');
const router = useRouter();

  const navigation = useNavigation();
const [ingredients, setIngredients] = useState(['']);
const [steps, setSteps] = useState([{ text: '', image: null }]);


  useEffect(() => {
    navigation.setOptions({
      title: 'Add a New Recipe',
      headerStyle: {
        backgroundColor: '#f97316',
      },
      headerTintColor: '#fff',
      headerTitleStyle: {
        fontSize: 24,
        fontWeight: 'bold',
      },
    });
  }, []);
const pickImage = async () => {
  try {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      alert('Permission to access media library is required!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  } catch (error) {
    console.error('Error picking image:', error);
    alert('Something went wrong while picking the image.');
  }
};

const pickStepImage = async (index) => {
  try {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      alert('Permission to access media library is required!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      const updatedSteps = [...steps];
      updatedSteps[index].image = result.assets[0].uri;
      setSteps(updatedSteps);
    }
  } catch (error) {
    console.error(`Error picking image for step ${index + 1}:`, error);
    alert(`Something went wrong while picking image for Step ${index + 1}.`);
  }
};

const onSave = async () => {
  try {
    // Basic validation
    if (!title || !description || ingredients.length === 0 || steps.length === 0) {
      alert('Please fill in all required fields.');
      return;
    }

    const recipeData = {
      title,
      description,
      serves,
      cookTime,
      ingredients,
      steps,
      image,
      createdAt: new Date().toISOString(),
    };

    const fileName = `recipe_${Date.now()}.json`;  // Unique name
    const fileUri = FileSystem.documentDirectory + fileName;

    await FileSystem.writeAsStringAsync(
      fileUri,
      JSON.stringify(recipeData, null, 2)
    );

    alert(`Recipe has been saved`);
    

    router.push(`/recipe/${fileName.replace('.json', '')}`);
  } catch (error) {
    console.error('File save error:', error);
    alert('Failed to save recipe. Please try again.');
  }
};

  return (
    <ScrollView contentContainerStyle={styles.container}>
<TouchableOpacity style={styles.uploadBtn} onPress={pickImage}>
  {image ? (
    <Image source={{ uri: image }} style={styles.uploadedImage} />
  ) : (
    <>
      <Ionicons name="camera" size={40} color="#aaa" />
      <Text style={styles.uploadText}>Upload recipe photo</Text>
    </>
  )}
</TouchableOpacity>

<TextInput
  style={styles.input}
  placeholder="Title: Write the title here"
  placeholderTextColor="#ccc"
  value={title}
  onChangeText={setTitle}
/>

<TextInput
  style={[styles.input, { height: 100 }]}
  placeholder="Share description about this dish..."
  placeholderTextColor="#ccc"
  multiline
  value={description}
  onChangeText={setDescription}
/>
<View style={styles.row}>
  <TextInput
    style={styles.smallInput}
    placeholder="Serves"
    placeholderTextColor="#ccc"
    value={serves}
    onChangeText={setServes}
  />
  <TextInput
    style={styles.smallInput}
    placeholder="Cook time"
    placeholderTextColor="#ccc"
    value={cookTime}
    onChangeText={setCookTime}
  />
</View>
<Text style={styles.sectionTitle}>Ingredients</Text>
{ingredients.map((item, index) => (
  <TextInput
    key={index}
    style={styles.input}
    placeholder={`Ingredient ${index + 1}`}
    placeholderTextColor="#ccc"
    value={item}
    onChangeText={(text) => {
      const newList = [...ingredients];
      newList[index] = text;
      setIngredients(newList);
    }}
  />
))}
<TouchableOpacity onPress={() => setIngredients([...ingredients, ''])}>
  <Text style={styles.plus}>+ Ingredient</Text>
</TouchableOpacity>


<Text style={styles.sectionTitle}>Method</Text>
{steps.map((step, index) => (
  <View key={index} style={styles.stepContainer}>
    <Text style={styles.stepNumber}>{index + 1}</Text>
    <TextInput
      style={styles.input}
      placeholder={`Step ${index + 1}`}
      placeholderTextColor="#ccc"
      multiline
      value={step.text}
      onChangeText={(text) => {
        const updatedSteps = [...steps];
        updatedSteps[index].text = text;
        setSteps(updatedSteps);
      }}
    />
    <TouchableOpacity
      style={styles.uploadImageBox}
      onPress={() => pickStepImage(index)}
    >
      {step.image ? (
        <Image source={{ uri: step.image }} style={styles.uploadedImage} />
      ) : (
        <Ionicons name="camera" size={30} color="#999" />
      )}
    </TouchableOpacity>
  </View>
))}
<TouchableOpacity onPress={() => setSteps([...steps, { text: '', image: null }])}>

  <Text style={styles.plus}>+ Step</Text>
</TouchableOpacity>
<TouchableOpacity style={styles.saveBtn} onPress={onSave}>
  <Text style={styles.saveBtnText}>Save Recipe</Text>
</TouchableOpacity>

<View style={{marginBottom:60}}></View>
    </ScrollView>
  );
};

export default Add;

const styles = StyleSheet.create({
    row: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  gap: 10,
},
smallInput: {
  flex: 1,
  backgroundColor: '#f5f5f5',      // light background
  color: '#000',
  padding: 12,
  borderRadius: 8,
  marginVertical: 8,
  borderWidth: 1,
  borderColor: '#bbb',             // grey border
},
  container: {
    padding: 16,
    backgroundColor: '#f5f5f5', // light grey background
  },
  uploadBtn: {
    alignItems: 'center',
    marginBottom: 16,
    padding: 20,
    backgroundColor: '#e0e0e0',
    borderRadius: 10,
  },
  uploadText: {
    color: '#f97316', // orange
    marginTop: 8,
    fontSize: 16,
    fontWeight: '500',
  },
  input: {
    backgroundColor: '#e0e0e0', // light grey input box
    color: '#000', // black text
    padding: 12,
    borderRadius: 8,
    marginVertical: 8,
  },
  sectionTitle: {
    fontSize: 18,
    color: '#f97316', // orange section titles
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  plus: {
    color: '#f97316', // orange for + buttons
    fontSize: 16,
    fontWeight: '600',
    marginTop: 12,
  },
  stepContainer: {
    marginBottom: 16,
  },
  stepNumber: {
    backgroundColor: '#f97316', // orange background
    color: '#fff', // white number
    borderRadius: 20,
    width: 28,
    height: 28,
    textAlign: 'center',
    lineHeight: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  uploadImageBox: {
    marginTop: 8,
    backgroundColor: '#d3d3d3', // grey image box
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveBtn: {
  backgroundColor: '#f97316',
  padding: 16,
  borderRadius: 10,
  alignItems: 'center',
  marginTop: 20,
  marginBottom: 40,
},
saveBtnText: {
  color: '#fff',
  fontSize: 18,
  fontWeight: 'bold',
},
uploadedImage: {
  width: '100%',
  height: 200,
  borderRadius: 10,
  resizeMode: 'cover',
},
});
