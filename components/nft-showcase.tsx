"use client"

import { useState, useCallback } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

// TypeScript interfaces
interface NFTItem {
  id: number
  name: string
  creator: string
  price: string
  lastSale: string
  image: string
  category: string
}

interface AnimationConfig {
  duration: number
  delay: number
}

const NFT_DATA: NFTItem[] = [
  {
    id: 1,
    name: "Cosmic Dreamers #4281",
    creator: "0xArtist",
    price: "2.4 ETH",
    lastSale: "1.2 ETH",
    image: "/placeholder.svg?height=400&width=400",
    category: "Art",
  },
  {
    id: 2,
    name: "Digital Soul #142",
    creator: "MetaCreator",
    price: "1.8 ETH",
    lastSale: "0.9 ETH",
    image: "/placeholder.svg?height=400&width=400",
    category: "Digital",
  },
  {
    id: 3,
    name: "Neon Genesis #78",
    creator: "CryptoVisionary",
    price: "3.2 ETH",
    lastSale: "2.1 ETH",
    image: "/placeholder.svg?height=400&width=400",
    category: "Neon",
  },
  {
    id: 4,
    name: "Abstract Realms #2109",
    creator: "BlockchainArtist",
    price: "1.5 ETH",
    lastSale: "0.8 ETH",
    image: "/placeholder.svg?height=400&width=400",
    category: "Abstract",
  },
]

export default function NftShowcase(): JSX.Element {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  const handleMouseEnter = useCallback((id: number): void => {
    setHoveredId(id)
  }, [])

  const handleMouseLeave = useCallback((): void => {
    setHoveredId(null)
  }, [])

  const getAnimationConfig = useCallback(
    (index: number): AnimationConfig => ({
      duration: 0.5,
      delay: index * 0.1,
    }),
    [],
  )

  const handleViewDetails = useCallback((nft: NFTItem): void => {
    console.log(`Viewing details for ${nft.name}`)
    // Add navigation logic here
  }, [])

  const handleViewAllCollections = useCallback((): void => {
    console.log("Viewing all collections")
    // Add navigation logic here
  }, [])

  return (
    <div className="nft-grid-container">
      <div className="nft-grid">
        {NFT_DATA.map((nft: NFTItem, i: number) => {
          const animationConfig = getAnimationConfig(i)

          return (
            <motion.div
              key={nft.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: animationConfig.duration, delay: animationConfig.delay }}
              viewport={{ once: true }}
              className="nft-card"
              onMouseEnter={() => handleMouseEnter(nft.id)}
              onMouseLeave={handleMouseLeave}
            >
              <div className="nft-card__container">
                <div className="nft-card__image-container">
                  <img
                    src={nft.image || "/placeholder.svg"}
                    alt={nft.name}
                    className="nft-card__image"
                    loading="lazy"
                  />
                  <div className={`nft-card__overlay ${hoveredId === nft.id ? "nft-card__overlay--visible" : ""}`}>
                    <Button variant="outline" className="nft-card__button" onClick={() => handleViewDetails(nft)}>
                      View Details
                    </Button>
                  </div>

                  {/* Category Badge */}
                  <div className="nft-card__badge">{nft.category}</div>
                </div>

                <div className="nft-card__content">
                  <h3 className="nft-card__title">{nft.name}</h3>
                  <p className="nft-card__creator">by {nft.creator}</p>
                  <div className="nft-card__pricing">
                    <div className="nft-card__price-section">
                      <span className="nft-card__price">{nft.price}</span>
                      <span className="nft-card__price-label">Current Price</span>
                    </div>
                    <div className="nft-card__last-sale">
                      <span className="nft-card__last-sale-text">Last Sale: {nft.lastSale}</span>
                      <span className="nft-card__hover-text">{hoveredId === nft.id ? "Click to view" : ""}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
        className="nft-showcase__cta"
      >
        <Button variant="outline" className="btn btn--outline-glass" onClick={handleViewAllCollections}>
          View All Collections
          <ArrowRight className="btn__icon" />
        </Button>
      </motion.div>
    </div>
  )
}
