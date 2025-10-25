# URL Shortener

A simple URL shortener service built with Node.js, Express, and MongoDB that allows users to create shortened URLs and track their usage statistics.

## Features

- Create shortened URLs
- Track number of clicks for each URL
- View analytics for shortened URLs
- Clean and simple user interface
- URL visit history tracking

## Tech Stack

- Node.js
- Express.js
- MongoDB
- EJS templating
- nanoid (for generating unique URLs)

## Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd ssr
```

2. Install dependencies
```bash
npm install
```

3. Create a `.env` file and add your MongoDB connection string
```
MONGODB_URI=your_mongodb_connection_string
PORT=3005
```

4. Start the server
```bash
npm start
```

## Usage

1. Visit `http://localhost:3005` in your browser
2. Enter a URL you want to shorten in the input field
3. Click "Generate" to create a shortened URL
4. Use the shortened URL to access the original link
5. View analytics for your URLs in the table below the form

## API Endpoints

- `POST /url` - Create a new shortened URL
- `GET /url/:shortId` - Redirect to original URL
- `GET /url/analytics/:shortId` - Get analytics for a specific URL

## Project Structure

```
├── connect.js         # Database connection
├── index.js          # Entry point
├── controller/       
│   └── url.js        # URL controller logic
├── models/
│   └── url.js        # URL database model
├── routes/
│   ├── staticRouter.js
│   └── url.js        # URL routes
└── views/
    └── home.ejs      # Main view template
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.