A sleek, modern web application for discovering Pokémon and building your personal collection, built with React and featuring a futuristic "glassmorphism" UI.

Check out the live demo here: [DexxPoke Live](https://dexxpoke.netlify.app/)

## About The Project

This project was built to showcase modern frontend development skills. It's a fully responsive Pokémon Pokédex that allows users to browse through hundreds of Pokémon with infinite scrolling, view their stats, and save their favorites to a personal, re-orderable collection that persists even after refreshing the page.

## Key Features

* **Infinite Scrolling:** Seamlessly browse the entire Pokémon catalog. New Pokémon load automatically as you scroll.
* **Personal Collection:** Add any Pokémon to your personal list with a single click.
* **Drag & Drop Reordering:** Easily reorder the Pokémon in your collection by dragging and dropping them.
* **Persistent Storage:** Your collection is saved to your browser's `localStorage`, so it's always there when you come back.
* **Live Search:** Instantly find any Pokémon by name or Pokédex number using the search modal.
* **Dynamic UI:** The navbar intelligently hides on scroll to maximize screen space.
* **Modern & Responsive Design:** A beautiful "glassmorphism" UI that looks great on all devices, from mobile phones to desktops.

## Technologies Used

* **Frontend:** React, Vite
* **Data Fetching:** TanStack Query (React Query)
* **Routing:** React Router
* **Drag & Drop:** dnd-kit
* **API:** [PokeAPI](https://pokeapi.co/)
* **Deployment:** Netlify

---

## How To Run This Project Locally

To get a local copy up and running, follow these simple steps.

### Prerequisites

You need to have Node.js and npm installed on your machine.
* [Node.js](https://nodejs.org/en/) (which includes npm)

### Installation

1.  Clone the repository:
    ```sh
    git clone [https://github.com/your-username/your-repo-name.git](https://github.com/your-username/your-repo-name.git)
    ```
2.  Navigate into the project directory:
    ```sh
    cd pokemon-app
    ```
3.  Install NPM packages:
    ```sh
    npm install
    ```
4.  Run the development server:
    ```sh
    npm run dev
    ```
The application will be available at `http://localhost:5173`.