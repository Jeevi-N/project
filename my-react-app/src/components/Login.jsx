
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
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
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/students/login",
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
        throw new Error(data.message || "Login failed");
      }

      localStorage.setItem(
        "student",
        JSON.stringify(data.student)
      );

      setMessage("Login successful!");

      navigate("/dashboard");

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
      background: "#f4f7fc",
      padding: "20px"
    },
    container: {
      width: "100%",
      maxWidth: "420px",
      background: "#fff",
      padding: "35px",
      borderRadius: "12px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.08)"
    },
    heading: {
      textAlign: "center",
      color: "#2457b2"
    },
    paragraph: {
      textAlign: "center",
      color: "#777",
      marginBottom: "25px"
    },
    label: {
      display: "block",
      marginBottom: "7px",
      fontWeight: "600"
    },
    input: {
      width: "100%",
      padding: "12px",
      border: "1px solid #ccc",
      borderRadius: "6px",
      marginBottom: "20px",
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
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        <h1 style={styles.heading}>Student Login</h1>

        <p style={styles.paragraph}>
          Welcome back to Campus Connect!
        </p>

        <form onSubmit={handleSubmit}>

          <label style={styles.label}>Email Address</label>

          <input
            style={styles.input}
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label style={styles.label}>Password</label>

          <input
            style={styles.input}
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button
            style={styles.button}
            type="submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        {message && (
          <p style={{
            textAlign: "center",
            marginTop: "15px",
            color: message.includes("successful") ? "green" : "red"
          }}>
            {message}
          </p>
        )}

      </div>
    </div>
  );
}

export default Login;
