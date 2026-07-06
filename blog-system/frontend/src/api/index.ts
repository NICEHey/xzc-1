import { getToken } from '../utils/token';
import { ApiResponse, User, Post, Comment, Tag, LoginData, RegisterData, Pagination } from '../types';

const BASE_URL = '/api';

const request = async <T>(
  url: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> => {
  const token = getToken();
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...options.headers as Record<string, string>,
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${url}`, {
    ...options,
    headers,
  });

  const data = await response.json();
  
  if (data.code >= 400) {
    throw new Error(data.message || 'Request failed');
  }

  return data;
};

export const authApi = {
  register: (data: RegisterData) =>
    request<{ token: string; user: User }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  login: (data: LoginData) =>
    request<{ token: string; user: User }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getMe: () =>
    request<{ user: User }>('/auth/me'),
};

export const postApi = {
  getAll: (params?: { page?: number; limit?: number; tag?: string; sort?: string }) => {
    const query = new URLSearchParams();
    if (params?.page) query.append('page', params.page.toString());
    if (params?.limit) query.append('limit', params.limit.toString());
    if (params?.tag) query.append('tag', params.tag);
    if (params?.sort) query.append('sort', params.sort);
    
    return request<{ posts: Post[]; pagination: Pagination }>(`/posts?${query}`);
  },

  getById: (id: string) =>
    request<{ post: Post }>(`/posts/${id}`),

  create: (data: FormData) => {
    const token = getToken();
    return fetch(`${BASE_URL}/posts`, {
      method: 'POST',
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: data,
    }).then(res => res.json());
  },

  update: (id: string, data: FormData) => {
    const token = getToken();
    return fetch(`${BASE_URL}/posts/${id}`, {
      method: 'PUT',
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: data,
    }).then(res => res.json());
  },

  delete: (id: string) =>
    request<void>(`/posts/${id}`, {
      method: 'DELETE',
    }),
};

export const commentApi = {
  getByPost: (postId: string) =>
    request<{ comments: Comment[] }>(`/posts/${postId}/comments`),

  create: (postId: string, content: string) =>
    request<{ comment: Comment }>(`/posts/${postId}/comments`, {
      method: 'POST',
      body: JSON.stringify({ content }),
    }),

  delete: (postId: string, commentId: string) =>
    request<void>(`/posts/${postId}/comments/${commentId}`, {
      method: 'DELETE',
    }),
};

export const tagApi = {
  getAll: () =>
    request<{ tags: Tag[] }>('/tags'),

  create: (name: string) =>
    request<{ tag: Tag }>('/tags', {
      method: 'POST',
      body: JSON.stringify({ name }),
    }),
};