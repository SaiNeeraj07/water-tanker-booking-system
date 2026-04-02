CREATE DATABASE WaterTankerBooking ;
USE WaterTankerBooking ;

CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(100) UNIQUE,
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    mobile VARCHAR(10) UNIQUE,
    address TEXT,
    role VARCHAR(20) DEFAULT 'user',
    status VARCHAR(20) DEFAULT 'pending'
);
CREATE TABLE bookings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(100),
    delivery_date DATE,
    delivery_time VARCHAR(20),
    tanker VARCHAR(50),
    driver VARCHAR(100),
    status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);