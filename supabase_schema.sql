-- Supabase schema for NRI AIML Student Portal
-- Run this in Supabase SQL Editor or using the Supabase CLI to create the required tables.

CREATE TABLE IF NOT EXISTS student_records (
  roll_number text PRIMARY KEY,
  password text NOT NULL,
  name text,
  father_name text,
  mother_name text,
  branch text,
  section text,
  year text,
  semester text,
  dob date,
  gender text,
  blood_group text,
  mobile text UNIQUE,
  email text,
  address text,
  aadhar text,
  admission_num text,
  category text,
  scholarship text,
  bus_route text,
  hostel_status text,
  photo text,
  attendance numeric(5,2),
  cgpa numeric(5,2),
  credits integer,
  fee_due numeric(10,2),
  fee_paid numeric(10,2),
  next_fee_due_date date,
  regulation text,
  ptm_date date,
  ptm_time text,
  ptm_location text,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_student_records_mobile ON student_records (mobile);

CREATE TABLE IF NOT EXISTS parent_accounts (
  mobile text PRIMARY KEY,
  password text NOT NULL,
  roll_number text REFERENCES student_records(roll_number),
  ptm_date date,
  ptm_time text,
  ptm_location text,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_parent_accounts_roll_number ON parent_accounts (roll_number);

CREATE TABLE IF NOT EXISTS staff_accounts (
  staff_id text PRIMARY KEY,
  username text NOT NULL UNIQUE,
  password text NOT NULL,
  photo text,
  dept text,
  designation text,
  qualification text,
  experience text,
  email text,
  mobile text,
  salary text,
  joining_date date,
  office_room text,
  subjects text[],
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS subject_attendance (
  roll_number text NOT NULL REFERENCES student_records(roll_number),
  subject_code text NOT NULL,
  subject_name text,
  conducted integer,
  attended integer,
  percent numeric(5,2),
  PRIMARY KEY (roll_number, subject_code)
);

CREATE TABLE IF NOT EXISTS internal_marks (
  roll_number text NOT NULL REFERENCES student_records(roll_number),
  subject_code text NOT NULL,
  subject_name text,
  mid_1 integer,
  mid_2 integer,
  assignment integer,
  total integer,
  PRIMARY KEY (roll_number, subject_code)
);

CREATE TABLE IF NOT EXISTS semester_marks (
  roll_number text NOT NULL REFERENCES student_records(roll_number),
  semester text NOT NULL,
  subject_code text NOT NULL,
  subject_name text,
  internal_marks integer,
  external_marks integer,
  total_marks integer,
  grade text,
  credits numeric(5,2),
  PRIMARY KEY (roll_number, semester, subject_code)
);

CREATE TABLE IF NOT EXISTS lab_marks (
  roll_number text NOT NULL REFERENCES student_records(roll_number),
  lab_name text NOT NULL,
  internal integer,
  external integer,
  total integer,
  PRIMARY KEY (roll_number, lab_name)
);

CREATE TABLE IF NOT EXISTS timetable (
  id bigserial PRIMARY KEY,
  year text NOT NULL,
  semester text NOT NULL,
  day text NOT NULL,
  periods jsonb NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_timetable_year_sem_day ON timetable (year, semester, day);

CREATE TABLE IF NOT EXISTS class_notes (
  id bigint PRIMARY KEY,
  year text,
  semester text,
  subject text,
  title text,
  file text,
  date date
);

CREATE TABLE IF NOT EXISTS system_notifications (
  id bigint PRIMARY KEY,
  title text,
  content text,
  date date,
  sender text
);
