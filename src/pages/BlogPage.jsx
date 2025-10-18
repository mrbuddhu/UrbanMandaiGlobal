import { useState, useEffect } from "react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import ParticleBackground from "../components/ParticleBackground"
import FloatingCall from "../components/FloatingCall"
import FloatingWhatsApp from "../components/FloatingWhatsApp"
import "./BlogPage.css"

const BlogPage = () => {
  const [scrollY, setScrollY] = useState(0)
  const [selectedPost, setSelectedPost] = useState(null)

  const blogPosts = [
    {
      id: 1,
      title: "The Future of Digital Marketing: AI and Automation",
      excerpt: "Discover how artificial intelligence is revolutionizing digital marketing strategies and what it means for your business.",
      image: "/modern-marketing-website-landing-page.jpg",
      category: "Digital Marketing",
      date: "December 15, 2024",
      readTime: "5 min read",
      author: "UrbanMandai Team",
      content: `
        <h2>The Rise of AI in Digital Marketing</h2>
        <p>Artificial Intelligence is transforming how businesses approach digital marketing. From automated customer service to predictive analytics, AI is enabling marketers to deliver more personalized and effective campaigns.</p>
        
        <h3>Key Benefits of AI in Marketing:</h3>
        <ul>
          <li><strong>Personalization at Scale:</strong> AI algorithms analyze customer behavior to deliver highly targeted content and offers.</li>
          <li><strong>Predictive Analytics:</strong> Machine learning models can forecast customer needs and market trends.</li>
          <li><strong>Automated Campaigns:</strong> AI-powered tools can create, optimize, and manage marketing campaigns automatically.</li>
          <li><strong>Enhanced Customer Experience:</strong> Chatbots and virtual assistants provide 24/7 customer support.</li>
        </ul>
        
        <h3>Real-World Applications</h3>
        <p>Companies like Netflix use AI to recommend content, while Amazon leverages machine learning for product suggestions. These examples show how AI can significantly improve customer engagement and conversion rates.</p>
        
        <h3>Getting Started with AI Marketing</h3>
        <p>For businesses looking to implement AI in their marketing strategy, start with:</p>
        <ol>
          <li>Data collection and analysis</li>
          <li>Choosing the right AI tools</li>
          <li>Training your team</li>
          <li>Measuring and optimizing results</li>
        </ol>
        
        <p>The future of digital marketing lies in the seamless integration of AI technologies that enhance human creativity rather than replace it.</p>
      `
    },
    {
      id: 2,
      title: "Web Development Trends 2024: What's Next?",
      excerpt: "Explore the latest web development trends that are shaping the future of online experiences and user engagement.",
      image: "/modern-ecommerce-interface.png",
      category: "Web Development",
      date: "December 10, 2024",
      readTime: "7 min read",
      author: "UrbanMandai Team",
      content: `
        <h2>Revolutionary Web Development Trends</h2>
        <p>The web development landscape is constantly evolving, with new technologies and methodologies emerging regularly. Here are the key trends that will dominate 2024 and beyond.</p>
        
        <h3>1. Progressive Web Apps (PWAs)</h3>
        <p>PWAs combine the best of web and mobile applications, offering native app-like experiences through web browsers. They provide offline functionality, push notifications, and fast loading times.</p>
        
        <h3>2. Serverless Architecture</h3>
        <p>Serverless computing is revolutionizing how we build and deploy web applications. It offers automatic scaling, reduced infrastructure costs, and improved developer productivity.</p>
        
        <h3>3. Micro-Frontends</h3>
        <p>This architectural pattern allows teams to develop and deploy frontend features independently, leading to faster development cycles and better maintainability.</p>
        
        <h3>4. WebAssembly (WASM)</h3>
        <p>WebAssembly enables high-performance applications to run in browsers, opening new possibilities for complex web applications that were previously only possible with native apps.</p>
        
        <h3>5. AI-Powered Development</h3>
        <p>Artificial intelligence is being integrated into development tools, helping developers write better code, debug issues, and optimize performance automatically.</p>
        
        <h3>Best Practices for 2024</h3>
        <ul>
          <li>Focus on performance optimization</li>
          <li>Implement accessibility standards</li>
          <li>Adopt mobile-first design</li>
          <li>Ensure security best practices</li>
        </ul>
        
        <p>Staying updated with these trends is crucial for developers and businesses looking to maintain competitive web experiences.</p>
      `
    },
    {
      id: 3,
      title: "Mobile App Design: Creating Intuitive User Experiences",
      excerpt: "Learn the essential principles of mobile app design that create engaging and user-friendly applications.",
      image: "/mobile-app-ui.png",
      category: "App Development",
      date: "December 5, 2024",
      readTime: "6 min read",
      author: "UrbanMandai Team",
      content: `
        <h2>Mastering Mobile App Design</h2>
        <p>Creating successful mobile applications requires a deep understanding of user behavior, design principles, and technical constraints. Here's your comprehensive guide to mobile app design excellence.</p>
        
        <h3>Core Design Principles</h3>
        <p><strong>1. User-Centered Design:</strong> Every design decision should prioritize user needs and goals. Conduct thorough user research to understand your target audience.</p>
        
        <p><strong>2. Simplicity:</strong> Keep interfaces clean and intuitive. Avoid overwhelming users with too many options or complex navigation patterns.</p>
        
        <p><strong>3. Consistency:</strong> Maintain consistent design patterns throughout your app to create a cohesive user experience.</p>
        
        <h3>Essential UI/UX Elements</h3>
        <h4>Navigation Design</h4>
        <ul>
          <li>Bottom tab navigation for primary functions</li>
          <li>Hamburger menus for secondary features</li>
          <li>Clear visual hierarchy</li>
          <li>Intuitive gesture recognition</li>
        </ul>
        
        <h4>Visual Design</h4>
        <ul>
          <li>Consistent color schemes</li>
          <li>Readable typography</li>
          <li>Appropriate spacing and padding</li>
          <li>High-quality imagery and icons</li>
        </ul>
        
        <h3>Platform-Specific Considerations</h3>
        <p><strong>iOS Design Guidelines:</strong> Follow Apple's Human Interface Guidelines for native iOS feel and functionality.</p>
        
        <p><strong>Android Material Design:</strong> Implement Google's Material Design principles for consistent Android experiences.</p>
        
        <h3>Performance Optimization</h3>
        <ul>
          <li>Optimize image sizes and formats</li>
          <li>Implement lazy loading</li>
          <li>Minimize app bundle size</li>
          <li>Test on various devices and screen sizes</li>
        </ul>
        
        <h3>Testing and Iteration</h3>
        <p>Regular user testing and feedback collection are essential for creating apps that truly serve their users. Use A/B testing to optimize key user flows and conversion points.</p>
        
        <p>Remember: Great mobile app design is an ongoing process of learning, testing, and refinement.</p>
      `
    },
    {
      id: 4,
      title: "SEO Strategies That Actually Work in 2024",
      excerpt: "Discover proven SEO techniques that drive organic traffic and improve search engine rankings for your business.",
      image: "/analytics-dashboard.png",
      category: "SEO",
      date: "November 28, 2024",
      readTime: "8 min read",
      author: "UrbanMandai Team",
      content: `
        <h2>Advanced SEO Strategies for 2024</h2>
        <p>Search Engine Optimization continues to evolve, with Google's algorithms becoming more sophisticated. Here are the proven strategies that deliver real results in today's competitive landscape.</p>
        
        <h3>Technical SEO Fundamentals</h3>
        <p><strong>Core Web Vitals:</strong> Google's ranking factors now heavily emphasize user experience metrics. Focus on:</p>
        <ul>
          <li>Largest Contentful Paint (LCP) - under 2.5 seconds</li>
          <li>First Input Delay (FID) - under 100 milliseconds</li>
          <li>Cumulative Layout Shift (CLS) - under 0.1</li>
        </ul>
        
        <h3>Content Strategy That Converts</h3>
        <p><strong>E-A-T Optimization:</strong> Expertise, Authoritativeness, and Trustworthiness are crucial for ranking success.</p>
        
        <h4>Content Creation Best Practices:</h4>
        <ul>
          <li>Create comprehensive, in-depth content (2000+ words)</li>
          <li>Use structured data markup</li>
          <li>Optimize for featured snippets</li>
          <li>Include relevant internal and external links</li>
        </ul>
        
        <h3>Keyword Research and Strategy</h3>
        <p>Modern keyword research goes beyond search volume. Consider:</p>
        <ul>
          <li>Search intent analysis</li>
          <li>Long-tail keyword opportunities</li>
          <li>Local search optimization</li>
          <li>Voice search optimization</li>
        </ul>
        
        <h3>Link Building That Works</h3>
        <p>Quality over quantity remains the golden rule. Focus on:</p>
        <ul>
          <li>Guest posting on relevant, high-authority sites</li>
          <li>Creating linkable assets (studies, tools, resources)</li>
          <li>Building relationships with industry influencers</li>
          <li>Local directory submissions</li>
        </ul>
        
        <h3>Local SEO Optimization</h3>
        <p>For businesses serving local markets:</p>
        <ul>
          <li>Optimize Google My Business profiles</li>
          <li>Collect and manage customer reviews</li>
          <li>Create location-specific content</li>
          <li>Build local citations and backlinks</li>
        </ul>
        
        <h3>Measuring Success</h3>
        <p>Track these key metrics to measure SEO success:</p>
        <ul>
          <li>Organic traffic growth</li>
          <li>Keyword ranking improvements</li>
          <li>Conversion rate optimization</li>
          <li>Return on investment (ROI)</li>
        </ul>
        
        <p>Remember: SEO is a long-term strategy that requires consistent effort and adaptation to algorithm changes.</p>
      `
    },
    {
      id: 5,
      title: "Brand Identity Design: Building Memorable Visual Identities",
      excerpt: "Learn how to create compelling brand identities that resonate with your target audience and drive business growth.",
      image: "/brand-identity-design-mockup.jpg",
      category: "Branding",
      date: "November 20, 2024",
      readTime: "6 min read",
      author: "UrbanMandai Team",
      content: `
        <h2>The Art of Brand Identity Design</h2>
        <p>Brand identity is more than just a logo - it's the visual language that communicates your company's values, personality, and promise to customers. Here's how to create memorable brand identities that drive business success.</p>
        
        <h3>Understanding Brand Identity</h3>
        <p>Brand identity encompasses all visual elements that represent your brand:</p>
        <ul>
          <li>Logo and logomark</li>
          <li>Color palette</li>
          <li>Typography system</li>
          <li>Imagery style</li>
          <li>Iconography</li>
          <li>Brand guidelines</li>
        </ul>
        
        <h3>Research and Discovery Phase</h3>
        <p>Before designing, understand:</p>
        <ul>
          <li><strong>Target Audience:</strong> Who are your customers and what appeals to them?</li>
          <li><strong>Brand Values:</strong> What does your company stand for?</li>
          <li><strong>Competitive Landscape:</strong> How do competitors present themselves?</li>
          <li><strong>Brand Personality:</strong> What characteristics define your brand?</li>
        </ul>
        
        <h3>Logo Design Principles</h3>
        <p><strong>Simplicity:</strong> Great logos work at any size, from business cards to billboards.</p>
        <p><strong>Memorability:</strong> Create something distinctive that sticks in people's minds.</p>
        <p><strong>Versatility:</strong> Ensure your logo works across all applications and media.</p>
        <p><strong>Timelessness:</strong> Avoid trends that will quickly become outdated.</p>
        
        <h3>Color Psychology in Branding</h3>
        <p>Colors evoke emotions and associations:</p>
        <ul>
          <li><strong>Blue:</strong> Trust, professionalism, stability</li>
          <li><strong>Red:</strong> Energy, passion, urgency</li>
          <li><strong>Green:</strong> Growth, nature, sustainability</li>
          <li><strong>Purple:</strong> Luxury, creativity, innovation</li>
          <li><strong>Orange:</strong> Enthusiasm, warmth, friendliness</li>
        </ul>
        
        <h3>Typography Selection</h3>
        <p>Choose fonts that reflect your brand personality:</p>
        <ul>
          <li><strong>Serif fonts:</strong> Traditional, trustworthy, established</li>
          <li><strong>Sans-serif fonts:</strong> Modern, clean, approachable</li>
          <li><strong>Script fonts:</strong> Elegant, personal, creative</li>
          <li><strong>Display fonts:</strong> Bold, attention-grabbing, unique</li>
        </ul>
        
        <h3>Creating Brand Guidelines</h3>
        <p>Document your brand identity with comprehensive guidelines including:</p>
        <ul>
          <li>Logo usage rules and variations</li>
          <li>Color specifications and combinations</li>
          <li>Typography hierarchy and usage</li>
          <li>Imagery style and photography guidelines</li>
          <li>Application examples across different media</li>
        </ul>
        
        <h3>Implementation and Consistency</h3>
        <p>Ensure consistent application across all touchpoints:</p>
        <ul>
          <li>Website and digital platforms</li>
          <li>Business cards and stationery</li>
          <li>Marketing materials</li>
          <li>Social media presence</li>
          <li>Physical spaces and signage</li>
        </ul>
        
        <p>A strong brand identity is an investment that pays dividends in customer recognition, loyalty, and business growth.</p>
      `
    },
    {
      id: 6,
      title: "E-commerce Optimization: Converting Visitors into Customers",
      excerpt: "Master the art of e-commerce optimization with proven strategies that increase conversions and boost online sales.",
      image: "/mobile-game-interface-design.jpg",
      category: "E-commerce",
      date: "November 15, 2024",
      readTime: "7 min read",
      author: "UrbanMandai Team",
      content: `
        <h2>E-commerce Conversion Optimization</h2>
        <p>Converting website visitors into paying customers is the ultimate goal of any e-commerce business. Here are the proven strategies that can significantly boost your conversion rates and online sales.</p>
        
        <h3>User Experience (UX) Optimization</h3>
        <p><strong>Navigation and Site Structure:</strong> Make it easy for customers to find what they're looking for.</p>
        <ul>
          <li>Clear category organization</li>
          <li>Intuitive search functionality</li>
          <li>Breadcrumb navigation</li>
          <li>Mobile-responsive design</li>
        </ul>
        
        <h3>Product Page Optimization</h3>
        <p><strong>High-Quality Product Images:</strong> Multiple angles, zoom functionality, and lifestyle shots.</p>
        <p><strong>Compelling Product Descriptions:</strong> Focus on benefits, not just features.</p>
        <p><strong>Customer Reviews:</strong> Social proof builds trust and influences purchasing decisions.</p>
        <p><strong>Clear Pricing:</strong> Transparent pricing with any additional costs clearly stated.</p>
        
        <h3>Checkout Process Optimization</h3>
        <p><strong>Streamlined Checkout:</strong> Minimize steps and required information.</p>
        <ul>
          <li>Guest checkout option</li>
          <li>Progress indicators</li>
          <li>Multiple payment methods</li>
          <li>Security badges and trust signals</li>
        </ul>
        
        <h3>Mobile Commerce (M-commerce)</h3>
        <p>With mobile traffic dominating e-commerce, optimize for mobile:</p>
        <ul>
          <li>Touch-friendly interface elements</li>
          <li>Fast loading times</li>
          <li>Simplified navigation</li>
          <li>Mobile payment options</li>
        </ul>
        
        <h3>Conversion Rate Optimization (CRO)</h3>
        <p><strong>A/B Testing:</strong> Test different versions of key pages to find what works best.</p>
        <p><strong>Personalization:</strong> Use customer data to show relevant products and offers.</p>
        <p><strong>Exit-Intent Popups:</strong> Capture visitors before they leave with special offers.</p>
        <p><strong>Urgency and Scarcity:</strong> Create urgency with limited-time offers and stock counters.</p>
        
        <h3>Trust and Security</h3>
        <p>Build customer confidence:</p>
        <ul>
          <li>SSL certificates and security badges</li>
          <li>Clear return and refund policies</li>
          <li>Customer testimonials and reviews</li>
          <li>Contact information and support</li>
        </ul>
        
        <h3>Analytics and Measurement</h3>
        <p>Track key metrics to measure success:</p>
        <ul>
          <li>Conversion rate</li>
          <li>Average order value</li>
          <li>Cart abandonment rate</li>
          <li>Customer lifetime value</li>
        </ul>
        
        <p>Remember: Small improvements in conversion rates can lead to significant increases in revenue.</p>
      `
    }
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const openPost = (post) => {
    setSelectedPost(post)
  }

  const closePost = () => {
    setSelectedPost(null)
  }

  return (
    <div className="blog-page">
      <ParticleBackground />
      <Navbar scrollY={scrollY} />
      <div className="blog-hero">
        <div className="container">
          <h1>Our Blog</h1>
          <p>Stay updated with the latest insights, trends, and tips in digital marketing and web development.</p>
        </div>
      </div>

      <div className="blog-content">
        <div className="container">
          <div className="blog-grid">
            {blogPosts.map((post) => (
              <div key={post.id} className="blog-card" onClick={() => openPost(post)}>
                <div className="blog-image">
                  <img src={post.image} alt={post.title} />
                </div>
                <div className="blog-content">
                  <span className="blog-category">{post.category}</span>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <div className="blog-meta">
                    <span>By {post.author}</span>
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Blog Post Modal */}
      {selectedPost && (
        <div className="blog-modal-overlay" onClick={closePost}>
          <div className="blog-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={closePost}>×</button>
            <div className="blog-modal-content">
              <div className="blog-modal-header">
                <span className="blog-category">{selectedPost.category}</span>
                <h1>{selectedPost.title}</h1>
                <div className="blog-meta">
                  <span>By {selectedPost.author}</span>
                  <span>{selectedPost.date}</span>
                  <span>{selectedPost.readTime}</span>
                </div>
              </div>
              <div className="blog-modal-image">
                <img src={selectedPost.image} alt={selectedPost.title} />
              </div>
              <div 
                className="blog-modal-body" 
                dangerouslySetInnerHTML={{ __html: selectedPost.content }}
              />
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="services-cta">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Get Started?</h2>
            <p className="cta-description">
              Contact us today for a free consultation and personalized quote.
            </p>
            <div className="cta-buttons">
              <a href="/contact" className="cta-button primary">Get Free Quote</a>
              <a href="tel:919403737415" className="cta-button secondary">Call Now</a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingCall />
      <FloatingWhatsApp />
    </div>
  )
}

export default BlogPage