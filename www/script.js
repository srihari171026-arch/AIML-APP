/* ==========================================================================
   NRI INSTITUTE OF TECHNOLOGY - AIML STUDENT PORTAL
   Core JavaScript Engine (Dual-Mode: Supabase DB + LocalStorage Fallback)
   ========================================================================== */

// ==========================================================================
// 1. SUPABASE CONFIGURATION (Pasted credentials)
// ==========================================================================
const supabaseUrl = 'https://wlpeplfiwbvwqireknyo.supabase.co';
const supabaseKey = 'sb_publishable_h_yFEsut2Jpx_aucxpdPlQ_q3GjVWZM';

let supabaseClient = null;
let useSupabase = false;

// Auto-detect and dynamically initialize Supabase client if needed
function checkSupabaseInit() {
    if (!useSupabase && 
        typeof supabaseUrl !== 'undefined' && 
        supabaseUrl && 
        !supabaseUrl.includes("YOUR_SUPABASE_PROJECT_URL") && 
        supabaseKey && 
        typeof window.supabase !== 'undefined'
    ) {
        try {
            supabaseClient = window.supabase.createClient(supabaseUrl, supabaseKey);
            useSupabase = true;
            console.log("⚡ Supabase Client initialized successfully.");
        } catch (e) {
            console.warn("⚠️ Failed to initialize Supabase.", e);
            useSupabase = false;
        }
    }
    return useSupabase;
}

// Initial check on load
checkSupabaseInit();

// ==========================================================================
// 2. Mock Local Database Seeding (Fallback)
// ==========================================================================
const DEFAULT_DB = {
    student: {
        rollNumber: "21IT05A1",
        password: "password123",
        name: "Rahul Sharma",
        fatherName: "Manoj Sharma",
        motherName: "Sushma Sharma",
        branch: "Artificial Intelligence & Machine Learning",
        section: "AIML-A",
        year: "3rd Year",
        semester: "Semester II",
        dob: "2004-05-14",
        gender: "Male",
        bloodGroup: "O+",
        mobile: "+91 98765 43210",
        email: "rahul.21it05a1@nriit.edu.in",
        address: "Flat 402, Sai Balaji Residency, Vijayawada, Andhra Pradesh - 520008",
        aadhar: "4321 8765 0987",
        admissionNum: "NRI-2021-9874",
        category: "Convener (A-Category)",
        scholarship: "Eligible - JVD Applied",
        busRoute: "Route 12 (Benz Circle to Campus)",
        hostellerDayScholar: "Day Scholar",
        photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200",
        attendance: 84.5,
        cgpa: 8.42,
        credits: 120,
        feeStatus: "Fully Paid",
        feeDue: 0,
        feePaid: 45000,
        nextFeeDueDate: "2026-11-30",
        subjectAttendance: [
            { code: "CS3101", name: "Deep Learning", conducted: 45, attended: 40, percent: 88.8 },
            { code: "CS3102", name: "Natural Language Processing", conducted: 40, attended: 35, percent: 87.5 },
            { code: "CS3103", name: "Reinforcement Learning", conducted: 38, attended: 30, percent: 78.9 },
            { code: "CS3104", name: "AI Ethics & Policy", conducted: 30, attended: 26, percent: 86.6 },
            { code: "CS3105", name: "Cloud Computing Labs", conducted: 24, attended: 18, percent: 75.0 }
        ],
        internalMarks: [
            { code: "CS3101", name: "Deep Learning", mid1: 22, mid2: 24, assignment: 5, total: 29 },
            { code: "CS3102", name: "Natural Language Processing", mid1: 20, mid2: 21, assignment: 5, total: 26 },
            { code: "CS3103", name: "Reinforcement Learning", mid1: 18, mid2: 19, assignment: 4, total: 23 },
            { code: "CS3104", name: "AI Ethics & Policy", mid1: 23, mid2: 25, assignment: 5, total: 30 }
        ],
        semesterResults: [
            { sem: "Sem 1", sgpa: 8.12, result: "PASS" },
            { sem: "Sem 2", sgpa: 8.35, result: "PASS" },
            { sem: "Sem 3", sgpa: 8.50, result: "PASS" },
            { sem: "Sem 4", sgpa: 8.62, result: "PASS" },
            { sem: "Sem 5", sgpa: 8.52, result: "PASS" }
        ],
        labMarks: [
            { name: "Deep Learning Lab", internal: 24, external: 48, total: 72 },
            { name: "Natural Language Processing Lab", internal: 23, external: 49, total: 72 },
            { name: "Cloud Computing Lab", internal: 22, external: 45, total: 67 }
        ]
    },
    parent: {
        mobile: "9876543210",
        password: "password123",
        rollNumber: "21IT05A1",
        ptmSchedule: {
            date: "2026-08-20",
            location: "AIML Department Seminar Hall",
            time: "10:00 AM - 01:00 PM"
        }
    },
    staff: {
        username: "Dr. Amit Varma",
        password: "password123",
        photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
        staffId: "NRI-AIML-05",
        dept: "Artificial Intelligence & Machine Learning",
        designation: "Associate Professor & Head of Labs",
        qualification: "Ph.D in AI & Neural Networks (IIT Madras)",
        experience: "12 Years",
        email: "amit.varma@nriit.edu.in",
        mobile: "+91 94401 23456",
        salary: "₹1,25,000 / Month",
        joiningDate: "2018-06-15",
        officeRoom: "Block A - Room 304",
        subjects: ["Deep Learning (CS3101)", "Reinforcement Learning (CS3103)", "AI & Robotics Lab"]
    },
    timetable: {
        monday: ["DL", "NLP", "ED & VC", "ED & VC", "EDA", "CN", "DL LAB", "DL LAB"],
        tuesday: ["DL LAB", "DL LAB", "CN", "DL", "NLP", "LIB", "NPTEL", "EDA"],
        wednesday: ["CN", "NLP", "ED & VC", "ED & VC", "DL", "EDA", "NPTEL", "SPORTS"],
        thursday: ["CN", "EDA", "NLP LAB", "NLP LAB", "NLP", "FLUTTER LAB", "FLUTTER LAB", "FLUTTER LAB"],
        friday: ["NPTEL", "CN", "NLP", "EDA", "NLP LAB", "NLP LAB", "DL", "NPTEL"],
        saturday: ["NPTEL", "DL", "CRT", "CRT", "ED & VC", "CN", "FSD-2 LAB", "FSD-2 LAB"]
    },
    notes: [
        { id: 1, subject: "Deep Learning", title: "Unit 1: Feedforward Neural Networks & Backpropagation", file: "DL_Unit_1_Lecture.pdf", date: "2026-07-28" },
        { id: 2, subject: "Natural Language Processing", title: "Unit 2: Word Embeddings & Word2Vec Models", file: "NLP_Word_Embeddings.pdf", date: "2026-07-30" },
        { id: 3, subject: "Reinforcement Learning", title: "Unit 3: Q-Learning & Policy Gradients", file: "RL_Policy_Gradients.pdf", date: "2026-08-02" }
    ],
    syllabus: [
        { code: "CS3101", subject: "Deep Learning Syllabus", file: "Syllabus_DL_R20.pdf" },
        { code: "CS3102", subject: "Natural Language Processing Syllabus", file: "Syllabus_NLP_R20.pdf" },
        { code: "CS3103", subject: "Reinforcement Learning Syllabus", file: "Syllabus_RL_R20.pdf" },
        { code: "CS3104", subject: "AI Ethics & Policy Syllabus", file: "Syllabus_AIEthics_R20.pdf" }
    ],
    calendar: [
        { date: "2026-08-04", event: "Commencement of Classwork for Sem VI", type: "academic" },
        { date: "2026-08-20", event: "Parent-Teacher Meeting (PTM)", type: "meeting" },
        { date: "2026-09-10", event: "Mid-Term Examinations - I", type: "exam" },
        { date: "2026-10-15", event: "National AI Symposium 'AURA-26'", type: "event" },
        { date: "2026-11-20", event: "Mid-Term Examinations - II", type: "exam" },
        { date: "2026-12-05", event: "Semester End Practical Exams", type: "exam" }
    ],
    notifications: [
        { id: 1, title: "Commencement of Sem-VI Classwork", content: "All VI Sem students are instructed to attend classes regularly from 4th August. Attendance criteria of 75% is strictly enforced.", date: "2026-08-04", sender: "HOD Office" },
        { id: 2, title: "Parent-Teacher Meet (PTM)", content: "PTM is scheduled on August 20th. Discussion topics include 5th Sem results, project submissions, and placement training.", date: "2026-08-03", sender: "Dean Academics" },
        { id: 3, title: "Fee Due Reminder", content: "Please clear any outstanding college fee dues before August 15th to avoid penalties or withholding of internal marks.", date: "2026-08-01", sender: "Finance Section" }
    ]
};

// Initialize LocalStorage DB if needed
if (!localStorage.getItem("NRI_PORTAL_DB")) {
    localStorage.setItem("NRI_PORTAL_DB", JSON.stringify(DEFAULT_DB));
}

function getLocalDB() {
    return JSON.parse(localStorage.getItem("NRI_PORTAL_DB"));
}

function saveLocalDB(data) {
    localStorage.setItem("NRI_PORTAL_DB", JSON.stringify(data));
}

