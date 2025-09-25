import type { User } from "./models.js";
import { Department, Employee, TemporaryEmployee, Manager, Developer } from "./models.js";

const user1: User = { name: "Juan Pérez", age: 30, email: "juan.perez@example.com", gender: "M" };
const emp1 = new Employee(user1, 1, Department.IT, "Desarrollador Backend", 4500);
console.log(emp1.getDetails());
console.log("Salario:", emp1.calculateSalary());

const user2: User = { name: "Ana Gómez", age: 25, email: "ana.gomez@example.com", gender: "F" };
const tempEmp = new TemporaryEmployee(user2, 2, Department.HR, 20, 120);
console.log(tempEmp.getDetails());
console.log("Salario:", tempEmp.calculateSalary());

const user3: User = { name: "Luis Ramírez", age: 40, email: "luis.ramirez@example.com", gender: "M" };
const mgr1 = new Manager(user3, 3, Department.SALES, 5);
console.log(mgr1.getDetails());
console.log("Salario:", mgr1.calculateSalary());

const user4: User = { name: "Marta Díaz", age: 28, email: "marta.diaz@example.com", gender: "F" };
const dev1 = new Developer(user4, 4, ["TypeScript", "Node.js"]);
console.log(dev1.getDetails());
console.log("Salario:", dev1.calculateSalary());
