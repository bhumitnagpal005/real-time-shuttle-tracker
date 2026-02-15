# 🚍 Real-Time Shuttle Tracking System

A real-time shuttle tracking system built using MERN stack and WebSockets.

## Features

- Live location tracking using Socket.io
- Smooth animated marker movement
- Real-time passenger capacity updates
- Board and Leave functionality
- Multi-client synchronization

## Tech Stack

Frontend:
- React.js
- Leaflet.js
- Socket.io Client

Backend:
- Node.js
- Express.js
- Socket.io

## Architecture

- Driver sends GPS coordinates
- Backend broadcasts updates
- Students receive real-time updates
- Capacity synchronized across clients
