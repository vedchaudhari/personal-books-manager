export type BookStatus = 'want_to_read' | 'reading' | 'completed';

export interface IUser {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface IBook {
  _id: string;
  userId: string;
  title: string;
  author: string;
  tags: string[];
  status: BookStatus;
  createdAt: string;
  updatedAt: string;
}

export interface BookFilters {
  status?: BookStatus | 'all';
  tag?: string;
}

export interface JwtPayload {
  userId: string;
  iat?: number;
  exp?: number;
}