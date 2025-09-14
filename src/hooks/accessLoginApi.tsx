import EncryptedStorage from 'react-native-encrypted-storage';
import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';

export const useCheckToken = () => {
  const navigation = useNavigation();

  useEffect(() => {
    const checkToken = async () => {
      try {
        const token = await EncryptedStorage.getItem('jwt_token');
        if (token) {
          navigation.reset({
            index: 0,
            routes: [{ name: 'HomeScreen' as never }],
          });
        }
      } catch (error) {
        console.error('Error checking token:', error);
      }
    };

    checkToken();
  }, [navigation]);
};
