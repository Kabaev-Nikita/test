import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosInstance } from '../../utils/axiosInstance';
import type { AuthResponse, User } from '../../types';

const baseQuery = async (args: any, _api: any, _extraOptions: any) => {
  try {
    const result = await axiosInstance({
      url: args.url,
      method: args.method,
      data: args.body || args.data,
    });
    return { data: result.data };
  } catch (error: any) {
    return {
      error: {
        status: error.response?.status,
        data: error.response?.data || error.message,
      },
    };
  }
};

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery,
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, { username: string; password: string }>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),
    register: builder.mutation<AuthResponse, { username: string; password: string }>({
      query: (credentials) => ({
        url: '/auth/register/',
        method: 'POST',
        body: credentials,
      }),
    }),
    refreshToken: builder.mutation<{ access: string }, { refresh: string }>({
      query: (refreshToken) => ({
        url: '/auth/refresh/',
        method: 'POST',
        body: refreshToken,
      }),
    }),
    getMe: builder.query<User, void>({
      query: () => ({
        url: '/auth/me',
        method: 'GET',
      }),
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation, useRefreshTokenMutation, useGetMeQuery } = authApi;