import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SEO from '../components/SEO.jsx'
import ImageWithFallback from '../components/ImageWithFallback.jsx'
import { product, images, formatPrice } from '../data/product.js'
import '../styles/Product.css'

export default function Product() {
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: images.product,
    brand: { '@type': 'Brand', name: 'Vigil' },
    offers: {
      '@type': 'Offer',
      priceCurrency: product.currency,
      price: product.price,
      availability: 'https://schema.org/InStock',
      url: 'https://www.vigilskincare.com/product',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  }

  function handleAdd() {
    setAdded(true)
    setTimeout(() => setAdded(false), 2200)
  }

  return (
    <>
      <SEO
        title={product.name}
        description={product.description}
        path="/product"
        jsonLd={jsonLd}
      />

      <section className="product-hero">
        <div className="container product-hero-inner">
          <div className="product-media">
            <div className="product-photo-frame">
              <ImageWithFallback
                src={images.product}
                alt={`${product.name} tube standing upright against a dark background`}
                className="product-photo"
              />
            </div>
          </div>

          <div className="product-info">
            <span className="eyebrow">{product.size} · {product.rating}★ ({product.reviewCount} reviews)</span>
            <h1>{product.name}</h1>
            <p className="product-desc">{product.description}</p>

            <div className="product-price-row">
              <span className="product-price">{formatPrice(product.price)}</span>
              <span className="product-price-note">Free shipping over {formatPrice(product.freeShippingOver)}</span>
            </div>

            <div className="product-buy-row">
              <div className="qty-control" role="group" aria-label="Quantity">
                <button aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
                <span>{qty}</span>
                <button aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)}>+</button>
              </div>
              <button className="btn btn-primary" onClick={handleAdd}>
                Add to bag — {formatPrice(product.price * qty)}
              </button>
            </div>

            <AnimatePresence>
              {added && (
                <motion.p
                  className="added-msg"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  Added to your bag.
                </motion.p>
              )}
            </AnimatePresence>

            <ul className="product-badges">
              <li>Fragrance-free</li>
              <li>Ophthalmologist-tested</li>
              <li>Cruelty-free</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="product-ingredients" id="ritual">
        <div className="container">
          <h2>The four ingredients doing the work</h2>
          <div className="pi-grid">
            {product.ingredients.map((ing) => (
              <div className="pi-card" key={ing.name}>
                <h3>{ing.name}</h3>
                <p>{ing.benefit}</p>
              </div>
            ))}
          </div>

          <h2 className="ritual-heading">How to use it</h2>
          <ol className="pi-ritual">
            {product.ritual.map((r) => (
              <li key={r.time}>
                <strong>{r.time}.</strong> {r.step}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="product-faq" id="faq">
        <div className="container">
          <h2>Questions people ask before buying</h2>
          <div className="faq-list">
            {product.faqs.map((f, i) => (
              <FaqItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="faq-item">
      <button
        className="faq-question"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span>{q}</span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} className="faq-plus">+</motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="faq-answer-wrap"
          >
            <p className="faq-answer">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

