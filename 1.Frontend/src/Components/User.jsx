import "./User.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const User = () => {
  const [user, setUser] = useState(null);
  const [section, setSection] = useState("crop");

  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");
  const [bookings, setBookings] = useState([]);

  
  const loadUser = async () => {
    const username = localStorage.getItem("username");
    const res = await axios.get(
      `http://127.0.0.1:5000/api/userdetails?username=${username}`
    );
    if (res.data.user) setUser(res.data.user);
  };

  useEffect(() => {
    loadUser();
  }, []);

  
  const submitTankerRequest = async () => {
    if (!deliveryDate || !deliveryTime) {
      alert("All fields required");
      return;
    }

    await axios.post("http://127.0.0.1:5000/api/book-tanker", {
      username: user.username,
      delivery_date: deliveryDate,
      delivery_time: deliveryTime,
    });

    alert("Tanker request submitted successfully");

    setDeliveryDate("");
    setDeliveryTime("");
  };

  
  const loadBookings = async () => {
    if (!user) return;

    const res = await axios.get(
      `http://127.0.0.1:5000/api/my-bookings?username=${user.username}`
    );
    setBookings(res.data || []);
  };

  return (
    <>
      <header>
        <div id="brand-name">
          <h1>Water Tanker Booking System</h1>
        </div>
        <div className="components">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/login">Logout</NavLink>
        </div>
      </header>

      <main>
        <div className="user-layout">

        
          <aside className="user-sidebar">

            <button
              className={section === "crop" ? "active" : ""}
              onClick={() => setSection("crop")}
            >
              Book Tanker
            </button>

            <button
              className={section === "response" ? "active" : ""}
              onClick={() => {
                setSection("response");
                loadBookings();
              }}
            >
              Track Delivery
            </button>

            <button
              className={section === "profile" ? "active" : ""}
              onClick={() => setSection("profile")}
            >
              My Profile
            </button>

          </aside>

       
          <section className="user-content">

           
            {section === "crop" && (
              <>
                <h2>Place Tanker Request</h2>

                <div className="user-box">
                  <input
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                  />

                  <input
                    type="time"
                    value={deliveryTime}
                    onChange={(e) => setDeliveryTime(e.target.value)}
                  />

                  <button onClick={submitTankerRequest}>
                    Submit Request
                  </button>
                </div>
              </>
            )}

           
            {section === "response" && (
              <>
                <h2>Track Delivery</h2>

                <table className="user-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Tanker</th>
                      <th>Driver</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.length === 0 ? (
                      <tr>
                        <td colSpan="5">No bookings yet</td>
                      </tr>
                    ) : (
                      bookings.map((b, i) => (
                        <tr key={i}>
                          <td>{b.delivery_date}</td>
                          <td>{b.delivery_time}</td>
                          <td>{b.tanker || "-"}</td>
                          <td>{b.driver || "-"}</td>
                          <td>{b.status}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </>
            )}

           
            {section === "profile" && user && (
              <div className="user-box">
                <h2>My Profile</h2>
                <table className="user-table">
                  <tbody>
                    <tr>
                      <th>Username</th>
                      <td>{user.username}</td>
                    </tr>
                    <tr>
                      <th>Email</th>
                      <td>{user.email}</td>
                    </tr>
                    <tr>
                      <th>Mobile</th>
                      <td>{user.mobile}</td>
                    </tr>
                    <tr>
                      <th>Address</th>
                      <td>{user.address}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

          </section>

       
          <div className="bubble-area">
            <div className="float-text">{user?.username}</div>
            <div className="float-text">{user?.username}</div>
            <div className="float-text">{user?.username}</div>
            <div className="float-text">{user?.username}</div>
            <div className="float-text">{user?.username}</div>
          </div>

        </div>
      </main>

      <footer>
        <h4>© 2026 All Rights Reserved SAK Informatics</h4>
      </footer>
    </>
  );
};

export default User;