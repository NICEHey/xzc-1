export interface User {
  _id: string;
  username: string;
  email: string;
  createdAt: string;
}

export interface Post {
  _id: string;
  title: string;
  summary: string;
  content: string;
  coverImage: string;
  tags: string[];
  author: User;
  published: boolean;
  createdAt: string;
}

export interface Comment {
  _id: string;
  content: string;
  author: User;
  post: string;
  createdAt: string;
}

export interface Tag {
  _id: string;
  name: string;
  count: number;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
}

export interface CreatePostData {
  title: string;
  summary: string;
  content: string;
  coverImage?: File;
  tags: string[];
  published: boolean;
}