export enum Role {
  User = 'user',
  Admin = 'admin',
}

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  roles: Role[];
  createdAt: Date;
  updatedAt: Date;
}
