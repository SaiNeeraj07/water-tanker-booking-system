const db = require("../db");

exports.register = (req, res, body) => {
  const data = JSON.parse(body);

  if (data.password !== data.confirm_password) {
    res.end(JSON.stringify({ error: "Passwords do not match" }));
    return;
  }

  const sql =
    "INSERT INTO users (username, email, password, mobile, address) VALUES (?, ?, ?, ?, ?)";

  db.query(
    sql,
    [data.username, data.email, data.password, data.mobile, data.address],
    (err) => {

      if (err) {

        if (err.code === "ER_DUP_ENTRY") {

          if (err.sqlMessage.includes("username")) {
            res.end(JSON.stringify({ error: "Username already taken" }));
          }
          else if (err.sqlMessage.includes("email")) {
            res.end(JSON.stringify({ error: "Email already registered" }));
          }
          else if (err.sqlMessage.includes("mobile")) {
            res.end(JSON.stringify({ error: "Mobile number already registered" }));
          }
          else {
            res.end(JSON.stringify({ error: "Duplicate entry" }));
          }

        } else {
          res.end(JSON.stringify({ error: "Database error" }));
        }

      } else {

        res.end(JSON.stringify({
          success: "Registration successful. Wait for admin approval."
        }));

      }

    }
  );
};
exports.login = (req, res, body) => {
  const data = JSON.parse(body);
  if (data.username === "admin" && data.password === "admin") {

  const checkAdmin = "SELECT * FROM users WHERE username='admin'";

  db.query(checkAdmin, (err, result) => {

    if (err) {
      console.log(err);
      res.end(JSON.stringify({ error: "Database error" }));
      return;
    }

    if (!result || result.length === 0) {

      const insertAdmin = `
        INSERT INTO users (username, email, password, mobile, address, role, status)
        VALUES ('admin', 'admin@gmail.com', 'admin','1234567899','HYD','admin','approved')
      `;

      db.query(insertAdmin, (err2) => {

        if (err2) {
          console.log(err2);
          res.end(JSON.stringify({ error: "Admin creation failed" }));
          return;
        }

        res.end(JSON.stringify({
          username: "admin",
          role: "admin"
        }));

      });

    } else {

      res.end(JSON.stringify({
        username: "admin",
        role: "admin"
      }));

    }

  });

  return;
}

  const sql = "SELECT * FROM users WHERE username=?";

  db.query(sql, [data.username], (err, result) => {

    if (result.length === 0) {
      res.end(JSON.stringify({ error: "Invalid Credentials" }));
      return;
    }
    const user = result[0];

    if (user.password !== data.password) {
      res.end(JSON.stringify({ error: "Invalid Credentials" }));
      return;
    }
  
    if (user.status !== "approved") {
      res.end(JSON.stringify({ error: "Awaiting admin approval" }));
      return;
    }
  
res.end(JSON.stringify({
  username: user.username,
  role: user.role === "admin" ? "admin" : "user"
}));

  });
};

exports.approveUser = (req, res, body) => {
  const data = JSON.parse(body);

  const sql = "UPDATE users SET status='approved' WHERE username=?";

  db.query(sql, [data.username], (err) => {
    if (err) {
      res.end(JSON.stringify({ error: "Error approving user" }));
    } else {
      res.end(JSON.stringify({ success: "User approved successfully" }));
    }
  });
};
exports.getAllUsers = (req, res) => {
  const sql = "SELECT username, email, mobile, status FROM users WHERE role='user'";

  db.query(sql, (err, result) => {
    res.end(JSON.stringify(result));
  });
};
exports.getUserDetails = (req, res, query) => {
  const username = query.username;

  const sql = "SELECT username, email, mobile, address FROM users WHERE username=?";

  db.query(sql, [username], (err, result) => {

    if (err || result.length === 0) {
      res.end(JSON.stringify({ user: null }));
      return;
    }

    res.end(JSON.stringify({ user: result[0] }));
  });
};
exports.getPendingBookings = (req, res) => {
  const sql = `
    SELECT 
      id,
      username,
      DATE_FORMAT(delivery_date, '%Y-%m-%d') AS delivery_date,
      delivery_time,
      tanker,
      driver,
      status
    FROM bookings
    WHERE status = 'pending'
    ORDER BY created_at DESC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      res.end(JSON.stringify([]));
    } else {
      res.end(JSON.stringify(result));
    }
  });
};

exports.updateBooking = (req, res, body) => {
  const data = JSON.parse(body);

  const sql = `
    UPDATE bookings 
    SET tanker = ?, driver = ?, status = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [data.tanker, data.driver, data.status, data.booking_id],
    (err) => {
      if (err) {
        res.end(JSON.stringify({ error: "Update failed" }));
      } else {
        res.end(JSON.stringify({ success: "Booking updated successfully" }));
      }
    }
  );
};

exports.getDeliveryHistory = (req, res) => {
  const sql = `
    SELECT 
      id,
      username,
      DATE_FORMAT(delivery_date, '%Y-%m-%d') AS delivery_date,
      delivery_time,
      tanker,
      driver,
      status
    FROM bookings
    WHERE status != 'pending'
    ORDER BY created_at DESC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      res.end(JSON.stringify([]));
    } else {
      res.end(JSON.stringify(result));
    }
  });
};

exports.bookTanker = (req, res, body) => {
  const data = JSON.parse(body);

  const sql = `
    INSERT INTO bookings (username, delivery_date, delivery_time)
    VALUES (?, ?, ?)
  `;

  db.query(
    sql,
    [data.username, data.delivery_date, data.delivery_time],
    (err) => {
      if (err) {
        res.end(JSON.stringify({ error: "Booking failed" }));
      } else {
        res.end(JSON.stringify({ success: "Booking successful" }));
      }
    }
  );
};

exports.getMyBookings = (req, res, query) => {
  const sql = `
    SELECT 
      id,
      username,
      DATE_FORMAT(delivery_date, '%Y-%m-%d') AS delivery_date,
      delivery_time,
      tanker,
      driver,
      status
    FROM bookings
    WHERE username = ?
    ORDER BY created_at DESC
  `;

  db.query(sql, [query.username], (err, result) => {
    if (err) {
      res.end(JSON.stringify([]));
    } else {
      res.end(JSON.stringify(result));
    }
  });
};
exports.updateStatusOnly = (req, res, body) => {
  const data = JSON.parse(body);

  
  const getSql = "SELECT status FROM bookings WHERE id = ?";

  db.query(getSql, [data.booking_id], (err, result) => {
    if (err || result.length === 0) {
      res.end(JSON.stringify({ error: "Booking not found" }));
      return;
    }

    const currentStatus = result[0].status;
    const newStatus = data.status;

   
    let allowed = false;

    if (currentStatus === "approved" && newStatus === "in_transit") {
      allowed = true;
    }

    if (currentStatus === "in_transit" && newStatus === "delivered") {
      allowed = true;
    }

    if (!allowed) {
      res.end(JSON.stringify({ error: "Invalid status transition" }));
      return;
    }
    const updateSql = "UPDATE bookings SET status = ? WHERE id = ?";

    db.query(updateSql, [newStatus, data.booking_id], (err2) => {
      if (err2) {
        res.end(JSON.stringify({ error: "Status update failed" }));
      } else {
        res.end(JSON.stringify({ success: "Status updated successfully" }));
      }
    });
  });
};