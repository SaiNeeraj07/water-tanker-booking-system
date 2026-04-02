const http = require("http");
const url = require("url");
const userController = require("./controllers/userController");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(200);
    res.end();
    return;
  }
  

  const parsedUrl = url.parse(req.url, true);
let path = parsedUrl.pathname.replace(/\/+$/, "");
  let body = "";

  req.on("data", (chunk) => {
    body += chunk.toString();
  });

  req.on("end", () => {
    if (path === "/api/register" && req.method === "POST") {
      userController.register(req, res, body);
    } else if (path === "/api/login" && req.method === "POST") {
      userController.login(req, res, body);
    } 
    else if (path === "/api/approve-user" && req.method === "POST") {
    userController.approveUser(req, res, body);
    }
    else if (path === "/api/admin/users" && req.method === "GET") {
    userController.getAllUsers(req, res);
    }
    else if (path === "/api/userdetails" && req.method === "GET") {
      userController.getUserDetails(req, res, parsedUrl.query);
    }
    else if (path === "/api/admin/pending-bookings" && req.method === "GET") {
      userController.getPendingBookings(req, res);
    }

    else if (path === "/api/admin/update-booking" && req.method === "POST") {
      userController.updateBooking(req, res, body);
    }

    else if (path === "/api/admin/delivery-history" && req.method === "GET") {
      userController.getDeliveryHistory(req, res);
    }
    else if (path === "/api/book-tanker" && req.method === "POST") {
      userController.bookTanker(req, res, body);
    }

    else if (path === "/api/my-bookings" && req.method === "GET") {
      userController.getMyBookings(req, res, parsedUrl.query);
    }
    else if (path === "/api/admin/update-status-only" && req.method === "POST") {
  userController.updateStatusOnly(req, res, body);
}
    else{
      res.writeHead(404);
      res.end(JSON.stringify({ error: "Route Not Found" }));
    }
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});