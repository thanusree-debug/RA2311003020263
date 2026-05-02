# Notification System

## Overview
This project is a simple notification system built as part of the campus evaluation. It includes a logging middleware, backend logic to process notifications, and a frontend to display them.

The project is divided into three parts:
1. Logging Middleware
2. Stage 1 (Backend)
3. Stage 2 (Frontend)

---

## Features

### Logging Middleware
- Created a reusable logging function
- Sends logs to the given API
- Used throughout both backend and frontend
- Supports different log levels like info, debug, error, etc.

---

### Stage 1 (Backend)
- Fetches notifications from the API
- Assigns priority based on type:
  - Placement = 3
  - Result = 2
  - Event = 1
- Sorts notifications by priority and latest timestamp
- Returns the top 10 notifications

---

### Stage 2 (Frontend)
- Built using React
- Displays all notifications
- Shows top 10 priority notifications
- Allows filtering by type (Event, Result, Placement)
- Marks notifications as viewed when clicked
- Designed to be responsive

---

## Logging
Logging is used across the application to track:
- API calls
- Data processing steps
- Sorting logic
- User actions
- Errors

Example:
```js
Log("backend", "info", "service", "Sorting notifications");
