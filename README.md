# Ecommerce Dashboard - ReactJS

A modern **ReactJS** ecommerce dashboard application that provides detailed analytics and order management features. This dashboard includes an interactive **Order List** with search, sorting, and filter functionalities, and supports both **light and dark themes** for a better user experience.

---
## Live preview
https://juspay-project-1.vercel.app/

## Design Decisions, Challenges, and Improvements

### Design Decisions
- **Table:** Used **Material-UI Table** for the Order List because it provides a clean and responsive structure, built-in accessibility, and easy integration with React.
- **Styling:** Combined **Tailwind CSS** with Material-UI to achieve a modern and consistent design while keeping utility-first styling for rapid UI development.
- **Charts:** Chose **Chart.js** for displaying analytics data due to its simplicity, customization options, and smooth integration with React.

### Challenges
- **Implementing Charts:** This was my first time integrating charts in a React project. Configuring line charts with smooth curves, custom tooltips, and handling different datasets required experimentation and learning.
- **Theme Support:** Ensuring that both light and dark themes worked seamlessly across tables, charts, and components needed careful consideration of colors and styles.

### Improvements Made
- Added **search, filter, and sorting functionality** to the order list to enhance usability.
- Implemented **light and dark themes** to improve user experience.
- Optimized charts for better visualization with smooth curves, hover effects, and different dataset styling.


## Features

- **Dashboard Analytics:** View comprehensive statistics and trends for your ecommerce platform.
- **Order List:**
  - **Search:** Quickly find orders by user, project, order ID, or status.
  - **Sorting:** Sort orders in ascending or descending order.
  - **Filter:** Filter orders by status (e.g., in progress, complete, pending, approved, rejected).
- **Theme Support:** Toggle between **light** and **dark** modes for comfortable viewing.
- **Responsive Design:** Fully responsive layout for desktop and mobile screens.

---

## Installation

Since the project uses **React 19.1.1**, run the following command to install dependencies:

```bash
npm install --legacy-peer-deps
