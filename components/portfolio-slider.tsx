"use client"

import { useState, useCallback, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, ExternalLink, Calendar, Tag } from "lucide-react"

// TypeScript interfaces
interface PortfolioItem {
  id: number
  title: string
  category: string
  description: string
  image: string
  date: string
  technologies: string[]
  link?: string
  featured?: boolean
}

interface SliderConfig {
  autoPlay: boolean
  autoPlayInterval: number
  showDots: boolean
  showArrows: boolean
}

const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: 1,
    title: "DeFi Trading Platform",
    category: "Web3 Application",
    description:
      "A comprehensive decentralized trading platform with advanced charting, portfolio management, and yield farming capabilities.",
    image: "/placeholder.svg?height=600&width=800",
    date: "2024",
    technologies: ["React", "Web3.js", "Solidity", "TypeScript"],
    link: "#",
    featured: true,
  },
  {
    id: 2,
    title: "NFT Marketplace",
    category: "Blockchain Platform",
    description:
      "Full-featured NFT marketplace with minting, trading, and auction functionality. Built with cutting-edge Web3 technologies.",
    image: "/placeholder.svg?height=600&width=800",
    date: "2024",
    technologies: ["Next.js", "Ethereum", "IPFS", "Tailwind CSS"],
    link: "#",
    featured: true,
  },
  {
    id: 3,
    title: "Crypto Wallet Interface",
    category: "Mobile Application",
    description:
      "Intuitive and secure cryptocurrency wallet with multi-chain support, staking features, and beautiful UI/UX design.",
    image: "/placeholder.svg?height=600&width=800",
    date: "2023",
    technologies: ["React Native", "Web3", "Redux", "Styled Components"],
    link: "#",
  },
  {
    id: 4,
    title: "DAO Governance Platform",
    category: "Governance System",
    description:
      "Decentralized autonomous organization platform with voting mechanisms, proposal management, and treasury oversight.",
    image: "/placeholder.svg?height=600&width=800",
    date: "2023",
    technologies: ["Vue.js", "Smart Contracts", "Graph Protocol", "Web3"],
    link: "#",
  },
  {
    id: 5,
    title: "Metaverse Real Estate",
    category: "Virtual Reality",
    description:
      "Virtual real estate platform for buying, selling, and developing properties in the metaverse with 3D visualization.",
    image: "/placeholder.svg?height=600&width=800",
    date: "2023",
    technologies: ["Three.js", "WebGL", "Blockchain", "React"],
    link: "#",
    featured: true,
  },
  {
    id: 6,
    title: "Cross-Chain Bridge",
    category: "Infrastructure",
    description:
      "Secure and efficient cross-chain bridge enabling seamless asset transfers between different blockchain networks.",
    image: "/placeholder.svg?height=600&width=800",
    date: "2022",
    technologies: ["Solidity", "Node.js", "Multi-chain", "Security Protocols"],
    link: "#",
  },
]

const SLIDER_CONFIG: SliderConfig = {
  autoPlay: true,
  autoPlayInterval: 5000,
  showDots: true,
  showArrows: true,
}

