import { api } from "@/lib/axios";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  age: number | null;
  sex: string | null;
  createdAt: string;
}

export async function signup(input: { name: string; email: string; password: string }) {
  const { data } = await api.post<{ success: true; data: AuthUser }>("/api/auth/signup", input);
  return data.data;
}

export async function login(input: { email: string; password: string }) {
  const { data } = await api.post<{ success: true; data: AuthUser }>("/api/auth/login", input);
  return data.data;
}

export async function logout() {
  await api.post("/api/auth/logout");
}

export async function getMe(): Promise<AuthUser | null> {
  try {
    const { data } = await api.get<{ success: true; data: AuthUser }>("/api/auth/me");
    return data.data;
  } catch {
    return null;
  }
}
