# NPCkart

NPCkart is a modern, high-performance e-commerce platform designed to provide a seamless shopping experience. Built with a React frontend and an Express backend, it offers robust features for product discovery, order management, and secure transactions.

## Technologies Used

### Frontend
- React 19: Core UI framework
- Vite: Build tool and development server
- React Router 7: Client-side routing
- Lucide React: Vector iconography
- CSS3: Custom styling for a premium user interface

### Backend
- Express 5: Web framework for Node.js
- CORS: Cross-Origin Resource Sharing middleware
- Node.js: Runtime environment

## Key Features
- Dynamic Product Catalog: Browse and search for products with ease.
- Integrated Shopping Cart: Add, remove, and manage items in your cart.
- Secure Checkout: Streamlined multi-step checkout process.
- Order Tracking: Real-time status updates for placed orders.
- User Profile: Manage personal information and view order history.
- Wishlist: Save favorite items for future purchase.

## Project Structure
```text
NPCkart/
├── backend/            # Express server and data persistence
│   ├── server.js       # Main server entry point
│   └── users.json      # User data storage
├── src/                # React application source code
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page-level components
│   └── data/           # Static data and mock assets
├── public/             # Static public assets
└── package.json        # Frontend dependencies and scripts
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone [repository-url]
   ```

2. Install dependencies for the frontend:
   ```bash
   npm install
   ```

3. Install dependencies for the backend:
   ```bash
   cd backend
   npm install
   cd ..
   ```

### Running the Application

1. Start the backend server:
   ```bash
   cd backend
   node server.js
   ```

2. Start the frontend development server:
   ```bash
   # In a new terminal window
   npm run dev
   ```

The application will be available at the address provided in your terminal (typically http://localhost:5173).
