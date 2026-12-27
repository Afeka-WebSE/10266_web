// src/pages/Directory.tsx (STARTER) - Ex 2 (load + filter on the server) and Ex 3 (delete)
// Right now it works like session 5: static data, filtering and deleting in memory only.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { DEPARTMENTS, type Employee } from '../types.ts';
import { INITIAL_EMPLOYEES } from '../employees.ts';

const Directory = () => {
    // TODO (Ex 2-1): start with an empty array and load the list from the server
    //   with getEmployees() inside useEffect (an inner async function - slide "GET בתוך useEffect").
    const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);

    // TODO (Ex 2-2): the two other states of the "golden triangle" (session 4):
    //   isLoading (starts true) and error (string | null).
    //   + reloadKey - a number in the dependency array; the "Try again" button adds 1.

    const [searchQuery, setSearchQuery] = useState('');
    const [departmentFilter, setDepartmentFilter] = useState('All');

    // TODO (Ex 2-4 / 2-5): filter on the SERVER instead of here.
    //   Build the query with URLSearchParams (check R&D!), put departmentFilter and
    //   searchQuery in the dependency array, and add the ignore flag (Cleanup).
    //   Then delete this Derived State and render `employees` directly.
    const filteredEmployees = employees.filter((emp) => {
        const matchesName = emp.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesDepartment = departmentFilter === 'All' || emp.department === departmentFilter;
        return matchesName && matchesDepartment;
    });

    // TODO (Ex 3-5): delete through the server:
    //   window.confirm -> deletingId (only this card shows "Deleting...") ->
    //   await deleteEmployee(emp.id) -> ONLY THEN filter it out of the State.
    //   On failure: keep the card and show the message above the list (actionError).
    const handleDelete = (emp: Employee) => {
        if (window.confirm(`Are you sure you want to delete ${emp.name}?`)) {
            setEmployees((prev) => prev.filter((e) => e.id !== emp.id));   // memory only!
        }
    };

    return (
        <>
            {/* Ex 2-5: keep the toolbar ALWAYS rendered - an early return on isLoading
                would remove the search field in the middle of typing */}
            <div className="toolbar">
                <input
                    type="text"
                    placeholder="Search by name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <select value={departmentFilter} onChange={(e) => setDepartmentFilter(e.target.value)}>
                    <option value="All">All departments</option>
                    {DEPARTMENTS.map((dep) => (
                        <option key={dep} value={dep}>{dep}</option>
                    ))}
                </select>
                <Link to="/add" className="btn btn-primary">+ New Employee</Link>
            </div>

            {/* TODO (Ex 2-2): before the list -
                  error     -> <div className="error-box"> with the message and a "Try again" button
                  isLoading -> <p className="loading">Loading employees...</p>
                  empty     -> the empty-state message (an empty list is NOT an error)
                The classes are ready in portal.css (also "hint" for a small "Updating..." text). */}

            {employees.length === 0 ? (
                <p className="empty-state">No employees in the system yet.</p>
            ) : filteredEmployees.length === 0 ? (
                <p className="empty-state">No employees match your search.</p>
            ) : (
                <div className="employee-grid">
                    {filteredEmployees.map((emp) => (
                        <article key={emp.id} className="employee-card">
                            <h3>{emp.name}</h3>
                            <p>{emp.role} | {emp.department}</p>
                            <div className="card-actions">
                                <Link to={`/employee/${emp.id}`} className="btn btn-view">View</Link>
                                <Link to={`/edit/${emp.id}`} className="btn btn-edit">Edit</Link>
                                <button type="button" className="btn btn-delete" onClick={() => handleDelete(emp)}>
                                    Delete
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </>
    );
};

export default Directory;
