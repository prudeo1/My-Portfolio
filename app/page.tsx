"use client"
import { useRef, useState, useCallback } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Wallet, Sparkles, Layers, ArrowRight, ChevronDown, Gem } from "lucide-react"
import CryptoTicker from "@/components/crypto-ticker"
import HeroCanvas from "@/components/hero-canvas"
import NftShowcase from "@/components/nft-showcase"
import CursorEffect from "@/components/cursor-effect"
// import PortfolioSlider from "@/components/portfolio-slider"
import type { JSX } from "react/jsx-runtime" // Import JSX to fix the undeclared variable error


// TypeScript interfaces
interface WalletState {
  connected: boolean
  connecting: boolean
  address?: string
}

interface FeatureItem {
  icon: JSX.Element // Declare JSX.Element type for icon
  title: string
  description: string
}

interface FooterColumn {
  title: string
  links: string[]
}

// export default function Home(): JSX.Element {
//   const [walletState, setWalletState] = useState<WalletState>({
//     connected: false,
//     connecting: false,
//   })
// const heroRef = useRef<HTMLDivElement>(null)

// const connectWallet = useCallback((): void => {
//   setWalletState((prev) => ({ ...prev, connecting: true }))

//   // Simulate wallet connection
//   setTimeout(() => {
//     setWalletState({
//       connected: true,
//       connecting: false,
//       address: "" + Math.random().toString(16).substr(2, 8)
//     })
//   })
// }, [])

const features: FeatureItem[] = [
  // {
  //   icon: <Wallet className="feature-icon feature-icon--purple" />,
  //   title: "Secure Wallet Integration",
  //   description: "Connect your preferred wallet with enterprise-grade security protocols.",
  // },
  {
    icon: <Layers className="feature-icon feature-icon--pink" />,
    title: "Multi-chain Support",
    description: "Seamlessly interact with multiple blockchains from a single interface.",
  },
  {
    icon: <Gem className="feature-icon feature-icon--blue" />,
    title: "NFT Marketplace",
    description: "Discover, collect, and trade unique digital assets with zero gas fees.",
  },
  {
    icon: <Sparkles className="feature-icon feature-icon--orange" />,
    title: "Smart Contract Automation",
    description: "Deploy and manage smart contracts with automated workflows and real-time monitoring.",
  },
]

