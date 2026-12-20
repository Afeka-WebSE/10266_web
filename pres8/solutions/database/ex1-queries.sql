-- database/ex1-queries.sql
-- Exercise 1 - SQL queries on the movies table (SOLUTION)

USE web_course;

-- 1. All the movies
SELECT * FROM movies;

-- 2. Only the title and the rating, the highest rating first
SELECT title, rating FROM movies ORDER BY rating DESC;

-- 3. All the Sci-Fi movies
SELECT * FROM movies WHERE genre = 'Sci-Fi';

-- 4. Movies with a rating of 8.8 and above
SELECT * FROM movies WHERE rating >= 8.8;

-- 5. The 3 movies with the highest rating
SELECT * FROM movies ORDER BY rating DESC LIMIT 3;

-- 6. Add a new movie (the id is created by AUTO_INCREMENT)
INSERT INTO movies (title, genre, rating) VALUES ('Spirited Away', 'Animation', 8.6);

-- 7. Change the rating of 'Cars 2' (id 7) - always update by the primary key
UPDATE movies SET rating = 6.5 WHERE id = 7;

-- 8. Delete the movie from query 6 (find its id first)
SELECT id FROM movies WHERE title = 'Spirited Away';
DELETE FROM movies WHERE id = 8;

-- 9. Challenge: how many movies in each genre
SELECT genre, COUNT(*) AS movie_count
FROM movies
GROUP BY genre
ORDER BY movie_count DESC;

-- Discussion: what happens if you run UPDATE or DELETE without WHERE?
-- (Every row in the table is changed / deleted. Always write the WHERE first.)
