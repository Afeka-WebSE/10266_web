// employees-server/validation.js (from session 8 - the same rules as session 7)
export const DEPARTMENTS = ['R&D', 'Cyber', 'Product'];

const isNonEmptyString = (value) => typeof value === 'string' && value.trim() !== '';
const isEmail = (value) => typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

// Returns an array of messages ([] = valid)
export const validateEmployee = (body) => {
    if (!body || typeof body !== 'object') return ['Body must be a JSON object'];

    const errors = [];
    if (!isNonEmptyString(body.name) || body.name.trim().length < 2) {
        errors.push('name must have at least 2 characters');
    }
    if (!isNonEmptyString(body.role)) errors.push('role is required');
    if (!DEPARTMENTS.includes(body.department)) {
        errors.push(`department must be one of: ${DEPARTMENTS.join(', ')}`);
    }
    if (!isEmail(body.email)) errors.push('email must be a valid email address');
    return errors;
};

// Keep only the allowed fields and clean them
export const toEmployeeData = ({ name, role, department, email }) => ({
    name: name.trim(),
    role: role.trim(),
    department,
    email: email.trim().toLowerCase(),
});
