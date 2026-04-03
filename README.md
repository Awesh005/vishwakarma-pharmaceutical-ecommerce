# Vishwakarma Pharmaceutical Ecommerce

A responsive pharmaceutical ecommerce frontend built with React, TypeScript, and Vite. The project includes customer shopping flows, prescription-based ordering, and an admin dashboard experience for managing products, orders, and approvals.

## Overview

This project is currently a frontend-first demo application. Product data, cart state, users, orders, prescriptions, and payments are handled with mock data plus browser `localStorage`, which makes it easy to run locally and review the full UI flow without setting up a backend.

## Features

- Customer storefront with home, about, contact, login, and signup pages
- Product listing by category with product detail pages
- Cart, checkout, address selection, order review, payment, and order success flows
- Prescription upload flow for products that require approval
- Customer profile and order history pages
- Admin dashboard with order monitoring and prescription approval flow
- Product create, update, and delete controls in the admin area
- Persistent demo state using browser `localStorage`

## Product Categories

- Spagiric Medicine
- Dilution Medicine
- Compound Medicine
- Patient Medicine
- Special Medicines
- Tonics & Syrups

## Tech Stack

- React 19
- TypeScript
- Vite
- React Router
- Tailwind CSS 4
- Lucide React
- Motion

## Project Structure

```text
src/
  components/
    admin/
    common/
    customer/
  context/
  data/
  pages/
    admin/
    customer/
  types.ts
public/
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

The app runs on `http://localhost:3000`.

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

### Type-check the project

```bash
npm run lint
```

## Demo Behavior

- The app uses seeded mock data for products, orders, prescriptions, and payments
- User activity is saved in browser `localStorage`
- Refreshing the browser keeps your demo session data
- Clearing browser storage resets the app back to its seeded state

## Available Routes

### Customer

- `/`
- `/about`
- `/contact`
- `/products`
- `/product/:id`
- `/cart`
- `/checkout`
- `/address`
- `/prescription`
- `/order-review`
- `/payment`
- `/order-success`
- `/my-profile`
- `/my-orders`
- `/orders/:id`
- `/login`
- `/signup`

### Admin

- `/admin`
- `/admin/dashboard`
- `/admin/products`
- `/admin/add-product`
- `/admin/orders`
- `/admin/prescriptions`
- `/admin/payments`
- `/admin/stock`
- `/admin/customers`
- `/admin/reports`

## Notes

- This repository does not currently include a production backend or database integration
- Payment flow is UI-driven for demo purposes
- Prescription approval and order lifecycle are simulated in the frontend state
- `.env.example` exists from the original template, but the current app flow does not depend on active API keys for local use

## Future Improvements

- Connect the storefront to a real API and database
- Add authentication and role-based route protection
- Replace demo payments with a real payment gateway
- Add search, filtering, and inventory sync
- Add automated tests and deployment documentation

## License

This project is provided for internal development and demonstration purposes unless your team defines a separate license.
