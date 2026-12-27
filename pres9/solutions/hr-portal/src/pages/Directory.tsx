// src/pages/Directory.tsx (SOLUTION) - Ex 2 (load + filter on the server) and Ex 3 (delete)
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DEPARTMENTS, type Employee } from '../types.ts';
import { deleteEmployee, getEmployees } from '../api/employeesApi.ts';

const Directory = () => {
    // Ex 2-1: the "golden triangle" (session 4) - no INITIAL_EMPLOYEES any more
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // Ex 2-2: a new key = load again (the "Try again" button)
    const [reloadKey, setReloadKey] = useState(0);

    // Ex 2-4 / 2-5: the filters of session 5 - now sent to the server
    const [searchQuery, setSearchQuery] = useState('');
    const [departmentFilter, setDepartmentFilter] = useState('All');

    // Ex 3-5: which card is being deleted right now, and the error of the last action
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [actionError, setActionError] = useState<string | null>(null);

    useEffect(() => {
        let ignore = false;   // this run's own flag (Cleanup + Closure)

        // URLSearchParams encodes the values: "R&D" -> "R%26D"
        const params = new URLSearchParams();
        if (departmentFilter !== 'All') params.set('department', departmentFilter);
        if (searchQuery.trim()) params.set('search', searchQuery.trim());

        const loadEmployees = async () => {
            try {
                setIsLoading(true);
                setError(null);
                const data = await getEmployees(params.toString());
                if (!ignore) setEmployees(data);
            } catch (err) {
                if (!ignore) setError(err instanceof Error ? err.message : 'Network error');
            } finally {
                if (!ignore) setIsLoading(false);
            }
        };

        // Without the challenge: just call loadEmployees();
        // Challenge (Debounce): wait 400 ms after the last keystroke.
        // Every change runs the Cleanup first - it cancels the previous timer.
        const timerId = setTimeout(loadEmployees, searchQuery ? 400 : 0);

        return () => {
            ignore = true;
            clearTimeout(timerId);
        };
    }, [departmentFilter, searchQuery, reloadKey]);

    // Ex 3-5: delete - confirm, mark the card, and remove it ONLY after the 204
    const handleDelete = async (emp: Employee) => {
        if (!window.confirm(`Are you sure you want to delete ${emp.name}?`)) return;
        setDeletingId(emp.id);
        setActionError(null);
        try {
            await deleteEmployee(emp.id);                                  // 204
            setEmployees((prev) => prev.filter((e) => e.id !== emp.id));   // only now
        } catch (err) {
            setActionError(err instanceof Error ? err.message : 'Delete failed');
        } finally {
            setDeletingId(null);
        }
    };

    const hasFilters = departmentFilter !== 'All' || searchQuery.trim() !== '';
    const emptyMessage = hasFilters ? 'No employees match your search.' : 'No employees in the system yet.';

    return (
        <>
            {/* The toolbar is ALWAYS rendered - an early return on isLoading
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

            {/* A small hint while the list is refreshed */}
            <p className="hint">{isLoading && employees.length > 0 ? 'Updating...' : ''}</p>

            {actionError && (
                <div className="error-box">
                    <p>{actionError}</p>
                </div>
            )}

            {error ? (
                <div className="error-box">
                    <p>Could not load employees: {error}</p>
                    <button type="button" className="btn btn-primary"
                            onClick={() => setReloadKey((k) => k + 1)}>Try again</button>
                </div>
            ) : isLoading && employees.length === 0 ? (
                <p className="loading">Loading employees...</p>
            ) : employees.length === 0 ? (
                // An empty list is NOT an error: the server answered 200 with []
                <p className="empty-state">{emptyMessage}</p>
            ) : (
                <div className="employee-grid">
                    {employees.map((emp) => (
                        <article key={emp.id} className="employee-card">
                            <h3>{emp.name}</h3>
                            <p>{emp.role} | {emp.department}</p>
                            <div className="card-actions">
                                <Link to={`/employee/${emp.id}`} className="btn btn-view">View</Link>
                                <Link to={`/edit/${emp.id}`} className="btn btn-edit">Edit</Link>
                                <button type="button" className="btn btn-delete" onClick={() => handleDelete(emp)}
                                        disabled={deletingId === emp.id}>
                                    {deletingId === emp.id ? 'Deleting...' : 'Delete'}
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
