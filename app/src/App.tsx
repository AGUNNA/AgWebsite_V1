import { useEffect, useRef, useState } from 'react'
import { 
  Play, Pause, ShoppingBag, Calendar, Image, Mail, 
  Music, Video, Instagram, Twitter, Youtube, Facebook,
  Ticket, MapPin, Send, X, MessageCircle,
  Headphones, Mic2, Radio, Sparkles, Menu
} from 'lucide-react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

// Types
interface Track {
  id: number
  title: string
  duration: string
  price: string
}

interface Album {
  id: number
  title: string
  year: string
  cover: string
}

interface Event {
  id: number
  title: string
  date: string
  location: string
  price: string
  image: string
}

interface SocialPost {
  id: number
  platform: 'instagram' | 'tiktok' | 'twitter' | 'youtube'
  content: string
  image?: string
  likes: number
  date: string
}

interface Product {
  id: number
  name: string
  price: string
  image: string
  category: string
}

interface ChatMessage {
  id: number
  text: string
  isUser: boolean
}

// Data
const tracks: Track[] = [
  { id: 1, title: "Intro: Awakening", duration: "2:34", price: "$0.99" },
  { id: 2, title: "City Lights", duration: "3:45", price: "$1.29" },
  { id: 3, title: "Echoes of You", duration: "4:12", price: "$1.29" },
  { id: 4, title: "Midnight Drive", duration: "3:28", price: "$1.29" },
  { id: 5, title: "Lost & Found", duration: "3:56", price: "$1.29" },
]

const albums: Album[] = [
  { id: 1, title: "Midnight Echoes", year: "2024", cover: "/album-midnight-echoes.jpg" },
  { id: 2, title: "Urban Legends", year: "2022", cover: "/album-urban-legends.jpg" },
  { id: 3, title: "Raw & Uncut", year: "2020", cover: "/album-raw-uncut.jpg" },
  { id: 4, title: "First Light", year: "2018", cover: "/album-first-light.jpg" },
  { id: 5, title: "The Beginning", year: "2016", cover: "/album-the-beginning.jpg" },
]

const events: Event[] = [
  { 
    id: 1, 
    title: "Summer Music Festival", 
    date: "July 15, 2024", 
    location: "Los Angeles, CA", 
    price: "$85",
    image: "/gallery-1.jpg"
  },
  { 
    id: 2, 
    title: "Intimate Acoustic Night", 
    date: "August 3, 2024", 
    location: "New York, NY", 
    price: "$45",
    image: "/gallery-2.jpg"
  },
  { 
    id: 3, 
    title: "World Tour Kickoff", 
    date: "September 20, 2024", 
    location: "Miami, FL", 
    price: "$120",
    image: "/gallery-3.jpg"
  },
]

const socialPosts: SocialPost[] = [
  { 
    id: 1, 
    platform: 'instagram', 
    content: "New music dropping soon... 🎵 Stay tuned! #NewMusic #ComingSoon", 
    image: "/gallery-4.jpg",
    likes: 12500,
    date: "2 days ago"
  },
  { 
    id: 2, 
    platform: 'youtube', 
    content: "Just dropped the music video for 'City Lights'! Watch now on YouTube 🎬", 
    likes: 45000,
    date: "1 week ago"
  },
  { 
    id: 3, 
    platform: 'twitter', 
    content: "Thank you to everyone who came out to the show last night! The energy was incredible 🔥", 
    likes: 8200,
    date: "3 days ago"
  },
  { 
    id: 4, 
    platform: 'tiktok', 
    content: "Behind the scenes of the new album... 👀 #BTS #StudioLife", 
    image: "/gallery-5.jpg",
    likes: 67000,
    date: "5 days ago"
  },
]

const products: Product[] = [
  { id: 1, name: "Logo Hoodie", price: "$65", image: "/about-artist.jpg", category: "Apparel" },
  { id: 2, name: "Tour T-Shirt", price: "$35", image: "/gallery-3.jpg", category: "Apparel" },
  { id: 3, name: "Signed Vinyl", price: "$45", image: "/album-midnight-echoes.jpg", category: "Music" },
  { id: 4, name: "Snapback Cap", price: "$30", image: "/hero-bg.jpg", category: "Accessories" },
]

const galleryImages = [
  "/gallery-1.jpg",
  "/gallery-2.jpg",
  "/gallery-3.jpg",
  "/gallery-4.jpg",
  "/gallery-5.jpg",
  "/about-artist.jpg",
  "/hero-bg.jpg",
  "/album-midnight-echoes.jpg",
]

