import "./Login.css";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [msgType, setMsgType] = useState("");
  const [data, setData] = useState({
    username: "",
    password: "",
  });

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(
      "http://127.0.0.1:5000/api/login",
      data
    );

    if (res.data.error) {
      setMsgType("error");
      setMessage(res.data.error);
      return;
    }

    if (res.data.role === "admin") {
  localStorage.setItem("username", res.data.username);
  localStorage.setItem("role", "admin");
  localStorage.setItem("isLoggedIn", "true");   
  navigate("/admin");
  return;
}

if (res.data.role === "user") {
  localStorage.setItem("username", res.data.username);
  localStorage.setItem("role", "user");
  localStorage.setItem("isLoggedIn", "true");   
  navigate("/user");
  return;
}

  } catch (err) {
    setMsgType("error");
    setMessage("Server Error. Try again later.");
  }
};

  return (
    <>
      <main>
        <h2 id="log-h2">Login</h2>
        <div className="bubble-area">
    <div className="float-text">Water Tanker Booking System</div>
    <div className="float-text">Water Tanker Booking System</div>
    <div className="float-text">Water Tanker Booking System</div>
    <div className="float-text">Water Tanker Booking System</div>
    <div className="float-text">Water Tanker Booking System</div>
    </div>
       <div className="error-msg">
        {message && (
          <p className={`msg ${msgType}`} style={{ textAlign: "center" }}>
            {message}
          </p>
        )}
       </div>
        

        <form onSubmit={handleSubmit}>
          <div>
            <label>Name:</label>
            <input
              name="username"
              autoFocus
              placeholder="Enter User Name"
              type="text"
              onChange={(e) =>
                setData({ ...data, username: e.target.value })
              }
              required
            />
          </div>

          <div>
            <label>Password:</label>
            <input
              name="password"
              type="password"
              placeholder="Enter Password"
              onChange={(e) =>
                setData({ ...data, password: e.target.value })
              }
              required
            />
          </div>

          <button type="submit" id="log-btn">
            Submit
          </button>
        </form>
      </main>
       <footer>
        <h4>&copy; 2026 All Rights Reserved SAK Informatics</h4>
      </footer>
      
    </>
  );
};

export default Login;