function getLocalStudentData(rollNumber) {
    const db = getLocalDB();
    if (!db.students) {
        db.students = {};
    }
    const upperRoll = rollNumber.toUpperCase();
    if (!db.students[upperRoll]) {
        db.students[upperRoll] = {
            ...db.student,
            rollNumber: upperRoll,
            subjectAttendance: JSON.parse(JSON.stringify(db.student.subjectAttendance || [])),
            internalMarks: JSON.parse(JSON.stringify(db.student.internalMarks || [])),
            semesterResults: JSON.parse(JSON.stringify(db.student.semesterResults || [])),
            labMarks: JSON.parse(JSON.stringify(db.student.labMarks || [])),
            semesterMarks: JSON.parse(JSON.stringify(db.student.semesterMarks || getSeedSemesterMarks()))
        };
        // Mock some specific names for default list
        if (upperRoll === "21IT05A2") {
            db.students[upperRoll].name = "Kiran Kumar";
        } else if (upperRoll === "21IT05A3") {
            db.students[upperRoll].name = "Divya Teja";
        } else if (upperRoll === "21IT05A4") {
            db.students[upperRoll].name = "Suresh Babu";
        } else if (upperRoll !== "21IT05A1") {
            db.students[upperRoll].name = "Mock Student " + upperRoll.slice(-3);
        }
        saveLocalDB(db);
    }
    return db.students[upperRoll];
}

function saveLocalStudentData(rollNumber, studentData) {
    const db = getLocalDB();
    if (!db.students) {
        db.students = {};
    }
    const upperRoll = rollNumber.toUpperCase();
    const current = getLocalStudentData(upperRoll);
    db.students[upperRoll] = {
        ...current,
        ...studentData
    };
    saveLocalDB(db);
}

// ==========================================================
// 3. Database Wrapper Interface (Handles both Supabase and LocalStorage)
// ==========================================================================

// Global Login Handler
async function db_login(role, usernameOrRollOrMobile, password) {
    checkSupabaseInit();
    if (useSupabase) {
        try {
            if (role === "student") {
                const { data, error } = await supabaseClient
                    .from('student_records')
                    .select('*')
                    .eq('roll_number', usernameOrRollOrMobile.toUpperCase())
                    .single();

                if (error) {
                    console.error("Supabase Student Query Error: ", error.message, error.details);
                }

                if (!error && data && data.password === password) {
                    localStorage.setItem("CURRENT_USER", JSON.stringify({ role: "student", id: data.roll_number }));
                    return true;
                }
            } else if (role === "parent") {
                const cleanInput = usernameOrRollOrMobile.replace(/[^0-9]/g, "");
                // Authenticate parent directly from the parent mobile entered in student_records
                const { data, error } = await supabaseClient
                    .from('student_records')
                    .select('*')
                    .eq('mobile', cleanInput)
                    .single();

                if (error) {
                    console.error("Supabase Parent/Student Mobile Query Error: ", error.message, error.details);
                }

                if (!error && data && data.password === password) {
                    localStorage.setItem("CURRENT_USER", JSON.stringify({ role: "parent", id: cleanInput }));
                    return true;
                }
            } else if (role === "staff") {
                const { data, error } = await supabaseClient
                    .from('staff_accounts')
                    .select('*')
                    .ilike('username', usernameOrRollOrMobile)
                    .single();

                if (error) {
                    console.error("Supabase Staff Query Error: ", error.message, error.details);
                }

                if (!error && data && data.password === password) {
                    localStorage.setItem("CURRENT_USER", JSON.stringify({ role: "staff", id: data.staff_id }));
                    return true;
                }
            }
        } catch (e) {
            console.error("Supabase Authentication Exception: ", e);
        }
        return false;
    } else {
        // Local fallback
        const db = getLocalDB();
        if (role === "student") {
            const studentObj = getLocalStudentData(usernameOrRollOrMobile);
            if (studentObj && studentObj.password === password) {
                localStorage.setItem("CURRENT_USER", JSON.stringify({ role: "student", id: studentObj.rollNumber }));
                return true;
            }
        } else if (role === "parent") {
            const cleanInput = usernameOrRollOrMobile.replace(/[^0-9]/g, "");
            // Look up parent mobile number in the local student records
            let matchingStud = null;
            if (db.students) {
                matchingStud = Object.values(db.students).find(s => s.mobile && s.mobile.replace(/[^0-9]/g, "") === cleanInput);
            }
            if (!matchingStud && db.student && db.student.mobile) {
                const cleanDefault = db.student.mobile.replace(/[^0-9]/g, "");
                if (cleanDefault === cleanInput) {
                    matchingStud = db.student;
                }
            }
            if (matchingStud && matchingStud.password === password) {
                localStorage.setItem("CURRENT_USER", JSON.stringify({ role: "parent", id: cleanInput }));
                return true;
            }
            
            // Default parent fallback
            const cleanDB = db.parent.mobile.replace(/[^0-9]/g, "");
            if (cleanDB === cleanInput && db.parent.password === password) {
                localStorage.setItem("CURRENT_USER", JSON.stringify({ role: "parent", id: cleanInput }));
                return true;
            }
        } else if (role === "staff") {
            if (db.staff.username.toLowerCase() === usernameOrRollOrMobile.toLowerCase() && db.staff.password === password) {
                localStorage.setItem("CURRENT_USER", JSON.stringify({ role: "staff", id: db.staff.staffId }));
                return true;
            }
        }
        return false;
    }
}

// Global Password Update Handler
async function db_updatePassword(role, userId, newPassword) {
    if (useSupabase) {
        try {
            if (role === "student") {
                const { error } = await supabaseClient
                    .from('student_records')
                    .update({ password: newPassword })
                    .eq('roll_number', userId.toUpperCase());
                
                if (error) {
                    console.error("Supabase Password Update Error: ", error.message);
                    return false;
                }
                return true;
            } else if (role === "parent") {
                const { error } = await supabaseClient
                    .from('parent_accounts')
                    .update({ password: newPassword })
                    .eq('mobile', userId);
                
                if (error) {
                    console.error("Supabase Password Update Error: ", error.message);
                    return false;
                }
                return true;
            } else if (role === "staff") {
                const { error } = await supabaseClient
                    .from('staff_accounts')
                    .update({ password: newPassword })
                    .eq('staff_id', userId);
                
                if (error) {
                    console.error("Supabase Password Update Error: ", error.message);
                    return false;
                }
                return true;
            }
        } catch (e) {
            console.error("Supabase Password Update Exception: ", e);
        }
        return false;
    } else {
        // Local fallback
        const db = getLocalDB();
        if (role === "student") {
            const upperRoll = userId.toUpperCase();
            if (!db.students) db.students = {};
            if (db.student.rollNumber.toLowerCase() === userId.toLowerCase()) {
                db.student.password = newPassword;
            }
            if (db.students[upperRoll]) {
                db.students[upperRoll].password = newPassword;
            } else {
                db.students[upperRoll] = {
                    ...db.student,
                    rollNumber: upperRoll,
                    password: newPassword
                };
            }
            saveLocalDB(db);
            return true;
        } else if (role === "parent") {
            if (db.parent.mobile === userId) {
                db.parent.password = newPassword;
                saveLocalDB(db);
                return true;
            }
        } else if (role === "staff") {
            if (db.staff.staffId === userId) {
                db.staff.password = newPassword;
                saveLocalDB(db);
                return true;
            }
        }
        return false;
    }
}

// Student Fetching
async function db_getStudent(rollNumber) {
    checkSupabaseInit();
    if (useSupabase) {
        const { data, error } = await supabaseClient
            .from('student_records')
            .select('*')
            .eq('roll_number', rollNumber)
            .single();
        
        if (error) {
            console.error("Error fetching student details: ", error);
            return null;
        }

        // Map database fields to snake_case -> camelCase properties expected by frontend
        return {
            rollNumber: data.roll_number,
            name: data.name,
            fatherName: data.father_name,
            motherName: data.mother_name,
            branch: data.branch,
            section: data.section,
            year: data.year,
            semester: data.semester,
            dob: data.dob,
            gender: data.gender,
            bloodGroup: data.blood_group,
            mobile: data.mobile,
            email: data.email,
            address: data.address,
            aadhar: data.aadhar,
            admissionNum: data.admission_num,
            category: data.category,
            scholarship: data.scholarship,
            busRoute: data.bus_route,
            hostellerDayScholar: data.hostel_status,
            photo: data.photo,
            attendance: parseFloat(data.attendance),
            cgpa: parseFloat(data.cgpa),
            credits: data.credits,
            feeStatus: data.fee_due > 0 ? "Pending Dues" : "Fully Paid",
            feeDue: data.fee_due,
            feePaid: data.fee_paid,
            nextFeeDueDate: data.next_fee_due_date,
            regulation: localStorage.getItem(`regulation_${rollNumber}`) || data.regulation || 'R20',
            // Sub-tables fetched asynchronously
            subjectAttendance: await db_getStudentAttendance(rollNumber),
            internalMarks: await db_getStudentInternals(rollNumber),
            semesterResults: await db_getStudentSemesterResults(rollNumber),
            labMarks: await db_getStudentLabMarks(rollNumber)
        };
    } else {
        return getLocalStudentData(rollNumber);
    }
}

// Get list of all registered students
async function db_getAllStudents() {
    checkSupabaseInit();
    if (useSupabase) {
        try {
            const { data, error } = await supabaseClient
                .from('student_records')
                .select('roll_number, name, year, semester')
                .order('roll_number', { ascending: true });
            
            if (error) {
                console.error("Error fetching student list from Supabase: ", error);
                return [];
            }
            
            return data.map(item => ({
                rollNumber: item.roll_number,
                name: item.name,
                year: item.year,
                semester: item.semester
            }));
        } catch (e) {
            console.error("Supabase query exception: ", e);
            return [];
        }
    } else {
        // Fallback to local students list
        const db = getLocalDB();
        return [
            { rollNumber: db.student.rollNumber, name: db.student.name, year: "3rd Year", semester: "Semester II" },
            { rollNumber: "21IT05A2", name: "Kiran Kumar", year: "3rd Year", semester: "Semester II" },
            { rollNumber: "21IT05A3", name: "Divya Teja", year: "3rd Year", semester: "Semester II" },
            { rollNumber: "21IT05A4", name: "Suresh Babu", year: "3rd Year", semester: "Semester II" }
        ];
    }
}

