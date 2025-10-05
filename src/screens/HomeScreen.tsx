
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { supabase } from '../integrations/supabase/client';
import { useNavigation } from '@react-navigation/native';
import { brownPinkOmbre } from '../constants/colors';

const HomeScreen = () => {
  const navigation = useNavigation();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Home Screen</Text>
      <Button title="Go to Camera" onPress={() => navigation.navigate('Camera')} color={brownPinkOmbre.terra} />
      <View style={{ marginVertical: 10 }} />
      <Button title="Sign Out" onPress={handleSignOut} color={brownPinkOmbre.brown} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: brownPinkOmbre.brown,
  },
});

export default HomeScreen;
