// src/pages/AddEmployee.tsx (STARTER) - Ex 3-1: POST, then go to the new profile
import { useNavigate } from 'react-router-dom';
import type { EmployeeFormData } from '../types.ts';
import EmployeeForm from '../components/EmployeeForm.tsx';

const AddEmployee = () => {
    const navigate = useNavigate();

    // TODO (Ex 3-1): send to the server:
    //   const created = await createEmployee(data);    // 201 + the employee with its id
    //   navigate(`/employee/${created.id}`);           // the id from MySQL - not Date.now()
    // If the server refuses (400), createEmployee throws -> we never reach navigate,
    // and the form shows the message (Ex 3-3).
    const handleSave = async (data: EmployeeFormData) => {
        console.log('TODO (Ex 3-1) - send to the server:', data);
        navigate('/directory');
    };

    return <EmployeeForm title="Add New Employee" submitLabel="Create Employee" onSave={handleSave} />;
};

export default AddEmployee;
