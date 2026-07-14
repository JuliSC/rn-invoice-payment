import { BorderRadius, Spacing } from '@/shared/constants/theme';
import { useTheme } from '@/shared/hooks/use-theme';
import {
  launchImageLibraryAsync,
  requestMediaLibraryPermissionsAsync,
} from 'expo-image-picker';
import {
  Alert,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  ViewStyle,
} from 'react-native';

interface Props {
  title?: string;
  style?: StyleProp<ViewStyle>;
  onImagePicked?: (uri: string) => void;
}

export const ImagePicker = ({ title, style, onImagePicked }: Props) => {
  const theme = useTheme();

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

  return (
    <Pressable
      style={[styles.button, { backgroundColor: theme.primary }, style]}
      onPress={pickImage}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: Spacing.four,
    borderRadius: BorderRadius.medium,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
