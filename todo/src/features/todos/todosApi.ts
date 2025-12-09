import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosInstance } from '../../utils/axiosInstance';
import type { Todo } from '../../types';

const baseQuery = async (args: any, _api: any, _extraOptions: any) => {
  try {
    const result = await axiosInstance(args);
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

export const todosApi = createApi({
  reducerPath: 'todosApi',
  baseQuery,
  tagTypes: ['Todo'],
  endpoints: (builder) => ({
    getTodos: builder.query<Todo[], void>({
      query: () => ({
        url: '/todos',
        method: 'GET',
      }),
      providesTags: ['Todo'],
    }),
    createTodo: builder.mutation<Todo, { title: string }>({
      query: (todo) => ({
        url: '/todos',
        method: 'POST',
        data: todo,
      }),
      invalidatesTags: ['Todo'],
    }),
    updateTodo: builder.mutation<Todo, { id: number; title?: string; completed?: boolean }>({
      query: ({ id, ...data }) => ({
        url: `/todos/${id}`,
        method: 'PUT',
        data,
      }),
      invalidatesTags: ['Todo'],
    }),
    deleteTodo: builder.mutation<void, number>({
      query: (id) => ({
        url: `/todos/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Todo'],
    }),
  }),
});

export const {
  useGetTodosQuery,
  useCreateTodoMutation,
  useUpdateTodoMutation,
  useDeleteTodoMutation,
} = todosApi;