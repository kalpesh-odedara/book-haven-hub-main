import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Mock Data
let books = [
  { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", description: "A classic novel of the Jazz Age.", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80" },
  { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", description: "A story of racial injustice in the American South.", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80" },
  { id: 3, title: "1984", author: "George Orwell", description: "A dystopian novel about a totalitarian future.", image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&q=80" },
  { id: 4, title: "The Catcher in the Rye", author: "J.D. Salinger", description: "A young man's journey of self-discovery.", image: "https://images.unsplash.com/photo-1543004218-2bc32053272e?w=400&q=80" },
];

let reviews = [];

// API Endpoints
app.get('/api/books', (req, res) => {
  res.json(books);
});

app.post('/api/reviews', (req, res) => {
  const { bookId, reviewerName, rating, comment } = req.body;
  const newReview = {
    id: reviews.length + 1,
    bookId,
    reviewerName,
    rating,
    comment,
    date: new Date().toISOString()
  };
  reviews.push(newReview);
  res.status(201).json(newReview);
});

app.get('/api/reviews', (req, res) => {
  res.json(reviews);
});

app.post('/api/admin/login', (req, res) => {
  const { email, password } = req.body;
  if (email === 'hiral@gmail.com' && password === '123') {
    res.json({ success: true, token: 'fake-jwt-token' });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

app.get('/api/status', (req, res) => {
  res.json({ status: 'Book Haven Hub Backend is running' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
