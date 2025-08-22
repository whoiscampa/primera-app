import React from 'react';
import { Alert, Button, StyleSheet, Text, View } from 'react-native';

export default function Index() {
  const showMessage = () => {
    Alert.alert('¡Hola soy ashley, esta es mi primera app');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>¡Mi primera app con React Native!</Text>
      <Button title="Presiona el botón" onPress={showMessage} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
});
