
import { readAsStringAsync } from 'expo-file-system/legacy';
import { decode } from 'base64-arraybuffer';
import { supabase } from '../supabase/client';

const API_URL = 'https://zylalabs.com/api/9343/dermatology+ai+api/16880/skin+analysis';

const uploadImageAndGetUrl = async (imageUri: string) => {
  const imageBase64 = await readAsStringAsync(imageUri, {
    encoding: 'base64',
  });

  const arrayBuffer = decode(imageBase64);
  const fileName = `${Date.now()}.jpg`;
  const { data, error } = await supabase.storage
    .from('photos')
    .upload(fileName, arrayBuffer, {
      contentType: 'image/jpeg',
      upsert: false,
    });

  if (error) {
    throw new Error(`Supabase upload error: ${error.message}`);
  }

  const { data: publicUrlData } = supabase.storage
    .from('photos')
    .getPublicUrl(data.path);

  return publicUrlData.publicUrl;
};

export const analyzeSkinWithZyla = async (imageUri: string, apiKey: string) => {
  const imageUrl = await uploadImageAndGetUrl(imageUri);

  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${apiKey}`,
  };

  const body = JSON.stringify({
    analysis_type: 'comprehensive',
    image_url: imageUrl,
    focus_areas: ['acne', 'wrinkles'],
  });

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: headers,
    body: body,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Zyla API error: ${response.status} ${errorText}`);
  }

  return response.json();
};
