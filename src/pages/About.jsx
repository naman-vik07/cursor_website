import React from 'react'
import { motion } from 'framer-motion'
import { Users, Target, Award, Globe, Zap, Brain, Rocket, Shield } from 'lucide-react'

const About = () => {
  const team = [
    {
      name: "Dr. Sarah Chen",
      role: "Chief AI Researcher",
      bio: "Leading expert in artificial general intelligence with 15+ years of experience. Former research lead at OpenAI and Stanford University.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face",
      expertise: ["AGI", "Neural Networks", "AI Safety"]
    },
    {
      name: "Prof. Michael Rodriguez",
      role: "Quantum Computing Lead",
      bio: "Pioneering researcher in quantum algorithms and post-quantum cryptography. Published over 100 papers in top-tier journals.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
      expertise: ["Quantum Computing", "Cryptography", "Algorithms"]
    },
    {
      name: "Alex Thompson",
      role: "Machine Learning Engineer",
      bio: "Specialist in deep learning architectures and neural network optimization. Built scalable ML systems for Fortune 500 companies.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
      expertise: ["Deep Learning", "Neural Networks", "MLOps"]
    },
    {
      name: "Dr. Emily Watson",
      role: "Future Tech Strategist",
      bio: "Expert in emerging technologies and their societal impact. Advises governments and corporations on technology adoption.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
      expertise: ["Emerging Tech", "Strategy", "Policy"]
    }
  ]

  const values = [
    {
      icon: Target,
      title: "Innovation First",
      description: "We push the boundaries of what's possible, exploring cutting-edge technologies that will shape the future."
    },
    {
      icon: Shield,
      title: "Ethical AI",
      description: "We believe in developing AI systems that are safe, transparent, and aligned with human values."
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "Our research and insights aim to benefit humanity worldwide, addressing global challenges through technology."
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "We foster partnerships between researchers, industry leaders, and policymakers to accelerate progress."
    }
  ]

  const stats = [
    { label: "Years of Research", value: "15+", icon: Award },
    { label: "Published Papers", value: "500+", icon: Brain },
    { label: "Global Partners", value: "50+", icon: Globe },
    { label: "Technologies Developed", value: "25+", icon: Rocket }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-dark-bg via-darker-bg to-dark-bg"></div>
          <div className="absolute inset-0 matrix-bg opacity-10"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-8"
          >
            <h1 className="text-5xl md:text-7xl font-bold gradient-text mb-6">
              About Quantum Blog
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed">
              We're a team of researchers, engineers, and futurists dedicated to exploring the cutting edge of technology 
              and sharing insights that will shape tomorrow's world.
            </p>
          </motion.div>

          {/* Mission Statement */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="glass-card rounded-2xl p-8 max-w-4xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
            <p className="text-lg text-white/80 leading-relaxed">
              To democratize access to cutting-edge technology insights, foster informed discussions about the future of AI, 
              and inspire the next generation of innovators to build a better tomorrow through responsible technological advancement.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-card-bg/30">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-neon-blue to-neon-purple rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon size={32} className="text-white" />
                </div>
                <div className="text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-white/70">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
              Our Core Values
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              The principles that guide our research, content, and mission
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card rounded-xl p-8 text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-neon-blue to-neon-purple rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon size={28} className="text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-white mb-4">{value.title}</h3>
                <p className="text-white/70 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-card-bg/30">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
              Meet Our Team
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              World-class researchers and thought leaders driving innovation in AI and technology
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="glass-card rounded-xl p-6 h-full">
                  <div className="relative mb-6">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-24 h-24 rounded-full object-cover mx-auto border-2 border-neon-blue/30"
                    />
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                      <div className="w-6 h-6 bg-neon-blue rounded-full flex items-center justify-center">
                    <Zap size={12} className="text-white" />
                  </div>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-white mb-2">{member.name}</h3>
                  <p className="text-neon-blue font-medium mb-3">{member.role}</p>
                  <p className="text-white/70 text-sm mb-4 leading-relaxed">{member.bio}</p>
                  
                  <div className="flex flex-wrap gap-2 justify-center">
                    {member.expertise.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 bg-white/5 text-white/60 text-xs rounded border border-white/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
                Our Story
              </h2>
              <div className="space-y-6 text-lg text-white/80 leading-relaxed">
                <p>
                  Founded in 2019, Quantum Blog began as a small research group at Stanford University, 
                  focused on exploring the intersection of artificial intelligence and quantum computing.
                </p>
                <p>
                  What started as academic discussions evolved into a platform for sharing cutting-edge 
                  insights with a global audience of researchers, developers, and technology enthusiasts.
                </p>
                <p>
                  Today, we're proud to be at the forefront of technology discourse, publishing insights 
                  from world-leading researchers and fostering discussions that shape the future of AI.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="glass-card rounded-2xl p-8">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-neon-blue to-neon-purple rounded-full flex items-center justify-center mx-auto mb-6">
                    <Rocket size={32} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-4">Join the Future</h3>
                  <p className="text-white/70 mb-6">
                    Be part of the conversation that's shaping tomorrow's technology landscape
                  </p>
                  <button className="px-8 py-3 bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-neon-blue/25 transition-all duration-300">
                    Get Involved
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
