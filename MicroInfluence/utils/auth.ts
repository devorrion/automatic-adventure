import { User } from '@/interfaces/user';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}

export const setAuthTokens = (tokens: AuthTokens): void => {
  localStorage.setItem('accessToken', tokens.accessToken);
  localStorage.setItem('refreshToken', tokens.refreshToken);
};

export const getAccessToken = (): string | null => {
  return localStorage.getItem('accessToken');
};

export const getRefreshToken = (): string | null => {
  return localStorage.getItem('refreshToken');
};

export const clearAuthTokens = (): void => {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
};

export const isAuthenticated = (): boolean => {
  return !!getAccessToken();
};

export const getUserRole = (): 'brand' | 'influencer' | 'admin' | null => {
  const token = getAccessToken();
  if (!token) return null;
  
  // In a real implementation, you would decode the JWT token
  // and extract the user role from it
  try {
    // Mock implementation - in reality you would decode the JWT
    // const decoded = jwt.decode(token);
    // return decoded.role;
    return 'brand'; // placeholder
  } catch (error) {
    return null;
  }
};

export const isBrand = (): boolean => {
  return getUserRole() === 'brand';
};

export const isInfluencer = (): boolean => {
  return getUserRole() === 'influencer';
};

export const isAdmin = (): boolean => {
  return getUserRole() === 'admin';
};