export class Login_User {
  usernameOrEmail: string;
  password: string;
}

export class Login_User_Response {
  success: boolean;
  message?: string;
  // JWT fields will be added later when needed
  // token?: string;
  // expiration?: Date;
  // refreshToken?: string;
}