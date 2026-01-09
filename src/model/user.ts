export interface User {
  id?: string;
  username: string;
  password: string;
  last_login_at?: Date;
  created_at?: Date;
  updated_at?: Date;
}