async function db_saveStudent(rollNumber, studentData) {
    if (useSupabase) {
        let updateData = {
            name: studentData.name,
            father_name: studentData.fatherName,
            mother_name: studentData.motherName,
            scholarship: studentData.scholarship,
            bus_route: studentData.busRoute,
            hostel_status: studentData.hostellerDayScholar,
            mobile: studentData.mobile,
            email: studentData.email,
            dob: studentData.dob || null, // Convert empty strings to null for PostgreSQL DATE compatibility
            gender: studentData.gender,
            blood_group: studentData.bloodGroup,
            aadhar: studentData.aadhar,
            admission_num: studentData.admissionNum,
            category: studentData.category,
            photo: studentData.photo,
            attendance: studentData.attendance,
            cgpa: studentData.cgpa,
            credits: studentData.credits,
            fee_due: studentData.feeDue,
            fee_paid: studentData.feePaid,
            next_fee_due_date: studentData.nextFeeDueDate || null, // Convert empty strings to null for PostgreSQL DATE compatibility
            year: studentData.year,
            semester: studentData.semester
        };
        
        if (studentData.regulation !== undefined) {
            updateData.regulation = studentData.regulation;
            localStorage.setItem(`regulation_${rollNumber}`, studentData.regulation);
        }

        let { error } = await supabaseClient
            .from('student_records')
            .update(updateData)
            .eq('roll_number', rollNumber);
            
        if (error) {
            console.error("Supabase Update Student Error (Attempt 1): ", error.message, error.details);
            if (error.message.toLowerCase().includes('regulation')) {
                const { regulation, ...retryData } = updateData;
                const { error: retryError } = await supabaseClient
                    .from('student_records')
                    .update(retryData)
                    .eq('roll_number', rollNumber);
                if (retryError) {
                    console.error("Supabase Update Student Retry Error: ", retryError.message, retryError.details);
                    return { success: false, error: retryError.message };
                }
                return { success: true };
            }
            return { success: false, error: error.message };
        }
        return { success: true };
    } else {
        saveLocalStudentData(rollNumber, studentData);
        return { success: true };
    }
}

async function db_createStudent(rollNumber, studentData) {
    checkSupabaseInit();
    if (useSupabase) {
        try {
            // First check if the student already exists
            const { data: existing } = await supabaseClient
                .from('student_records')
                .select('roll_number')
                .eq('roll_number', rollNumber.toUpperCase())
                .maybeSingle();
                
            if (existing) {
                console.warn("Student already exists with roll number: ", rollNumber);
                return { success: false, error: "Student already exists with this Roll Number." };
            }

            let insertData = {
                roll_number: rollNumber.toUpperCase(),
                password: studentData.password || 'password123',
                name: studentData.name,
                father_name: studentData.fatherName || '',
                mother_name: studentData.motherName || '',
                branch: studentData.branch || 'Artificial Intelligence & Machine Learning',
                section: studentData.section || 'AIML-A',
                year: studentData.year || '1st Year',
                semester: studentData.semester || 'Semester I',
                dob: studentData.dob || null,
                gender: studentData.gender || 'Male',
                blood_group: studentData.bloodGroup || '',
                mobile: studentData.mobile || '',
                email: studentData.email || '',
                address: studentData.address || '',
                aadhar: studentData.aadhar || '',
                admission_num: studentData.admissionNum || '',
                category: studentData.category || 'Convener (A-Category)',
                scholarship: studentData.scholarship || 'Eligible - JVD Applied',
                bus_route: studentData.busRoute || '',
                hostel_status: studentData.hostellerDayScholar || 'Day Scholar',
                photo: studentData.photo || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200',
                attendance: 0.0,
                cgpa: 0.0,
                credits: 0,
                fee_due: 0,
                fee_paid: 0,
                next_fee_due_date: null,
                regulation: studentData.regulation || 'R20'
            };
            localStorage.setItem(`regulation_${rollNumber}`, studentData.regulation || 'R20');

            let { error } = await supabaseClient
                .from('student_records')
                .insert([insertData]);
                
            if (error && error.message.toLowerCase().includes('regulation')) {
                const { regulation, ...retryData } = insertData;
                const { error: retryError } = await supabaseClient
                    .from('student_records')
                    .insert([retryData]);
                error = retryError;
            }
                
            if (error) {
                console.error("Supabase Create Student Error: ", error);
                return { success: false, error: error.message };
            }
            
            // Seed default daily attendance row immediately
            await db_getStudentAttendance(rollNumber.toUpperCase());
            // Seed default internal marks
            await db_getStudentInternals(rollNumber.toUpperCase());
            // Seed default lab marks
            await db_getStudentLabMarks(rollNumber.toUpperCase());
 
            // Automatically create parent account linked to the student's mobile
            if (studentData.mobile) {
                const cleanMobile = studentData.mobile.replace(/[^0-9]/g, "");
                if (cleanMobile && cleanMobile.length >= 10) {
                    const { data: existingParent } = await supabaseClient
                        .from('parent_accounts')
                        .select('mobile')
                        .eq('mobile', cleanMobile)
                        .maybeSingle();
 
                    if (!existingParent) {
                        await supabaseClient
                            .from('parent_accounts')
                            .insert([{
                                mobile: cleanMobile,
                                password: studentData.password || 'password123',
                                roll_number: rollNumber.toUpperCase(),
                                ptm_date: '2026-08-20',
                                ptm_time: '10:00 AM - 01:00 PM',
                                ptm_location: 'AIML Department Seminar Hall'
                            }]);
                        console.log(`👨‍👩‍👦 Automatically created parent login mobile: ${cleanMobile}`);
                    }
                }
            }
 
            return { success: true };
        } catch (e) {
            console.error("Create Student exception: ", e);
            return { success: false, error: e.message };
        }
    } else {
        const db = getLocalDB();
        db.student = {
            rollNumber: rollNumber.toUpperCase(),
            password: studentData.password || 'password123',
            name: studentData.name,
            fatherName: studentData.fatherName || '',
            motherName: studentData.motherName || '',
            branch: studentData.branch || 'Artificial Intelligence & Machine Learning',
            section: studentData.section || 'AIML-A',
            year: studentData.year || '1st Year',
            semester: studentData.semester || 'Semester I',
            dob: studentData.dob || '',
            gender: studentData.gender || 'Male',
            bloodGroup: studentData.bloodGroup || '',
            mobile: studentData.mobile || '',
            email: studentData.email || '',
            address: studentData.address || '',
            aadhar: studentData.aadhar || '',
            admissionNum: studentData.admissionNum || '',
            category: studentData.category || 'Convener (A-Category)',
            scholarship: studentData.scholarship || 'Eligible - JVD Applied',
            busRoute: studentData.busRoute || '',
            hostellerDayScholar: studentData.hostellerDayScholar || 'Day Scholar',
            photo: studentData.photo || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200',
            regulation: studentData.regulation || 'R20',
            attendance: 0.0,
            cgpa: 0.0,
            credits: 0,
            feeStatus: 'Fully Paid',
            feeDue: 0,
            feePaid: 0,
            nextFeeDueDate: ''
        };
        
        if (studentData.mobile) {
            const cleanMobile = studentData.mobile.replace(/[^0-9]/g, "");
            db.parent = {
                mobile: cleanMobile,
                password: studentData.password || 'password123',
                rollNumber: rollNumber.toUpperCase(),
                ptmSchedule: {
                    date: '2026-08-20',
                    location: 'AIML Department Seminar Hall',
                    time: '10:00 AM - 01:00 PM'
                }
            };
        }
        
        saveLocalDB(db);
        return { success: true };
    }
}

// Attendance List Wrapper
async function db_getStudentAttendance(rollNumber) {
    if (useSupabase) {
        let { data } = await supabaseClient
            .from('subject_attendance')
            .select('*')
            .eq('roll_number', rollNumber);
        
        if (!data || data.length === 0) {
            // Fetch student record for year/semester context
            let y = "3rd Year";
            let s = "Semester II";
            try {
                const { data: stud } = await supabaseClient
                    .from('student_records')
                    .select('year, semester')
                    .eq('roll_number', rollNumber)
                    .single();
                if (stud) {
                    y = stud.year;
                    s = stud.semester;
                }
            } catch (err) {
                console.warn("Could not query student year/sem for attendance seeding: ", err);
            }

            const subjects = db_getSubjectsForYearSem(y, s);

            // Self-healing seed if empty
            const inserts = [{
                roll_number: rollNumber,
                subject_code: "DAILY",
                subject_name: "Daily Attendance",
                conducted: 90,
                attended: 76,
                percent: 84.4
            }];
            subjects.forEach(sub => {
                if (sub !== "Free") {
                    inserts.push({
                        roll_number: rollNumber,
                        subject_code: sub,
                        subject_name: sub,
                        conducted: 45,
                        attended: 38,
                        percent: 84.4
                    });
                }
            });
            await supabaseClient.from('subject_attendance').insert(inserts);
            
            // Re-fetch
            const refetched = await supabaseClient
                .from('subject_attendance')
                .select('*')
                .eq('roll_number', rollNumber);
            data = refetched.data || [];
        }

        return (data || []).map(row => ({
            code: row.subject_code,
            name: row.subject_name,
            conducted: row.conducted,
            attended: row.attended,
            percent: parseFloat(row.percent)
        }));
    } else {
        const db = getLocalDB();
        let daily = db.student.subjectAttendance.find(sub => sub.code === 'DAILY');
        if (!daily) {
            daily = { code: "DAILY", name: "Daily Attendance", conducted: 90, attended: 76, percent: 84.4 };
            db.student.subjectAttendance = [daily];
            saveLocalDB(db);
        }
        return [daily];
    }
}

