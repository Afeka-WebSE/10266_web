// src/App.tsx (SOLUTION) - the root: Router only.
// No employees State here any more: the source of truth is the server (MySQL),
// and every page asks it for what it needs.
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.tsx';
import Directory from './pages/Directory.tsx';
import EmployeeProfile from './pages/EmployeeProfile.tsx';
import AddEmployee from './pages/AddEmployee.tsx';
import EditEmployee from './pages/EditEmployee.tsx';
import Dashboard from './pages/Dashboard.tsx';
import NotFound from './pages/NotFound.tsx';
import DemosPage from './demos/DemosPage.tsx';
import RaceDemo from './demos/RaceDemo.tsx';
import QueryStringDemo from './demos/QueryStringDemo.tsx';
import './portal.css';

// Ex 1 - the temporary check (removed at the end of the exercise):
//
// useEffect(() => {
//     getEmployees()
//         .then((data) => console.log(data))
//         .catch((err) => console.error(err.message));
// }, []);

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
                    {/* Lecture demos (instructor only) */}
                    <Route path="/demos" element={<DemosPage />} />
                    <Route path="/demos/race" element={<RaceDemo />} />
                    <Route path="/demos/query" element={<QueryStringDemo />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
        </div>
    </BrowserRouter>
);

export default App;
