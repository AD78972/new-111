import React, { useState, useEffect } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, DollarSign, Briefcase, Map, Home, CheckCircle2, Menu, X, Star } from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    { question: "Are there any hidden fees or commissions?", answer: "No. We cover all closing costs and there are zero agent commissions. The cash offer we agree on is the exact amount you receive." },
    { question: "How fast can we close?", answer: "We can typically close in as little as 10 to 14 days, depending on the title work and your specific timeline. We move at your pace." },
    { question: "Do I need to make repairs before selling?", answer: "Absolutely not. We buy mobile homes and land entirely 'as-is'. Leave unwanted items behind, and don't worry about cleaning or repairs." },
    { question: "What if my mobile home needs to be moved?", answer: "We specialize in mobile homes on private land, meaning we typically buy the land and the home together. If the home needs to be moved, we have the network to handle the logistics." }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--color-bg-dark)] font-sans text-white selection:bg-[var(--color-accent)] selection:text-white relative">
      
      {/* Ambient Background Glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[var(--color-accent)] opacity-[0.06] blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[60%] h-[60%] rounded-full bg-[var(--color-accent)] opacity-[0.04] blur-[150px]"></div>
        <div className="absolute top-[40%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[var(--color-accent)] opacity-[0.03] blur-[120px]"></div>
      </div>

      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Minimalist Logo */}
            <div className="text-[var(--color-accent)]">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
                <path d="M10 30V10L20 22L30 10V30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter"/>
                <path d="M10 20H30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square"/>
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-light tracking-[0.2em] text-lg leading-tight text-white">
                MH <span className="text-[var(--color-accent)] font-medium">SOLUTIONS</span>
              </span>
              <span className="text-[9px] tracking-[0.3em] text-[var(--color-text-muted)] uppercase mt-0.5">Private Real Estate</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#" className="hover:text-[var(--color-accent)] transition-colors">Our Clients</a>
            <a href="#" className="hover:text-[var(--color-accent)] transition-colors">About Us</a>
            <a href="#" className="hover:text-[var(--color-accent)] transition-colors">Properties</a>
            <a href="#" className="hover:text-[var(--color-accent)] transition-colors">Insights</a>
            <a href="#" className="hover:text-[var(--color-accent)] transition-colors">Contact Us</a>
            <div className="flex items-center gap-1 cursor-pointer hover:text-[var(--color-accent)] transition-colors ml-4">
              Eng <ChevronDown size={14} />
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[var(--color-bg-dark)] border-b border-white/10 py-4 px-6 flex flex-col gap-4 shadow-2xl">
            <a href="#" className="hover:text-[var(--color-accent)] transition-colors">Our Clients</a>
            <a href="#" className="hover:text-[var(--color-accent)] transition-colors">About Us</a>
            <a href="#" className="hover:text-[var(--color-accent)] transition-colors">Properties</a>
            <a href="#" className="hover:text-[var(--color-accent)] transition-colors">Insights</a>
            <a href="#" className="hover:text-[var(--color-accent)] transition-colors">Contact Us</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[85dvh] md:h-screen md:min-h-[600px] flex items-center justify-center overflow-hidden pt-24 pb-32 md:py-0">
        {/* Background Image with Video-like Animation */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img 
            src="https://cedarspringsme.com/wp-content/uploads/2022/08/certain-site-1024x768.jpg" 
            alt="Single Wide Mobile Home on Land" 
            className="w-full h-full object-cover object-[center_center] md:object-center animate-slow-pan-zoom"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 hero-gradient"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-10 md:mt-20">
          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight uppercase">
            SELL YOUR MOBILE HOME & LAND FAST <br className="hidden md:block" /> WITHOUT HEADACHES
          </h1>
          <p className="text-[var(--color-text-muted)] text-base sm:text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light">
            Exclusive cash offers, creative financing, and seamless transactions for mobile homes on private land across the country.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-3.5 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white rounded-full font-medium transition-all duration-300">
              Explore options
            </button>
            <button className="w-full sm:w-auto px-8 py-3.5 border border-white/20 hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2 group">
              Contact Us
              <div className="w-6 h-6 rounded-full bg-[var(--color-accent)] flex items-center justify-center group-hover:bg-white group-hover:text-[var(--color-accent)] transition-colors">
                <ArrowUpRight size={14} />
              </div>
            </button>
          </div>
          
          {/* Trust Indicator */}
          <div className="mt-12 flex flex-col items-center justify-center gap-3 animate-fade-in-up">
            <div className="flex gap-1 text-[var(--color-accent)]">
              <Star fill="currentColor" size={18} />
              <Star fill="currentColor" size={18} />
              <Star fill="currentColor" size={18} />
              <Star fill="currentColor" size={18} />
              <Star fill="currentColor" size={18} />
            </div>
            <span className="text-sm text-[var(--color-text-muted)] tracking-wide">Trusted by 500+ mobile home sellers nationwide</span>
          </div>
        </div>

        {/* Scrolling Marquee */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden border-y border-white/5 bg-[var(--color-bg-dark)]/60 backdrop-blur-md py-4 z-20">
          <div className="flex w-max animate-marquee">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex items-center gap-8 px-4 min-w-max text-xs tracking-[0.2em] text-[var(--color-text-muted)] font-display uppercase">
                <span>Cash Offers</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]"></span>
                <span>Nationwide Coverage</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]"></span>
                <span>Creative Financing</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]"></span>
                <span>Fast Closing</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]"></span>
                <span>No Hidden Fees</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]"></span>
                <span>Private Land Specialists</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]"></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">FIND YOUR PERFECT SOLUTION</h2>
          <p className="text-[var(--color-text-muted)] max-w-2xl mx-auto">
            Discover the main categories of mobile home solutions we offer: from fast cash to creative financing tailored to your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="card-gradient rounded-3xl p-8 flex flex-col h-full relative group">
            <div className="mb-8 text-[var(--color-accent)]">
              <DollarSign size={32} strokeWidth={1.5} />
            </div>
            <h3 className="font-display text-xl font-semibold mb-3">Cash Offers</h3>
            <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-12 flex-grow">
              Fast, hassle-free cash offers for your mobile home and land, closing on your timeline.
            </p>
            <div className="absolute bottom-8 right-8 w-10 h-10 rounded-full bg-[var(--color-accent)] flex items-center justify-center group-hover:scale-110 transition-transform cursor-pointer">
              <ArrowUpRight size={20} className="text-white" />
            </div>
          </div>

          {/* Card 2 */}
          <div className="card-gradient rounded-3xl p-8 flex flex-col h-full relative group">
            <div className="mb-8 text-[var(--color-accent)]">
              <Briefcase size={32} strokeWidth={1.5} />
            </div>
            <h3 className="font-display text-xl font-semibold mb-3">Creative Financing</h3>
            <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-12 flex-grow">
              Flexible solutions designed to meet your unique financial goals and maximize your return.
            </p>
            <div className="absolute bottom-8 right-8 w-10 h-10 rounded-full bg-[var(--color-accent)] flex items-center justify-center group-hover:scale-110 transition-transform cursor-pointer">
              <ArrowUpRight size={20} className="text-white" />
            </div>
          </div>

          {/* Card 3 */}
          <div className="card-gradient rounded-3xl p-8 flex flex-col h-full relative group">
            <div className="mb-8 text-[var(--color-accent)]">
              <Map size={32} strokeWidth={1.5} />
            </div>
            <h3 className="font-display text-xl font-semibold mb-3">Nationwide Reach</h3>
            <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-12 flex-grow">
              Buying properties across the country with local expertise and national resources.
            </p>
            <div className="absolute bottom-8 right-8 w-10 h-10 rounded-full bg-[var(--color-accent)] flex items-center justify-center group-hover:scale-110 transition-transform cursor-pointer">
              <ArrowUpRight size={20} className="text-white" />
            </div>
          </div>

          {/* Card 4 */}
          <div className="card-gradient rounded-3xl p-8 flex flex-col h-full relative group">
            <div className="mb-8 text-[var(--color-accent)]">
              <Home size={32} strokeWidth={1.5} />
            </div>
            <h3 className="font-display text-xl font-semibold mb-3">Private Land</h3>
            <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-12 flex-grow">
              Specializing in mobile homes situated on private acreage, understanding their unique value.
            </p>
            <div className="absolute bottom-8 right-8 w-10 h-10 rounded-full bg-[var(--color-accent)] flex items-center justify-center group-hover:scale-110 transition-transform cursor-pointer">
              <ArrowUpRight size={20} className="text-white" />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Graphic */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start relative">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-12 z-10 relative">WHY CHOOSE US</h2>
            {/* Abstract Graphic */}
            <div className="w-full max-w-[150px] h-[350px] relative flex justify-center items-end pb-10">
              {/* Vertical lines forming a building silhouette */}
              <div className="w-[3px] h-[40%] bg-[var(--color-accent)] mx-1.5 opacity-60"></div>
              <div className="w-[3px] h-[60%] bg-[var(--color-accent)] mx-1.5 opacity-80"></div>
              <div className="w-[3px] h-[80%] bg-[var(--color-accent)] mx-1.5 opacity-90"></div>
              <div className="w-[3px] h-[100%] bg-[var(--color-accent)] mx-1.5 shadow-[0_0_15px_rgba(0,163,255,0.5)]"></div>
              <div className="w-[3px] h-[75%] bg-[var(--color-accent)] mx-1.5 opacity-90"></div>
              <div className="w-[3px] h-[55%] bg-[var(--color-accent)] mx-1.5 opacity-80"></div>
              <div className="w-[3px] h-[35%] bg-[var(--color-accent)] mx-1.5 opacity-60"></div>
              
              {/* Horizontal accents */}
              <div className="absolute bottom-[25%] w-[100%] h-[1px] bg-[var(--color-accent)] opacity-50"></div>
              <div className="absolute bottom-[45%] w-[70%] h-[1px] bg-[var(--color-accent)] opacity-50"></div>
              <div className="absolute bottom-[65%] w-[40%] h-[1px] bg-[var(--color-accent)] opacity-50"></div>
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-8">
            <p className="text-[var(--color-text-muted)] mb-12 text-sm md:text-base leading-relaxed">
              Discover why we are the top choice for mobile home real estate nationwide. From our extensive market expertise to our personalized service, we are committed to finding the perfect solution for your property.
            </p>

            <div className="flex flex-col">
              {/* Item 1 */}
              <div className="flex flex-col sm:flex-row gap-6 py-8 border-t border-white/10 items-start sm:items-center">
                <div className="flex items-center gap-4 sm:w-1/2">
                  <CheckCircle2 className="text-[var(--color-accent)] shrink-0" size={24} />
                  <h4 className="font-display font-semibold text-lg">Professional Expertise</h4>
                </div>
                <div className="sm:w-1/2">
                  <p className="text-[var(--color-text-muted)] text-sm">
                    Years of experience in the mobile home real estate market, ensuring smooth and professional transactions.
                  </p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex flex-col sm:flex-row gap-6 py-8 border-t border-white/10 items-start sm:items-center">
                <div className="flex items-center gap-4 sm:w-1/2">
                  <CheckCircle2 className="text-[var(--color-accent)] shrink-0" size={24} />
                  <h4 className="font-display font-semibold text-lg">Fair Valuations</h4>
                </div>
                <div className="sm:w-1/2">
                  <p className="text-[var(--color-text-muted)] text-sm">
                    We provide competitive, transparent, and honest offers for your property based on current market data.
                  </p>
                </div>
              </div>

              {/* Item 3 */}
              <div className="flex flex-col sm:flex-row gap-6 py-8 border-t border-white/10 items-start sm:items-center">
                <div className="flex items-center gap-4 sm:w-1/2">
                  <CheckCircle2 className="text-[var(--color-accent)] shrink-0" size={24} />
                  <h4 className="font-display font-semibold text-lg">Seamless Process</h4>
                </div>
                <div className="sm:w-1/2">
                  <p className="text-[var(--color-text-muted)] text-sm">
                    From initial evaluation to final closing, we handle all the complexities so you don't have to.
                  </p>
                </div>
              </div>

              {/* Item 4 */}
              <div className="flex flex-col sm:flex-row gap-6 py-8 border-t border-white/10 border-b items-start sm:items-center">
                <div className="flex items-center gap-4 sm:w-1/2">
                  <CheckCircle2 className="text-[var(--color-accent)] shrink-0" size={24} />
                  <h4 className="font-display font-semibold text-lg">Tailored Solutions</h4>
                </div>
                <div className="sm:w-1/2">
                  <p className="text-[var(--color-text-muted)] text-sm">
                    Every situation is unique; we craft personalized options that work specifically for your financial goals.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10 border-t border-white/5">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">WHY CHOOSE MH SOLUTIONS</h2>
          <p className="text-[var(--color-text-muted)] max-w-2xl mx-auto">
            See how our streamlined process compares to the traditional real estate route.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Traditional */}
          <div className="border border-white/10 rounded-3xl p-8 bg-black/20 flex flex-col justify-center">
            <h3 className="text-xl font-display font-semibold mb-8 text-white/50 text-center uppercase tracking-widest">Traditional Agent</h3>
            <ul className="space-y-6">
              <li className="flex items-center gap-4 text-[var(--color-text-muted)]"><X className="text-red-500/70 shrink-0" size={24} /> 6% Agent Commissions</li>
              <li className="flex items-center gap-4 text-[var(--color-text-muted)]"><X className="text-red-500/70 shrink-0" size={24} /> 2% Closing Costs</li>
              <li className="flex items-center gap-4 text-[var(--color-text-muted)]"><X className="text-red-500/70 shrink-0" size={24} /> Months on the market</li>
              <li className="flex items-center gap-4 text-[var(--color-text-muted)]"><X className="text-red-500/70 shrink-0" size={24} /> Multiple showings & open houses</li>
              <li className="flex items-center gap-4 text-[var(--color-text-muted)]"><X className="text-red-500/70 shrink-0" size={24} /> Required repairs & cleaning</li>
            </ul>
          </div>
          {/* Us */}
          <div className="border border-[var(--color-accent)]/30 rounded-3xl p-8 card-gradient relative overflow-hidden flex flex-col justify-center shadow-[0_0_30px_rgba(0,163,255,0.1)]">
            <div className="absolute top-0 right-0 bg-[var(--color-accent)] text-white text-[10px] font-bold px-4 py-1.5 rounded-bl-xl tracking-widest uppercase">Our Way</div>
            <h3 className="text-xl font-display font-semibold mb-8 text-white text-center uppercase tracking-widest">MH Solutions</h3>
            <ul className="space-y-6">
              <li className="flex items-center gap-4 text-white"><CheckCircle2 className="text-[var(--color-accent)] shrink-0" size={24} /> ZERO Commissions</li>
              <li className="flex items-center gap-4 text-white"><CheckCircle2 className="text-[var(--color-accent)] shrink-0" size={24} /> WE pay all closing costs</li>
              <li className="flex items-center gap-4 text-white"><CheckCircle2 className="text-[var(--color-accent)] shrink-0" size={24} /> Cash offer in 24 hours</li>
              <li className="flex items-center gap-4 text-white"><CheckCircle2 className="text-[var(--color-accent)] shrink-0" size={24} /> One single visit</li>
              <li className="flex items-center gap-4 text-white"><CheckCircle2 className="text-[var(--color-accent)] shrink-0" size={24} /> Sell entirely "As-Is"</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive FAQ Section */}
      <section className="py-24 px-6 md:px-12 max-w-4xl mx-auto relative z-10 border-t border-white/5">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">FREQUENTLY ASKED QUESTIONS</h2>
          <p className="text-[var(--color-text-muted)] max-w-2xl mx-auto">
            Everything you need to know about selling your mobile home and land to us.
          </p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border border-white/10 rounded-2xl overflow-hidden transition-colors duration-300 ${openFaq === index ? 'bg-white/5 border-[var(--color-accent)]/30' : 'bg-black/20 hover:bg-white/5'}`}
            >
              <button 
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <span className="font-display font-medium text-lg pr-4">{faq.question}</span>
                {openFaq === index ? (
                  <ChevronUp className="text-[var(--color-accent)] shrink-0" size={20} />
                ) : (
                  <ChevronDown className="text-[var(--color-text-muted)] shrink-0" size={20} />
                )}
              </button>
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openFaq === index ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews & Trust Section */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">TRUSTED NATIONWIDE</h2>
          <p className="text-[var(--color-text-muted)] max-w-2xl mx-auto">
            Don't just take our word for it. Hear from the property owners who trusted us with their mobile homes and land.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Review 1 */}
          <div className="card-gradient rounded-3xl p-8 flex flex-col h-full relative">
            <div className="flex gap-1 text-[var(--color-accent)] mb-6">
              <Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} />
            </div>
            <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-8 flex-grow italic">
              "MH Solutions made selling our mobile home and land incredibly easy. They offered a fair cash price and closed within two weeks. Highly professional team."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center font-display font-bold text-white border border-white/10">JD</div>
              <div>
                <h4 className="font-display font-semibold text-sm">James D.</h4>
                <p className="text-xs text-[var(--color-text-muted)]">Texas</p>
              </div>
            </div>
          </div>

          {/* Review 2 */}
          <div className="card-gradient rounded-3xl p-8 flex flex-col h-full relative">
            <div className="flex gap-1 text-[var(--color-accent)] mb-6">
              <Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} />
            </div>
            <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-8 flex-grow italic">
              "I was struggling to find a buyer for my older mobile home on private acreage. They provided a creative financing option that worked perfectly for my retirement."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center font-display font-bold text-white border border-white/10">SM</div>
              <div>
                <h4 className="font-display font-semibold text-sm">Sarah M.</h4>
                <p className="text-xs text-[var(--color-text-muted)]">Florida</p>
              </div>
            </div>
          </div>

          {/* Review 3 */}
          <div className="card-gradient rounded-3xl p-8 flex flex-col h-full relative">
            <div className="flex gap-1 text-[var(--color-accent)] mb-6">
              <Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} />
            </div>
            <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-8 flex-grow italic">
              "Transparent, honest, and fast. They handled all the paperwork and title issues that other buyers walked away from. I couldn't recommend them more."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center font-display font-bold text-white border border-white/10">RW</div>
              <div>
                <h4 className="font-display font-semibold text-sm">Robert W.</h4>
                <p className="text-xs text-[var(--color-text-muted)]">Arizona</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 mt-12 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="text-[var(--color-accent)]">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
                <path d="M10 30V10L20 22L30 10V30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter"/>
                <path d="M10 20H30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square"/>
              </svg>
            </div>
            <span className="font-display font-light tracking-[0.2em] text-sm text-white">
              MH <span className="text-[var(--color-accent)] font-medium">SOLUTIONS</span>
            </span>
          </div>
          <div className="text-[var(--color-text-muted)] text-xs">
            &copy; {new Date().getFullYear()} MH Solutions Real Estate Group. All rights reserved.
          </div>
          <div className="flex gap-6 text-xs text-[var(--color-text-muted)]">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
