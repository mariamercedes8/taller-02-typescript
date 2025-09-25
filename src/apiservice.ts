import type { User } from "../models.js";

export class ApiService {
  private apiUrl = "https://dummyjson.com/users";

  async getUsers(): Promise<User[]> {
    try {
      const res = await fetch(this.apiUrl);
      const data = await res.json();
      // Mapear solo los campos que necesitamos
      return data.users.map((u: any) => ({
        name: u.firstName + " " + u.lastName,
        age: u.age ?? 30,
        email: u.email,
        gender: u.gender ?? "N/A"
      }));
    } catch (error) {
      console.error("Error al obtener usuarios:", error);
      return [];
    }
  }

  async getUserById(id: number): Promise<User | null> {
    try {
      const res = await fetch(`${this.apiUrl}/${id}`);
      const u = await res.json();
      return {
        name: u.firstName + " " + u.lastName,
        age: u.age ?? 30,
        email: u.email,
        gender: u.gender ?? "N/A"
      };
    } catch (error) {
      console.error("Error al obtener usuario por ID:", error);
      return null;
    }
  }
}
