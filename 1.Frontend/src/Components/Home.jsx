import "./Home.css"
import { NavLink } from "react-router-dom";

const Home = () => {
  return (
    <>
      <main>


        <div id="para-div1">
          <h2>Smart Municipal Water Delivery Management</h2>

          <p>
            Our system enables citizens to easily book municipal water tankers,
            track delivery status in real-time, and receive efficient service.
            Admins can manage tanker assignments, allocate drivers, and monitor
            delivery workflow seamlessly.
          </p>

          <div className="home-features">

            <div className="home-card">
              <h4>Book Tanker</h4>
              <p>Schedule tanker delivery by selecting preferred date and time.</p>
            </div>

            <div className="home-card">
              <h4>Track Delivery</h4>
              <p>Monitor your tanker request status from approval to delivery.</p>
            </div>

            <div className="home-card">
              <h4>Admin Control</h4>
              <p>Assign tankers, drivers and manage delivery lifecycle.</p>
            </div>

          </div>

        </div>

        <div className="bubble-area">
          <div className="float-text">Water Tanker Booking System</div>
          <div className="float-text">Water Tanker Booking System</div>
          <div className="float-text">Water Tanker Booking System</div>
          <div className="float-text">Water Tanker Booking System</div>
          <div className="float-text">Water Tanker Booking System</div>
        </div>

      </main>

      <footer>
        <h4>© 2026 All Rights Reserved SAK Informatics</h4>
      </footer>
    </>
  );
};

export default Home;