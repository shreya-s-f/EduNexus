import React, { useEffect, useState } from 'react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { BookOpen, Search, MapPin, CheckCircle, Clock, Sparkles, RefreshCw, BookmarkCheck } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';
import { LibraryBookItem } from '../types';

export const LibraryPage: React.FC = () => {
  const { user } = useAuth();
  const { addToast } = useNotification();
  const [books, setBooks] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [issuingBookId, setIssuingBookId] = useState<string | null>(null);

  // Issued books state
  const [myIssuedBooks, setMyIssuedBooks] = useState([
    {
      id: 'iss_1',
      title: 'Database System Concepts (7th Edition)',
      author: 'Abraham Silberschatz, Henry Korth',
      borrowedDate: '12 Nov 2026',
      dueDate: '27 Nov 2026',
      daysLeft: 5,
    },
    {
      id: 'iss_2',
      title: 'Artificial Intelligence: A Modern Approach (4th Edition)',
      author: 'Stuart Russell & Peter Norvig',
      borrowedDate: '15 Nov 2026',
      dueDate: '30 Nov 2026',
      daysLeft: 8,
    },
  ]);

  const fallbackBooks = [
    {
      _id: 'b1',
      title: 'Database System Concepts (7th International Edition)',
      author: 'Abraham Silberschatz, Henry F. Korth, S. Sudarshan',
      category: 'Computer Science',
      availableCopies: 8,
      rackLocation: 'Central Library - 2nd Floor, Shelf CS-12',
      isbn: '978-0078022159',
    },
    {
      _id: 'b2',
      title: 'Artificial Intelligence: A Modern Approach',
      author: 'Stuart Russell and Peter Norvig',
      category: 'Information Science',
      availableCopies: 5,
      rackLocation: 'Central Library - 2nd Floor, Shelf AI-04',
      isbn: '978-0134610993',
    },
    {
      _id: 'b3',
      title: 'Computer Networks (6th Edition)',
      author: 'Andrew S. Tanenbaum, David J. Wetherall',
      category: 'Computer Science',
      availableCopies: 12,
      rackLocation: 'Central Library - 2nd Floor, Shelf NW-08',
      isbn: '978-0132126953',
    },
    {
      _id: 'b4',
      title: 'Operating System Concepts (10th Dinosaur Edition)',
      author: 'Abraham Silberschatz, Peter B. Galvin, Greg Gagne',
      category: 'Computer Science',
      availableCopies: 4,
      rackLocation: 'Central Library - 2nd Floor, Shelf OS-15',
      isbn: '978-1119456339',
    },
    {
      _id: 'b5',
      title: 'Introduction to Algorithms (CLRS 4th Edition)',
      author: 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest',
      category: 'Information Science',
      availableCopies: 6,
      rackLocation: 'Central Library - 2nd Floor, Shelf AL-01',
      isbn: '978-0262046305',
    },
    {
      _id: 'b6',
      title: 'Electronic Devices and Circuit Theory',
      author: 'Robert L. Boylestad, Louis Nashelsky',
      category: 'Electronics',
      availableCopies: 10,
      rackLocation: 'Central Library - 1st Floor, Shelf EC-06',
      isbn: '978-0132622264',
    },
    {
      _id: 'b7',
      title: 'Design of Reinforced Concrete Structures',
      author: 'N. Krishna Raju',
      category: 'Civil',
      availableCopies: 7,
      rackLocation: 'Central Library - Ground Floor, Shelf CV-09',
      isbn: '978-8123908861',
    },
    {
      _id: 'b8',
      title: 'Mechanical Vibrations & Thermodynamics',
      author: 'Singiresu S. Rao',
      category: 'Mechanical',
      availableCopies: 9,
      rackLocation: 'Central Library - Ground Floor, Shelf ME-14',
      isbn: '978-0134361307',
    },
  ];

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await api.get('/library/books', { params: { search } });
        if (res.data?.data?.length > 0) {
          setBooks(res.data.data);
        } else {
          setBooks(fallbackBooks);
        }
      } catch (err) {
        setBooks(fallbackBooks);
      }
    };
    fetchBooks();
  }, [search]);

  const handleIssueBook = async (book: any) => {
    setIssuingBookId(book._id);
    addToast('success', 'Book Issued Successfully', `Issued "${book.title}". Pick up within 24 hours at Library Counter 2.`);
    setBooks((prev) =>
      prev.map((b) => (b._id === book._id ? { ...b, availableCopies: Math.max(0, b.availableCopies - 1) } : b))
    );
    setMyIssuedBooks([
      {
        id: 'iss_' + Date.now(),
        title: book.title,
        author: book.author,
        borrowedDate: 'Today',
        dueDate: 'In 15 Days',
        daysLeft: 15,
      },
      ...myIssuedBooks,
    ]);
    setIssuingBookId(null);
  };

  const handleRenewBook = (id: string, title: string) => {
    setMyIssuedBooks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, daysLeft: b.daysLeft + 15, dueDate: 'Extended by 15 Days' } : b))
    );
    addToast('success', 'Book Renewed', `"${title}" due date extended by 15 days.`);
  };

  const filteredBooks = books.filter((b) => {
    const matchCategory = selectedCategory === 'All' || b.category === selectedCategory;
    const matchSearch =
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase()) ||
      b.isbn.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="w-full px-4 sm:px-8 lg:px-12 py-10 space-y-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Central University Library & Knowledge Center</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Central Library Catalog & Digital Repository
        </h1>
        <p className="text-slate-600 dark:text-zinc-400 text-sm">
          Browse 60,000+ textbooks, reference volumes, IEEE / ACM research papers, and reserve physical copies online.
        </p>
      </div>

      {/* Active Student Borrowed Books Section */}
      {myIssuedBooks.length > 0 && (
        <Card className="p-6 space-y-4 border-l-4 border-l-sky-500 bg-sky-50/40 dark:bg-zinc-950">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <BookmarkCheck className="w-4 h-4 text-sky-500" />
              <span>Your Currently Borrowed Books ({myIssuedBooks.length})</span>
            </h3>
            <span className="text-xs text-slate-500">Max Borrow Limit: 4 Books</span>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {myIssuedBooks.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 flex flex-col justify-between space-y-3 shadow-2xs"
              >
                <div>
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white">{item.title}</h4>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">{item.author}</p>
                  <p className="text-[11px] font-semibold text-sky-600 dark:text-sky-400 mt-1">
                    Due: {item.dueDate} ({item.daysLeft} days remaining)
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-zinc-800">
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">No Overdue Fine</span>
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-xs py-1 h-auto"
                    onClick={() => handleRenewBook(item.id, item.title)}
                  >
                    <RefreshCw className="w-3 h-3 mr-1" />
                    Renew 15 Days
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Search Input & Category Pills */}
      <div className="space-y-4 max-w-4xl mx-auto">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, author, or ISBN..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-black text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-red-500 focus:outline-none shadow-2xs"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 justify-center">
          {['All', 'Computer Science', 'Information Science', 'Electronics', 'Civil', 'Mechanical'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'bg-white dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 border border-slate-200 dark:border-zinc-800 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredBooks.map((b) => (
          <Card key={b._id} hover className="p-6 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant="neutral" size="sm">{b.category}</Badge>
                <span className={`text-xs font-bold ${b.availableCopies > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {b.availableCopies} Copies Left
                </span>
              </div>

              <div>
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white line-clamp-2 leading-snug">
                  {b.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 line-clamp-1">{b.author}</p>
              </div>

              <div className="space-y-1 text-xs text-slate-500 dark:text-zinc-400 pt-3 border-t border-slate-100 dark:border-zinc-800">
                <div className="flex items-center gap-1.5 text-red-600 dark:text-sky-400 font-medium">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{b.rackLocation}</span>
                </div>
                <p className="text-[11px] text-slate-400 font-mono">ISBN: {b.isbn}</p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 dark:border-zinc-800">
              <Button
                onClick={() => handleIssueBook(b)}
                isLoading={issuingBookId === b._id}
                disabled={b.availableCopies <= 0}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs"
                size="sm"
              >
                {b.availableCopies > 0 ? 'Issue to Student Pass' : 'Currently Checked Out'}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
