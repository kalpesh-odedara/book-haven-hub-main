import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { LogOut, Star, MessageSquareCode, Calendar, Book as BookIcon } from "lucide-react";
import { Review, Book } from "@/lib/types";

const AdminDashboard = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      window.location.href = "/admin";
      return;
    }

    const fetchData = async () => {
      try {
        const [reviewsRes, booksRes] = await Promise.all([
          fetch("http://localhost:5000/api/reviews"),
          fetch("http://localhost:5000/api/books"),
        ]);
        
        const reviewsData = await reviewsRes.json();
        const booksData = await booksRes.json();
        
        setReviews(reviewsData);
        setBooks(booksData);
      } catch (err) {
        console.error("Error fetching admin data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    window.location.href = "/admin";
  };

  const getBookTitle = (bookId: number) => {
    return books.find((b) => b.id === bookId)?.title || `Book #${bookId}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground font-medium">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary/10 flex flex-col">
      {/* Admin Header */}
      <header className="bg-card border-b border-border px-8 py-5 shadow-sm flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="bg-primary/10 p-2 rounded-lg">
             <MessageSquareCode className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground leading-tight">Admin Dashboard</h1>
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Review Management</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:block text-right">
             <p className="text-sm font-semibold text-foreground">Hiral Admin</p>
             <p className="text-xs text-muted-foreground">hiral@gmail.com</p>
          </div>
          <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2 border-border/50 text-destructive hover:bg-destructive/10 hover:text-destructive">
            <LogOut className="h-4 w-4" /> Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden ring-1 ring-black/5">
          <div className="px-8 py-6 border-b border-border bg-slate-50/50">
            <h2 className="text-lg font-bold text-foreground">Recent User Reviews</h2>
            <p className="text-sm text-muted-foreground mt-1">Found {reviews.length} feedback submissions</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-muted-foreground text-xs font-bold uppercase tracking-widest border-b border-border">
                  <th className="px-8 py-4">Reviewer</th>
                  <th className="px-8 py-4">Book Title</th>
                  <th className="px-8 py-4">Rating</th>
                  <th className="px-8 py-4">Review Detail</th>
                  <th className="px-8 py-4 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {reviews.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-8 py-20 text-center">
                       <div className="flex flex-col items-center gap-3 opacity-40">
                         <Calendar className="h-12 w-12" />
                         <p className="text-lg font-medium">No reviews submitted yet.</p>
                       </div>
                    </td>
                  </tr>
                ) : (
                  reviews.map((review) => (
                    <tr key={review.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold ring-2 ring-primary/5">
                             {review.reviewerName[0].toUpperCase()}
                          </div>
                          <span className="font-semibold text-sm text-foreground">{review.reviewerName}</span>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-2 text-foreground font-medium text-sm">
                           <BookIcon className="h-3.5 w-3.5 text-muted-foreground" />
                           {getBookTitle(review.bookId)}
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-1.5">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`h-4 w-4 ${i < review.rating ? 'fill-warning text-warning' : 'text-muted-foreground/20'}`} 
                            />
                          ))}
                          <span className="text-xs font-bold ml-1 text-muted-foreground">{review.rating}/5</span>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <p className="text-sm text-muted-foreground max-w-md line-clamp-2 leading-relaxed">
                          "{review.comment}"
                        </p>
                      </td>
                      <td className="px-8 py-5 text-right font-mono text-[10px] text-muted-foreground uppercase">
                        {new Date(review.date).toLocaleDateString(undefined, {
                          year: 'numeric', month: 'short', day: 'numeric'
                        })}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
