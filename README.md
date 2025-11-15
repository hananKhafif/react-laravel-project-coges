# GestionRH Frontend - React + Vite + Tailwind

A modern React frontend for the GestionRH HR management system, built with Vite, React Router v6, and Tailwind CSS.

## Project Structure

```
frontend/
├── src/
│   ├── pages/
│   │   ├── Home.jsx                          # Public landing page
│   │   ├── Auth/
│   │   │   └── Login.jsx                     # Login page
│   │   ├── rh/
│   │   │   ├── RHDashboard.jsx               # RH dashboard
│   │   │   ├── RHEmployees.jsx               # Employee management
│   │   │   ├── RHConges.jsx                  # Leave request management
│   │   │   ├── RHRapports.jsx                # Reports/Notes
│   │   │   ├── departements/
│   │   │   │   ├── DepartmentsList.jsx
│   │   │   │   ├── DepartmentCreate.jsx
│   │   │   │   ├── DepartmentEdit.jsx
│   │   │   │   └── DepartmentDetail.jsx
│   │   │   └── holidays/
│   │   │       ├── HolidaysList.jsx
│   │   │       ├── HolidayCreate.jsx
│   │   │       └── HolidayEdit.jsx
│   │   ├── employee/
│   │   │   ├── EmployeeProfile.jsx           # Employee profile/dashboard
│   │   │   ├── EmployeeMyLeaves.jsx          # mes_conges history
│   │   │   └── EmployeeRequestLeave.jsx      # demander_conge form
│   │   ├── responsable/
│   │   │   ├── ResponsableDashboard.jsx      # Manager dashboard
│   │   │   └── ResponsableConges.jsx         # Approve leaves
│   │   └── notifications/
│   │       └── NotificationsCenter.jsx       # Notifications page
│   ├── layouts/
│   │   ├── PublicLayout.jsx                  # Public pages layout
│   │   ├── RHLayout.jsx                      # RH role layout with sidebar
│   │   ├── EmployeeLayout.jsx                # Employee role layout with sidebar
│   │   └── ResponsableLayout.jsx             # Manager role layout with sidebar
│   ├── components/
│   │   ├── rh/
│   │   │   └── SidebarRH.jsx
│   │   ├── employee/
│   │   │   └── SidebarEMP.jsx
│   │   └── shared/
│   │       └── Pagination.jsx
│   ├── styles/
│   │   └── index.css                         # Tailwind imports
│   ├── App.jsx                               # Main app with routes
│   └── main.jsx                              # Entry point
├── package.json
├── vite.config.js
├── tailwind.config.cjs
├── postcss.config.cjs
└── index.html
```

## Routes

### Public Routes
- `/` → Home
- `/login` → Login

### RH Routes (authenticated, role: rh)
- `/rh/dashboard` → Dashboard
- `/rh/employes` → Manage employees
- `/rh/conges` → Manage leave requests
- `/rh/rapports` → Reports & notes
- `/departements` → Departments CRUD
- `/departements/create` → Create department
- `/departements/:id/edit` → Edit department
- `/departements/:id` → View department
- `/rh/holidays` → Holidays CRUD
- `/rh/holidays/create` → Create holiday
- `/rh/holidays/:id/edit` → Edit holiday

### Employee Routes (authenticated)
- `/employee/dashboard` → Dashboard/profile
- `/employee/profile` → Profile page
- `/conges` → mes conges
- `/conges/create` → demander_conge
- `/notifications` → Notifications

### Manager/Responsable Routes (authenticated)
- `/responsable/conges` → Approve leaves
- `/notifications` → Notifications

## Setup & Installation

1. Install dependencies:
```bash
cd frontend
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open browser at `http://localhost:5173`

## Build

```bash
npm run build
```

Output will be in `dist/` folder.

## Features

- **Nested Routes**: Organized by role (RH, Employee, Manager) with shared public routes
- **Role-based Layouts**: Separate sidebars and headers for each role
- **Tailwind CSS**: Utility-first styling with consistent design
- **React Router v6**: Modern routing with Outlet and nested components
- **Responsive Design**: Mobile-friendly layout

## Styling

All pages use Tailwind CSS utility classes. Color scheme:
- Blue: Primary (RH, Employee)
- Green: Manager/Responsable
- Gradients: Public pages

## Next Steps

1. **API Integration**: Connect pages to Laravel backend API endpoints
2. **State Management**: Add Context API or Redux for global state (auth, user data)
3. **Form Validation**: Add client-side validation for forms
4. **Error Handling**: Add error boundaries and error pages
5. **Loading States**: Add skeleton loaders and spinners
6. **Authentication**: Integrate login/logout with Laravel session or JWT
7. **Protected Routes**: Add route guards based on user role and auth status

## Technologies

- React 18.2.0
- Vite 5.0.0
- React Router DOM 7.9.5
- Tailwind CSS 3.4.8
- PostCSS 8.4.24
