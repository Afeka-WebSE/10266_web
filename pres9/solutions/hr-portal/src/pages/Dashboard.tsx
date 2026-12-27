// src/pages/Dashboard.tsx (SOLUTION) - Final exercise: three requests in parallel
import { useEffect, useState } from 'react';
import { DEPARTMENTS, type Department } from '../types.ts';
import { getEmployees } from '../api/employeesApi.ts';

interface DepartmentCount {
    department: Department;
    count: number;
}

// "department=R%26D" - URLSearchParams encodes the &
const departmentQuery = (department: Department) => new URLSearchParams({ department }).toString();

const Dashboard = () => {
    const [counts, setCounts] = useState<DepartmentCount[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        let ignore = false;
        const loadCounts = async () => {
            try {
                setIsLoading(true);
                setError(null);
                // Promise.all (session 2): the three requests leave TOGETHER.
                // One fails -> all fail (Fail-Fast) -> the catch below.
                const lists = await Promise.all(
                    DEPARTMENTS.map((dep) => getEmployees(departmentQuery(dep)))
                );
                if (!ignore) {
                    setCounts(DEPARTMENTS.map((dep, i) => ({ department: dep, count: lists[i].length })));
                }
            } catch (err) {
                if (!ignore) setError(err instanceof Error ? err.message : 'Network error');
            } finally {
                if (!ignore) setIsLoading(false);
            }
        };
        loadCounts();
        return () => {
            ignore = true;
        };
    }, [reloadKey]);

    // Derived State: the total is calculated, not stored
    const total = counts.reduce((sum, c) => sum + c.count, 0);

    if (isLoading) return <p className="loading">Loading the dashboard...</p>;

    if (error) {
        return (
            <div className="error-box">
                <p>Could not load the dashboard: {error}</p>
                <button type="button" className="btn btn-primary" onClick={() => setReloadKey((k) => k + 1)}>
                    Try again
                </button>
            </div>
        );
    }

    return (
        <>
            <h2>Dashboard</h2>
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-number">{total}</div>
                    <div className="stat-label">All employees</div>
                </div>
                {counts.map((c) => (
                    <div key={c.department} className="stat-card">
                        <div className="stat-number">{c.count}</div>
                        <div className="stat-label">{c.department}</div>
                    </div>
                ))}
            </div>
        </>
    );
};

export default Dashboard;