async function db_saveAttendance(rollNumber, attendanceList) {
    if (useSupabase) {
        let success = true;
        for (let row of attendanceList) {
            const { error } = await supabaseClient
                .from('subject_attendance')
                .update({
                    conducted: row.conducted,
                    attended: row.attended,
                    percent: row.percent
                })
                .eq('roll_number', rollNumber)
                .eq('subject_code', row.code);
            if (error) success = false;
        }
        
        // Update overall attendance average in main student card
        const dailyRow = attendanceList.find(r => r.code === 'DAILY');
        if (dailyRow) {
            await supabaseClient.from('student_records')
                .update({ attendance: parseFloat(dailyRow.percent.toFixed(1)) })
                .eq('roll_number', rollNumber);
        }
        
        return success;
    } else {
        const studentData = {
            subjectAttendance: attendanceList
        };
        const dailyRow = attendanceList.find(r => r.code === 'DAILY');
        if (dailyRow) {
            studentData.attendance = parseFloat(dailyRow.percent.toFixed(1));
        }
        saveLocalStudentData(rollNumber, studentData);
        return true;
    }
}

// Internal Marks Wrapper
async function db_getStudentInternals(rollNumber) {
    if (useSupabase) {
        let { data } = await supabaseClient
            .from('internal_marks')
            .select('*')
            .eq('roll_number', rollNumber);
            
        if (!data || data.length === 0) {
            // Fetch student record for year/semester context
            let y = "3rd Year";
            let s = "Semester II";
            try {
                const { data: stud } = await supabaseClient
                    .from('student_records')
                    .select('year, semester')
                    .eq('roll_number', rollNumber)
                    .single();
                if (stud) {
                    y = stud.year;
                    s = stud.semester;
                }
            } catch (err) {
                console.warn("Could not query student year/sem for internals seeding: ", err);
            }

            const subjects = db_getSubjectsForYearSem(y, s);
            const inserts = [];
            subjects.forEach(sub => {
                if (sub !== "Free") {
                    inserts.push({
                        roll_number: rollNumber,
                        subject_code: sub,
                        subject_name: sub,
                        mid_1: 22, // Seed with standard test values
                        mid_2: 24,
                        assignment: 5,
                        total: 29
                    });
                }
            });
            if (inserts.length > 0) {
                await supabaseClient.from('internal_marks').insert(inserts);
            }
            
            // Re-fetch
            const refetched = await supabaseClient
                .from('internal_marks')
                .select('*')
                .eq('roll_number', rollNumber);
            data = refetched.data || [];
        }

        return (data || []).map(row => ({
            code: row.subject_code,
            name: row.subject_name,
            mid1: row.mid_1,
            mid2: row.mid_2,
            assignment: row.assignment,
            total: row.total
        }));
    } else {
        return getLocalStudentData(rollNumber).internalMarks || [];
    }
}

async function db_saveInternalMarks(rollNumber, internalList, semsList) {
    if (useSupabase) {
        let success = true;
        for (let row of internalList) {
            const { error } = await supabaseClient
                .from('internal_marks')
                .update({
                    subject_name: row.name,
                    mid_1: row.mid1,
                    mid_2: row.mid2,
                    assignment: row.assignment,
                    total: row.total
                })
                .eq('roll_number', rollNumber)
                .eq('subject_code', row.code);
            if (error) success = false;
        }
        
        // Update CGPA aggregate on student
        if (semsList && semsList.length > 0) {
            let sum = semsList.reduce((acc, s) => acc + s.sgpa, 0);
            let cgpa = sum / semsList.length;
            await supabaseClient.from('student_records').update({ cgpa: parseFloat(cgpa.toFixed(2)) }).eq('roll_number', rollNumber);
        }
        
        return success;
    } else {
        let sum = semsList.reduce((acc, s) => acc + s.sgpa, 0);
        const cgpa = semsList.length > 0 ? (sum / semsList.length) : 0;
        const studentData = {
            internalMarks: internalList,
            semesterResults: semsList,
            cgpa: parseFloat(cgpa.toFixed(2))
        };
        saveLocalStudentData(rollNumber, studentData);
        return true;
    }
}

function calculateSGPA(marksList) {
    let totalPoints = 0;
    let totalCredits = 0;
    
    const gradeMap = {
        'O': 10, 'S': 9, 'A': 9, 'B': 8, 'C': 7, 'D': 6, 'E': 5, 'F': 0
    };
    
    marksList.forEach(m => {
        const grade = (m.grade || 'F').toUpperCase();
        const pts = gradeMap[grade] !== undefined ? gradeMap[grade] : 0;
        const cred = parseFloat(m.credits) || 3;
        totalPoints += (pts * cred);
        totalCredits += cred;
    });
    
    return totalCredits > 0 ? parseFloat((totalPoints / totalCredits).toFixed(2)) : 0;
}

function getSeedSemesterMarks() {
    return {
        "Sem 1": [
            { code: "M1", name: "Engineering Mathematics-I", internal: 25, external: 55, total: 80, grade: "A", credits: 3 },
            { code: "EP", name: "Engineering Physics", internal: 24, external: 58, total: 82, grade: "A", credits: 3 },
            { code: "PPS", name: "Programming for Problem Solving", internal: 28, external: 62, total: 90, grade: "O", credits: 3 },
            { code: "EG", name: "Engineering Graphics", internal: 22, external: 50, total: 72, grade: "B", credits: 3 },
            { code: "PPSL", name: "PPS Lab", internal: 14, external: 32, total: 46, grade: "A", credits: 1.5 }
        ],
        "Sem 2": [
            { code: "M2", name: "Engineering Mathematics-II", internal: 26, external: 54, total: 80, grade: "A", credits: 3 },
            { code: "EC", name: "Engineering Chemistry", internal: 23, external: 56, total: 79, grade: "B", credits: 3 },
            { code: "DS", name: "Data Structures", internal: 27, external: 60, total: 87, grade: "A", credits: 3 },
            { code: "BEE", name: "Basic Electrical Engineering", internal: 21, external: 49, total: 70, grade: "B", credits: 3 },
            { code: "DSL", name: "Data Structures Lab", internal: 13, external: 31, total: 44, grade: "B", credits: 1.5 }
        ],
        "Sem 3": [
            { code: "P&S", name: "Probability & Statistics", internal: 27, external: 58, total: 85, grade: "A", credits: 3 },
            { code: "DM", name: "Discrete Mathematics", internal: 24, external: 56, total: 80, grade: "A", credits: 3 },
            { code: "OOP", name: "Object Oriented Programming", internal: 28, external: 63, total: 91, grade: "O", credits: 3 },
            { code: "DBMS", name: "Database Management Systems", internal: 26, external: 55, total: 81, grade: "A", credits: 3 },
            { code: "DBMSL", name: "DBMS Lab", internal: 15, external: 33, total: 48, grade: "O", credits: 1.5 }
        ],
        "Sem 4": [
            { code: "OS", name: "Operating Systems", internal: 28, external: 59, total: 87, grade: "A", credits: 3 },
            { code: "DAA", name: "Design & Analysis of Algorithms", internal: 25, external: 55, total: 80, grade: "A", credits: 3 },
            { code: "SE", name: "Software Engineering", internal: 26, external: 58, total: 84, grade: "A", credits: 3 },
            { code: "AI", name: "Artificial Intelligence", internal: 29, external: 61, total: 90, grade: "O", credits: 3 },
            { code: "AIL", name: "AI Lab", internal: 14, external: 32, total: 46, grade: "A", credits: 1.5 }
        ],
        "Sem 5": [
            { code: "ML", name: "Machine Learning", internal: 27, external: 57, total: 84, grade: "A", credits: 3 },
            { code: "CN", name: "Computer Networks", internal: 26, external: 54, total: 80, grade: "A", credits: 3 },
            { code: "DWH", name: "Data Warehousing & Mining", internal: 25, external: 53, total: 78, grade: "B", credits: 3 },
            { code: "FLAT", name: "Formal Languages & Automata", internal: 28, external: 60, total: 88, grade: "A", credits: 3 },
            { code: "MLL", name: "ML Lab", internal: 14, external: 31, total: 45, grade: "B", credits: 1.5 }
        ]
    };
}

async function seedAllSemesters(rollNumber) {
    const seedData = getSeedSemesterMarks();
    const inserts = [];
    
    for (const [sem, subjects] of Object.entries(seedData)) {
        subjects.forEach(sub => {
            inserts.push({
                roll_number: rollNumber.toUpperCase(),
                semester: sem,
                subject_code: sub.code,
                subject_name: sub.name,
                internal_marks: sub.internal,
                external_marks: sub.external,
                total_marks: sub.total,
                grade: sub.grade,
                credits: sub.credits
            });
        });
    }
    
    try {
        await supabaseClient.from('semester_marks').insert(inserts);
        console.log(`🌱 Automatically seeded course results for ${rollNumber}`);
    } catch (e) {
        console.warn("Failed to seed semesters in Supabase (table may not exist yet, using local fallback).", e);
    }
}

