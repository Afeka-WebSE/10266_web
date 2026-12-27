// src/pages/EditEmployee.tsx (SOLUTION) - Ex 3-4: load the employee, then PUT
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import type { Employee, EmployeeFormData } from '../types.ts';
import { getEmployeeById, updateEmployee } from '../api/employeesApi.ts';
import EmployeeForm from '../components/EmployeeForm.tsx';

const EditEmployee = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    const [employee, setEmployee] = useState<Employee | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // The same pattern as the profile page - including the ignore flag
    useEffect(() => {
        let ignore = false;
        const loadEmployee = async () => {
            try {
                setIsLoading(true);
                setError(null);
                const data = await getEmployeeById(Number(id));
                if (!ignore) setEmployee(data);
            } catch (err) {
                if (!ignore) setError(err instanceof Error ? err.message : 'Network error');
            } finally {
                if (!ignore) setIsLoading(false);
            }
        };
        loadEmployee();
        return () => {
            ignore = true;
        };
    }, [id]);

    if (isLoading) return <p className="loading">Loading employee #{id}...</p>;

    if (error || !employee) {
        return (
            <div className="profile">
                <div className="error-box">
                    <p>{error ?? 'Employee not found'}</p>
                </div>
                <Link to="/directory" className="btn btn-primary">Back to Directory</Link>
            </div>
        );
    }

    const handleSave = async (data: EmployeeFormData) => {
        await updateEmployee(employee.id, data);       // 200 (or throws: 400 / 404)
        navigate(`/employee/${employee.id}`);
    };

    // Only the form fields - the id stays in the URL, not in the body
    const initialData: EmployeeFormData = {
        name: employee.name,
        role: employee.role,
        department: employee.department,
        email: employee.email,
    };

    return (
        <EmployeeForm
            // key (session 5): /edit/101 -> /edit/102 creates a NEW form instance
            key={employee.id}
            title="Edit Employee"
            submitLabel="Save Changes"
            initialData={initialData}
            onSave={handleSave}
        />
    );
};

export default EditEmployee;
