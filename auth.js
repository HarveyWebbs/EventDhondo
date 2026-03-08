// routes/auth.js
const express = require('express');
const router = express.Router();
const { sql, poolPromise } = require('./db'); // Adjust path to your db connection

// Task 1: POST /api/auth/register
router.post('/register', async (req, res) => {
    try {
        // Extracting data sent by Frontend Dev (Register.js)
        const { name, email, password, departmentId, interestIds } = req.body;
        
        const pool = await poolPromise;
        const request = pool.request();

        // Bind parameters to the Stored Procedure (sp_RegisterStudent)
        request.input('Name', sql.VarChar, name);
        request.input('Email', sql.VarChar, email);
        request.input('Password', sql.VarChar, password); // Note: In later sprints, use bcrypt to hash this!
        request.input('DepartmentID', sql.Int, departmentId);
        
        // Execute the procedure provided by Hamid (SQL Lead)
        const result = await request.execute('sp_RegisterStudent');

        // Note: Depending on how Hamid wrote the SP, you might need to handle the interestIds here too
        
        res.status(201).json({ 
            success: true, 
            message: "Student registered successfully!" 
        });

    } catch (err) {
        console.error("Registration Error:", err);
        res.status(500).json({ success: false, message: "Server Error during registration", error: err.message });
    }
});

// Task 3: POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const pool = await poolPromise;
        
        // Query to verify credentials. 
        const result = await pool.request()
            .input('Email', sql.VarChar, email)
            .input('Password', sql.VarChar, password)
            .query('SELECT UserID, Role FROM Users WHERE Email = @Email AND PasswordHash = @Password');

        if (result.recordset.length > 0) {
            const user = result.recordset[0];
            // Returning UserID so Frontend Dev can save it to localStorage (Task 2 for Frontend)
            res.status(200).json({ 
                success: true, 
                message: "Login successful", 
                userId: user.UserID,
                role: user.Role
            });
        } else {
            res.status(401).json({ success: false, message: "Invalid email or password" });
        }
    } catch (err) {
    console.error("DEBUG LOGIN ERROR:", err); // ADD THIS LINE
    res.status(500).json({ success: false, message: "Server Error", error: err.message });
}
});

module.exports = router;