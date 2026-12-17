// ex2-movies-crud/validation.js
// The validation rules in ONE place (DRY) - used by POST, PUT and PATCH

const isNonEmptyString = (value) => typeof value === 'string' && value.trim() !== '';
const isValidRating = (value) => typeof value === 'number' && value >= 0 && value <= 10;

// Full validation - for POST and PUT (all the fields are required)
export const validateMovie = (body) => {
    if (!body || typeof body !== 'object') return ['Body must be a JSON object'];

    const errors = [];
    if (!isNonEmptyString(body.title)) errors.push('title is required');
    if (!isNonEmptyString(body.genre)) errors.push('genre is required');
    if (!isValidRating(body.rating)) errors.push('rating must be a number between 0 and 10');
    return errors; // an empty array = valid
};

// Partial validation - for PATCH (check only the fields that were sent)
export const validateMoviePatch = (body) => {
    if (!body || typeof body !== 'object') return ['Body must be a JSON object'];

    const errors = [];
    if ('title' in body && !isNonEmptyString(body.title)) errors.push('title must be a non-empty string');
    if ('genre' in body && !isNonEmptyString(body.genre)) errors.push('genre must be a non-empty string');
    if ('rating' in body && !isValidRating(body.rating)) errors.push('rating must be a number between 0 and 10');
    if (Object.keys(body).length === 0) errors.push('Send at least one field to update');
    return errors;
};