const footerColumns: FooterColumn[] = [
  {
    title: "Product",
    links: ["Features", "Roadmap", "Pricing", "FAQ"],
  },
  {
    title: "Resources",
    links: ["Documentation", "Tutorials", "Blog", "Support"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Contact", "Press"],
  },
]

const navigationItems: string[] = ["Explore", "Features", "Portfolio", "Roadmap", "Team"]
const socialLinks: string[] = ["twitter", "discord", "github", "telegram"]

return (
  <main className="main-container">
    {/* Cursor effect */}
    <CursorEffect />

    {/* Header */}
    <header className="header">
      <div className="header__container">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="header__logo"
        >
          <Sparkles className="header__logo-icon" />
          <span className="header__logo-text">NEXUS3</span>
        </motion.div>

        <nav className="header__nav">
          {navigationItems.map((item: string, i: number) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
              className="header__nav-link"
            >
              {item}
            </motion.a>
          ))}
        </nav>

        {/* <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <Button
            //   onClick={connectWallet}
            //   disabled={walletState.connecting}
            //   variant="outline"
            //   className={`wallet-button ${walletState.connected ? "wallet-button--connected" : ""} ${walletState.connecting ? "wallet-button--connecting" : ""}`}
            // >
            //   <span className="wallet-button__overlay" />
            //   <Wallet className="wallet-button__icon" />
            //   {walletState.connecting
            //     ? "Connecting..."
            //     : walletState.connected
            //       ? `Connected ${walletState.address?.slice(0, 6)}...`
            //       : "Connect Wallet"}
            </Button>
          </motion.div> */}
      </div>
    </header>

    {/* Hero Section */}
    <section className="hero" ref={heroRef}>
      <div className="hero__canvas">
        <HeroCanvas />
      </div>

      <div className="hero__content hero__content--with-profile">
        <div className="hero__text">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hero__badge"
          >
            <span className="badge">Next Generation Web3</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, type: "spring", bounce: 0.3 }}
            className="hero__title"
          >
            Redefining Digital Ownership
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="hero__description"
          >
            Explore the future of decentralized applications with our cutting-edge Web3 platform. Seamless, secure,
            and revolutionary.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, type: "spring", bounce: 0.2 }}
            className="hero__actions"
          >
            <Button className="btn btn--primary btn--large">
              Get Started
              <ArrowRight className="btn__icon" />
            </Button>

            <Button variant="outline" className="btn btn--outline btn--large bg-transparent">
              Learn More
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="hero__profile"
        >
          <div className="profile-picture">
            <img src="/placeholder.svg?height=200&width=200" alt="Profile" className="profile-picture__image" />
            <div className="profile-picture__ring"></div>
            <div className="profile-picture__glow"></div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="hero__scroll-indicator"
      >
        <span className="scroll-text">Scroll to explore</span>
        <ChevronDown className="scroll-icon" />
      </motion.div>
    </section>

    {/* Crypto Ticker */}
    <div className="crypto-ticker-container">
      <CryptoTicker />
    </div>

    {/* Features Section */}
    <section id="features" className="features">
      <div className="features__container">
        {/* Floating background elements */}
        <div className="features__float-bg">
          <div className="features__float-element"></div>
          <div className="features__float-element"></div>
          <div className="features__float-element"></div>
          <div className="features__float-element"></div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="features__header"
        >
          <h2 className="section-title">Revolutionary Features</h2>
          <p className="section-description">
            Our platform combines cutting-edge technology with intuitive design to deliver a seamless Web3 experience.
          </p>
        </motion.div>

        <div className="features__grid">
          {features.map((feature: FeatureItem, i: number) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 60, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.8,
                delay: i * 0.2,
                type: "spring",
                bounce: 0.4,
              }}
              viewport={{ once: true, amount: 0.3 }}
              className="feature-card"
            >
              <div className="feature-card__icon">{feature.icon}</div>
              <h3 className="feature-card__title">{feature.title}</h3>
              <p className="feature-card__description">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Portfolio Section */}
    <section id="portfolio" className="portfolio">
      <div className="portfolio__container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="portfolio__header"
        >
          <h2 className="section-title">Previous Work</h2>
          <p className="section-description">
            Explore our portfolio of innovative Web3 projects, showcasing cutting-edge blockchain solutions and
            decentralized applications that push the boundaries of what's possible.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <PortfolioSlider />
        </motion.div>
      </div>

      const testimonials = [
      {
        name: "DC-ȻɌɎⱣT",
      img: "https://pbs.twimg.com/profile_images/1934651882250592256/pqNx3SAk_400x400.jpg",
      text: "One app for growth instead of juggling ten? That’s the kind of student tool we’ve been waiting for…",
          },
      {
        name: "Andres M.",
      img: "https://pbs.twimg.com/profile_images/1957595855436845059/VDTihG-C_400x400.jpg",
      text: "One app to rule them all. Students definitely need this kind of simplicity",
          },
      {
        name: "Lois",
      img: "https://pbs.twimg.com/profile_images/1917232764782342144/CzKcjZUB_400x400.jpg",
      text: "Facts, having everything in one place makes the journey so much easier. Excited to see what @EvolveDailyApp builds.",
          },
      {
        name: "RukizCukiz",
      img: "https://pbs.twimg.com/profile_images/1955998801795186691/z3zt_SHE_400x400.jpg",
          text: "This is long overdue. One adaptive space > juggling endless apps. Students deserve a roadmap that grows with them glad @EvolveDailyApp is building it 👏",
          },
      {
        name: "Imani",
      img: "https://pbs.twimg.com/profile_images/1931612914508546048/ULsQXN1m_400x400.jpg",
      text: "Academic, wellness and life in one place is the kind of integration that actually sticks.",
          },
      // ➕ Add more testimonials here if needed
      ];


      export default function TestimonialMarquee() {
          return (
      <div className="relative w-full overflow-hidden pt-6">
        <motion.div
          className="flex gap-4 min-w-max py-2 animate-marquee"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="relative flex flex-shrink-0 items-start bg-slate-800/70 border border-slate-700 rounded-2xl px-4 py-3 min-w-[250px] max-w-[300px] shadow-[0_0_5px_rgba(255,255,255,0.1)]"
            >
              <div className="flex flex-col space-y-1">
                <div className="flex items-center space-x-2">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="w-8 h-8 rounded-full border border-slate-600 object-cover"
                  />
                  <p className="text-md font-semibold tracking-wide text-white">
                    {t.name}
                  </p>
                </div>
                <p className="text-sm text-slate-300">{t.text}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
      );
          }
    </section>





    {/* NFT Showcase */}
    <section id="explore" className="nft-showcase">
      <div className="nft-showcase__container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="nft-showcase__header"
        >
          <h2 className="section-title">Featured Collections</h2>
          <p className="section-description">Explore curated digital assets from top creators around the world.</p>
        </motion.div>

        <NftShowcase />
      </div>
    </section>

    {/* CTA Section */}
    <section className="cta">
      <div className="cta__container">
        <div className="cta__card">
          <div className="cta__background">
            <div className="cta__bg-element cta__bg-element--purple"></div>
            <div className="cta__bg-element cta__bg-element--pink"></div>
          </div>

          <div className="cta__content">
            <div className="cta__text">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="cta__title"
              >
                Ready to join the Web3 revolution?
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="cta__description"
              >
                Get early access to our platform and be part of the next generation of the internet.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Button className="btn btn--cta">Join Waitlist</Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>

    {/* Footer */}
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__logo">
              <Sparkles className="footer__logo-icon" />
              <span className="footer__logo-text">NEXUS3</span>
            </div>
            <p className="footer__tagline">Redefining digital ownership in the Web3 era.</p>
            <div className="footer__social">
              {socialLinks.map((social: string) => (
                <a
                  key={social}
                  href={`#${social}`}
                  className="footer__social-link"
                  aria-label={`Follow us on ${social}`}
                >
                  <span className="sr-only">{social}</span>
                  <div className="footer__social-icon" />
                </a>
              ))}
            </div>
          </div>

          {footerColumns.map((column: FooterColumn) => (
            <div key={column.title} className="footer__column">
              <h3 className="footer__column-title">{column.title}</h3>
              <ul className="footer__links">
                {column.links.map((link: string) => (
                  <li key={link}>
                    <a href={`#${link.toLowerCase()}`} className="footer__link">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">© 2025 NEXUS3. All rights reserved.</p>
          <div className="footer__legal">
            <a href="#terms" className="footer__legal-link">
              Terms of Service
            </a>
            <a href="#privacy" className="footer__legal-link">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  </main>
)
}
