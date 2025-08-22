import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Clock, User, Eye, Calendar, Tag, Share2, Bookmark, Heart, MessageCircle } from 'lucide-react'

const BlogPost = () => {
  const { id } = useParams()
  const [readingProgress, setReadingProgress] = useState(0)
  const [isLiked, setIsLiked] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)

  // Mock blog post data - in a real app, this would come from an API
  const blogPost = {
    id: parseInt(id),
    title: "The Future of AI: Beyond Human Intelligence",
    excerpt: "Exploring the next generation of artificial intelligence and its potential to surpass human cognitive capabilities.",
    content: `
      <p class="mb-6 text-lg leading-relaxed text-white/80">
        Artificial Intelligence has evolved from simple rule-based systems to sophisticated neural networks that can process, learn, and create in ways that were once thought impossible. As we stand on the brink of what many researchers call the "intelligence explosion," it's crucial to understand both the potential and the challenges that lie ahead.
      </p>

      <h2 class="text-2xl font-bold text-white mb-4 mt-8">The Path to AGI</h2>
      <p class="mb-6 text-lg leading-relaxed text-white/80">
        Artificial General Intelligence (AGI) represents the holy grail of AI research - systems that can understand, learn, and apply knowledge across any domain, just like humans do. Unlike narrow AI systems designed for specific tasks, AGI would possess the flexibility and adaptability that makes human intelligence so powerful.
      </p>

      <p class="mb-6 text-lg leading-relaxed text-white/80">
        Recent breakthroughs in transformer architectures, reinforcement learning, and multimodal AI have brought us closer than ever to this goal. Companies like OpenAI, DeepMind, and Anthropic are pushing the boundaries of what's possible, creating systems that can reason, create, and even exhibit emergent behaviors.
      </p>

      <h2 class="text-2xl font-bold text-white mb-4 mt-8">Neural Architecture Evolution</h2>
      <p class="mb-6 text-lg leading-relaxed text-white/80">
        The neural networks powering today's AI systems are inspired by the human brain, but they're evolving in ways that transcend biological limitations. Modern architectures can process vast amounts of data simultaneously, learn from minimal examples, and even generate creative content that rivals human output.
      </p>

      <p class="mb-6 text-lg leading-relaxed text-white/80">
        Key innovations include attention mechanisms that allow models to focus on relevant information, transformer architectures that can handle sequential data efficiently, and generative models that can create novel content across multiple modalities - text, images, audio, and video.
      </p>

      <h2 class="text-2xl font-bold text-white mb-4 mt-8">Ethical Implications and Challenges</h2>
      <p class="mb-6 text-lg leading-relaxed text-white/80">
        As AI systems become more capable, we must grapple with profound ethical questions. How do we ensure these systems align with human values? What happens when AI can outperform humans in most cognitive tasks? How do we prevent misuse while maximizing beneficial applications?
      </p>

      <p class="mb-6 text-lg leading-relaxed text-white/80">
        The concept of AI alignment - ensuring AI systems pursue goals that benefit humanity - has become a central focus of research. Organizations are developing frameworks for responsible AI development, including safety measures, transparency requirements, and governance structures.
      </p>

      <h2 class="text-2xl font-bold text-white mb-4 mt-8">The Road Ahead</h2>
      <p class="mb-6 text-lg leading-relaxed text-white/80">
        While the timeline for achieving AGI remains uncertain, the pace of progress suggests we're moving faster than many predicted. The next decade will likely see AI systems that can handle increasingly complex reasoning tasks, exhibit more sophisticated understanding of context, and demonstrate greater creativity and problem-solving abilities.
      </p>

      <p class="mb-6 text-lg leading-relaxed text-white/80">
        Success will require collaboration between researchers, policymakers, ethicists, and society at large. The future of AI isn't just about technological advancement - it's about building systems that enhance human capabilities while preserving what makes us uniquely human.
      </p>
    `,
    author: "Dr. Sarah Chen",
    authorBio: "Leading AI researcher with 15+ years of experience in machine learning and neural networks. Currently leading research on AGI safety and alignment at Stanford University.",
    authorImage: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    date: "2024-01-15",
    readTime: "8 min read",
    views: "12.5K",
    category: "AI Research",
    tags: ["AGI", "Neural Networks", "Ethics", "Machine Learning", "Future Tech"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=600&fit=crop"
  }

  const relatedPosts = [
    {
      id: 2,
      title: "Quantum Computing: Breaking the Encryption Barrier",
      excerpt: "How quantum computers are revolutionizing cryptography...",
      category: "Quantum Tech",
      image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop"
    },
    {
      id: 3,
      title: "Neural Networks: Mimicking the Human Brain",
      excerpt: "Deep dive into how artificial neural networks replicate...",
      category: "Machine Learning",
      image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=400&h=200&fit=crop"
    }
  ]

  useEffect(() => {
    const updateReadingProgress = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = (scrollTop / docHeight) * 100
      setReadingProgress(progress)
    }

    window.addEventListener('scroll', updateReadingProgress)
    return () => window.removeEventListener('scroll', updateReadingProgress)
  }, [])

  if (!blogPost) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🤖</div>
          <h2 className="text-2xl font-semibold text-white mb-2">Article Not Found</h2>
          <p className="text-white/70 mb-6">The article you're looking for doesn't exist</p>
          <Link to="/blog" className="px-6 py-3 bg-neon-blue text-white rounded-lg hover:bg-neon-blue/80 transition-colors">
            Back to Blog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-card-bg z-40">
        <motion.div
          className="h-full bg-gradient-to-r from-neon-blue to-neon-purple"
          style={{ width: `${readingProgress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>

      {/* Back Button */}
      <div className="fixed top-24 left-6 z-30">
        <Link
          to="/blog"
          className="flex items-center space-x-2 px-4 py-2 bg-card-bg/80 backdrop-blur-md border border-white/10 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-all duration-300"
        >
          <ArrowLeft size={20} />
          <span>Back to Blog</span>
        </Link>
      </div>

      {/* Article Header */}
      <section className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            {/* Category */}
            <span className="inline-block px-4 py-2 bg-neon-blue/20 text-neon-blue rounded-full text-sm font-medium mb-6 border border-neon-blue/30">
              {blogPost.category}
            </span>

            {/* Title */}
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              {blogPost.title}
            </h1>

            {/* Excerpt */}
            <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed mb-8">
              {blogPost.excerpt}
            </p>

            {/* Meta */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-white/60 text-sm">
              <div className="flex items-center space-x-2">
                <User size={16} />
                <span>{blogPost.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar size={16} />
                <span>{new Date(blogPost.date).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock size={16} />
                <span>{blogPost.readTime}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Eye size={16} />
                <span>{blogPost.views} views</span>
              </div>
            </div>
          </motion.div>

          {/* Featured Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-12"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={blogPost.image}
                alt={blogPost.title}
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="pb-20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="prose prose-lg prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: blogPost.content }}
              />

              {/* Tags */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mt-12 pt-8 border-t border-white/10"
              >
                <h3 className="text-lg font-semibold text-white mb-4">Tags</h3>
                <div className="flex flex-wrap gap-3">
                  {blogPost.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 bg-white/5 text-white/70 text-sm rounded-lg border border-white/10 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Author Bio */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="mt-12 pt-8 border-t border-white/10"
              >
                <div className="flex items-start space-x-4">
                  <img
                    src={blogPost.authorImage}
                    alt={blogPost.author}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{blogPost.author}</h3>
                    <p className="text-white/70 leading-relaxed">{blogPost.authorBio}</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="space-y-6"
              >
                {/* Action Buttons */}
                <div className="glass-card rounded-xl p-6 space-y-4">
                  <h3 className="text-lg font-semibold text-white mb-4">Actions</h3>
                  
                  <button
                    onClick={() => setIsLiked(!isLiked)}
                    className={`w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-lg transition-all duration-300 ${
                      isLiked
                        ? 'bg-neon-pink text-white'
                        : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Heart size={20} className={isLiked ? 'fill-current' : ''} />
                    <span>{isLiked ? 'Liked' : 'Like'}</span>
                  </button>

                  <button
                    onClick={() => setIsBookmarked(!isBookmarked)}
                    className={`w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-lg transition-all duration-300 ${
                      isBookmarked
                        ? 'bg-neon-blue text-white'
                        : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Bookmark size={20} className={isBookmarked ? 'fill-current' : ''} />
                    <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
                  </button>

                  <button className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white rounded-lg transition-all duration-300">
                    <Share2 size={20} />
                    <span>Share</span>
                  </button>

                  <button className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white rounded-lg transition-all duration-300">
                    <MessageCircle size={20} />
                    <span>Comment</span>
                  </button>
                </div>

                {/* Related Posts */}
                <div className="glass-card rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Related Articles</h3>
                  <div className="space-y-4">
                    {relatedPosts.map((post) => (
                      <Link
                        key={post.id}
                        to={`/blog/${post.id}`}
                        className="block group"
                      >
                        <div className="flex space-x-3">
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-16 h-12 rounded-lg object-cover group-hover:scale-105 transition-transform"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-medium text-white group-hover:text-neon-blue transition-colors line-clamp-2">
                              {post.title}
                            </h4>
                            <p className="text-xs text-white/50 mt-1">{post.category}</p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default BlogPost
