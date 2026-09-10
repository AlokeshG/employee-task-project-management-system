# Employee Task & Project Management System

A full-stack web application for managing employees, projects, and tasks. The application provides CRUD operations, task assignment, dashboard statistics, searching, and task filtering through a modern Angular frontend and Spring Boot REST backend.

---

## 🚀 Project Overview

The Employee Task & Project Management System is designed to simplify the management of employees, projects, and their associated tasks.

The application follows a layered architecture where the Angular frontend communicates with Spring Boot REST APIs. Spring Boot handles the business logic and data access using Hibernate/JPA, while MySQL is used for persistent data storage.

### Architecture

```text
Angular Frontend
       |
       | HTTP / REST API
       ↓
Spring Boot REST Controller
       |
       ↓
Service Layer
       |
       ↓
Repository Layer
       |
       ↓
Hibernate / JPA
       |
       ↓
MySQL Database