// AI Chat Responses
const aiResponses = [
  "Hey! Thanks for reaching out. How can I help you today?",
  "You can check out my latest music in the Music section!",
  "Tickets for upcoming shows are available in the Events section.",
  "For booking inquiries, please email booking@artist.com",
  "Merchandise is available in the Shop section with worldwide shipping!",
  "Follow me on social media for the latest updates!",
]

function App() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTrack, setCurrentTrack] = useState(0)
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: 1, text: aiResponses[0], isUser: false }
  ])
  const [chatInput, setChatInput] = useState('')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll()
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1])
  
  useEffect(() => {
    // GSAP ScrollTrigger animations
    const ctx = gsap.context(() => {
      // About section animation
      gsap.from('.about-image', {
        scrollTrigger: {
          trigger: '.about-section',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        x: -100,
        opacity: 0,
        duration: 1,
        ease: 'expo.out'
      })
      
      gsap.from('.about-content', {
        scrollTrigger: {
          trigger: '.about-section',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        x: 100,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: 'expo.out'
      })
      
      // Stats counter animation
      gsap.from('.stat-item', {
        scrollTrigger: {
          trigger: '.stats-section',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'expo.out'
      })
      
      // Album cards animation
      gsap.from('.album-card', {
        scrollTrigger: {
          trigger: '.discography-section',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        y: 80,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'expo.out'
      })
      
      // Event cards animation
      gsap.from('.event-card', {
        scrollTrigger: {
          trigger: '.events-section',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        x: (i) => i % 2 === 0 ? -100 : 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'expo.out'
      })
      
      // Gallery images animation
      gsap.from('.gallery-item', {
        scrollTrigger: {
          trigger: '.gallery-section',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        y: 100,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'expo.out'
      })
    })
    
    return () => ctx.revert()
  }, [])
  
  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!chatInput.trim()) return
    
    const newMessage: ChatMessage = { 
      id: chatMessages.length + 1, 
      text: chatInput, 
      isUser: true 
    }
    setChatMessages([...chatMessages, newMessage])
    setChatInput('')
    
    // Simulate AI response
    setTimeout(() => {
      const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)]
      setChatMessages(prev => [...prev, { 
        id: prev.length + 1, 
        text: randomResponse, 
        isUser: false 
      }])
    }, 1000)
  }
  
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setTimeout(() => {
        setSubscribed(false)
        setEmail('')
      }, 3000)
    }
  }
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Navigation */}
      <nav className="glass-nav h-20 flex items-center justify-between px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-display text-2xl tracking-wider"
        >
          ARTIST NAME
        </motion.div>
        
        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {['Home', 'About', 'Music', 'Events', 'Gallery', 'Shop', 'Contact'].map((item, i) => (
            <motion.button
              key={item}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="font-body text-sm uppercase tracking-wider text-gray-300 hover:text-white transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red transition-all duration-300 group-hover:w-full" />
            </motion.button>
          ))}
        </div>
        
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden lg:flex btn-primary"
        >
          <Headphones className="w-5 h-5 mr-2" />
          Listen Now
        </motion.button>
        
        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black/95 pt-24 px-6 lg:hidden"
          >
            {['Home', 'About', 'Music', 'Events', 'Gallery', 'Shop', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="block w-full text-left py-4 text-2xl font-display uppercase tracking-wider border-b border-white/10"
              >
                {item}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0"
        >
          <img 
            src="/hero-bg.jpg" 
            alt="Artist" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        </motion.div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="section-label mb-4"
          >
            Rapper • Singer • Entrepreneur
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="heading-1 mb-6"
          >
            THE RHYTHM OF
            <span className="block text-red">SUCCESS</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="body-text text-lg max-w-2xl mx-auto mb-10"
          >
            Experience the sound that defines a generation. Music, merchandise, 
            and moments that move you.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="btn-primary animate-pulse-glow"
            >
              {isPlaying ? <Pause className="w-5 h-5 mr-2" /> : <Play className="w-5 h-5 mr-2" />}
              {isPlaying ? 'Pause' : 'Listen Now'}
            </button>
            <button className="btn-secondary">
              <Video className="w-5 h-5 mr-2" />
              Watch Video
            </button>
          </motion.div>
        </div>
        
        {/* Floating decorative elements */}
        <div className="absolute right-10 top-1/4 w-20 h-20 border border-red/30 rounded-full animate-float" />
        <div className="absolute left-10 bottom-1/4 w-32 h-32 border border-white/10 rotate-45 animate-float" style={{ animationDelay: '2s' }} />
      </section>

      {/* About Section */}
      <section id="about" className="about-section py-24 lg:py-32 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="about-image relative">
              <div className="relative overflow-hidden">
                <img 
                  src="/about-artist.jpg" 
                  alt="About Artist" 
                  className="w-full h-[500px] lg:h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 border-2 border-red/50 -z-10" />
            </div>
            
            <div className="about-content">
              <p className="section-label mb-4">About The Artist</p>
              <h2 className="heading-2 mb-6">MUSIC IS MY LANGUAGE</h2>
              <p className="body-text mb-6">
                From the underground to the mainstream, I've carved my path through sound. 
                Every beat tells a story, every lyric holds truth. This isn't just music—it's a movement.
              </p>
              <p className="body-text mb-8">
                With over a decade in the industry, I've learned that authenticity is everything. 
                My music is a reflection of real experiences, real struggles, and real triumphs.
              </p>
              
              <div className="stats-section grid grid-cols-3 gap-6">
                <div className="stat-item text-center">
                  <p className="font-display text-4xl lg:text-5xl text-red">10M+</p>
                  <p className="text-sm text-gray-400 mt-1">Monthly Listeners</p>
                </div>
                <div className="stat-item text-center">
                  <p className="font-display text-4xl lg:text-5xl text-red">50+</p>
                  <p className="text-sm text-gray-400 mt-1">Chart Toppers</p>
                </div>
                <div className="stat-item text-center">
                  <p className="font-display text-4xl lg:text-5xl text-red">100+</p>
                  <p className="text-sm text-gray-400 mt-1">Awards Won</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Release / Music Store Section */}
      <section id="music" className="py-24 lg:py-32 px-6 lg:px-12 bg-dark-light">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <p className="section-label mb-4">Latest Release</p>
              <h2 className="heading-2 mb-4">MIDNIGHT ECHOES</h2>
              <p className="text-gray-400 mb-2">Album • 2024 • 12 Tracks</p>
              <p className="body-text mb-8">
                A sonic journey through the night. Raw emotions meet polished production 
                in this genre-defining collection.
              </p>
              
              {/* Tracklist */}
              <div className="space-y-3 mb-8">
                {tracks.map((track, index) => (
                  <motion.div
                    key={track.id}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className={`flex items-center justify-between p-4 border border-white/10 hover:border-red/50 transition-all cursor-pointer group ${
                      currentTrack === index ? 'bg-red/10 border-red/50' : ''
                    }`}
                    onClick={() => setCurrentTrack(index)}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-gray-500 font-display text-lg">{String(index + 1).padStart(2, '0')}</span>
                      <div>
                        <p className="font-body font-medium">{track.title}</p>
                        <p className="text-sm text-gray-500">{track.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-red font-display">{track.price}</span>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation()
                          alert(`Added ${track.title} to cart!`)
                        }}
                        className="opacity-0 group-hover:opacity-100 transition-opacity bg-red px-3 py-1 text-sm font-display uppercase"
                      >
                        Buy
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <button className="btn-primary w-full sm:w-auto">
                <ShoppingBag className="w-5 h-5 mr-2" />
                Buy Full Album - $9.99
              </button>
            </div>
            
            <div className="order-1 lg:order-2 perspective-1000">
              <motion.div
                whileHover={{ rotateY: 10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative preserve-3d"
              >
                <img 
                  src="/album-midnight-echoes.jpg" 
                  alt="Midnight Echoes Album" 
                  className="w-full max-w-md mx-auto shadow-2xl"
                />
                <div className="absolute inset-0 bg-red/20 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-20 h-20 bg-red rounded-full flex items-center justify-center"
                  >
                    {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Discography Section */}
      <section className="discography-section py-24 lg:py-32 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label mb-4">Discography</p>
            <h2 className="heading-2">THE COLLECTION</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {albums.map((album) => (
              <motion.div
                key={album.id}
                className="album-card group cursor-pointer"
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative overflow-hidden mb-4">
                  <img 
                    src={album.cover} 
                    alt={album.title} 
                    className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Play className="w-12 h-12 text-red" />
                  </div>
                </div>
                <h3 className="font-display text-xl uppercase">{album.title}</h3>
                <p className="text-gray-500 text-sm">{album.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="events-section py-24 lg:py-32 px-6 lg:px-12 bg-dark-light">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label mb-4">Upcoming Events</p>
            <h2 className="heading-2">CATCH ME LIVE</h2>
          </div>
          
          <div className="space-y-8">
            {events.map((event) => (
              <motion.div
                key={event.id}
                className="event-card group relative overflow-hidden border border-white/10 hover:border-red/50 transition-all"
              >
                <div className="grid lg:grid-cols-3 gap-0">
                  <div className="relative h-64 lg:h-auto overflow-hidden">
                    <img 
                      src={event.image} 
                      alt={event.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />
                  </div>
                  
                  <div className="lg:col-span-2 p-8 flex flex-col justify-center">
                    <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-gray-400">
                      <span className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-red" />
                        {event.date}
                      </span>
                      <span className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-red" />
                        {event.location}
                      </span>
                    </div>
                    
                    <h3 className="heading-3 mb-4">{event.title}</h3>
                    
                    <div className="flex items-center justify-between">
                      <span className="font-display text-2xl text-red">{event.price}</span>
                      <button 
                        onClick={() => alert(`Tickets for ${event.title} coming soon!`)}
                        className="btn-primary"
                      >
                        <Ticket className="w-5 h-5 mr-2" />
                        Get Tickets
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="gallery-section py-24 lg:py-32 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label mb-4">Gallery</p>
            <h2 className="heading-2">MOMENTS CAPTURED</h2>
          </div>
          
          <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                className="gallery-item relative overflow-hidden cursor-pointer break-inside-avoid"
                onClick={() => setSelectedImage(image)}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img 
                  src={image} 
                  alt={`Gallery ${index + 1}`} 
                  className="w-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Image className="w-8 h-8" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Feed / Blog Section */}
      <section className="py-24 lg:py-32 px-6 lg:px-12 bg-dark-light">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label mb-4">Social Feed</p>
            <h2 className="heading-2">LATEST UPDATES</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {socialPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-dark-lighter border border-white/10 p-6 hover:border-red/50 transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  {post.platform === 'instagram' && <Instagram className="w-5 h-5 text-pink-500" />}
                  {post.platform === 'youtube' && <Youtube className="w-5 h-5 text-red-500" />}
                  {post.platform === 'twitter' && <Twitter className="w-5 h-5 text-blue-400" />}
                  {post.platform === 'tiktok' && <Video className="w-5 h-5 text-white" />}
                  <span className="text-sm text-gray-400 capitalize">{post.platform}</span>
                </div>
                
                {post.image && (
                  <img 
                    src={post.image} 
                    alt="Post" 
                    className="w-full h-40 object-cover mb-4"
                  />
                )}
                
                <p className="body-text text-sm mb-4">{post.content}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-4 h-4" />
                    {post.likes.toLocaleString()} likes
                  </span>
                  <span>{post.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <div className="flex justify-center gap-4">
              <a href="#" className="p-4 border border-white/20 hover:border-red hover:bg-red/10 transition-all">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="p-4 border border-white/20 hover:border-red hover:bg-red/10 transition-all">
                <Youtube className="w-6 h-6" />
              </a>
              <a href="#" className="p-4 border border-white/20 hover:border-red hover:bg-red/10 transition-all">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="p-4 border border-white/20 hover:border-red hover:bg-red/10 transition-all">
                <Video className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Shop Section */}
      <section id="shop" className="py-24 lg:py-32 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label mb-4">Merchandise</p>
            <h2 className="heading-2">OFFICIAL SHOP</h2>
            <p className="body-text mt-4 max-w-2xl mx-auto">
              Premium quality merchandise shipped worldwide. Powered by Shopify for secure payments and fast shipping.
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden mb-4 bg-dark-light">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button 
                      onClick={() => alert(`Added ${product.name} to cart!`)}
                      className="btn-primary"
                    >
                      <ShoppingBag className="w-5 h-5 mr-2" />
                      Add to Cart
                    </button>
                  </div>
                </div>
                <p className="text-sm text-gray-500">{product.category}</p>
                <h3 className="font-display text-xl uppercase">{product.name}</h3>
                <p className="text-red font-display text-lg">{product.price}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button 
              onClick={() => alert('Shopify integration coming soon!')}
              className="btn-secondary"
            >
              <ShoppingBag className="w-5 h-5 mr-2" />
              View All Products
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 lg:py-32 px-6 lg:px-12 bg-dark-light">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-2 mb-4">JOIN THE MOVEMENT</h2>
            <p className="body-text mb-8">
              Subscribe for exclusive content, early access to tickets, and behind-the-scenes updates.
            </p>
            
            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-red/20 border border-red p-6"
              >
                <Sparkles className="w-8 h-8 text-red mx-auto mb-2" />
                <p className="font-display text-xl">Welcome to the family!</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-4 bg-transparent border border-white/20 focus:border-red outline-none transition-colors"
                  required
                />
                <button type="submit" className="btn-primary">
                  <Send className="w-5 h-5 mr-2" />
                  Subscribe
                </button>
              </form>
            )}
            
            <p className="text-sm text-gray-500 mt-4">
              Join 50,000+ subscribers. No spam, ever.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section with AI Chat */}
      <section id="contact" className="py-24 lg:py-32 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <p className="section-label mb-4">Get In Touch</p>
              <h2 className="heading-2 mb-6">LET'S CONNECT</h2>
              <p className="body-text mb-8">
                Have a question or want to work together? Reach out through any of the channels below 
                or chat with our AI assistant for quick answers.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-red" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-body">contact@artist.com</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red/20 flex items-center justify-center">
                    <Mic2 className="w-5 h-5 text-red" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Booking</p>
                    <p className="font-body">booking@artist.com</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red/20 flex items-center justify-center">
                    <Radio className="w-5 h-5 text-red" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Management</p>
                    <p className="font-body">management@artist.com</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-12">
                <p className="text-sm text-gray-500 mb-4">Follow Me</p>
                <div className="flex gap-4">
                  <a href="#" className="p-3 border border-white/20 hover:border-red hover:bg-red/10 transition-all">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" className="p-3 border border-white/20 hover:border-red hover:bg-red/10 transition-all">
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a href="#" className="p-3 border border-white/20 hover:border-red hover:bg-red/10 transition-all">
                    <Youtube className="w-5 h-5" />
                  </a>
                  <a href="#" className="p-3 border border-white/20 hover:border-red hover:bg-red/10 transition-all">
                    <Facebook className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
            
            {/* AI Chat Widget */}
            <div className="bg-dark-light border border-white/10 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-red rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl">AI Assistant</h3>
                  <p className="text-sm text-gray-500">Always here to help</p>
                </div>
              </div>
              
              <div className="h-80 overflow-y-auto space-y-4 mb-4 pr-2">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] p-4 ${
                        msg.isUser 
                          ? 'bg-red text-white' 
                          : 'bg-white/10 text-gray-300'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>
              
              <form onSubmit={handleChatSubmit} className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask me anything..."
                  className="flex-1 px-4 py-3 bg-transparent border border-white/20 focus:border-red outline-none transition-colors text-sm"
                />
                <button 
                  type="submit"
                  className="px-4 py-3 bg-red hover:bg-red-dark transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 lg:px-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <h3 className="font-display text-3xl mb-4">ARTIST NAME</h3>
              <p className="body-text mb-6 max-w-md">
                Music that moves you. Experience the sound that defines a generation 
                through authentic storytelling and powerful beats.
              </p>
              <div className="flex gap-4">
                <a href="#" className="p-3 bg-white/5 hover:bg-red/20 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="p-3 bg-white/5 hover:bg-red/20 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="p-3 bg-white/5 hover:bg-red/20 transition-colors">
                  <Youtube className="w-5 h-5" />
                </a>
                <a href="#" className="p-3 bg-white/5 hover:bg-red/20 transition-colors">
                  <Music className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-display text-xl mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {['Home', 'About', 'Music', 'Events', 'Gallery', 'Shop', 'Contact'].map((item) => (
                  <li key={item}>
                    <button 
                      onClick={() => scrollToSection(item.toLowerCase())}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-display text-xl mb-4">Support</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Shipping</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Returns</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">
              © 2024 Artist Name. All rights reserved.
            </p>
            <p className="text-sm text-gray-500">
              Designed with passion for the music.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Chat Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2 }}
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-red rounded-full flex items-center justify-center shadow-glow hover:shadow-glow-lg transition-shadow z-40"
      >
        <MessageCircle className="w-6 h-6" />
      </motion.button>

      {/* Chat Modal */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-end p-6 bg-black/50"
            onClick={() => setIsChatOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-dark-light border border-white/10 w-full max-w-md p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red rounded-full flex items-center justify-center">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl">AI Assistant</h3>
                    <p className="text-sm text-gray-500">Online</p>
                  </div>
                </div>
                <button onClick={() => setIsChatOpen(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="h-64 overflow-y-auto space-y-4 mb-4 pr-2">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 text-sm ${
                        msg.isUser 
                          ? 'bg-red text-white' 
                          : 'bg-white/10 text-gray-300'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>
              
              <form onSubmit={handleChatSubmit} className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask me anything..."
                  className="flex-1 px-4 py-3 bg-transparent border border-white/20 focus:border-red outline-none transition-colors text-sm"
                />
                <button 
                  type="submit"
                  className="px-4 py-3 bg-red hover:bg-red-dark transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-6"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 p-2"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={selectedImage}
              alt="Gallery"
              className="max-w-full max-h-[90vh] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
