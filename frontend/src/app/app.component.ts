import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  Employee,
  EmployeeService
} from './employee.service';

import {
  Project,
  ProjectService
} from './project.service';

import {
  Task,
  TaskService
} from './task.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {

  // ==========================================
  // EMPLOYEES
  // ==========================================

  employees: Employee[] = [];

  employee: Employee = {
    name: '',
    email: '',
    department: '',
    designation: ''
  };

  editingEmployeeId: number | null = null;


  // ==========================================
  // PROJECTS
  // ==========================================

  projects: Project[] = [];

  project: Project = {
    name: '',
    description: '',
    startDate: '',
    endDate: '',
    status: 'PLANNED'
  };

  editingProjectId: number | null = null;


  // ==========================================
  // TASKS
  // ==========================================

  tasks: Task[] = [];

  task: Task = {
    title: '',
    description: '',
    status: 'PENDING',
    priority: 'MEDIUM',
    dueDate: '',
    employeeId: null,
    projectId: null
  };

  editingTaskId: number | null = null;


  // ==========================================
  // DASHBOARD STATISTICS
  // ==========================================

  get completedTasks(): number {

    return this.tasks.filter(
      task => task.status === 'COMPLETED'
    ).length;

  }


  get inProgressTasks(): number {

    return this.tasks.filter(
      task => task.status === 'IN_PROGRESS'
    ).length;

  }


  get pendingTasks(): number {

    return this.tasks.filter(
      task => task.status === 'PENDING'
    ).length;

  }


  get highPriorityTasks(): number {

    return this.tasks.filter(
      task => task.priority === 'HIGH'
    ).length;

  }


  // ==========================================
  // SEARCH & FILTERS
  // ==========================================

  employeeSearch: string = '';

  projectSearch: string = '';

  taskSearch: string = '';

  taskStatusFilter: string = 'ALL';

  taskPriorityFilter: string = 'ALL';


  // ==========================================
  // CONSTRUCTOR
  // ==========================================

  constructor(
    private employeeService: EmployeeService,
    private projectService: ProjectService,
    private taskService: TaskService
  ) {}


  // ==========================================
  // INITIAL LOAD
  // ==========================================

  ngOnInit(): void {

    this.loadEmployees();

    this.loadProjects();

    this.loadTasks();

  }


  // ==========================================
  // EMPLOYEE METHODS
  // ==========================================

  loadEmployees(): void {

    this.employeeService
      .getEmployees()
      .subscribe({

        next: (data) => {

          this.employees = data;

        },

        error: (error) => {

          console.error(
            'Error loading employees:',
            error
          );

        }

      });

  }


  saveEmployee(): void {

    if (
      !this.employee.name ||
      !this.employee.email ||
      !this.employee.department ||
      !this.employee.designation
    ) {

      alert(
        'Please fill all employee fields'
      );

      return;

    }


    if (this.editingEmployeeId !== null) {

      this.employeeService
        .updateEmployee(
          this.editingEmployeeId,
          this.employee
        )
        .subscribe({

          next: () => {

            alert(
              'Employee updated successfully'
            );

            this.resetEmployeeForm();

            this.loadEmployees();

          },

          error: (error) => {

            console.error(error);

            alert(
              'Error updating employee'
            );

          }

        });

    } else {

      this.employeeService
        .addEmployee(this.employee)
        .subscribe({

          next: () => {

            alert(
              'Employee added successfully'
            );

            this.resetEmployeeForm();

            this.loadEmployees();

          },

          error: (error) => {

            console.error(error);

            alert(
              'Error adding employee'
            );

          }

        });

    }

  }


  editEmployee(employee: Employee): void {

    this.editingEmployeeId =
      employee.id ?? null;

    this.employee = {

      name: employee.name,

      email: employee.email,

      department: employee.department,

      designation: employee.designation

    };

  }


  deleteEmployee(id: number): void {

    if (
      !confirm(
        'Are you sure you want to delete this employee?'
      )
    ) {

      return;

    }


    this.employeeService
      .deleteEmployee(id)
      .subscribe({

        next: () => {

          alert(
            'Employee deleted successfully'
          );

          this.loadEmployees();

        },

        error: (error) => {

          console.error(error);

          alert(
            'Error deleting employee'
          );

        }

      });

  }


  resetEmployeeForm(): void {

    this.employee = {

      name: '',

      email: '',

      department: '',

      designation: ''

    };

    this.editingEmployeeId = null;

  }


  // ==========================================
  // PROJECT METHODS
  // ==========================================

  loadProjects(): void {

    this.projectService
      .getProjects()
      .subscribe({

        next: (data) => {

          this.projects = data;

        },

        error: (error) => {

          console.error(
            'Error loading projects:',
            error
          );

        }

      });

  }


  saveProject(): void {

    if (
      !this.project.name ||
      !this.project.description ||
      !this.project.startDate ||
      !this.project.endDate ||
      !this.project.status
    ) {

      alert(
        'Please fill all project fields'
      );

      return;

    }


    if (this.editingProjectId !== null) {

      this.projectService
        .updateProject(
          this.editingProjectId,
          this.project
        )
        .subscribe({

          next: () => {

            alert(
              'Project updated successfully'
            );

            this.resetProjectForm();

            this.loadProjects();

          },

          error: (error) => {

            console.error(error);

            alert(
              'Error updating project'
            );

          }

        });

    } else {

      this.projectService
        .addProject(this.project)
        .subscribe({

          next: () => {

            alert(
              'Project added successfully'
            );

            this.resetProjectForm();

            this.loadProjects();

          },

          error: (error) => {

            console.error(error);

            alert(
              'Error adding project'
            );

          }

        });

    }

  }


  editProject(project: Project): void {

    this.editingProjectId =
      project.id ?? null;

    this.project = {

      name: project.name,

      description: project.description,

      startDate: project.startDate,

      endDate: project.endDate,

      status: project.status

    };

  }


  deleteProject(id: number): void {

    if (
      !confirm(
        'Are you sure you want to delete this project?'
      )
    ) {

      return;

    }


    this.projectService
      .deleteProject(id)
      .subscribe({

        next: () => {

          alert(
            'Project deleted successfully'
          );

          this.loadProjects();

        },

        error: (error) => {

          console.error(error);

          alert(
            'Error deleting project'
          );

        }

      });

  }


  resetProjectForm(): void {

    this.project = {

      name: '',

      description: '',

      startDate: '',

      endDate: '',

      status: 'PLANNED'

    };

    this.editingProjectId = null;

  }


  // ==========================================
  // TASK METHODS
  // ==========================================

  loadTasks(): void {

    this.taskService
      .getTasks()
      .subscribe({

        next: (data) => {

          this.tasks = data;

        },

        error: (error) => {

          console.error(
            'Error loading tasks:',
            error
          );

        }

      });

  }


  saveTask(): void {

    if (
      !this.task.title ||
      !this.task.description ||
      !this.task.status ||
      !this.task.priority ||
      !this.task.dueDate ||
      this.task.employeeId === null ||
      this.task.projectId === null
    ) {

      alert(
        'Please fill all task fields'
      );

      return;

    }


    if (this.editingTaskId !== null) {

      this.taskService
        .updateTask(
          this.editingTaskId,
          this.task
        )
        .subscribe({

          next: () => {

            alert(
              'Task updated successfully'
            );

            this.resetTaskForm();

            this.loadTasks();

          },

          error: (error) => {

            console.error(error);

            alert(
              'Error updating task'
            );

          }

        });

    } else {

      this.taskService
        .addTask(this.task)
        .subscribe({

          next: () => {

            alert(
              'Task created successfully'
            );

            this.resetTaskForm();

            this.loadTasks();

          },

          error: (error) => {

            console.error(error);

            alert(
              'Error creating task'
            );

          }

        });

    }

  }


  editTask(task: Task): void {

    this.editingTaskId =
      task.id ?? null;

    this.task = {

      title: task.title,

      description: task.description,

      status: task.status,

      priority: task.priority,

      dueDate: task.dueDate,

      employeeId: task.employeeId,

      projectId: task.projectId

    };

  }


  deleteTask(id: number): void {

    if (
      !confirm(
        'Are you sure you want to delete this task?'
      )
    ) {

      return;

    }


    this.taskService
      .deleteTask(id)
      .subscribe({

        next: () => {

          alert(
            'Task deleted successfully'
          );

          this.loadTasks();

        },

        error: (error) => {

          console.error(error);

          alert(
            'Error deleting task'
          );

        }

      });

  }


  resetTaskForm(): void {

    this.task = {

      title: '',

      description: '',

      status: 'PENDING',

      priority: 'MEDIUM',

      dueDate: '',

      employeeId: null,

      projectId: null

    };

    this.editingTaskId = null;

  }


  // ==========================================
  // SEARCH & FILTER METHODS
  // ==========================================

  get filteredEmployees(): Employee[] {

    const search =
      this.employeeSearch
        .toLowerCase()
        .trim();

    if (!search) {

      return this.employees;

    }

    return this.employees.filter(employee =>

      employee.name
        .toLowerCase()
        .includes(search)

      ||

      employee.email
        .toLowerCase()
        .includes(search)

      ||

      employee.department
        .toLowerCase()
        .includes(search)

      ||

      employee.designation
        .toLowerCase()
        .includes(search)

    );

  }


  get filteredProjects(): Project[] {

    const search =
      this.projectSearch
        .toLowerCase()
        .trim();

    if (!search) {

      return this.projects;

    }

    return this.projects.filter(project =>

      project.name
        .toLowerCase()
        .includes(search)

      ||

      project.description
        .toLowerCase()
        .includes(search)

      ||

      project.status
        .toLowerCase()
        .includes(search)

    );

  }


  get filteredTasks(): Task[] {

    const search =
      this.taskSearch
        .toLowerCase()
        .trim();

    return this.tasks.filter(task => {

      const matchesSearch =

        !search

        ||

        task.title
          .toLowerCase()
          .includes(search)

        ||

        task.description
          .toLowerCase()
          .includes(search);


      const matchesStatus =

        this.taskStatusFilter === 'ALL'

        ||

        task.status ===
          this.taskStatusFilter;


      const matchesPriority =

        this.taskPriorityFilter === 'ALL'

        ||

        task.priority ===
          this.taskPriorityFilter;


      return (
        matchesSearch &&
        matchesStatus &&
        matchesPriority
      );

    });

  }


  clearTaskFilters(): void {

    this.taskSearch = '';

    this.taskStatusFilter = 'ALL';

    this.taskPriorityFilter = 'ALL';

  }


  // ==========================================
  // HELPER METHODS
  // ==========================================

  getEmployeeName(
    employeeId: number
  ): string {

    const employee =
      this.employees.find(
        e => e.id === employeeId
      );

    return employee
      ? employee.name
      : 'Unknown';

  }


  getProjectName(
    projectId: number
  ): string {

    const project =
      this.projects.find(
        p => p.id === projectId
      );

    return project
      ? project.name
      : 'Unknown';

  }

}