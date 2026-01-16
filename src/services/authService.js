import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = 'https://api-staging.rydeu.com';

export const authService = {
  login: async (email, password) => {
    try {
      const response = await axios.post(`${API_URL}/api/login`, {
        email,
        password,
        type: 'customer',
      }, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.data) {
        const responseData = response.data.data || response.data;
        const token = responseData.token;
        const userData = responseData.user;

        if (!userData || typeof userData !== 'object' || Object.keys(userData).length === 0) {
          throw new Error('Invalid user data received from server');
        }

        if (!token || typeof token !== 'string' || token.trim() === '') {
          throw new Error('Authentication token not received');
        }

        if (!userData.email && !userData.id && !userData._id) {
          throw new Error('Invalid user data: missing required fields');
        }

        const authData = {
          user: userData,
          token: token,
        };

        await AsyncStorage.setItem('authData', JSON.stringify(authData));
        return authData;
      }

      throw new Error('Invalid response from server');
    } catch (error) {
      if (error.response) {
        throw new Error(error.response.data.message || 'Login failed');
      } else if (error.request) {
        throw new Error('Network error. Please check your connection');
      } else {
        throw new Error(error.message || 'An error occurred during login');
      }
    }
  },

  logout: async () => {
    try {
      await AsyncStorage.removeItem('authData');
    } catch (error) {
      console.error('Error during logout:', error);
    }
  },

  getStoredAuth: async () => {
    try {
      const authData = await AsyncStorage.getItem('authData');
      return authData ? JSON.parse(authData) : null;
    } catch (error) {
      console.error('Error getting stored auth:', error);
      return null;
    }
  },
};
