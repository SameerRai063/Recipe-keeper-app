import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useEffect } from 'react';
import { useNavigation } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import * as FileSystem from 'expo-file-system';
import { Alert } from 'react-native';

const Settings = () => {
  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      title: 'Settings',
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
const clearAllData = () => {
  Alert.alert(
    'Confirm Deletion',
    'Are you sure you want to delete all saved recipes? This cannot be undone.',
    [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            const files = await FileSystem.readDirectoryAsync(FileSystem.documentDirectory);
            const recipeFiles = files.filter(name => name.startsWith('recipe_') && name.endsWith('.json'));

            for (const fileName of recipeFiles) {
              const fileUri = FileSystem.documentDirectory + fileName;
              await FileSystem.deleteAsync(fileUri);
            }

            alert('All saved recipes have been deleted.');
          } catch (error) {
            console.error('Error clearing data:', error);
            alert('Failed to clear data.');
          }
        },
      },
    ]
  );
};

  return (
    <View style={styles.container}>
     <TouchableOpacity style={styles.button} onPress={clearAllData}>
  <Ionicons name="trash-bin" size={24} color="#fff" style={styles.icon} />
  <Text style={styles.buttonText}>Clear All Data</Text>
</TouchableOpacity>
      <Link href="/Aboutme" asChild><TouchableOpacity style={styles.button}>
        <Ionicons name="person-circle" size={24} color="#fff" style={styles.icon} />
        <Text style={styles.buttonText}>About Me</Text>
      </TouchableOpacity></Link>
    </View>
  );
};

export default Settings;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
  },
  button: {
    flexDirection: 'row', // To place icon and text in row
    alignItems: 'center',
    backgroundColor: '#f97316',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
  },
  icon: {
    marginRight: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
