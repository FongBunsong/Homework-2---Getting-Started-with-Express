# Homework-2-Bruce-Lee-by-SONG

## Objective

This project sets up a basic Express.js application that uses Handlebars as the view engine, serves static content (including images), and defines several routes with appropriate status codes.

## Installation and Setup

1. Install Express.js in your project directory using npm:
   ```
   npm install express express-handlebars
   ```

2. Initialize a basic Express.js application (app.js) and configure it to listen on port 3000 for local development.

## Routes Configuration

- **Home Route (/)**: Returns HTTP 200 and renders the home Handlebars view.
- **About Route (/about)**: Returns HTTP 200 and renders the about Handlebars view.
- **Films Route (/films)**: Returns HTTP 200 and renders the films Handlebars view.
- **Contact Route (/contact)**: Returns HTTP 200 and renders the contact Handlebars view.
- **Catch-all Route**: Handles any undefined path and returns HTTP 404 with a 404 error view.

## View Engine and Templates

- Configured Handlebars as the default view engine using the standard Express setup.
- Created separate Handlebars templates for home, about, films, and contact pages, using a consistent main layout with basic HTML structure.

## Static Content

- Set up a "public" directory and configured Express to serve static files from this folder.
- Placed image files in the static directory and referenced them from Handlebars views to confirm static content serving.

## Technologies Used

- Node.js
- Express.js
- Express-Handlebars
- CSS

## Usage

1. Start the server:
   ```
   npm start
   ```
   or
   ```
   node app.js
   ```

2. Open your browser and navigate to `http://localhost:3000`

3. Test routes and static content.

## Project Structure

- `app.js`: Main application file
- `routes/index.js`: Route definitions
- `views/`: Handlebars templates and layouts
- `public/`: Static assets (CSS, images)
- `package.json`: Dependencies and scripts

## Submission

This homework is posted on a personal GitHub repository, made public, and submitted on Canvas.