// src/pages/EmployeeProfile.tsx (SOLUTION) - Ex 2-3: one employee from the server
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import type { Employee } from '../types.ts';
import { getEmployeeById } from '../api/employeesApi.ts';

const EmployeeProfile = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();   // always a string!

    const [employee, setEmployee] = useState<Employee | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // The race condition: /employee/101 -> /employee/102 quickly. Without the
        // flag, a slow answer for 101 could arrive LAST and overwrite 102.
        let ignore = false;                           // this run's own flag

        const loadEmployee = async () => {
            try {
                setIsLoading(true);
                setError(null);
                const data = await getEmployeeById(Number(id));
                if (!ignore) setEmployee(data);                  // still the current id?
            } catch (err) {
                // e.g. "Employee not found" - the message of the server's 404
                if (!ignore) setError(err instanceof Error ? err.message : 'Network error');
            } finally {
                if (!ignore) setIsLoading(false);
            }
        };
        loadEmployee();

        return () => {
            ignore = true;                                       // id changed / unmount
        };
    }, [id]);

    if (isLoading) return <p className="loading">Loading employee #{id}...</p>;

    if (error || !employee) {
        return (
            <div className="profile">
                <h2>Employee #{id}</h2>
                <div className="error-box">
                    <p>{error ?? 'Employee not found'}</p>
                </div>
                <div className="card-actions">
                    <Link to="/directory" className="btn btn-primary">Back to Directory</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="profile">
            <div className="avatar">{employee.name.charAt(0)}</div>
            <h2>{employee.name}</h2>
            <p><strong>Role:</strong> {employee.role}</p>
            <p><strong>Department:</strong> {employee.department}</p>
            <p><strong>Email:</strong> {employee.email}</p>
            <div className="card-actions">
                <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>
                    Back
                </button>
                <Link to={`/edit/${employee.id}`} className="btn btn-edit">Edit</Link>
            </div>
        </div>
    );
};

export default EmployeeProfile;
