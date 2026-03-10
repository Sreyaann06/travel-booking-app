# Travel Booking and Destination Explorer

The Travel Booking and Destination Explorer is a Single Page Application (SPA) that allows users to browse travel destinations, explore specific travel packages, and book trips online.

This project was built with **Angular 18**, utilizing **Angular Material UI** components for a premium aesthetic, and leverages a mock JSON backend API for data management.

## Features

- **Destination Explorer:** View a curated grid of popular global destinations with images, descriptions, and ratings.
- **Package Details:** Deep-dive into specific travel packages for each destination, viewing comprehensive daily itineraries and pricing.
- **Booking System:** A robust checkout form utilizing Angular Reactive Forms and custom validators to seamlessly book travel.
- **User Dashboard:** A personal portal detailing the user's past and upcoming booked packages.

## Technologies Used

- **Framework:** Angular 18
- **Language:** TypeScript
- **Styling:** Vanilla CSS, standard Angular Material themes, and 'Outfit' typography
- **Components:** Angular Material UI (Cards, Tables, Forms, Datepickers, Buttons, Toolbars)
- **Data Management:** RxJS Observables, `HttpClient`
- **Mock Backend:** `json-server` (providing `/destinations`, `/packages`, and `/bookings` endpoints)

## Prerequisites

Before running the project locally, ensure you have the following installed:
- [Node.js](https://nodejs.org/en/) (v18.x or newer recommended)
- [npm](https://www.npmjs.com/) (comes out of the box with Node.js)
- [Angular CLI](https://angular.io/cli) (optional, but recommended for development)

## Installation & Setup

1. **Clone the repository** (if from GitHub):
   ```bash
   git clone <your-repo-url>
   cd travel-booking-app
   ```

2. **Install all dependencies:**
   ```bash
   npm install
   ```

## Running the Application Locally

The application requires both the frontend Angular app and the mock backend JSON Server to be running simultaneously.

**Step 1: Start the Backend API**
Open a terminal in the project root directory and run:
```bash
npm run start:backend
```
*(This starts the JSON server locally at `http://localhost:3000`)*

**Step 2: Start the Angular Frontend**
Open a *second, separate terminal* in the project root directory and run:
```bash
npm run start
```
*(This complies the application and serves it locally, typically at `http://localhost:4200`)*

Open your browser and navigate to the port specified in the terminal output to use the app!

## Architecture

- **Presentation Layer:** Modular Angular components driving UI views and forms.
- **Service Layer:** `TravelService` handling cross-component business logic and managing REST API calls using RxJS HTTP Client.
- **Data Layer:** `db.json` acting as a mock database simulated live by JSON Server.
