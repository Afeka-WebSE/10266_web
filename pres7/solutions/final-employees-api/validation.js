// final-employees-api/validation.js (SOLUTION)
import { DEPARTMENTS } from './data/employees.js';

const isNonEmptyString = (value) => typeof value === 'string' && value.trim() !== '';
const isEmail = (value) => typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

// Full validation - POST and PUT. Returns an array of messages ([] = valid).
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