function getSemesterCountForYearSem(year, sem) {
    const y = (year || "1st Year").toLowerCase();
    const s = (sem || "Semester I").toLowerCase();
    
    if (y.includes("1st")) {
        return s.includes("ii") ? 1 : 0;
    } else if (y.includes("2nd")) {
        return s.includes("ii") ? 3 : 2;
    } else if (y.includes("3rd")) {
        return s.includes("ii") ? 5 : 4;
    } else if (y.includes("4th")) {
        return s.includes("ii") ? 7 : 6;
    }
    return 5;
}

async function db_getStudentSemesterResults(rollNumber) {
    checkSupabaseInit();
    
    // Get student's current year and semester to align expectation
    let currentYear = "3rd Year";
    let currentSem = "Semester I";
    
    if (useSupabase) {
        try {
            const { data: stud } = await supabaseClient
                .from('student_records')
                .select('year, semester')
                .eq('roll_number', rollNumber)
                .single();
            if (stud) {
                currentYear = stud.year;
                currentSem = stud.semester;
            }
        } catch (e) {}
    } else {
        const db = getLocalDB();
        if (db.student && db.student.rollNumber === rollNumber) {
            currentYear = db.student.year;
            currentSem = db.student.semester;
        }
    }
    
    const expectedCount = getSemesterCountForYearSem(currentYear, currentSem);
    
    if (useSupabase) {
        try {
            const { data, error } = await supabaseClient
                .from('semester_marks')
                .select('*')
                .eq('roll_number', rollNumber);
                
            if (error) {
                if (error.message.includes("does not exist")) {
                    throw new Error("TABLE_NOT_FOUND");
                }
                console.error("Error fetching semester results: ", error);
                return getLocalSemesterResultsFallback(rollNumber);
            }

            // Seed missing semesters up to expected count
            const seedData = getSeedSemesterMarks();
            const inserts = [];
            for (let i = 1; i <= expectedCount; i++) {
                const semName = `Sem ${i}`;
                const hasSem = data && data.some(r => r.semester === semName);
                if (!hasSem) {
                    const subjects = seedData[semName] || [
                        { code: "SUB1", name: "Subject 1", internal: 0, external: 0, total: 0, grade: "F", credits: 3 },
                        { code: "SUB2", name: "Subject 2", internal: 0, external: 0, total: 0, grade: "F", credits: 3 },
                        { code: "SUB3", name: "Subject 3", internal: 0, external: 0, total: 0, grade: "F", credits: 3 },
                        { code: "SUB4", name: "Subject 4", internal: 0, external: 0, total: 0, grade: "F", credits: 3 }
                    ];
                    subjects.forEach(sub => {
                        inserts.push({
                            roll_number: rollNumber.toUpperCase(),
                            semester: semName,
                            subject_code: sub.code,
                            subject_name: sub.name,
                            internal_marks: sub.internal || 0,
                            external_marks: sub.external || 0,
                            total_marks: sub.total || 0,
                            grade: sub.grade || 'F',
                            credits: sub.credits || 3
                        });
                    });
                }
            }

            if (inserts.length > 0) {
                await supabaseClient.from('semester_marks').insert(inserts);
                const refetched = await supabaseClient
                    .from('semester_marks')
                    .select('*')
                    .eq('roll_number', rollNumber);
                return compileResultsFromRows(refetched.data || [], expectedCount);
            }

            return compileResultsFromRows(data || [], expectedCount);
        } catch (e) {
            if (e.message === "TABLE_NOT_FOUND") {
                return getLocalSemesterResultsFallback(rollNumber);
            }
            console.error("Exception in db_getStudentSemesterResults: ", e);
            return getLocalSemesterResultsFallback(rollNumber);
        }
    } else {
        return getLocalSemesterResultsFallback(rollNumber);
    }
}

function compileResultsFromRows(rows, expectedCount) {
    const semesters = [...new Set(rows.map(r => r.semester))];
    const results = semesters.map(sem => {
        const list = rows.filter(r => r.semester === sem);
        const sgpa = calculateSGPA(list.map(r => ({ grade: r.grade, credits: r.credits })));
        const hasFailed = list.some(r => r.grade === 'F');
        return {
            sem: sem,
            sgpa: sgpa || 8.0,
            result: (sgpa > 0 && !hasFailed) ? "PASS" : "FAIL"
        };
    });
    
    results.sort((a, b) => a.sem.localeCompare(b.sem, undefined, { numeric: true, sensitivity: 'base' }));
    return results;
}

function getLocalSemesterResultsFallback(rollNumber) {
    const student = getLocalStudentData(rollNumber);
    if (!student.semesterMarks) {
        student.semesterMarks = getSeedSemesterMarks();
    }
    
    let currentYear = student.year || "3rd Year";
    let currentSem = student.semester || "Semester I";
    const expectedCount = getSemesterCountForYearSem(currentYear, currentSem);
    
    const seedData = getSeedSemesterMarks();
    for (let i = 1; i <= expectedCount; i++) {
        const semName = `Sem ${i}`;
        if (!student.semesterMarks[semName]) {
            student.semesterMarks[semName] = seedData[semName] || [
                { code: "SUB1", name: "Subject 1", internal: 0, external: 0, total: 0, grade: "F", credits: 3 },
                { code: "SUB2", name: "Subject 2", internal: 0, external: 0, total: 0, grade: "F", credits: 3 },
                { code: "SUB3", name: "Subject 3", internal: 0, external: 0, total: 0, grade: "F", credits: 3 },
                { code: "SUB4", name: "Subject 4", internal: 0, external: 0, total: 0, grade: "F", credits: 3 }
            ];
        }
    }
    saveLocalStudentData(rollNumber, { semesterMarks: student.semesterMarks });
    
    const semesters = Object.keys(student.semesterMarks);
    const results = semesters.map(sem => {
        const list = student.semesterMarks[sem] || [];
        const sgpa = calculateSGPA(list);
        const hasFailed = list.some(r => r.grade === 'F');
        return {
            sem: sem,
            sgpa: sgpa || 8.0,
            result: (sgpa > 0 && !hasFailed) ? "PASS" : "FAIL"
        };
    });
    
    results.sort((a, b) => a.sem.localeCompare(b.sem, undefined, { numeric: true, sensitivity: 'base' }));
    return results;
}

async function db_getSemesterMarks(rollNumber, semester) {
    checkSupabaseInit();
    if (useSupabase) {
        try {
            const { data, error } = await supabaseClient
                .from('semester_marks')
                .select('*')
                .eq('roll_number', rollNumber)
                .eq('semester', semester)
                .order('subject_code', { ascending: true });
                
            if (error) {
                if (error.message.includes("does not exist")) {
                    throw new Error("TABLE_NOT_FOUND");
                }
                console.error("Error fetching semester marks: ", error);
                return getLocalSemesterMarksFallback(rollNumber, semester);
            }

            if (!data || data.length === 0) {
                const seedData = getSeedSemesterMarks()[semester] || [];
                const inserts = seedData.map(sub => ({
                    roll_number: rollNumber.toUpperCase(),
                    semester: semester,
                    subject_code: sub.code,
                    subject_name: sub.name,
                    internal_marks: sub.internal,
                    external_marks: sub.external,
                    total_marks: sub.total,
                    grade: sub.grade,
                    credits: sub.credits
                }));
                const { error: insErr } = await supabaseClient.from('semester_marks').insert(inserts);
                
                if (insErr && insErr.message.includes("does not exist")) {
                    throw new Error("TABLE_NOT_FOUND");
                }
                
                const refetched = await supabaseClient
                    .from('semester_marks')
                    .select('*')
                    .eq('roll_number', rollNumber)
                    .eq('semester', semester)
                    .order('subject_code', { ascending: true });
                return (refetched.data || []).map(row => ({
                    code: row.subject_code,
                    name: row.subject_name,
                    internal: row.internal_marks,
                    external: row.external_marks,
                    total: row.total_marks,
                    grade: row.grade,
                    credits: row.credits
                }));
            }

            return data.map(row => ({
                code: row.subject_code,
                name: row.subject_name,
                internal: row.internal_marks,
                external: row.external_marks,
                total: row.total_marks,
                grade: row.grade,
                credits: row.credits
            }));
        } catch (e) {
            if (e.message === "TABLE_NOT_FOUND") {
                return getLocalSemesterMarksFallback(rollNumber, semester);
            }
            console.error("Exception in db_getSemesterMarks: ", e);
            return getLocalSemesterMarksFallback(rollNumber, semester);
        }
    } else {
        return getLocalSemesterMarksFallback(rollNumber, semester);
    }
}

function getLocalSemesterMarksFallback(rollNumber, semester) {
    const student = getLocalStudentData(rollNumber);
    if (!student.semesterMarks) {
        student.semesterMarks = getSeedSemesterMarks();
        saveLocalStudentData(rollNumber, { semesterMarks: student.semesterMarks });
    }
    return student.semesterMarks[semester] || [];
}

