// src/App.tsx (STARTER) - the root: Router only.
// No employees State here any more (session 5 kept it here): the source of truth
// is the server (MySQL), and every page asks it for what it needs.
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.tsx';
import Directory from './pages/Directory.tsx';
import EmployeeProfile from './pages/EmployeeProfile.tsx';
import AddEmployee from './pages/AddEmployee.tsx';
import EditEmployee from './pages/EditEmployee.tsx';
import Dashboard from './pages/Dashboard.tsx';
import NotFound from './pages/NotFound.tsx';
import './portal.css';

// TODO (Ex 1-4): a TEMPORARY check of the connection. Turn App into a component
// with a body - const App = () => { ...; return (...); } - and add:
//
//   useEffect(() => {
//       getEmployees()
//           .then((data) => console.log(data))
//           .catch((err) => console.error(err.message));
//   }, []);
//
// Look at the Console and at DevTools -> Network. Remove it at the end of Ex 1.

const App = () => (
    <BrowserRouter>
        <div className="portal">
            <Navbar />
            <main className="portal-content">
                <Routes>
                    <Route path="/" element={<Navigate to="/directory" replace />} />
                    <Route path="/directory" element={<Directory />} />
                    <Route path="/employee/:id" element={<EmployeeProfile />} />
                    <Route path="/add" element={<AddEmployee />} />
                    <Route path="/edit/:id" element={<EditEmployee />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
        </div>
    </BrowserRouter>
);

export default App;
