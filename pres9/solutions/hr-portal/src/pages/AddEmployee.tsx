// src/pages/AddEmployee.tsx (SOLUTION) - Ex 3-1: POST, then go to the new profile
import { useNavigate } from 'react-router-dom';
import type { EmployeeFormData } from '../types.ts';
import { createEmployee } from '../api/employeesApi.ts';
import EmployeeForm from '../components/EmployeeForm.tsx';

const AddEmployee = () => {
    const navigate = useNavigate();

    // Called by the form's handleSubmit. If the server refuses (400), createEmployee
    // throws, we never reach navigate, and the form shows the message.
    const handleSave = async (data: EmployeeFormData) => {
        const created = await createEmployee(data);   // 201 + the employee with its id
        navigate(`/employee/${created.id}`);          // the id from MySQL - not Date.now()
    };

    return <EmployeeForm title="Add New Employee" submitLabel="Create Employee" onSave={handleSave} />;
};

export default AddEmployee;