async function db_saveSemesterMarks(rollNumber, semester, marksList) {
    checkSupabaseInit();
    if (useSupabase) {
        try {
            const { error: delError } = await supabaseClient
                .from('semester_marks')
                .delete()
                .eq('roll_number', rollNumber)
                .eq('semester', semester);

            if (delError && delError.message.includes("does not exist")) {
                throw new Error("TABLE_NOT_FOUND");
            }

            const inserts = marksList.map(row => ({
                roll_number: rollNumber.toUpperCase(),
                semester: semester,
                subject_code: row.code,
                subject_name: row.name,
                internal_marks: row.internal,
                external_marks: row.external,
                total_marks: row.total,
                grade: row.grade,
                credits: row.credits
            }));

            const { error: insError } = await supabaseClient
                .from('semester_marks')
                .insert(inserts);

            if (insError) {
                if (insError.message.includes("does not exist")) {
                    throw new Error("TABLE_NOT_FOUND");
                }
                console.error("Supabase Semester Marks Insert Error: ", insError);
                return false;
            }
            
            const { data: allMarks } = await supabaseClient
                .from('semester_marks')
                .select('*')
                .eq('roll_number', rollNumber);
                
            if (allMarks && allMarks.length > 0) {
                const semesters = [...new Set(allMarks.map(r => r.semester))];
                const results = semesters.map(sem => {
                    const list = allMarks.filter(r => r.semester === sem);
                    return calculateSGPA(list.map(r => ({ grade: r.grade, credits: r.credits })));
                });
                const sumSgpa = results.reduce((acc, val) => acc + (val || 8.0), 0);
                const cgpa = sumSgpa / results.length;
                await supabaseClient
                    .from('student_records')
                    .update({ cgpa: parseFloat(cgpa.toFixed(2)) })
                    .eq('roll_number', rollNumber);
            }
            
            return true;
        } catch (e) {
            if (e.message === "TABLE_NOT_FOUND") {
                console.warn("⚠️ semester_marks table does not exist in Supabase. Falling back to LocalStorage!");
                const student = getLocalStudentData(rollNumber);
                if (!student.semesterMarks) {
                    student.semesterMarks = getSeedSemesterMarks();
                }
                student.semesterMarks[semester] = marksList;
                
                const semesters = Object.keys(student.semesterMarks);
                const results = semesters.map(sem => {
                    const list = student.semesterMarks[sem] || [];
                    return calculateSGPA(list);
                });
                const sumSgpa = results.reduce((acc, val) => acc + (val || 8.0), 0);
                const cgpa = sumSgpa / results.length;
                
                saveLocalStudentData(rollNumber, {
                    semesterMarks: student.semesterMarks,
                    cgpa: parseFloat(cgpa.toFixed(2))
                });
                return true;
            }
            console.error("Exception in db_saveSemesterMarks: ", e);
            return false;
        }
    } else {
        const student = getLocalStudentData(rollNumber);
        if (!student.semesterMarks) {
            student.semesterMarks = getSeedSemesterMarks();
        }
        student.semesterMarks[semester] = marksList;
        
        const semesters = Object.keys(student.semesterMarks);
        const results = semesters.map(sem => {
            const list = student.semesterMarks[sem] || [];
            return calculateSGPA(list);
        });
        const sumSgpa = results.reduce((acc, val) => acc + (val || 8.0), 0);
        const cgpa = sumSgpa / results.length;
        
        saveLocalStudentData(rollNumber, {
            semesterMarks: student.semesterMarks,
            cgpa: parseFloat(cgpa.toFixed(2))
        });
        return true;
    }
}

// Lab Marks Wrapper
async function db_getStudentLabMarks(rollNumber) {
    if (useSupabase) {
        let { data } = await supabaseClient
            .from('lab_marks')
            .select('*')
            .eq('roll_number', rollNumber);
            
        if (!data || data.length === 0) {
            // Self-healing seed if empty
            const defaultLabs = [
                "Deep Learning Lab",
                "NLP Lab",
                "Reinforcement Learning Lab",
                "Cloud Computing Lab"
            ];
            const inserts = defaultLabs.map(name => ({
                roll_number: rollNumber,
                lab_name: name,
                internal: 0,
                external: 0,
                total: 0
            }));
            await supabaseClient.from('lab_marks').insert(inserts);
            
            // Re-fetch
            const refetched = await supabaseClient
                .from('lab_marks')
                .select('*')
                .eq('roll_number', rollNumber);
            data = refetched.data || [];
        }

        return (data || []).map(row => ({
            name: row.lab_name,
            internal: row.internal,
            external: row.external,
            total: row.total
        }));
    } else {
        return getLocalDB().student.labMarks;
    }
}

async function db_saveLabMarks(rollNumber, labList) {
    if (useSupabase) {
        let success = true;
        for (let row of labList) {
            const { error } = await supabaseClient
                .from('lab_marks')
                .update({
                    internal: row.internal,
                    external: row.external,
                    total: row.total
                })
                .eq('roll_number', rollNumber)
                .eq('lab_name', row.name);
            if (error) success = false;
        }
        return success;
    } else {
        saveLocalStudentData(rollNumber, { labMarks: labList });
        return true;
    }
}

// Parent Wrapper
async function db_getParent(mobile) {
    checkSupabaseInit();
    const cleanInput = mobile.replace(/[^0-9]/g, "");
    if (useSupabase) {
        try {
            const { data, error } = await supabaseClient
                .from('student_records')
                .select('*')
                .eq('mobile', cleanInput)
                .single();
                
            if (error || !data) throw error || new Error("No student found with this parent mobile");
            
            return {
                mobile: data.mobile,
                rollNumber: data.roll_number,
                ptmSchedule: {
                    date: data.ptm_date || "2026-08-20",
                    time: data.ptm_time || "10:00 AM",
                    location: data.ptm_location || "AIML Dept Seminar Hall"
                }
            };
        } catch (e) {
            console.warn("Could not query parent details via student mobile from Supabase:", e);
        }
    }
    
    // Local fallback
    const db = getLocalDB();
    let studentRoll = "21IT05A1";
    if (db.students) {
        const matchingStud = Object.values(db.students).find(s => s.mobile && s.mobile.replace(/[^0-9]/g, "") === cleanInput);
        if (matchingStud) studentRoll = matchingStud.rollNumber;
    }
    if (db.student && db.student.mobile && db.student.mobile.replace(/[^0-9]/g, "") === cleanInput) {
        studentRoll = db.student.rollNumber || studentRoll;
    }
    return {
        mobile: mobile,
        rollNumber: studentRoll,
        ptmSchedule: db.parent.ptmSchedule || { date: "2026-08-20", time: "10:00 AM", location: "AIML Dept Seminar Hall" }
    };
}

// Staff Wrapper
async function db_getStaff(staffId) {
    checkSupabaseInit();
    if (useSupabase) {
        const { data } = await supabaseClient
            .from('staff_accounts')
            .select('*')
            .eq('staff_id', staffId)
            .single();
        return {
            username: data.username,
            photo: data.photo,
            staffId: data.staff_id,
            dept: data.dept,
            designation: data.designation,
            qualification: data.qualification,
            experience: data.experience,
            email: data.email,
            mobile: data.mobile,
            salary: data.salary,
            joiningDate: data.joining_date,
            officeRoom: data.office_room,
            subjects: data.subjects
        };
    } else {
        return getLocalDB().staff;
    }
}

async function db_saveStaff(staffId, staffData) {
    checkSupabaseInit();
    if (useSupabase) {
        try {
            const { error } = await supabaseClient
                .from('staff_accounts')
                .update({
                    username: staffData.username,
                    qualification: staffData.qualification,
                    experience: staffData.experience,
                    email: staffData.email,
                    mobile: staffData.mobile,
                    office_room: staffData.officeRoom,
                    photo: staffData.photo
                })
                .eq('staff_id', staffId);
            return !error;
        } catch (e) {
            console.error("Exception in db_saveStaff: ", e);
            return false;
        }
    } else {
        const db = getLocalDB();
        db.staff = {
            ...db.staff,
            username: staffData.username,
            qualification: staffData.qualification,
            experience: staffData.experience,
            email: staffData.email,
            mobile: staffData.mobile,
            officeRoom: staffData.officeRoom,
            photo: staffData.photo
        };
        saveLocalDB(db);
        return true;
    }
}

function getFriendlySemester(sem) {
    if (!sem) return "Semester I";
    const s = sem.toLowerCase().trim();
    
    // Split into tokens to prevent overlapping Roman numeral matches (e.g. "iv" containing "v")
    const tokens = s.split(/[\s\-]+/);
    if (tokens.includes("viii") || tokens.includes("8th") || tokens.includes("vi") || tokens.includes("6th") || tokens.includes("iv") || tokens.includes("4th") || tokens.includes("ii") || tokens.includes("2nd") || tokens.includes("even")) {
        return "Semester II";
    }
    if (tokens.includes("vii") || tokens.includes("7th") || tokens.includes("v") || tokens.includes("5th") || tokens.includes("iii") || tokens.includes("3rd") || tokens.includes("i") || tokens.includes("1st") || tokens.includes("odd")) {
        return "Semester I";
    }
    
    // Fallback order from largest to smallest to avoid substring overlaps
    if (s.includes("viii") || s.includes("8th")) return "Semester II";
    if (s.includes("vii") || s.includes("7th")) return "Semester I";
    if (s.includes("vi") || s.includes("6th")) return "Semester II";
    if (s.includes("v") || s.includes("5th")) return "Semester I";
    if (s.includes("iv") || s.includes("4th")) return "Semester II";
    if (s.includes("iii") || s.includes("3rd")) return "Semester I";
    if (s.includes("ii") || s.includes("2nd")) return "Semester II";
    if (s.includes("i") || s.includes("1st")) return "Semester I";
    if (s.includes("2") || s.includes("even") || s.includes("second")) return "Semester II";
    return "Semester I";
}

