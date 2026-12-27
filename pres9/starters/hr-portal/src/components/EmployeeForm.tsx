// src/components/EmployeeForm.tsx (STARTER) - ONE form for Add and Edit (session 5)
// New in session 9: onSave is async - it sends to the server and THROWS when the
// server refuses. The form shows the "saving" state and the server's error;
// the page (AddEmployee / EditEmployee) decides where to go next.
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DEPARTMENTS, type EmployeeFormData } from '../types.ts';

interface EmployeeFormProps {
    title: string;
    submitLabel: string;
    initialData?: EmployeeFormData;                      // Edit mode: existing data
    onSave: (data: EmployeeFormData) => Promise<void>;   // throws when the server refuses
}

const EMPTY_EMPLOYEE: EmployeeFormData = {
    name: '',
    role: '',
    department: 'R&D',
    email: '',
};

const EmployeeForm = ({ title, submitLabel, initialData, onSave }: EmployeeFormProps) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState<EmployeeFormData>(initialData ?? EMPTY_EMPLOYEE);

    // TODO (Ex 3-2 / 3-3): two States for a WRITE request:
    //   isSubmitting (boolean) and submitError (string | null)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // Derived validation (session 5) - for the user. The server validates again.
    const isFormValid =
        formData.name.trim().length >= 2 &&
        formData.role.trim().length > 0 &&
        formData.email.includes('@');

    // A WRITE request lives in the event handler - never in useEffect
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // TODO (Ex 3-2 / 3-3): wrap the call in try / catch / finally:
        //   before   -> setIsSubmitting(true), setSubmitError(null)
        //   catch    -> setSubmitError(the message) - the form keeps what the user typed
        //   finally  -> setIsSubmitting(false) - the button works again, even after a failure
        await onSave(formData);
    };

    return (
        <>
            <h2>{title}</h2>
            {/* TODO (Ex 3-3): show submitError here, in <div className="error-box"> */}
            <form onSubmit={handleSubmit} className="employee-form">
                <input name="name" placeholder="Full name"
                       value={formData.name} onChange={handleChange} />
                <input name="email" type="email" placeholder="Email address"
                       value={formData.email} onChange={handleChange} />
                <input name="role" placeholder="Job title"
                       value={formData.role} onChange={handleChange} />
                <select name="department" value={formData.department} onChange={handleChange}>
                    {DEPARTMENTS.map((dep) => (
                        <option key={dep} value={dep}>{dep}</option>
                    ))}
                </select>

                <div className="card-actions">
                    {/* TODO (Ex 3-2): disabled also while submitting, and the text "Saving..." */}
                    <button type="submit" className="btn btn-primary" disabled={!isFormValid}>
                        {submitLabel}
                    </button>
                    <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>
                        Cancel
                    </button>
                </div>
            </form>
        </>
    );
};

export default EmployeeForm;
