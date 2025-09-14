import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LoginApi from '../../api/loginApi';
import { useCheckToken } from '../../hooks/accessLoginApi';
import {
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  PLACEHOLDERS,
  BUTTON_TITLES,
} from '../../utils/constants';
import styles from './style';

const LoginScreen: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

  useCheckToken();

  const onLoginPress = async () => {
    if (!username.trim()) {
      Alert.alert(
        ERROR_MESSAGES.ERROR,
        ERROR_MESSAGES.VALIDATION_EMAIL_REQUIRED,
      );
      return;
    }
    if (!password.trim()) {
      Alert.alert(
        ERROR_MESSAGES.ERROR,
        ERROR_MESSAGES.VALIDATION_PASSWORD_REQUIRED,
      );
      return;
    }

    setLoading(true);
    try {
      const result = await LoginApi.login(username, password);
      setLoading(false);

      if (result.success) {
        Alert.alert(SUCCESS_MESSAGES.LOGIN_SUCCESS);
        navigation.reset({
          index: 0,
          routes: [{ name: 'HomeScreen' as never }],
        });
      } else {
        Alert.alert(ERROR_MESSAGES.LOGIN_FAILED, result.message);
      }
    } catch (error) {
      setLoading(false);
      Alert.alert(ERROR_MESSAGES.LOGIN_FAILED, 'An unexpected error occurred.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{BUTTON_TITLES.LOGIN}</Text>
      <TextInput
        style={styles.input}
        placeholder={PLACEHOLDERS.EMAIL}
        value={username}
        onChangeText={setUsername}
      />
      <TextInput
        style={styles.input}
        placeholder={PLACEHOLDERS.PASSWORD}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <Button title={BUTTON_TITLES.LOGIN} onPress={onLoginPress} />
      )}
    </View>
  );
};

export default LoginScreen;