// Shared resources: Timetable, notes, circulars
async function db_getTimetable(year, semester) {
    checkSupabaseInit();
    const y = year || "3rd Year";
    const s = getFriendlySemester(semester);
    const days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
    const timetable = {};
    
    if (useSupabase) {
        try {
            const { data, error } = await supabaseClient
                .from('timetable')
                .select('*')
                .eq('year', y)
                .eq('semester', s);
            
            if (error) throw error;
            
            if (data && data.length > 0) {
                days.forEach(day => {
                    const row = data.find(d => d.day.toLowerCase() === day.toLowerCase());
                    timetable[day] = row ? row.periods : [];
                });
                
                let hasEntries = false;
                days.forEach(day => {
                    if (timetable[day] && timetable[day].length > 0) {
                        hasEntries = true;
                    }
                });
                if (hasEntries) {
                    return timetable;
                }
            }
        } catch (e) {
            console.warn("Supabase timetable fetch error, falling back to local:", e);
        }
    }
    
    const db = getLocalDB();
    const keyPrefix = `${y}_${s}_`;
    let hasEntries = false;
    
    days.forEach(day => {
        const key = keyPrefix + day;
        if (db.timetable && db.timetable[key]) {
            timetable[day] = db.timetable[key];
            hasEntries = true;
        }
    });
    
    if (!hasEntries) {
        return {
            monday: ["DL", "NLP", "ED & VC", "ED & VC", "EDA", "CN", "DL LAB", "DL LAB"],
            tuesday: ["DL LAB", "DL LAB", "CN", "DL", "NLP", "LIB", "NPTEL", "EDA"],
            wednesday: ["CN", "NLP", "ED & VC", "ED & VC", "DL", "EDA", "NPTEL", "SPORTS"],
            thursday: ["CN", "EDA", "NLP LAB", "NLP LAB", "NLP", "FLUTTER LAB", "FLUTTER LAB", "FLUTTER LAB"],
            friday: ["NPTEL", "CN", "NLP", "EDA", "NLP LAB", "NLP LAB", "DL", "NPTEL"],
            saturday: ["NPTEL", "DL", "CRT", "CRT", "ED & VC", "CN", "FSD-2 LAB", "FSD-2 LAB"]
        };
    }
    return timetable;
}

async function db_saveTimetable(year, semester, day, periods) {
    checkSupabaseInit();
    const y = year || "3rd Year";
    const s = getFriendlySemester(semester);
    const dayLower = day.toLowerCase();
    
    if (useSupabase) {
        try {
            const { data, error: selectErr } = await supabaseClient
                .from('timetable')
                .select('id')
                .eq('year', y)
                .eq('semester', s)
                .eq('day', dayLower);
                
            if (selectErr) throw selectErr;
            
            if (data && data.length > 0) {
                const { error: updateErr } = await supabaseClient
                    .from('timetable')
                    .update({ periods: periods })
                    .eq('year', y)
                    .eq('semester', s)
                    .eq('day', dayLower);
                if (updateErr) throw updateErr;
            } else {
                const { error: insertErr } = await supabaseClient
                    .from('timetable')
                    .insert([{
                        year: y,
                        semester: s,
                        day: dayLower,
                        periods: periods
                    }]);
                if (insertErr) throw insertErr;
            }
            
            const db = getLocalDB();
            const key = `${y}_${s}_${dayLower}`;
            if (!db.timetable) db.timetable = {};
            db.timetable[key] = periods;
            saveLocalDB(db);
            return true;
        } catch (e) {
            console.warn("Supabase timetable save error, falling back to local:", e);
        }
    }
    
    const db = getLocalDB();
    const key = `${y}_${s}_${dayLower}`;
    if (!db.timetable) db.timetable = {};
    db.timetable[key] = periods;
    saveLocalDB(db);
    return true;
}

function db_getSubjectsForYearSem(year, semester) {
    const y = year || "3rd Year";
    const s = getFriendlySemester(semester);
    const subjects = [];
    
    if (y === "1st Year") {
        if (s === "Semester I") {
            subjects.push("M1", "EP", "PPS", "EG", "PPSL", "Free");
        } else {
            subjects.push("M2", "EC", "DS", "BEE", "DSL", "Free");
        }
    } else if (y === "2nd Year") {
        if (s === "Semester I") {
            subjects.push("P&S", "DM", "OOP", "DBMS", "DBMSL", "Free");
        } else {
            subjects.push("OS", "DAA", "SE", "COA", "OSL", "Free");
        }
    } else if (y === "3rd Year") {
        if (s === "Semester I") {
            subjects.push("AI", "ML", "CN", "FLUTTER", "MLL", "Free");
        } else {
            // 3rd Year Semester II matching the image exactly!
            subjects.push("DL", "NLP", "ED & VC", "EDA", "CN", "DL LAB", "NLP LAB", "FLUTTER LAB", "FSD-2 LAB", "CRT", "NPTEL", "SPORTS", "LIB", "Free");
        }
    } else if (y === "4th Year") {
        if (s === "Semester I") {
            subjects.push("RL", "BD", "CS", "PROJ", "Free");
        } else {
            subjects.push("IP", "PROJ-II", "Free");
        }
    } else {
        subjects.push("Free");
    }
    
    return subjects;
}

// Study Notes
async function db_getNotes() {
    checkSupabaseInit();
    if (useSupabase) {
        try {
            // Select everything except file_content to keep metadata lists lightweight and fast
            const { data, error } = await supabaseClient
                .from('class_notes')
                .select('id, year, semester, subject, title, file, date')
                .order('id', { ascending: false });
            if (error) throw error;
            
            if (!data || data.length === 0) {
                const seedNotes = [
                    {
                        id: 1785944406001,
                        year: "3rd Year",
                        semester: "Semester II",
                        subject: "Deep Learning (CS3101)",
                        title: "Unit 1: Introduction to Feedforward Neural Networks & Backpropagation",
                        file: "deep_learning_unit_1.pdf",
                        date: "2026-08-01"
                    },
                    {
                        id: 1785944406002,
                        year: "3rd Year",
                        semester: "Semester II",
                        subject: "Natural Language Processing (CS3102)",
                        title: "Unit 1: Tokenization, Word Embeddings and TF-IDF Models",
                        file: "nlp_unit_1_embeddings.pdf",
                        date: "2026-08-02"
                    },
                    {
                        id: 1785944406003,
                        year: "3rd Year",
                        semester: "Semester II",
                        subject: "Reinforcement Learning (CS3103)",
                        title: "Unit 1: Markov Decision Processes and Bellman Equations",
                        file: "rl_unit_1_mdp.pdf",
                        date: "2026-08-03"
                    }
                ];
                await supabaseClient.from('class_notes').insert(seedNotes);
                return seedNotes;
            }
            
            return data;
        } catch (e) {
            console.warn("Supabase notes fetch error, falling back to local:", e);
            return getLocalDB().notes || [];
        }
    } else {
        return getLocalDB().notes || [];
    }
}

async function db_addNote(note) {
    checkSupabaseInit();
    if (useSupabase) {
        try {
            const { error } = await supabaseClient
                .from('class_notes')
                .insert([{
                    id: note.id,
                    year: note.year,
                    semester: note.semester,
                    subject: note.subject,
                    title: note.title,
                    file: note.file,
                    date: note.date,
                    file_content: note.fileContent
                }]);
            if (error) throw error;
            return true;
        } catch (e) {
            console.error("Supabase notes add error:", e);
            return false;
        }
    } else {
        const db = getLocalDB();
        db.notes.push({
            id: note.id,
            year: note.year,
            semester: note.semester,
            subject: note.subject,
            title: note.title,
            file: note.file,
            date: note.date
        });
        saveLocalDB(db);
        try {
            localStorage.setItem(`pdf_content_${note.title}`, note.fileContent);
        } catch (err) {}
        return true;
    }
}

// Fetch file content on demand when viewing PDF
async function db_getNoteContent(id, title) {
    checkSupabaseInit();
    
    // Check if cached locally in browser first
    const localPdf = localStorage.getItem(`pdf_content_${title}`);
    if (localPdf) return localPdf;
    
    if (useSupabase) {
        try {
            const { data, error } = await supabaseClient
                .from('class_notes')
                .select('file_content')
                .eq('id', id)
                .single();
                
            if (error) throw error;
            if (data && data.file_content) {
                try {
                    localStorage.setItem(`pdf_content_${title}`, data.file_content);
                } catch (err) {}
                return data.file_content;
            }
        } catch (e) {
            console.warn("Supabase note content fetch error:", e);
        }
    }
    return null;
}

async function db_deleteNote(id) {
    checkSupabaseInit();
    if (useSupabase) {
        try {
            const { error } = await supabaseClient
                .from('class_notes')
                .delete()
                .eq('id', id);
            if (error) throw error;
            return true;
        } catch (e) {
            console.warn("Supabase notes delete error, falling back to local:", e);
            const db = getLocalDB();
            db.notes = db.notes.filter(note => note.id !== id);
            saveLocalDB(db);
            return true;
        }
    } else {
        const db = getLocalDB();
        db.notes = db.notes.filter(note => note.id !== id);
        saveLocalDB(db);
        return true;
    }
}

// Announcements / Notifications
async function db_getNotifications() {
    checkSupabaseInit();
    if (useSupabase) {
        try {
            const { data, error } = await supabaseClient
                .from('system_notifications')
                .select('*')
                .order('id', { ascending: false });
            if (error) throw error;
            
            if (!data || data.length === 0) {
                const seedNotifs = [
                    {
                        id: 1785944406101,
                        title: "Commencement of 3rd Year Semester II Classes",
                        content: "Academic classes for B.Tech IIIrd Year - Semester II will commence from August 10, 2026. All students must attend without fail. Check your updated timetables.",
                        date: "2026-08-01",
                        sender: "Dean Academics Office"
                    },
                    {
                        id: 1785944406102,
                        title: "JNTUK Semester Registration & Exam Fees",
                        content: "JNTUK online examination registration portal is open for B.Tech III-II Regular Exams. Last date to pay the registration fee is August 15, 2026 without fine.",
                        date: "2026-08-02",
                        sender: "Examination Cell"
                    }
                ];
                await supabaseClient.from('system_notifications').insert(seedNotifs);
                return seedNotifs;
            }
            
            return data;
        } catch (e) {
            console.warn("Supabase notifications fetch error, falling back to local:", e);
            return getLocalDB().notifications || [];
        }
    } else {
        return getLocalDB().notifications || [];
    }
}