export default function PortfolioSlider(): JSX.Element {
  const [currentIndex, setCurrentIndex] = useState<number>(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(SLIDER_CONFIG.autoPlay)
  const [direction, setDirection] = useState<number>(0)

  const nextSlide = useCallback((): void => {
    setDirection(1)
    setCurrentIndex((prevIndex) => (prevIndex + 1) % PORTFOLIO_DATA.length)
  }, [])

  const prevSlide = useCallback((): void => {
    setDirection(-1)
    setCurrentIndex((prevIndex) => (prevIndex - 1 + PORTFOLIO_DATA.length) % PORTFOLIO_DATA.length)
  }, [])

  const goToSlide = useCallback(
    (index: number): void => {
      setDirection(index > currentIndex ? 1 : -1)
      setCurrentIndex(index)
    },
    [currentIndex],
  )

  const handleMouseEnter = useCallback((): void => {
    setIsAutoPlaying(false)
  }, [])

  const handleMouseLeave = useCallback((): void => {
    setIsAutoPlaying(SLIDER_CONFIG.autoPlay)
  }, [])

  const handleKeyDown = useCallback(
    (event: KeyboardEvent): void => {
      if (event.key === "ArrowLeft") {
        prevSlide()
      } else if (event.key === "ArrowRight") {
        nextSlide()
      }
    },
    [nextSlide, prevSlide],
  )

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(nextSlide, SLIDER_CONFIG.autoPlayInterval)
    return () => clearInterval(interval)
  }, [isAutoPlaying, nextSlide])

  // Keyboard navigation
  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [handleKeyDown])

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  }

  const swipeConfidenceThreshold = 10000
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity
  }

  const currentItem = PORTFOLIO_DATA[currentIndex]

  return (
    <div className="portfolio-slider" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <div className="portfolio-slider__container">
        {/* Main Slider */}
        <div className="portfolio-slider__main">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = swipePower(offset.x, velocity.x)

                if (swipe < -swipeConfidenceThreshold) {
                  nextSlide()
                } else if (swipe > swipeConfidenceThreshold) {
                  prevSlide()
                }
              }}
              className="portfolio-slider__slide"
            >
              <div className="portfolio-slide">
                <div className="portfolio-slide__image-container">
                  <img
                    src={currentItem.image || "/placeholder.svg"}
                    alt={currentItem.title}
                    className="portfolio-slide__image"
                    loading="lazy"
                  />
                  <div className="portfolio-slide__overlay">
                    <div className="portfolio-slide__badges">
                      {currentItem.featured && (
                        <span className="portfolio-badge portfolio-badge--featured">Featured</span>
                      )}
                      <span className="portfolio-badge portfolio-badge--category">{currentItem.category}</span>
                    </div>
                  </div>
                </div>

                <div className="portfolio-slide__content">
                  <div className="portfolio-slide__header">
                    <div className="portfolio-slide__meta">
                      <div className="portfolio-slide__date">
                        <Calendar className="portfolio-slide__date-icon" />
                        <span>{currentItem.date}</span>
                      </div>
                    </div>
                    <h3 className="portfolio-slide__title">{currentItem.title}</h3>
                    <p className="portfolio-slide__description">{currentItem.description}</p>
                  </div>

                  <div className="portfolio-slide__technologies">
                    <div className="portfolio-slide__tech-label">
                      <Tag className="portfolio-slide__tech-icon" />
                      <span>Technologies</span>
                    </div>
                    <div className="portfolio-slide__tech-list">
                      {currentItem.technologies.map((tech: string) => (
                        <span key={tech} className="portfolio-tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {currentItem.link && (
                    <div className="portfolio-slide__actions">
                      <Button variant="outline" className="portfolio-slide__button bg-transparent">
                        <ExternalLink className="portfolio-slide__button-icon" />
                        View Project
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          {SLIDER_CONFIG.showArrows && (
            <>
              <button
                onClick={prevSlide}
                className="portfolio-slider__arrow portfolio-slider__arrow--prev"
                aria-label="Previous slide"
              >
                <ChevronLeft className="portfolio-slider__arrow-icon" />
              </button>
              <button
                onClick={nextSlide}
                className="portfolio-slider__arrow portfolio-slider__arrow--next"
                aria-label="Next slide"
              >
                <ChevronRight className="portfolio-slider__arrow-icon" />
              </button>
            </>
          )}
        </div>

        {/* Dots Navigation */}
        {SLIDER_CONFIG.showDots && (
          <div className="portfolio-slider__dots">
            {PORTFOLIO_DATA.map((_, index: number) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`portfolio-slider__dot ${index === currentIndex ? "portfolio-slider__dot--active" : ""}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}

        {/* Thumbnails */}
        <div className="portfolio-slider__thumbnails">
          {PORTFOLIO_DATA.map((item: PortfolioItem, index: number) => (
            <button
              key={item.id}
              onClick={() => goToSlide(index)}
              className={`portfolio-thumbnail ${index === currentIndex ? "portfolio-thumbnail--active" : ""}`}
            >
              <img
                src={item.image || "/placeholder.svg"}
                alt={item.title}
                className="portfolio-thumbnail__image"
                loading="lazy"
              />
              <div className="portfolio-thumbnail__overlay">
                <span className="portfolio-thumbnail__title">{item.title}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="portfolio-slider__progress">
        <motion.div
          className="portfolio-slider__progress-bar"
          initial={{ width: 0 }}
          animate={{ width: `${((currentIndex + 1) / PORTFOLIO_DATA.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </div>
  )
}
