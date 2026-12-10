// ex2-movies-crud/validation.js
// The validation rules in ONE place (DRY) - used by POST, PUT and PATCH

// TODO 5: Implement validateMovie(body) - return an ARRAY of error messages.
//   - If body is missing or not an object -> ['Body must be a JSON object']
//   - title: a non-empty string           -> otherwise 'title is required'
//   - genre: a non-empty string           -> otherwise 'genre is required'
//   - rating: a number between 0 and 10   -> otherwise 'rating must be a number between 0 and 10'
//   An empty array means the body is valid.
export const validateMovie = (body) => {
    return [];
};

// TODO 6 (bonus): validateMoviePatch(body) - the same rules, but check ONLY the
// fields that were sent ('rating' in body ...). Use it in the PATCH route.
export const validateMoviePatch = (body) => {
    return [];
};
