# Session 9 – Client-Server Integration (Student Version)

Course 10266 – Web Platform Development, Afeka College of Engineering.

Today the HR portal of session 5 stops keeping its data in the browser and talks
to the Employees API of session 8. Two projects, two terminals:

| Folder              | What                                          | Run                        |
|---------------------|-----------------------------------------------|----------------------------|
| `employees-server/` | The Employees API of session 8 (on MySQL)      | `npm run dev` → port 3000  |
| `hr-portal/`        | The HR portal of session 5 (React + TypeScript) | `npm run dev` → port 5173  |

## Setup

```bash
# 1. MySQL - the same database as session 8 (running it again resets the data)
mysql -u root -p < employees-server/database/schema.sql

# 2. The server
cd employees-server
cp .env .env          # put your MySQL password
npm install
npm run dev                   # check in Postman: GET http://localhost:3000/api/employees

# 3. The client - in a second terminal
cd hr-portal
npm install
npm run dev                   # http://localhost:5173
```

Right now the portal works with the static data of session 5. Every place you need
to change is marked `TODO` with the exercise and step number - for example
`TODO (Ex 2-3)`. Search the project for `TODO (Ex 1` to start.

## The exercises

| Exercise | Where to work                                                                 |
|----------|-------------------------------------------------------------------------------|
| Ex 1     | `employees-server/server.js` (cors), `hr-portal/src/api/employeesApi.ts`, `hr-portal/src/App.tsx` |
| Ex 2     | `src/pages/Directory.tsx`, `src/pages/EmployeeProfile.tsx`, `getEmployeeById` |
| Ex 3     | `src/components/EmployeeForm.tsx`, `src/pages/AddEmployee.tsx`, `src/pages/EditEmployee.tsx`, delete in `Directory.tsx` |
| Final    | `src/pages/Dashboard.tsx`, and fetch or Axios - explain your choice in this README |

When no file imports `src/employees.ts` any more - delete it: the data lives in MySQL.

### Final exercise – Axios (if you choose it)

```bash
cd hr-portal
npm install axios
```

Write the same functions with Axios. The server's error message is in
`err.response.data` - see the slide "שכבת ה-API עם Axios".

## Before you submit

```bash
cd hr-portal
npx tsc -b        # no type errors
npm run lint      # no errors
```

Self check: after every action press F5 - the data is still there? Stop the server -
you see a clear message and Try again works? The connection works.
