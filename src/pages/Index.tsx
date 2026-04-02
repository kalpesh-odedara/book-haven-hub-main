import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, Star, MessageSquareQuote } from "lucide-react";
import { ReviewModal } from "@/components/ReviewModal";
import { Book } from "@/lib/types";

const Index = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/api/books")
      .then((res) => res.json())
      .then((data) => setBooks(data))
      .catch((err) => console.error("Error fetching books:", err));
  }, []);

  const handleReviewSubmit = (review: { reviewerName: string; rating: number; comment: string }) => {
    if (!selectedBook) return;

    fetch("http://localhost:5000/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...review, bookId: selectedBook.id }),
    })
      .then((res) => res.json())
      .then(() => {
        alert("Review submitted successfully!");
        setIsReviewModalOpen(false);
      })
      .catch((err) => console.error("Error submitting review:", err));
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-md px-6 py-4 flex justify-between items-center shadow-sm">
        <h1 className="text-2xl font-bold text-primary flex items-center gap-3">
          <BookOpen className="h-7 w-5" /> Book Haven Hub
        </h1>
        <div className="flex gap-4">
          <Button variant="ghost" className="hidden sm:inline-flex">Discover</Button>
          <Button variant="ghost" className="hidden sm:inline-flex">Community</Button>
          <Button onClick={() => window.location.href = "/admin"}>Admin Login</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-5xl font-extrabold mb-6 tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-500">
          Welcome to the <span className="text-primary border-b-4 border-primary/20">Book Haven</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed opacity-90">
          The ultimate community for book lovers. Share your reviews, discover your next favorite read, and connect with fellow bibliophiles.
        </p>
        <div className="flex justify-center gap-4">
          <Button size="lg" className="px-8 py-6 text-lg hover:scale-105 transition-transform" onClick={() => document.getElementById('books-grid')?.scrollIntoView({ behavior: 'smooth' })}>Get Started</Button>
          <Button size="lg" variant="outline" className="px-8 py-6 text-lg hover:bg-secondary">Browse Books</Button>
        </div>
      </main>

      {/* Books Grid */}
      <section id="books-grid" className="container mx-auto px-4 py-20 scroll-mt-20">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-bold tracking-tight">Our Curated Collection</h2>
          <p className="text-muted-foreground hidden sm:block">Handpicked titles just for you</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {books.map((book) => (
            <div key={book.id} className="bg-card rounded-2xl overflow-hidden border border-border group hover:shadow-xl transition-all duration-300">
              <div className="aspect-[3/4] overflow-hidden relative">
                <img src={book.image} alt={book.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <Button variant="secondary" size="sm" onClick={() => {
                        setSelectedBook(book);
                        setIsReviewModalOpen(true);
                      }}>Quick Review</Button>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold mb-1 truncate">{book.title}</h3>
                <p className="text-primary text-sm font-semibold mb-3">{book.author}</p>
                <p className="text-muted-foreground text-xs line-clamp-3 mb-6">{book.description}</p>
                <Button 
                  className="w-full gap-2"
                  onClick={() => {
                    setSelectedBook(book);
                    setIsReviewModalOpen(true);
                  }}
                >
                  <MessageSquareQuote className="h-4 w-4" /> Write Review
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-secondary/20 py-24 mb-20">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-12">
          <div className="bg-card p-10 rounded-2xl shadow-sm border border-border/50 text-center hover:translate-y-[-4px] transition-transform">
            <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
              <Star className="h-10 w-10 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-4">Read Reviews</h3>
            <p className="text-muted-foreground leading-relaxed">Honest opinions from our passionate reader community to help you decide.</p>
          </div>
          <div className="bg-card p-10 rounded-2xl shadow-sm border border-border/50 text-center hover:translate-y-[-4px] transition-transform">
            <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
              <Users className="h-10 w-10 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-4">Join Discussions</h3>
            <p className="text-muted-foreground leading-relaxed">Connect with authors and other readers in our interactive forums.</p>
          </div>
          <div className="bg-card p-10 rounded-2xl shadow-sm border border-border/50 text-center hover:translate-y-[-4px] transition-transform">
            <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
              <BookOpen className="h-10 w-10 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-4">Track Progress</h3>
            <p className="text-muted-foreground leading-relaxed">Keep an eye on your reading goals and challenge yourself with others.</p>
          </div>
        </div>
      </section>

      {/* Review Modal */}
      {isReviewModalOpen && selectedBook && (
        <ReviewModal
          bookTitle={selectedBook.title}
          bookId={selectedBook.id}
          onClose={() => setIsReviewModalOpen(false)}
          onSubmit={handleReviewSubmit}
        />
      )}
    </div>
  );
};

export default Index;
