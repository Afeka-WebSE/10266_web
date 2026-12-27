// src/components/EmployeeForm.tsx (SOLUTION) - ONE form for Add and Edit (session 5)
// Ex 3: onSave is now async - it sends to the server. The form shows the
// "saving" state and the server's error; the page decides where to go next.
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

    // Ex 3-2 / 3-3: the state of a WRITE request
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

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
        setIsSubmitting(true);
        setSubmitError(null);
        try {
            await onSave(formData);              // the page: create / update + navigate
        } catch (err) {
            // e.g. 400 "email is already in use" - the fields stay
            setSubmitError(err instanceof Error ? err.message : 'Save failed');
        } finally {
            setIsSubmitting(false);              // even after a failure
        }
    };

    return (
        <>
            <h2>{title}</h2>
            {submitError && (
                <div className="error-box">
                    <p>{submitError}</p>
                </div>
            )}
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
                    {/* disabled while invalid AND while the request is on its way:
                        no double click = no duplicate employee */}
                    <button type="submit" className="btn btn-primary" disabled={!isFormValid || isSubmitting}>
                        {isSubmitting ? 'Saving...' : submitLabel}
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
