import type { User } from "../models.js";
import { BaseEmployee, Developer, Manager, Department } from "../models.js";
import { ApiService } from "./apiService.js";

export class EmployeeService {
  private employees: BaseEmployee[] = [];

  constructor(private apiService: ApiService) {
    // ApiService inyectado
  }

  // Cargar empleados desde la API
  async loadEmployeesFromApi(): Promise<void> {
    try {
      const users = await this.apiService.getUsers();

      // Crear 2 developers y 1 manager usando los datos de la API
      if (users.length >= 3) {
        const dev1 = new Developer(users[0], 1, ["TypeScript", "Node.js"]);
        const dev2 = new Developer(users[1], 2, ["Python", "Django"]);
        const mgr1 = new Manager(users[2], 3, Department.IT, 4);

        this.employees.push(dev1, dev2, mgr1);
      }
    } catch (error) {
      console.error("Error cargando empleados desde API:", error);
    }
  }

  // Buscar empleado por ID
  getEmployeeById(id: number): BaseEmployee | undefined {
    return this.employees.find(e => e.getId() === id);
  }

  // Retornar todos los empleados
  getAllEmployees(): BaseEmployee[] {
    return this.employees;
  }

  // Agregar un nuevo empleado
  addEmployee(employee: BaseEmployee): void {
    this.employees.push(employee);
  }
}
