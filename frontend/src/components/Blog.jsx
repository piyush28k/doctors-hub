import React , {useState} from 'react';
// Assuming you have these icons from lucide-react
import { Calendar, Clock, ArrowRight, Search } from 'lucide-react';

// --- DUMMY DATA ---
// In a real application, you would fetch this blog post data from your CMS or API.
const blogPosts = [
  {
    id: 1,
    title: '5 Simple Ways to Boost Your Immune System Naturally',
    category: 'Wellness',
    excerpt: 'Discover everyday habits that can strengthen your body\'s defenses against illness, from diet to stress management.',
    imageUrl: 'https://imgs.search.brave.com/YhkZ6iprGR76lpMsw5ETQY8BDIuzifZ2yPpFFqxLcQ4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/Y2VkYXJzLXNpbmFp/Lm9yZy9jb250ZW50/L2RhbS9jZWRhcnMt/c2luYWkvYmxvZy8y/MDIwLzA2L2Jvb3N0/aW5nLXlvdXItaW1t/dW5lLXN5c3RlbS5q/cGc',
    authorName: 'Dr. Priya Mehta',
    authorAvatar: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=1887&auto=format&fit=crop',
    date: '2025-09-20',
    readTime: 6,
  },
  {
    id: 2,
    title: 'Understanding Your Cholesterol: A Guide for Heart Health',
    category: 'Medical News',
    excerpt: 'Learn the difference between HDL and LDL cholesterol and what your numbers mean for your long-term heart health.',
    imageUrl: 'https://imgs.search.brave.com/taYZv9OuF5nFnIq94YaBHnOjdjN-6Kli4QRB96r2FFg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bGIud2JtZHN0YXRp/Yy5jb20vdmltL2xp/dmUvd2VibWQvY29u/c3VtZXJfYXNzZXRz/L3NpdGVfaW1hZ2Vz/L2FydGljbGVfdGh1/bWJuYWlscy9CaWdC/ZWFkL3VuZGVyc3Rh/bmRpbmdfY2hvbGVz/dGVyb2xfbnVtYmVy/c19iaWdiZWFkLzE4/MDB4MTIwMF9nZXR0/eV9yZl91bmRlcnN0/YW5kaW5nX2Nob2xl/c3Rlcm9sX251bWJl/cnNfYmlnYmVhZC5q/cGc_cmVzaXplPTc1/MHB4Oiomb3V0cHV0/LXF1YWxpdHk9NzU',
    authorName: 'Dr. Anjali Sharma',
    authorAvatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop',
    date: '2025-09-18',
    readTime: 8,
  },
  {
    id: 3,
    title: 'The Surprising Benefits of a Good Night\'s Sleep',
    category: 'Mental Health',
    excerpt: 'Sleep is not just rest; it\'s a critical function for mental clarity, mood regulation, and physical recovery. Here\'s why.',
    imageUrl: 'https://images.unsplash.com/photo-1531353826977-0941b4779a1c?q=80&w=2070&auto=format&fit=crop',
    authorName: 'Dr. Vikram Singh',
    authorAvatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop',
    date: '2025-09-15',
    readTime: 5,
  },
  {
    id: 4,
    title: 'Decoding Food Labels: A Nutritionist\'s Top Tips',
    category: 'Nutrition',
    excerpt: 'Navigating the grocery store can be tricky. Learn how to read food labels like a pro to make healthier choices for you and your family.',
    imageUrl: 'https://images.unsplash.com/photo-1543362906-acfc16c67564?q=80&w=1965&auto=format&fit=crop',
    authorName: 'Dr. Sameer Gupta',
    authorAvatar: 'https://images.unsplash.com/photo-1537368910025-700350796527?q=80&w=1770&auto=format&fit=crop',
    date: '2025-09-12',
    readTime: 7,
  },
];

const categories = ['All', 'Wellness', 'Medical News', 'Mental Health', 'Nutrition'];

const BlogPostCard = ({ post }) => (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
        <img src={post.imageUrl} alt={post.title} className="w-full h-48 object-cover" />
        <div className="p-6 flex flex-col flex-grow">
            <p className="text-sm font-semibold text-blue-600 mb-2">{post.category}</p>
            <h3 className="text-xl font-bold text-slate-800 mb-3 flex-grow">{post.title}</h3>
            <p className="text-slate-600 text-sm mb-4">{post.excerpt}</p>
            <div className="mt-auto border-t border-gray-100 pt-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Calendar size={14} />
                    <span>{new Date(post.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Clock size={14} />
                    <span>{post.readTime} min read</span>
                </div>
            </div>
        </div>
    </div>
);

const BlogPage = () => {
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredPosts = activeCategory === 'All' 
        ? blogPosts 
        : blogPosts.filter(post => post.category === activeCategory);

    const featuredPost = filteredPosts[0];
    const otherPosts = filteredPosts.slice(1);

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* --- Header Section --- */}
            <header className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight">Our Health Hub</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
                        Expert advice, insights, and news to help you and your family live a healthier life.
                    </p>
                    {/* Category Filters */}
                    <div className="mt-8 flex justify-center flex-wrap gap-2">
                        {categories.map(category => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-4 py-2 text-sm font-semibold rounded-full transition ${
                                    activeCategory === category
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-100 text-slate-700 hover:bg-gray-200'
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </header>
            
            <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
                {/* --- Featured Post --- */}
                {featuredPost && (
                    <section className="mb-12">
                        <div className="grid md:grid-cols-2 gap-8 items-center bg-white p-6 rounded-2xl shadow-md border border-gray-200">
                            <img src={featuredPost.imageUrl} alt={featuredPost.title} className="w-full h-80 object-cover rounded-lg" />
                            <div>
                                <p className="text-sm font-semibold text-blue-600 mb-2">{featuredPost.category}</p>
                                <h2 className="text-3xl font-bold text-slate-800 mb-4">{featuredPost.title}</h2>
                                <p className="text-slate-600 mb-6">{featuredPost.excerpt}</p>
                                <div className="flex items-center gap-4">
                                    <img src={featuredPost.authorAvatar} alt={featuredPost.authorName} className="w-12 h-12 rounded-full object-cover" />
                                    <div>
                                        <p className="font-semibold text-slate-800">{featuredPost.authorName}</p>
                                        <p className="text-sm text-slate-500">{new Date(featuredPost.date).toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* --- Main Blog Grid --- */}
                {otherPosts.length > 0 ? (
                    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {otherPosts.map(post => (
                            <BlogPostCard key={post.id} post={post} />
                        ))}
                    </section>
                ) : (
                    <div className="text-center py-16">
                        <h3 className="text-xl font-semibold text-slate-700">No More Posts</h3>
                        <p className="mt-2 text-slate-500">Check back later for more articles in this category.</p>
                    </div>
                )}
                
                {/* --- Pagination --- */}
                <nav className="mt-12 flex items-center justify-center gap-4">
                    <button className="px-4 py-2 text-sm font-semibold text-slate-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100">Previous</button>
                    <span className="text-sm text-slate-600">Page 1 of 10</span>
                    <button className="px-4 py-2 text-sm font-semibold text-slate-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100">Next</button>
                </nav>
            </main>
        </div>
    );
};

export default BlogPage;