async function db_addNotification(notif) {
    checkSupabaseInit();
    if (useSupabase) {
        try {
            const { error } = await supabaseClient
                .from('system_notifications')
                .insert([{
                    id: notif.id,
                    title: notif.title,
                    content: notif.content,
                    date: notif.date,
                    sender: notif.sender
                }]);
            if (error) throw error;
            return true;
        } catch (e) {
            console.error("Supabase notification add error:", e);
            return false;
        }
    } else {
        const db = getLocalDB();
        db.notifications.unshift(notif);
        saveLocalDB(db);
        return true;
    }
}

async function dispatchSystemNotification(title, content, sender = "Department Administration") {
    const newNotif = {
        id: Date.now() + Math.floor(Math.random() * 1000),
        title: title,
        content: content,
        date: new Date().toISOString().split('T')[0],
        sender: sender
    };
    await db_addNotification(newNotif);
    return true;
}

async function db_deleteNotification(id) {
    const db = getLocalDB();
    db.notifications = db.notifications.filter(n => n.id !== id);
    saveLocalDB(db);
    return true;
}

async function db_getSyllabus() {
    return getLocalDB().syllabus;
}

async function db_getCalendar() {
    return getLocalDB().calendar;
}

// ==========================================================================
// 4. Session & Auth Helper Tiers
// ==========================================================================
async function handlePortalLogin(role, usernameOrRollOrMobile, password) {
    const success = await db_login(role, usernameOrRollOrMobile, password);
    if (success) {
        showToast("Login successful! Redirecting...", "success");
        setTimeout(() => {
            window.location.href = `${role}-dashboard.html`;
        }, 1000);
    } else {
        showToast("Invalid credentials. Please try again.", "error");
    }
}

function checkAccess(allowedRole) {
    const currentUser = JSON.parse(localStorage.getItem("CURRENT_USER"));
    if (!currentUser) {
        window.location.href = "login.html";
        return null;
    }
    if (currentUser.role !== allowedRole) {
        window.location.href = "login.html";
        return null;
    }
    return currentUser;
}

function logout() {
    localStorage.removeItem("CURRENT_USER");
    window.location.href = "login.html";
}

// Auto-redirect active sessions away from entrance pages
(function() {
    const path = window.location.pathname;
    const page = path.substring(path.lastIndexOf('/') + 1);
    if (page === "login.html" || page === "index.html" || page === "") {
        try {
            const currentUser = JSON.parse(localStorage.getItem("CURRENT_USER"));
            if (currentUser && currentUser.role) {
                window.location.href = `${currentUser.role}-dashboard.html`;
            }
        } catch (e) {
            console.error("Error reading session for redirect: ", e);
        }
    }
})();

// ==========================================================================
// 5. Theme & Common Visual Managers
// ==========================================================================
function initTheme() {
    const savedTheme = localStorage.getItem("NRI_PORTAL_THEME") || "light";
    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
    } else {
        document.body.classList.remove("dark-theme");
    }
    updateThemeToggleIcons(savedTheme);

    // Apply role-specific color theme (Check user selected override first, then fallback to user role)
    const savedScheme = localStorage.getItem("NRI_PORTAL_SCHEME");
    if (savedScheme) {
        document.body.classList.remove("theme-student", "theme-parent", "theme-staff");
        document.body.classList.add(`theme-${savedScheme}`);
    } else {
        const currentUser = JSON.parse(localStorage.getItem("CURRENT_USER"));
        if (currentUser && currentUser.role) {
            document.body.classList.remove("theme-student", "theme-parent", "theme-staff");
            document.body.classList.add(`theme-${currentUser.role}`);
        }
    }
    
    // Update DB connection status in headers
    try {
        updateDBStatusUI();
    } catch (e) {
        console.warn("Could not update DB status UI: ", e);
    }
}

// Change and save the custom color scheme
function applyThemeScheme(scheme) {
    localStorage.setItem("NRI_PORTAL_SCHEME", scheme);
    document.body.classList.remove("theme-student", "theme-parent", "theme-staff");
    document.body.classList.add(`theme-${scheme}`);
    showToast(`Color scheme changed to ${scheme.toUpperCase()}!`, "success");
    updateThemeSelectorActive(scheme);
}

// Update the active state in UI selectors
function updateThemeSelectorActive(scheme) {
    document.querySelectorAll(".theme-select-btn").forEach(btn => {
        btn.classList.remove("active");
        const onclickAttr = btn.getAttribute("onclick");
        if (onclickAttr && onclickAttr.includes(`'${scheme}'`)) {
            btn.classList.add("active");
        }
    });
}

function toggleTheme() {
    if (document.body.classList.contains("dark-theme")) {
        document.body.classList.remove("dark-theme");
        localStorage.setItem("NRI_PORTAL_THEME", "light");
        updateThemeToggleIcons("light");
    } else {
        document.body.classList.add("dark-theme");
        localStorage.setItem("NRI_PORTAL_THEME", "dark");
        updateThemeToggleIcons("dark");
    }
}

function updateThemeToggleIcons(theme) {
    const toggles = document.querySelectorAll(".theme-toggle-btn i");
    toggles.forEach(icon => {
        if (theme === "dark") {
            icon.className = "fas fa-sun text-warning";
        } else {
            icon.className = "fas fa-moon text-primary";
        }
    });
}

async function initNavigation() {
    const toggleBtn = document.getElementById("sidebarToggle");
    const sidebar = document.getElementById("sidebar");
    
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            sidebar.classList.toggle("active");
        });
        document.addEventListener("click", (e) => {
            if (window.innerWidth < 992 && sidebar.classList.contains("active")) {
                if (!sidebar.contains(e.target) && e.target !== toggleBtn) {
                    sidebar.classList.remove("active");
                }
            }
        });
    }

    // Populate header details using async API
    const currentUser = JSON.parse(localStorage.getItem("CURRENT_USER"));
    if (currentUser) {
        const headerNameText = document.getElementById("headerUserName");
        const headerAvatarImg = document.getElementById("headerUserAvatar");
        
        if (currentUser.role === "student") {
            const data = await db_getStudent(currentUser.id);
            if (data && headerNameText && headerAvatarImg) {
                headerNameText.textContent = data.name;
                headerAvatarImg.src = data.photo;
            }
        } else if (currentUser.role === "parent") {
            const data = await db_getStudent("21IT05A1"); // Bind default child
            if (data && headerNameText && headerAvatarImg) {
                headerNameText.textContent = "Parent of " + data.name;
                headerAvatarImg.src = data.photo;
            }
        } else if (currentUser.role === "staff") {
            const data = await db_getStaff(currentUser.id);
            if (data && headerNameText && headerAvatarImg) {
                headerNameText.textContent = data.username;
                headerAvatarImg.src = data.photo;
            }
        }
    }
    
    const themeBtn = document.querySelector(".theme-toggle-btn");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);
}

// Global alert utility
function showToast(message, type = "success") {
    const existing = document.getElementById("nri-toast");
    if (existing) existing.remove();
    
    const toast = document.createElement("div");
    toast.id = "nri-toast";
    toast.style.position = "fixed";
    toast.style.bottom = "80px";
    toast.style.left = "50%";
    toast.style.transform = "translateX(-50%) translateY(10px)";
    toast.style.padding = "12px 20px";
    toast.style.borderRadius = "24px";
    toast.style.color = "#ffffff";
    toast.style.fontSize = "0.9rem";
    toast.style.fontWeight = "500";
    toast.style.zIndex = "9999";
    toast.style.boxShadow = "0 8px 32px rgba(0,0,0,0.25)";
    toast.style.display = "flex";
    toast.style.alignItems = "center";
    toast.style.gap = "10px";
    toast.style.minWidth = "280px";
    toast.style.maxWidth = "90%";
    toast.style.justifyContent = "center";
    toast.style.backdropFilter = "blur(12px)";
    toast.style.backgroundColor = "rgba(15, 23, 42, 0.92)"; // Dark Slate 900
    toast.style.border = "1px solid rgba(255, 255, 255, 0.12)";
    toast.style.transition = "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
    toast.style.opacity = "0";
    
    let color = "#10b981"; // Emerald green
    let icon = "fa-check-circle";
    if (type === "error") {
        color = "#ef4444"; // Rose red
        icon = "fa-exclamation-circle";
    } else if (type === "warning") {
        color = "#f59e0b"; // Amber yellow
        icon = "fa-exclamation-triangle";
    } else if (type === "info") {
        color = "#3a86ff"; // Sky blue
        icon = "fa-info-circle";
    }
    
    toast.style.borderLeft = `4px solid ${color}`;
    toast.innerHTML = `<i class="fas ${icon}" style="color: ${color}; font-size: 1.1rem;"></i> <span style="letter-spacing: 0.2px;">${message}</span>`;
    
    document.body.appendChild(toast);
    
    // Smooth pop entry
    setTimeout(() => {
        toast.style.opacity = "1";
        toast.style.transform = "translateX(-50%) translateY(0)";
    }, 50);
    
    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(-50%) translateY(10px)";
        setTimeout(() => toast.remove(), 300);
    }, 3200);
}

function updateDBStatusUI() {
    checkSupabaseInit();
    const badges = document.querySelectorAll("#db-status-indicator");
    badges.forEach(badge => {
        const text = badge.querySelector(".db-status-text");
        if (useSupabase) {
            badge.className = "db-status-badge connected ms-2";
            if (text) text.textContent = "Cloud DB";
        } else {
            badge.className = "db-status-badge fallback ms-2";
            if (text) text.textContent = "Offline DB";
        }
    });
}
