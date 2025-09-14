import NetworkClient from './networkClient';
import EncryptedStorage from 'react-native-encrypted-storage';
import { API, ERROR_MESSAGES, CACHE_KEYS } from '../utils/constants';

/**
 * It works with below data
 * {
    "email": "eve.holt@reqres.in",
    "password": "cityslicka"
} * 
 */

export default class LoginApi {
  static async login(email: string, password: string) {
    try {
      const data = await NetworkClient.post(
        `${API.BASE_URL}${API.LOGIN_ENDPOINT}`,
        {
          email,
          password,
        },
      );

      const token = data.token;
      await EncryptedStorage.setItem(CACHE_KEYS.JWT_TOKEN, token);

      return { success: true, token };
    } catch (error: any) {
      return {
        success: false,
        message: error.message || ERROR_MESSAGES.LOGIN_FAILED,
      };
    }
  }
}
