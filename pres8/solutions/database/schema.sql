-- database/schema.sql
-- Course 10266 - Session 8: creates the database, the tables and the seed data.
-- Run it in MySQL Workbench (File -> Open SQL Script -> Execute)
-- or from a terminal:  mysql -u root -p < database/schema.sql
-- Running it again resets all the data.

DROP DATABASE IF EXISTS web_course;
CREATE DATABASE web_course CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE web_course;

-- ---------- movies (Exercise 1 + Exercise 2) ----------
CREATE TABLE movies (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    title      VARCHAR(100) NOT NULL,
    genre      VARCHAR(50)  NOT NULL,
    rating     DECIMAL(3,1) NOT NULL,
    created_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO movies (title, genre, rating) VALUES
    ('Inception',     'Sci-Fi',    8.8),
    ('The Matrix',    'Sci-Fi',    8.7),
    ('Interstellar',  'Sci-Fi',    8.7),
    ('The Godfather', 'Crime',     9.2),
    ('Pulp Fiction',  'Crime',     8.9),
    ('Toy Story',     'Animation', 8.3),
    ('Cars 2',        'Animation', 6.2);

-- ---------- employees (Final exercise) ----------
CREATE TABLE employees (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(100) NOT NULL,
    role       VARCHAR(100) NOT NULL,
    department VARCHAR(20)  NOT NULL,
    email      VARCHAR(150) NOT NULL UNIQUE,
    CONSTRAINT chk_department CHECK (department IN ('R&D', 'Cyber', 'Product'))
);

-- Start the ids at 101, like the data of session 7
ALTER TABLE employees AUTO_INCREMENT = 101;

INSERT INTO employees (name, role, department, email) VALUES
    ('Sarah Connor', 'Security Architect',   'Cyber',   'sarah@afeka.ac.il'),
    ('Neo Anderson', 'Full Stack Developer', 'R&D',     'neo@afeka.ac.il'),
    ('Ellen Ripley', 'Product Manager',      'Product', 'ellen@afeka.ac.il'),
    ('Ada Lovelace', 'Backend Developer',    'R&D',     'ada@afeka.ac.il');

-- ---------- reviews (Home challenge - a one-to-many relation) ----------
CREATE TABLE reviews (
    id       INT AUTO_INCREMENT PRIMARY KEY,
    movie_id INT NOT NULL,
    author   VARCHAR(100) NOT NULL,
    stars    TINYINT NOT NULL,
    text     VARCHAR(500),
    CONSTRAINT fk_reviews_movie FOREIGN KEY (movie_id)
        REFERENCES movies (id) ON DELETE CASCADE,
    CONSTRAINT chk_stars CHECK (stars BETWEEN 1 AND 5)
);

INSERT INTO reviews (movie_id, author, stars, text) VALUES
    (1, 'Dana',  5, 'A masterpiece'),
    (1, 'Yossi', 4, 'Confusing but great'),
    (4, 'Noa',   5, 'The best movie ever'),
    (7, 'Avi',   2, 'Not like the first one');

SELECT 'web_course is ready' AS status;
