# Deepfake Detection MERN Application

A full-stack application for detecting deepfakes using machine learning. The application combines a React frontend, Node.js/Express backend, MongoDB database, and Python ML inference engine.

## Project Structure

```
deepfake-detection-mern/
├── client/                 # React frontend
│   ├── src/
│   ├── public/
│   └── package.json
├── server/                 # Node.js/Express backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── package.json
├── ml/                     # Python ML inference
│   ├── inference.py
│   └── models/
│       └── best_xception.pth
└── README.md
```

## Prerequisites

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **Python** (v3.7 or higher)
- **MongoDB Atlas** (cloud database)

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/AryabratP/Deepfake.git
cd deepfake-detection-mern
```

### 2. Backend Setup

Navigate to the server directory and install dependencies:

```bash
cd server
npm install
```

Create a `.env` file in the `server/` directory with the following variables:

```
MONGO_URI=your_mongodb_atlas_connection_string
PORT=5000
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

### 3. Frontend Setup

Navigate to the client directory and install dependencies:

```bash
cd ../client
npm install
```

Create a `.env` (optional) file in the `client/` directory if you need to configure API endpoints:

```
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Python/ML Dependencies

Navigate to the ml directory and create a Python virtual environment:

```bash
cd ../ml
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt
```

**Note:** Ensure you have the ML model file (`best_xception.pth`) in the `ml/models/` directory.

## Running the Application

### Backend (Node.js/Express)

```bash
cd server
npm start
```

The backend will run on `http://localhost:5000` by default.

### Frontend (React)

In a new terminal, navigate to the client directory:

```bash
cd client
npm start
```

The frontend will open at `http://localhost:3000`.

### ML Inference (Optional - if running separately)

```bash
cd ml
source venv/bin/activate  # or venv\Scripts\activate on Windows
python inference.py
```

## Key Features

- **Authentication**: JWT-based user authentication
- **Deepfake Detection**: Uses XceptionNet deep learning model
- **File Upload**: Handle image/video uploads for analysis
- **Analysis Dashboard**: View detection results
- **MongoDB Storage**: Persistent data storage

## Technologies Used

- **Frontend**: React, Tailwind CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas
- **ML Framework**: PyTorch
- **Authentication**: JWT

## Environment Variables

### Server (.env)

- `MONGO_URI`: MongoDB Atlas connection string
- `PORT`: Server port (default: 5000)
- `JWT_SECRET`: Secret key for JWT token generation
- `NODE_ENV`: Environment (development/production)

### Client (.env)

- `REACT_APP_API_URL`: Backend API URL (default: http://localhost:5000/api)

## Git Workflow

This repository uses Git for version control. Important notes:

- **Never commit** `.env` files (they contain sensitive credentials)
- **Never commit** `node_modules/` directories (reinstall with `npm install`)
- **Never commit** `__pycache__/` or Python virtual environment files
- **Never commit** server `uploads/` directory

See `.gitignore` for all excluded files and folders.

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit your changes: `git commit -m 'Add your feature'`
3. Push to the branch: `git push origin feature/your-feature`
4. Open a pull request

## Troubleshooting

### MongoDB Connection Issues

- Ensure your MongoDB Atlas IP whitelist includes your current IP
- Verify the connection string format: `mongodb+srv://username:password@cluster.mongodb.net/dbname`

### Python Module Not Found

- Make sure the virtual environment is activated
- Reinstall dependencies: `pip install -r requirements.txt`

### Port Already in Use

- Change the `PORT` in `server/.env` or kill the process using the port

## License

[Add your license information here]

## Contact

For questions or support, please contact the project maintainer.
