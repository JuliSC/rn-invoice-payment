import {
  launchImageLibraryAsync,
  requestMediaLibraryPermissionsAsync,
} from 'expo-image-picker';
import { Alert } from 'react-native';

interface Options {
  onImagePicked?: (uri: string) => void;
}

export const usePickImage = ({ onImagePicked }: Options) => {
  const pickImage = async () => {
    const permissionResult = await requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert(
        'Permission required',
        'Permission to access the media library is required.',
      );
      return;
    }

    let result = await launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 1,
    });

    if (!result.canceled) {
      onImagePicked?.(result.assets[0].uri);
    }
  };

  return {
    pickImage,
  };
};
