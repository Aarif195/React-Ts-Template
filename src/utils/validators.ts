export const isEmail = (email: string) => /\S+@\S+\.\S+/.test(email);
export const isStrongPassword = (password: string) => password.length >= 8;
export const isNotEmpty = (value: string) => value.trim().length > 0;
export const isValidUsername = (username: string) => /^[a-zA-Z0-9_]{3,15}$/.test(username);
export const isValidPhoneNumber = (phone: string) => /^\+?[1-9]\d{1,14}$/.test(phone);
