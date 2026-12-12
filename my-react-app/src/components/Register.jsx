
import { useState } from "react";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    registerNumber: "",
    email: "",
    department: "",
    year: "",
    phone: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (formData.phone.length !== 10) {
      setMessage("Enter a valid 10-digit phone number.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/students/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      setMessage("Registration successful!");

      setFormData({
        name: "",
        registerNumber: "",
        email: "",
        department: "",
        year: "",
        phone: "",
        password: ""
      });

    } catch (error) {
      setMessage(error.message || "Server connection failed");
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    page: {
      minHeight: "85vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "30px 15px",
      background: "#f4f7fc"
    },
    container: {
      width: "100%",
      maxWidth: "480px",
      background: "#fff",
      padding: "35px",
      borderRadius: "12px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.08)"
    },
    heading: {
      textAlign: "center",
      color: "#2457b2",
      marginBottom: "8px"
    },
    paragraph: {
      textAlign: "center",
      color: "#777",
      marginBottom: "25px"
    },
    label: {
      display: "block",
      marginBottom: "7px",
      fontWeight: "600",
      color: "#333"
    },
    input: {
      width: "100%",
      padding: "12px",
      border: "1px solid #ccc",
      borderRadius: "6px",
      marginBottom: "18px",
      boxSizing: "border-box",
      fontSize: "15px"
    },
    button: {
      width: "100%",
      padding: "13px",
      background: "#2457b2",
      color: "#fff",
      border: "none",
      borderRadius: "6px",
      fontSize: "16px",
      fontWeight: "bold",
      cursor: "pointer"
    },
    message: {
      textAlign: "center",
      marginTop: "15px",
      fontWeight: "600"
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        <h1 style={styles.heading}>
          Student Registration
        </h1>

        <p style={styles.paragraph}>
          Create your Campus Connect account.
        </p>

        <form onSubmit={handleSubmit}>

          <label style={styles.label}>Student Name</label>
          <input
            style={styles.input}
            type="text"
            name="name"
            placeholder="Enter student name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label style={styles.label}>Register Number</label>
          <input
            style={styles.input}
            type="text"
            name="registerNumber"
            placeholder="Enter register number"
            value={formData.registerNumber}
            onChange={handleChange}
            required
          />

          <label style={styles.label}>Email Address</label>
          <input
            style={styles.input}
            type="email"
            name="email"
            placeholder="Enter email address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label style={styles.label}>Department</label>
          <select
            style={styles.input}
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          >
            <option value="">Select Department</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Information Technology">
              Information Technology
            </option>
            <option value="Artificial Intelligence">
              Artificial Intelligence
            </option>
            <option value="Commerce">Commerce</option>
            <option value="Mathematics">Mathematics</option>
            <option value="Other">Other</option>
          </select>

          <label style={styles.label}>Academic Year</label>
          <select
            style={styles.input}
            name="year"
            value={formData.year}
            onChange={handleChange}
            required
          >
            <option value="">Select Year</option>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="4th Year">4th Year</option>
          </select>

          <label style={styles.label}>Phone Number</label>
          <input
            style={styles.input}
            type="tel"
            name="phone"
            placeholder="Enter 10-digit phone number"
            value={formData.phone}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, "");
              if (value.length <= 10) {
                setFormData({
                  ...formData,
                  phone: value
                });
              }
            }}
            maxLength="10"
            required
          />

          <label style={styles.label}>Password</label>
          <input
            style={styles.input}
            type="password"
            name="password"
            placeholder="Create password"
            value={formData.password}
            onChange={handleChange}
            minLength="6"
            required
          />

          <button
            style={{
              ...styles.button,
              opacity: loading ? 0.7 : 1
            }}
            type="submit"
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </button>

        </form>

        {message && (
          <p style={{
            ...styles.message,
            color: message.toLowerCase().includes("success")
              ? "green"
              : "red"
          }}>
            {message}
          </p>
        )}

      </div>
    </div>
  );
}

export default Register;
