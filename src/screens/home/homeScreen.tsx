import React, { useEffect, useState } from 'react';
import { View, Text, Button, Alert } from 'react-native';
import EncryptedStorage from 'react-native-encrypted-storage';
import { useNavigation } from '@react-navigation/native';
import {
  SUCCESS_MESSAGES,
  ERROR_MESSAGES,
  BUTTON_TITLES,
} from '../../utils/constants';
import styles from './style'; // Import styles from style.ts

const HomeScreen: React.FC = () => {
  const [token, setToken] = useState<string | null>(null);
  const navigation = useNavigation();

  useEffect(() => {
    const fetchToken = async () => {
      try {
        const storedToken = await EncryptedStorage.getItem('jwt_token');
        setToken(storedToken);
      } catch (error) {
        Alert.alert(ERROR_MESSAGES.LOGIN_FAILED, 'Failed to retrieve token.');
      }
    };

    fetchToken();
  }, []);

  const handleLogout = async () => {
    try {
      await EncryptedStorage.removeItem('jwt_token');
      Alert.alert(SUCCESS_MESSAGES.LOGOUT_SUCCESS);
      navigation.navigate('LoginScreen');
    } catch (error) {
      Alert.alert(ERROR_MESSAGES.LOGOUT_FAILED);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.message}>
        Congrats for logging in the app!!{'\n\n'}Your JWT token is:{' '}
        {token || 'No token found'}
      </Text>
      <Button title={BUTTON_TITLES.LOGOUT} onPress={handleLogout} color="red" />
    </View>
  );
};

export default HomeScreen;
