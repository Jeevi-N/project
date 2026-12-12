
// const express = require("express");
// const router = express.Router();

// const Student = require("../models/Student");

// // Student Registration
// router.post("/register", async (req, res) => {
//   try {
//     const {
//       name,
//       registerNumber,
//       email,
//       department,
//       year,
//       phone,
//       password
//     } = req.body;

//     const existingStudent = await Student.findOne({
//       $or: [{ email }, { registerNumber }]
//     });

//     if (existingStudent) {
//       return res.status(400).json({
//         message: "Email or Register Number already exists"
//       });
//     }

//     const student = await Student.create({
//       name,
//       registerNumber,
//       email,
//       department,
//       year,
//       phone,
//       password
//     });

//     res.status(201).json({
//       message: "Student registered successfully",
//       student
//     });

//   } catch (error) {
//     res.status(500).json({
//       message: error.message
//     });
//   }
// });

// module.exports = router;


const express = require("express");
const bcrypt = require("bcryptjs");
const Student = require("../models/Student");

const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const {
      name,
      registerNumber,
      email,
      department,
      year,
      phone,
      password
    } = req.body;

    if (
      !name || !registerNumber || !email ||
      !department || !year || !phone || !password
    ) {
      return res.status(400).json({
        message: "Please fill all fields"
      });
    }

    const existingStudent = await Student.findOne({
      $or: [
        { email: email.toLowerCase() },
        { registerNumber }
      ]
    });

    if (existingStudent) {
      return res.status(409).json({
        message: "Email or Register Number already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const student = new Student({
      name,
      registerNumber,
      email: email.toLowerCase(),
      department,
      year,
      phone,
      password: hashedPassword
    });

    await student.save();

    res.status(201).json({
      message: "Registration successful"
    });

  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({
      message: "Registration failed"
    });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const student = await Student.findOne({
      email: email.toLowerCase()
    });

    if (!student) {
      return res.status(401).json({
        message: "Student not found"
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      student.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Incorrect password"
      });
    }

    res.status(200).json({
      message: "Login successful",
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        registerNumber: student.registerNumber,
        department: student.department,
        year: student.year
      }
    });

  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({
      message: "Login failed"
    });
  }
});
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password required"
      });
    }

    const student = await Student.findOne({
      email: email.toLowerCase()
    });

    if (!student) {
      return res.status(401).json({
        message: "Student not found"
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      student.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Incorrect password"
      });
    }

    return res.status(200).json({
      message: "Login successful",
      student: {
        id: student._id,
        name: student.name,
        email: student.email
      }
    });

  } catch (error) {
    console.error("Login Error:", error);

    return res.status(500).json({
      message: "Login failed"
    });
  }
});
module.exports = router;

