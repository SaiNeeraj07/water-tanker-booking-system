import "./Admin.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const Admin = () => {
  const [activeSection, setActiveSection] = useState("users");

  const [users, setUsers] = useState([]);
  const [tankerRequests, setTankerRequests] = useState([]);
  const [deliveryHistory, setDeliveryHistory] = useState([]);

  const [selectedReq, setSelectedReq] = useState(null);
  const [deliveryStatus, setDeliveryStatus] = useState("");

  const [assignedTanker, setAssignedTanker] = useState("");
const [assignedDriver, setAssignedDriver] = useState("");

  
  const loadUsers = async () => {
    const res = await axios.get("http://127.0.0.1:5000/api/admin/users");
    setUsers(res.data || []);
  };

 
  const loadTankerRequests = async () => {
    const res = await axios.get("http://127.0.0.1:5000/api/admin/pending-bookings");
    setTankerRequests(res.data || []);
  };

  
  const loadDeliveryHistory = async () => {
    const res = await axios.get("http://127.0.0.1:5000/api/admin/delivery-history");
    setDeliveryHistory(res.data || []);
  };

  useEffect(() => {
    loadUsers();
    loadTankerRequests();
  }, []);
const updateBooking = async () => {
  if (!assignedTanker || !assignedDriver) {
    alert("All fields required");
    return;
  }

  await axios.post("http://127.0.0.1:5000/api/admin/update-booking", {
    booking_id: selectedReq.id,
    tanker: assignedTanker,
    driver: assignedDriver,
    status: "approved",   
  });

  alert("Tanker Assigned Successfully");

  setSelectedReq(null);
  setAssignedTanker("");
  setAssignedDriver("");

  loadTankerRequests();
  loadDeliveryHistory();
};
  
  const approveUser = async (username) => {
    await axios.post("http://127.0.0.1:5000/api/approve-user", { username });
    loadUsers();
  };

  
  const updateStatusOnly = async () => {
    if (!deliveryStatus) {
      alert("Select status");
      return;
    }

    await axios.post("http://127.0.0.1:5000/api/admin/update-status-only", {
      booking_id: selectedReq.id,
      status: deliveryStatus,
    });

    alert("Status Updated Successfully");

    setSelectedReq(null);
    setDeliveryStatus("");
    loadDeliveryHistory();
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
        <div className="adminPage-layout">

         
          <aside className="adminPage-sidebar">
            <button
              className={activeSection === "users" ? "active" : ""}
              onClick={() => setActiveSection("users")}
            >
              Users
            </button>

            <button
              className={activeSection === "tanker" ? "active" : ""}
              onClick={() => setActiveSection("tanker")}
            >
              Tanker Requests
            </button>

            <button
              className={activeSection === "history" ? "active" : ""}
              onClick={() => {
                setActiveSection("history");
                loadDeliveryHistory();
              }}
            >
              Delivery History
            </button>
          </aside>

          
          <section className="adminPage-content">

           
            {activeSection === "users" && (
              <>
                <h2>User Details</h2>
                <table className="adminPage-table">
                  <thead>
                    <tr>
                      <th>Username</th>
                      <th>Email</th>
                      <th>Mobile</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u, i) => (
                      <tr key={i}>
                        <td>{u.username}</td>
                        <td>{u.email}</td>
                        <td>{u.mobile}</td>
                        <td>{u.status}</td>
                        <td>
                          {u.status === "pending" ? (
                            <button
                              className="adminPage-approveBtn"
                              onClick={() => approveUser(u.username)}
                            >
                              Approve
                            </button>
                          ) : "Approved"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}

           
            {activeSection === "tanker" && (
              <>
                <h2>Pending Tanker Requests</h2>
                <table className="adminPage-table">
                              <thead>
                <tr>
                  <th>User</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
                 <tbody>
                  {tankerRequests.length === 0 ? (
                    <tr>
                      <td colSpan="5">No pending requests</td>
                    </tr>
                  ) : (
                    tankerRequests.map((req, i) => (
                      <tr key={i}>
                        <td>{req.username}</td>
                        <td>{req.delivery_date}</td>
                        <td>{req.delivery_time}</td>
                        <td>{req.status}</td>
                        <td>
                          <button
                            className="adminPage-editBtn"
                            onClick={() => {
                              setSelectedReq(req);
                              setActiveSection("tanker");
                            }}
                          >
                            Manage
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
                </table>
                {selectedReq && (
                <div className="adminPage-formBox">
                  <h2>Assign Tanker & Driver</h2>

                  <div className="adminPage-form">
                    <input
                      placeholder="Tanker Number"
                      value={assignedTanker}
                      onChange={(e) => setAssignedTanker(e.target.value)}
                    />

                    <input
                      placeholder="Driver Name"
                      value={assignedDriver}
                      onChange={(e) => setAssignedDriver(e.target.value)}
                    />

                    <button onClick={updateBooking}>
                      Confirm & Approve
                    </button>
                  </div>
                </div>
              )}
              </>
            )}

            
            {activeSection === "history" && (
              <>
                <h2>Delivery History</h2>

                <table className="adminPage-table">
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Date</th>
                      <th>Tanker</th>
                      <th>Driver</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {deliveryHistory.length === 0 ? (
                      <tr>
                        <td colSpan="6">No deliveries yet</td>
                      </tr>
                    ) : (
                      deliveryHistory.map((d, i) => (
                        <tr key={i}>
                          <td>{d.username}</td>
                          <td>{d.delivery_date}</td>
                          <td>{d.tanker}</td>
                          <td>{d.driver}</td>
                          <td>{d.status}</td>
                          <td>
                            {d.status !== "delivered" && (
                              <button
                                className="adminPage-editBtn"
                                onClick={() => setSelectedReq(d)}
                              >
                                Update Status
                              </button>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>

                
                {selectedReq && (
                  <div className="adminPage-formBox">
                    <h2>Update Delivery Status</h2>
                    <div className="adminPage-form">

                     <select
                      value={deliveryStatus}
                      onChange={(e) => setDeliveryStatus(e.target.value)}
                    >
                      <option value="">Select Status</option>

                      {selectedReq?.status === "approved" && (
                        <option value="in_transit">In Transit</option>
                      )}

                      {selectedReq?.status === "in_transit" && (
                        <option value="delivered">Delivered</option>
                      )}

                    </select>

                      <button onClick={updateStatusOnly}>
                        Update Status
                      </button>

                    </div>
                  </div>
                )}

              </>
            )}

          </section>

          <div className="bubble-area">
            <div className="float-text">ADMIN</div>
            <div className="float-text">ADMIN</div>
            <div className="float-text">ADMIN</div>
            <div className="float-text">ADMIN</div>
            <div className="float-text">ADMIN</div>
          </div>

        </div>
      </main>

      <footer>
        <h4>© 2026 All Rights Reserved SAK Informatics</h4>
      </footer>
    </>
  );
};

export default Admin;