
import React from 'react';
import { AuthProvider } from './src/hooks/useAuth';
import AppNavigator from './src/navigation/AppNavigator';
import { StyleSheet } from 'react-native';
import { brownPinkOmbre } from './src/constants/colors';
import { LinearGradient } from 'expo-linear-gradient';

const App = () => {
  return (
    <AuthProvider>
      <LinearGradient
        colors={[brownPinkOmbre.rose, brownPinkOmbre.sand]}
        style={styles.container}
      >
        <AppNavigator />
      </LinearGradient>
    </AuthProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
