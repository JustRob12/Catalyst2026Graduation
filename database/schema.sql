-- ==========================================
-- THE CATALYST GRADUATION PORTAL SCHEMA
-- Relational Model for Solicitation and Programs
-- Target DB: PostgreSQL / Standard Relational ANSI SQL
-- ==========================================

-- Drop tables if they exist to support clean builds
DROP TABLE IF EXISTS solicitation_registrations CASCADE;
DROP TABLE IF EXISTS campus_programs CASCADE;
DROP TABLE IF EXISTS programs CASCADE;
DROP TABLE IF EXISTS faculties CASCADE;
DROP TABLE IF EXISTS campuses CASCADE;

-- 1. CAMPUSES TABLE
-- Represents both the main campus and various extension campuses
CREATE TABLE campuses (
    id INT PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    is_extension BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. FACULTIES TABLE
-- Represents college faculties / departments
CREATE TABLE faculties (
    id INT PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    code VARCHAR(50) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. PROGRAMS TABLE
-- Represents the complete catalog of degree programs
CREATE TABLE programs (
    id INT PRIMARY KEY,
    code VARCHAR(50) NOT NULL,
    name VARCHAR(255) NOT NULL,
    faculty_id INT REFERENCES faculties(id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. CAMPUS_PROGRAMS MAPPING TABLE
-- Many-to-many relationship detailing which programs are offered at which campus
CREATE TABLE campus_programs (
    campus_id INT REFERENCES campuses(id) ON DELETE CASCADE,
    program_id INT REFERENCES programs(id) ON DELETE CASCADE,
    PRIMARY KEY (campus_id, program_id)
);

-- 5. SOLICITATION REGISTRATIONS TABLE
-- Represents registered solicitation booklets returned by students
CREATE TABLE solicitation_registrations (
    id SERIAL PRIMARY KEY,
    student_name VARCHAR(255) NOT NULL,
    student_id VARCHAR(50) NOT NULL,
    campus_id INT NOT NULL REFERENCES campuses(id) ON DELETE RESTRICT,
    program_id INT NOT NULL REFERENCES programs(id) ON DELETE RESTRICT,
    start_serial VARCHAR(50) NOT NULL,
    end_serial VARCHAR(50) NOT NULL,
    date_returned DATE NOT NULL,
    amount NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- DB constraints to ensure data integrity
    CONSTRAINT chk_student_id CHECK (student_id ~ '^\d{4}-\d{4}$'),
    CONSTRAINT chk_serial_range CHECK (LENGTH(start_serial) > 0 AND LENGTH(end_serial) > 0)
);

-- ==========================================
-- CREATE SEARCH INDEXES FOR PERFORMANCE
-- ==========================================

-- Index for searching students by ID or Name
CREATE INDEX idx_soli_student_id ON solicitation_registrations(student_id);
CREATE INDEX idx_soli_student_name ON solicitation_registrations(LOWER(student_name));

-- Indexes for grouping and analytics counts
CREATE INDEX idx_soli_program ON solicitation_registrations(program_id);
CREATE INDEX idx_soli_campus ON solicitation_registrations(campus_id);


-- ==========================================
-- SEED DATA PRE-POPULATION
-- ==========================================

-- 1. Seed Campuses
INSERT INTO campuses (id, name, is_extension) VALUES
(1, 'Main Campus', FALSE),
(2, 'Banaybanay Campus', TRUE),
(3, 'Baganga Campus', TRUE),
(4, 'Cateel Campus', TRUE),
(5, 'San Isidro Campus', TRUE),
(6, 'Tarragona Campus', TRUE);

-- 2. Seed Faculties
INSERT INTO faculties (id, name, code) VALUES
(1, 'Faculty of Computing, Engineering, and Technology', 'FaCET'),
(2, 'Faculty of Agriculture and Life Sciences', 'FALS'),
(3, 'Faculty of Teacher Education', 'FTEd'),
(4, 'Faculty of Business Management & Governance', 'FBM'),
(5, 'Faculty of Nursing and Allied Health Sciences', 'FNAHS'),
(6, 'Faculty of Criminal Justice Education', 'FCJE'),
(7, 'Faculty of Humanities, Social Sciences, and Communication', 'FHSSC'),
(8, 'Graduate School', 'GS');

-- 3. Seed Programs Catalog
INSERT INTO programs (id, code, name, faculty_id) VALUES
-- --- Faculty of Computing, Engineering, and Technology (FaCET) ---
(101, 'BSCE', 'Bachelor of Science in Civil Engineering', 1),
(102, 'BSEE', 'Bachelor of Science in Electrical Engineering', 1),
(103, 'BSIT', 'Bachelor of Science in Information Technology', 1),
(104, 'BSCS', 'Bachelor of Science in Computer Science', 1),
(105, 'BSIS', 'Bachelor of Science in Information Systems', 1),
(106, 'BSIndTech', 'Bachelor of Science in Industrial Technology', 1),

-- --- Faculty of Agriculture and Life Sciences (FALS) ---
(201, 'BSA', 'Bachelor of Science in Agriculture', 2),
(202, 'BSES', 'Bachelor of Science in Environmental Science', 2),
(203, 'BSF', 'Bachelor of Science in Forestry', 2),
(204, 'BSFish', 'Bachelor of Science in Fisheries', 2),
(205, 'BSMB', 'Bachelor of Science in Marine Biology', 2),
(206, 'BSAgro', 'Bachelor of Science in Agroforestry', 2),
(207, 'BSBio', 'Bachelor of Science in Biology', 2),
(208, 'BSMath', 'Bachelor of Science in Mathematics', 2),

-- --- Faculty of Teacher Education (FTEd) ---
(301, 'BEEd', 'Bachelor of Elementary Education', 3),
(302, 'BCAEd', 'Bachelor of Culture and Arts Education', 3),
(303, 'BPEd', 'Bachelor of Physical Education', 3),
(304, 'BSNEd', 'Bachelor of Special Needs Education', 3),
(305, 'BTVTEd', 'Bachelor of Technical-Vocational Teacher Education', 3),
(306, 'BSEd', 'Bachelor of Secondary Education', 3),
(307, 'BTLEd', 'Bachelor of Technology and Livelihood Education', 3), -- banaybanay support

-- --- Faculty of Business Management & Governance (FBM) ---
(401, 'BSBA', 'Bachelor of Science in Business Administration', 4),
(402, 'BPA', 'Bachelor of Public Administration', 4),
(403, 'BSEntrep', 'Bachelor of Science in Entrepreneurship', 4),
(404, 'BSHM', 'Bachelor of Science in Hospitality Management', 4),
(405, 'BSTM', 'Bachelor of Science in Tourism Management', 4),
(406, 'BSAM', 'Bachelor of Science in Agribusiness Management', 4), -- extension campuses support

-- --- Faculty of Nursing and Allied Health Sciences (FNAHS) ---
(501, 'BSN', 'Bachelor of Science in Nursing', 5),

-- --- Faculty of Criminal Justice Education (FCJE) ---
(601, 'BSCrim', 'Bachelor of Science in Criminology', 6),

-- --- Faculty of Humanities, Social Sciences, and Communication ---
(701, 'BAComm', 'Bachelor of Arts in Communication', 7),
(702, 'BASocSci', 'Bachelor of Arts in Sociology', 7),

-- --- Graduate School (GS) ---
(801, 'PhD-Bio', 'Doctor of Philosophy (Ph.D.) in Biology', 8),
(802, 'PhD-ES', 'Doctor of Philosophy (Ph.D.) in Environmental Science', 8),
(803, 'PhD-Ed', 'Doctor of Philosophy (Ph.D.) in Education', 8),
(804, 'MBA', 'Master of Business Administration', 8),
(805, 'MS-ES', 'Master of Science (MS) in Environmental Science', 8),
(806, 'MA-Ed', 'Master of Arts (MA) in Education / Teaching', 8),

-- --- Tarragona campus specific certifications ---
(901, 'TVET', 'Regional technical-vocational certificate program', NULL),
(902, 'FUC', 'Foundational undergraduate courses', NULL);


-- ==========================================
-- MAP PROGRAMS TO CORRESPONDING CAMPUSES
-- ==========================================

-- --- 1. Main Campus offers all central undergraduate & graduate programs ---
INSERT INTO campus_programs (campus_id, program_id)
SELECT 1, id FROM programs WHERE id <= 806;

-- --- 2. Banaybanay Campus Programs ---
INSERT INTO campus_programs (campus_id, program_id) VALUES
(2, 103), -- BSIT
(2, 201), -- BSA
(2, 401), -- BSBA
(2, 307); -- BTLEd

-- --- 3. Baganga Campus Programs ---
INSERT INTO campus_programs (campus_id, program_id) VALUES
(3, 103), -- BSIT
(3, 201), -- BSA
(3, 202), -- BSES
(3, 406), -- BSAM
(3, 208), -- BSMath
(3, 601), -- BSCrim
(3, 404); -- BSHM

-- --- 4. Cateel Campus Programs ---
INSERT INTO campus_programs (campus_id, program_id) VALUES
(4, 301), -- BEEd
(4, 401), -- BSBA
(4, 601), -- BSCrim
(4, 406); -- BSAM

-- --- 5. San Isidro Campus Programs ---
INSERT INTO campus_programs (campus_id, program_id) VALUES
(5, 301), -- BEEd
(5, 201), -- BSA
(5, 401), -- BSBA
(5, 601); -- BSCrim

-- --- 6. Tarragona Campus Programs ---
INSERT INTO campus_programs (campus_id, program_id) VALUES
(6, 901), -- Regional TVET
(6, 902); -- Foundational undergraduate courses
