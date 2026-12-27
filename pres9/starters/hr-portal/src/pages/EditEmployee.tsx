// src/pages/EditEmployee.tsx (STARTER) - Ex 3-4: load the employee, then PUT
import { Link, useNavigate, useParams } from 'react-router-dom';
import type { EmployeeFormData } from '../types.ts';
import { INITIAL_EMPLOYEES } from '../employees.ts';
import EmployeeForm from '../components/EmployeeForm.tsx';

const EditEmployee = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    // TODO (Ex 3-4): load the employee from the server - the same pattern as the
    //   profile page (employee, isLoading, error, useEffect with [id], the ignore flag)
    const employee = INITIAL_EMPLOYEES.find((emp) => emp.id === Number(id));

    if (!employee) {
        return (
            <div className="profile">
                <h2>Employee #{id} not found</h2>
                <Link to="/directory" className="btn btn-primary">Back to Directory</Link>
            </div>
        );
    }

    // TODO (Ex 3-4): await updateEmployee(employee.id, data), then navigate to the profile
    const handleSave = async (data: EmployeeFormData) => {
        console.log('TODO (Ex 3-4) - send to the server:', data);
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
