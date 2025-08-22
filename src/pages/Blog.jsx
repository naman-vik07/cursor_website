import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Search, Filter, Clock, User, Eye, Calendar, Tag } from 'lucide-react'

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('latest')

  const categories = [
    { id: 'all', name: 'All Categories', color: 'from-neon-blue to-neon-purple' },
    { id: 'ai-research', name: 'AI Research', color: 'from-neon-blue to-neon-green' },
    { id: 'quantum-tech', name: 'Quantum Tech', color: 'from-neon-purple to-neon-pink' },
    { id: 'machine-learning', name: 'Machine Learning', color: 'from-neon-green to-neon-blue' },
    { id: 'future-tech', name: 'Future Tech', color: 'from-neon-pink to-neon-purple' },
    { id: 'cybersecurity', name: 'Cybersecurity', color: 'from-neon-blue to-neon-green' }
  ]

  const blogPosts = [
    {
      id: 1,
      title: "The Future of AI: Beyond Human Intelligence",
      excerpt: "Exploring the next generation of artificial intelligence and its potential to surpass human cognitive capabilities. We dive deep into AGI research, neural architecture, and the ethical implications of superintelligent systems.",
      author: "Dr. Sarah Chen",
      date: "2024-01-15",
      readTime: "8 min read",
      views: "12.5K",
      category: "ai-research",
      categoryName: "AI Research",
      tags: ["AGI", "Neural Networks", "Ethics"],
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop"
    },
    {
      id: 2,
      title: "Quantum Computing: Breaking the Encryption Barrier",
      excerpt: "How quantum computers are revolutionizing cryptography and what it means for digital security. We explore quantum algorithms, post-quantum cryptography, and the race to secure our digital future.",
      author: "Prof. Michael Rodriguez",
      date: "2024-01-12",
      readTime: "12 min read",
      views: "8.9K",
      category: "quantum-tech",
      categoryName: "Quantum Tech",
      tags: ["Quantum", "Cryptography", "Security"],
      image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=400&fit=crop"
    },
    {
      id: 3,
      title: "Neural Networks: Mimicking the Human Brain",
      excerpt: "Deep dive into how artificial neural networks replicate the complex patterns of human cognition. From biological inspiration to artificial implementation, we explore the fascinating world of brain-inspired computing.",
      author: "Alex Thompson",
      date: "2024-01-10",
      readTime: "10 min read",
      views: "15.2K",
      category: "machine-learning",
      categoryName: "Machine Learning",
      tags: ["Neural Networks", "AI", "Biology"],
      image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&h=400&fit=crop"
    },
    {
      id: 4,
      title: "The Rise of Autonomous Vehicles: AI Behind the Wheel",
      excerpt: "Self-driving cars are no longer science fiction. We examine the AI technologies powering autonomous vehicles, from computer vision to decision-making algorithms, and the road ahead.",
      author: "Dr. Emily Watson",
      date: "2024-01-08",
      readTime: "14 min read",
      views: "22.1K",
      category: "future-tech",
      categoryName: "Future Tech",
      tags: ["Autonomous", "Transportation", "Computer Vision"],
      image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=400&fit=crop"
    },
    {
      id: 5,
      title: "Cybersecurity in the AI Era: New Threats and Defenses",
      excerpt: "As AI becomes more sophisticated, so do cyber threats. We explore how AI is both a weapon and a shield in the ongoing battle for digital security.",
      author: "Marcus Chen",
      date: "2024-01-05",
      readTime: "11 min read",
      views: "18.7K",
      category: "cybersecurity",
      categoryName: "Cybersecurity",
      tags: ["Security", "AI", "Threats"],
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop"
    },
    {
      id: 6,
      title: "Edge AI: Bringing Intelligence to the Internet of Things",
      excerpt: "The future of AI isn't just in the cloud—it's at the edge. We explore how edge computing is revolutionizing IoT with real-time AI processing and local decision-making.",
      author: "Dr. Lisa Park",
      date: "2024-01-03",
      readTime: "9 min read",
      views: "13.4K",
      category: "future-tech",
      categoryName: "Future Tech",
      tags: ["Edge Computing", "IoT", "Real-time AI"],
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=400&fit=crop"
    }
  ]

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.author.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const sortedPosts = [...filteredPosts].sort((a, b) => {
    switch (sortBy) {
      case 'latest':
        return new Date(b.date) - new Date(a.date)
      case 'popular':
        return parseInt(b.views.replace('K', '000')) - parseInt(a.views.replace('K', '000'))
      case 'readTime':
        return parseInt(a.readTime) - parseInt(b.readTime)
      default:
        return 0
    }
  })

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-6">
            Explore the Future
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Dive into cutting-edge insights about AI, quantum computing, and the technologies that will shape tomorrow
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
          <div className="glass-card rounded-xl p-6">
            <div className="flex flex-col lg:flex-row gap-6 items-center">
              {/* Search */}
              <div className="flex-1 w-full lg:w-auto">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={20} />
                  <input
                    type="text"
                    placeholder="Search articles, authors, or topics..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-card-bg/50 border border-white/10 rounded-lg text-white placeholder-white/50 focus:border-neon-blue/50 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                      selectedCategory === category.id
                        ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                        : 'bg-card-bg/50 text-white/70 hover:text-white hover:bg-white/10 border border-white/10'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>

              {/* Sort */}
              <div className="flex items-center space-x-2">
                <Filter className="text-white/50" size={20} />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-card-bg/50 border border-white/10 rounded-lg px-3 py-2 text-white focus:border-neon-blue/50 focus:outline-none"
                >
                  <option value="latest">Latest</option>
                  <option value="popular">Most Popular</option>
                  <option value="readTime">Quick Reads</option>
                </select>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-8"
        >
          <p className="text-white/70">
            Showing {sortedPosts.length} of {blogPosts.length} articles
          </p>
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group"
            >
              <Link to={`/blog/${post.id}`}>
                <div className="glass-card rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-neon-blue/20 transition-all duration-300 transform hover:-translate-y-2 h-full">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-neon-blue/90 text-white text-sm rounded-full font-medium">
                        {post.categoryName}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col h-full">
                    <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-neon-blue transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-white/70 mb-4 line-clamp-3 flex-grow">
                      {post.excerpt}
                    </p>
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-white/5 text-white/60 text-xs rounded border border-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    {/* Meta */}
                    <div className="flex items-center justify-between text-sm text-white/50">
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center space-x-1">
                          <Clock size={14} />
                          <span>{post.readTime}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Eye size={14} />
                          <span>{post.views}</span>
                        </span>
                      </div>
                      <span className="text-neon-blue font-medium">Read More →</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {/* No Results */}
        {sortedPosts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-semibold text-white mb-2">No articles found</h3>
            <p className="text-white/70 mb-6">
              Try adjusting your search terms or category filters
            </p>
            <button
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('all')
              }}
              className="px-6 py-3 bg-neon-blue text-white rounded-lg hover:bg-neon-blue/80 transition-colors"
            >
              Clear Filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default Blog
