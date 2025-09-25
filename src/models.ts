// Tipos y clases base

export interface User {
  name: string;
  age: number;
  email: string;
  gender: string;
}

export enum Department {
  IT = "Tecnología",
  HR = "Recursos Humanos",
  SALES = "Ventas"
}

export abstract class BaseEmployee {
  protected id: number;
  protected name: string;
  protected age: number;
  protected email: string;
  protected gender: string;
  protected department: Department;

  constructor(user: User, id: number, department: Department) {
    this.id = id;
    this.name = user.name;
    this.age = user.age;
    this.email = user.email;
    this.gender = user.gender;
    this.department = department;
  }

  // Getter público para el ID
  getId(): number {
    return this.id;
  }

  abstract getDetails(): string;
  abstract calculateSalary(): number;
}


// Empleado permanente
export class Employee extends BaseEmployee {
  private position: string;
  private salary: number;

  constructor(user: User, id: number, department: Department, position: string, salary: number) {
    super(user, id, department);
    this.position = position;
    this.salary = salary;
  }

  getDetails(): string {
    return `Empleado: ${this.name}, Departamento: ${this.department}, Cargo: ${this.position}`;
  }

  calculateSalary(): number {
    return this.salary;
  }
}

// Empleado temporal
export class TemporaryEmployee extends BaseEmployee {
  private hoursWorked: number;
  private hourlyRate: number;

  constructor(user: User, id: number, department: Department, hourlyRate: number, hoursWorked: number) {
    super(user, id, department);
    this.hoursWorked = hoursWorked;
    this.hourlyRate = hourlyRate;
  }

  getDetails(): string {
    return `Empleado Temporal: ${this.name}, Departamento: ${this.department}, Horas trabajadas: ${this.hoursWorked}`;
  }

  calculateSalary(): number {
    return this.hoursWorked * this.hourlyRate;
  }
}

// Manager
export class Manager extends BaseEmployee {
  private teamSize: number;

  constructor(user: User, id: number, department: Department, teamSize: number) {
    super(user, id, department);
    this.teamSize = teamSize;
  }

  getDetails(): string {
    return `Manager: ${this.name}, Departamento: ${this.department}, Tamaño de equipo: ${this.teamSize}`;
  }

  calculateSalary(): number {
    return 4000 + this.teamSize * 300;
  }
}

// Developer
export class Developer extends BaseEmployee {
  private programmingLanguages: string[];

  constructor(user: User, id: number, languages: string[]) {
    super(user, id, Department.IT);
    this.programmingLanguages = languages;
  }

  getDetails(): string {
    return `Developer: ${this.name}, Departamento: ${this.department}, Lenguajes: ${this.programmingLanguages.join(", ")}`;
  }

  calculateSalary(): number {
    return 3000 + this.programmingLanguages.length * 200;
  }
}
