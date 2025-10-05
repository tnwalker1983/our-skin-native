
import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, ActivityIndicator, ScrollView, Button } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { brownPinkOmbre } from '../constants/colors';
import { analyzeSkinWithZyla } from '../integrations/zyla/client';

// TODO: Move API credentials to a secure location
const ZYLA_API_KEY = '10156|MUvYDp7sr4Wi7VQjkvBjK5McdZpafLM33D5eAU49';

const AnalysisResultsScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { photo } = route.params as { photo: { uri: string } };
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [loadingMessage, setLoadingMessage] = useState('Uploading image...');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getAnalysis = async () => {
      try {
        setLoadingMessage('Uploading image and analyzing skin...');
        const results = await analyzeSkinWithZyla(photo.uri, ZYLA_API_KEY);
        setAnalysis(results);
      } catch (e: any) {
        setError(e.message);
      }
      setLoading(false);
    };

    getAnalysis();
  }, [photo.uri]);

  const renderAnalysis = () => {
    if (!analysis) return null;

    return (
      <View style={styles.resultsContainer}>
        <Text style={styles.resultsHeader}>Skin Analysis Results</Text>

        <View style={styles.resultSection}>
          <Text style={styles.sectionHeader}>Overall Quality</Text>
          <Text style={styles.resultText}>Quality: {analysis.quality.overall_quality}</Text>
          {analysis.quality.warnings.length > 0 && (
            <Text style={styles.warningText}>Warnings: {analysis.quality.warnings.join(', ')}</Text>
          )}
        </View>

        {analysis.lesions && (
          <View style={styles.resultSection}>
            <Text style={styles.sectionHeader}>Acne</Text>
            <Text style={styles.resultText}>Count: {analysis.lesions.count}</Text>
            <Text style={styles.resultText}>Severity: {analysis.lesions.severity}</Text>
          </View>
        )}

        {analysis.wrinkles && (
          <View style={styles.resultSection}>
            <Text style={styles.sectionHeader}>Wrinkles</Text>
            {Object.entries(analysis.wrinkles).map(([region, data]: [string, any]) => (
              <View key={region} style={styles.regionSection}>
                <Text style={styles.regionHeader}>{region.replace('_', ' ')}</Text>
                <Text style={styles.resultText}>Score: {data.wrinkle_score.toFixed(2)}</Text>
                <Text style={styles.resultText}>Severity: {data.severity}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.resultSection}>
          <Text style={styles.sectionHeader}>Skin Type</Text>
          <Text style={styles.resultText}>{analysis.skin_type.label}</Text>
        </View>

      </View>
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Analysis Results</Text>
      <Image source={{ uri: photo.uri }} style={styles.image} />
      {loading && (
        <View>
          <ActivityIndicator size="large" color={brownPinkOmbre.brown} />
          <Text style={styles.loadingText}>{loadingMessage}</Text>
        </View>
      )}
      {error && <Text style={styles.errorText}>{error}</Text>}
      {renderAnalysis()}
      {!loading && !error && (
        <Button
          title="View Product Recommendations"
          onPress={() => navigation.navigate('ProductRecommendations', { analysis })}
          color={brownPinkOmbre.terra}
        />
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: 'transparent',
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: brownPinkOmbre.brown,
  },
  image: {
    width: 300,
    height: 400,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  errorText: {
    color: 'red',
    marginTop: 20,
  },
  loadingText: {
    marginTop: 10,
    color: brownPinkOmbre.brown,
  },
  resultsContainer: {
    width: '100%',
    marginTop: 20,
  },
  resultsHeader: {
    fontSize: 22,
    fontWeight: 'bold',
    color: brownPinkOmbre.brown,
    marginBottom: 15,
    textAlign: 'center',
  },
  resultSection: {
    marginBottom: 15,
    padding: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 5,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: brownPinkOmbre.brown,
    marginBottom: 10,
  },
  regionSection: {
    marginLeft: 10,
    marginBottom: 5,
  },
  regionHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    textTransform: 'capitalize',
    color: brownPinkOmbre.brown,
    marginTop: 5,
  },
  resultText: {
    fontSize: 16,
    color: brownPinkOmbre.brown,
  },
  warningText: {
    fontSize: 16,
    color: '#8B4513', // A darker brown for warnings
    fontStyle: 'italic',
  },
});

export default AnalysisResultsScreen;
