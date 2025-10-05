
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, Button, FlatList, Image, ActivityIndicator } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { brownPinkOmbre } from '../constants/colors';
import { searchProducts } from '../integrations/supabase/product-search';

const ProductRecommendationsScreen = () => {
  const route = useRoute();
  const { analysis } = route.params as { analysis: any };
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateSearchQueries = () => {
    const queries: string[] = [];
    if (analysis.lesions?.severity === 'moderate' || analysis.lesions?.severity === 'severe') {
      queries.push('acne');
    }
    if (analysis.wrinkles?.forehead?.severity === 'severe' || analysis.wrinkles?.left_cheek?.severity === 'severe' || analysis.wrinkles?.right_cheek?.severity === 'severe') {
      queries.push('wrinkles');
    }
    if (analysis.skin_type?.label === 'dry') {
      queries.push('dry skin');
    }
    return queries;
  };

  const runRecommendationsSearch = async () => {
    setLoading(true);
    setError(null);
    try {
      const queries = generateSearchQueries();
      if (queries.length === 0) {
        setResults([]);
        return;
      }

      if (queries && queries.length > 0) {
        const searchPromises = queries.map((q) => searchProducts(q));
      const responses = await Promise.all(searchPromises);

      const allProducts = responses.flat();
      setResults(allProducts);
    } catch (e: any) {
      setError(e.message);
    }
    setLoading(false);
  };

  useEffect(() => {
    runRecommendationsSearch();
  }, [analysis]);

  const handleSearch = async () => {
    setLoading(true);
    setError(null);
    try {
     if (query && query.trim() !== '') {
       const response = await searchProducts(query);
    }
      setResults(response);
    } catch (e: any) {
      setError(e.message);
    }
    setLoading(false);
  };

  const renderProduct = ({ item }: { item: any }) => (
    <View style={styles.productContainer}>
      <Image source={{ uri: item.image_url }} style={styles.productImage} />
      <View style={styles.productInfo}>
        <Text style={styles.productTitle}>{item.name}</Text>
        <Text style={styles.productPrice}>${item.price}</Text>
        <Text style={styles.productBrand}>{item.brands.name}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Product Recommendations</Text>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.input}
          placeholder="Search for products"
          placeholderTextColor={brownPinkOmbre.brown}
          value={query}
          onChangeText={setQuery}
        />
        <Button title="Search" onPress={handleSearch} color={brownPinkOmbre.terra} />
      </View>

      {loading && <ActivityIndicator size="large" color={brownPinkOmbre.brown} />}
      {error && <Text style={styles.errorText}>{error}</Text>}

      <FlatList
        data={results}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id.toString()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: 'transparent',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: brownPinkOmbre.brown,
    textAlign: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    height: 40,
    borderColor: brownPinkOmbre.brown,
    borderWidth: 1,
    paddingHorizontal: 10,
    color: brownPinkOmbre.brown,
    marginRight: 10,
  },
  productContainer: {
    flexDirection: 'row',
    marginBottom: 15,
    padding: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 5,
  },
  productImage: {
    width: 100,
    height: 100,
    marginRight: 10,
  },
  productInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  productTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: brownPinkOmbre.brown,
  },
  productPrice: {
    fontSize: 14,
    color: brownPinkOmbre.brown,
    marginTop: 5,
  },
  productBrand: {
    fontSize: 12,
    color: brownPinkOmbre.brown,
    marginTop: 5,
  },
  errorText: {
    color: 'red',
    marginTop: 20,
    textAlign: 'center',
  },
});

export default ProductRecommendationsScreen;
