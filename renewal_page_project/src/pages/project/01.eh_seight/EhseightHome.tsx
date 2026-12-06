import { useEffect, useMemo, useState } from 'react'
import {
  CATEGORIES,
  COMMUNITY_MENUS,
  DATALAB_TRENDS,
  MAGAZINE_SPREADS,
  POPULAR_KEYWORDS,
  PRODUCTS,
  REVIEWS_SAMPLE,
  ROOT_PATH,
  SEASON_LOOKBOOK_CHAPTERS,
  type ProductItem,
} from './ehseightData'
import './EhseightHome.css'

interface CartEntry {
  product: ProductItem
  color: string
  size: string
  quantity: number
}

const formatPrice = (price: number) => `${price.toLocaleString('ko-KR')}원`

const getDiscountPercent = (price: number, originalPrice?: number) => {
  if (!originalPrice || originalPrice <= price) return null
  return Math.round(((originalPrice - price) / originalPrice) * 100)
}

const ANCHOR_NAV = [
  { id: 'anchor1', num: '01', label: '표지 화보' },
  { id: 'anchor2', num: '02', label: '특집 01 · 데일리' },
  { id: 'anchor3', num: '03', label: '특집 02 · 아우터' },
  { id: 'anchor4', num: '04', label: '컬러·코디 북 & 스토어' },
]

export default function EhseightHome() {
  const [pathname, setPathname] = useState(() => window.location.pathname)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openAccordion, setOpenAccordion] = useState<'store' | 'community' | null>('store')
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [cartOpen, setCartOpen] = useState(false)
  const [promoVisible, setPromoVisible] = useState(true)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [activeAnchor, setActiveAnchor] = useState('anchor1')

  const [cart, setCart] = useState<CartEntry[]>([
    {
      product: PRODUCTS[0],
      color: PRODUCTS[0].colors[0].name,
      size: PRODUCTS[0].sizes[0],
      quantity: 1,
    },
  ])

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const parts = pathname.slice(ROOT_PATH.length).split('/').filter(Boolean)
  const isHome = parts.length === 0

  const navigate = (to: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault()
    if (to === '/') {
      window.location.href = import.meta.env.BASE_URL
      return
    }
    if (to.startsWith('#')) {
      const id = to.slice(1)
      if (!isHome) {
        window.history.pushState({}, '', ROOT_PATH)
        setPathname(ROOT_PATH)
        window.setTimeout(() => {
          document.getElementById(id)?.scrollIntoView()
        }, 50)
      } else {
        document.getElementById(id)?.scrollIntoView()
      }
      setMobileMenuOpen(false)
      return
    }
    if (to !== pathname) {
      window.history.pushState({}, '', to)
      setPathname(to)
      window.scrollTo({ top: 0 })
    }
    setMobileMenuOpen(false)
    setSearchOpen(false)
  }

  const showToast = (msg: string) => {
    setToastMessage(msg)
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev))
    }, 2200)
  }

  const addToCart = (product: ProductItem, color?: string, size?: string) => {
    const chosenColor = color ?? product.colors[0].name
    const chosenSize = size ?? product.sizes[0]
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.product.id === product.id && item.color === chosenColor && item.size === chosenSize,
      )
      if (idx > -1) {
        const next = [...prev]
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 }
        return next
      }
      return [...prev, { product, color: chosenColor, size: chosenSize, quantity: 1 }]
    })
    showToast(`‘${product.shortName} (${chosenColor})’을(를) 장바구니에 담았습니다.`)
  }

  const updateCartQty = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry, idx) => (idx === index ? { ...entry, quantity: entry.quantity + delta } : entry))
        .filter((entry) => entry.quantity > 0),
    )
  }

  const removeCartItem = (index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index))
  }

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart])
  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0), [cart])
  const freeShippingThreshold = 70000
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cartTotal)

  useEffect(() => {
    if (!isHome) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveAnchor(entry.target.id)
          }
        })
      },
      { threshold: 0.3 },
    )
    ANCHOR_NAV.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [isHome])

  const scrollToAnchor = (id: string) => {
    navigate(`#${id}`)
  }

  let pageContent: React.ReactNode
  if (isHome) {
    pageContent = (
      <MainMagazineView
        activeAnchor={activeAnchor}
        onScrollAnchor={scrollToAnchor}
        onNavigate={navigate}
        onAddToCart={addToCart}
        onQuickBuy={(item, color, size) => {
          addToCart(item, color, size)
          setCartOpen(true)
        }}
      />
    )
  } else if (parts[0] === 'shop') {
    pageContent = (
      <ShopView
        slug={parts[1]}
        onNavigate={navigate}
        onAddToCart={addToCart}
      />
    )
  } else if (parts[0] === 'product' && parts[1]) {
    pageContent = (
      <ProductDetailView
        id={parts[1]}
        onNavigate={navigate}
        onAddToCart={addToCart}
        onQuickBuy={(item, color, size) => {
          addToCart(item, color, size)
          setCartOpen(true)
        }}
      />
    )
  } else if (parts[0] === 'about') {
    pageContent = <AboutView onNavigate={navigate} />
  } else if (parts[0] === 'collection') {
    pageContent = <CollectionView onNavigate={navigate} onAddToCart={addToCart} />
  } else if (parts[0] === 'community') {
    pageContent = <CommunityView slug={parts[1] ?? 'reviews'} onNavigate={navigate} />
  } else {
    pageContent = (
      <InfoView
        title="페이지를 찾을 수 없어요"
        description="요청하신 페이지가 이동되었거나 존재하지 않습니다. 에세잇 스토어에서 다양한 상품을 둘러보세요."
        onNavigate={navigate}
      />
    )
  }

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return []
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortName.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.trendTag.toLowerCase().includes(q),
    )
  }, [searchQuery])

  return (
    <div className="eh-shell">
      {promoVisible && (
        <div className="eh-promo-bar" role="region" aria-label="혜택 안내">
          <div className="eh-promo-inner">
            <span className="eh-promo-badge">2026 겨울호</span>
            <p>
              <strong>신규 회원 3,000원 쿠폰</strong> · 상품 후기 작성 시 <strong>최대 4,000원 적립</strong> · 7만 원 이상 무료배송
            </p>
            <button
              type="button"
              className="eh-promo-link"
              onClick={() => navigate(`${ROOT_PATH}/community/reviews`)}
            >
              후기 혜택 보기 ↗
            </button>
          </div>
          <button
            type="button"
            className="eh-promo-close"
            aria-label="혜택 배너 닫기"
            onClick={() => setPromoVisible(false)}
          >
            ✕
          </button>
        </div>
      )}

      {/* 모바일 상단 고정 헤더 */}
      <header className="eh-mobile-header">
        <button
          type="button"
          className="eh-icon-btn"
          aria-label="메뉴 열기"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((v) => !v)}
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
        <a className="eh-brand-wordmark" href={ROOT_PATH} onClick={(e) => navigate(ROOT_PATH, e)}>
          Eh Seight<span>.</span>
        </a>
        <div className="eh-mobile-utils">
          <button type="button" className="eh-icon-btn" aria-label="검색" onClick={() => setSearchOpen(true)}>
            ⌕
          </button>
          <button
            type="button"
            className="eh-cart-pill"
            aria-label="장바구니 열기"
            onClick={() => setCartOpen(true)}
          >
            장바구니 <span>{cartCount}</span>
          </button>
        </div>
      </header>

      {/* 모바일 드로어 */}
      {mobileMenuOpen && (
        <div className="eh-mobile-drawer-backdrop" onClick={() => setMobileMenuOpen(false)}>
          <nav
            className="eh-mobile-drawer"
            aria-label="모바일 전체 메뉴"
            onClick={(e) => e.stopPropagation()}
          >
            <SidebarContent
              pathname={pathname}
              openAccordion={openAccordion}
              setOpenAccordion={setOpenAccordion}
              cartCount={cartCount}
              onNavigate={navigate}
              onOpenSearch={() => {
                setMobileMenuOpen(false)
                setSearchOpen(true)
              }}
              onOpenCart={() => {
                setMobileMenuOpen(false)
                setCartOpen(true)
              }}
            />
          </nav>
        </div>
      )}

      <div className="eh-layout">
        <aside className="eh-sidebar" aria-label="매거진 목차">
          <SidebarContent
            pathname={pathname}
            openAccordion={openAccordion}
            setOpenAccordion={setOpenAccordion}
            cartCount={cartCount}
            onNavigate={navigate}
            onOpenSearch={() => setSearchOpen(true)}
            onOpenCart={() => setCartOpen(true)}
          />
        </aside>

        <div className="eh-main-wrap">
          {pageContent}
          <Footer onNavigate={navigate} />
        </div>
      </div>

      {/* 검색 모달 */}
      {searchOpen && (
        <div className="eh-modal-overlay" role="dialog" aria-modal="true" aria-label="상품 검색" onClick={() => setSearchOpen(false)}>
          <div className="eh-search-modal" onClick={(e) => e.stopPropagation()}>
            <div className="eh-search-modal-head">
              <span>상품 검색</span>
              <button type="button" onClick={() => setSearchOpen(false)} aria-label="검색 닫기">
                ✕
              </button>
            </div>
            <div className="eh-search-input-wrap">
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="상품명이나 키워드를 입력해 주세요 (예: 버뮤다, 코듀로이, 니트)"
              />
              {searchQuery && (
                <button type="button" className="eh-search-clear" onClick={() => setSearchQuery('')}>
                  지우기
                </button>
              )}
            </div>
            <div className="eh-popular-tags">
              <span className="eh-tag-label">이달의 인기 검색어</span>
              {POPULAR_KEYWORDS.map((kw) => (
                <button key={kw} type="button" onClick={() => setSearchQuery(kw)}>
                  #{kw}
                </button>
              ))}
            </div>
            <div className="eh-search-results">
              {searchQuery.trim() === '' ? (
                <p className="eh-search-hint">키워드를 입력하시면 관련 상품이 바로 표시됩니다.</p>
              ) : searchResults.length === 0 ? (
                <p className="eh-search-hint">‘{searchQuery}’에 대한 검색 결과가 없습니다.</p>
              ) : (
                <div className="eh-search-grid">
                  {searchResults.map((item) => (
                    <a
                      key={item.id}
                      className="eh-search-card"
                      href={`${ROOT_PATH}/product/${item.id}`}
                      onClick={(e) => navigate(`${ROOT_PATH}/product/${item.id}`, e)}
                    >
                      <img src={item.image} alt={item.shortName} />
                      <div>
                        <span>{item.categoryName}</span>
                        <strong>{item.shortName}</strong>
                        <p>{formatPrice(item.price)}</p>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 장바구니 드로어 */}
      {cartOpen && (
        <div className="eh-drawer-overlay" role="dialog" aria-modal="true" aria-label="장바구니" onClick={() => setCartOpen(false)}>
          <div className="eh-cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="eh-cart-head">
              <div>
                <h2>장바구니</h2>
                <span>총 {cartCount}개의 상품</span>
              </div>
              <button type="button" aria-label="장바구니 닫기" onClick={() => setCartOpen(false)}>
                ✕
              </button>
            </div>

            <div className="eh-shipping-meter">
              {remainingForFreeShipping === 0 ? (
                <p>
                  <strong>무료배송</strong> 조건을 달성했어요!
                </p>
              ) : ( 
                <p>
                  <strong>{formatPrice(remainingForFreeShipping)}</strong> 더 담으면 무료배송!
                </p>
              )}
              <div className="eh-meter-track">
                <div
                  className="eh-meter-fill"
                  style={{ width: `${Math.min(100, (cartTotal / freeShippingThreshold) * 100)}%` }}
                />
              </div>
            </div>

            <div className="eh-cart-body">
              {cart.length === 0 ? (
                <div className="eh-cart-empty">
                  <p>장바구니가 비어 있습니다.</p>
                  <button type="button" className="eh-btn-primary" onClick={() => { setCartOpen(false); navigate(`${ROOT_PATH}/shop/all`) }}>
                    전체 상품 둘러보기 ↗
                  </button>
                </div>
              ) : (
                cart.map((entry, idx) => (
                  <div className="eh-cart-item" key={`${entry.product.id}-${entry.color}-${entry.size}`}>
                    <img src={entry.product.image} alt={entry.product.shortName} />
                    <div className="eh-cart-item-info">
                      <a
                        href={`${ROOT_PATH}/product/${entry.product.id}`}
                        onClick={(e) => {
                          setCartOpen(false)
                          navigate(`${ROOT_PATH}/product/${entry.product.id}`, e)
                        }}
                      >
                        {entry.product.shortName}
                      </a>
                      <span className="eh-cart-opt">
                        옵션: {entry.color} / {entry.size}
                      </span>
                      <div className="eh-cart-item-bottom">
                        <div className="eh-qty-box">
                          <button type="button" aria-label="수량 감소" onClick={() => updateCartQty(idx, -1)}>
                            −
                          </button>
                          <span>{entry.quantity}</span>
                          <button type="button" aria-label="수량 증가" onClick={() => updateCartQty(idx, 1)}>
                            +
                          </button>
                        </div>
                        <strong>{formatPrice(entry.product.price * entry.quantity)}</strong>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="eh-cart-remove"
                      aria-label="상품 삭제"
                      onClick={() => removeCartItem(idx)}
                    >
                      삭제
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="eh-cart-foot">
                <div className="eh-cart-summary">
                  <span>총 주문 예상 금액</span>
                  <strong>{formatPrice(cartTotal)}</strong>
                </div>
                <button
                  type="button"
                  className="eh-btn-primary eh-btn-full"
                  onClick={() => showToast('리뉴얼 시안에서는 주문서 연동이 준비 중입니다.')}
                >
                  선택 상품 주문하기 ↗
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {toastMessage && (
        <div className="eh-toast" role="status" aria-live="polite">
          <span>✓</span> {toastMessage}
        </div>
      )}
    </div>
  )
}

function SidebarContent({
  pathname,
  openAccordion,
  setOpenAccordion,
  cartCount,
  onNavigate,
  onOpenSearch,
  onOpenCart,
}: {
  pathname: string
  openAccordion: 'store' | 'community' | null
  setOpenAccordion: (val: 'store' | 'community' | null) => void
  cartCount: number
  onNavigate: (to: string, e?: React.MouseEvent) => void
  onOpenSearch: () => void
  onOpenCart: () => void
}) {
  return (
    <div className="eh-sidebar-inner">
      <div className="eh-sidebar-top">
        <div className="eh-mag-issue-tag">제08호 · 2026년 12월 겨울호</div>
        <a className="eh-brand-block" href={ROOT_PATH} onClick={(e) => onNavigate(ROOT_PATH, e)}>
          <span className="eh-brand-wordmark">
            Eh Seight<span>.</span>
          </span>
        </a>

        <div className="eh-util-grid">
          <a href={`${ROOT_PATH}/about`} onClick={(e) => onNavigate(`${ROOT_PATH}/about`, e)}>
            로그인
          </a>
          <button type="button" onClick={onOpenCart}>
            장바구니 <em className="eh-badge-count">{cartCount}</em>
          </button>
          <a href={`${ROOT_PATH}/shop/new`} onClick={(e) => onNavigate(`${ROOT_PATH}/shop/new`, e)}>
            마이페이지
          </a>
          <button type="button" onClick={onOpenSearch}>
            검색
          </button>
        </div>

        <nav className="eh-side-nav" aria-label="한글 카테고리 메뉴">
          <div className="eh-acc-group">
            <button
              type="button"
              className={`eh-acc-trigger eh-store-trigger ${openAccordion === 'store' ? 'is-open' : ''}`}
              aria-expanded={openAccordion === 'store'}
              onClick={() => setOpenAccordion(openAccordion === 'store' ? null : 'store')}
            >
              <span>스토어</span>
              <span className="eh-acc-icon">{openAccordion === 'store' ? '−' : '+'}</span>
            </button>
            {openAccordion === 'store' && (
              <div className="eh-acc-panel">
                {CATEGORIES.map((cat) => {
                  const href = `${ROOT_PATH}/shop/${cat.slug}`
                  const isActive = pathname === href
                  return (
                    <a
                      key={cat.slug}
                      href={href}
                      className={isActive ? 'is-active' : ''}
                      onClick={(e) => onNavigate(href, e)}
                    >
                      {cat.name}
                    </a>
                  )
                })}
              </div>
            )}
          </div>

          <a
            className={`eh-side-link ${pathname === `${ROOT_PATH}/about` ? 'is-active' : ''}`}
            href={`${ROOT_PATH}/about`}
            onClick={(e) => onNavigate(`${ROOT_PATH}/about`, e)}
          >
            브랜드 소개
          </a>
          <a
            className={`eh-side-link ${pathname === `${ROOT_PATH}/collection` ? 'is-active' : ''}`}
            href={`${ROOT_PATH}/collection`}
            onClick={(e) => onNavigate(`${ROOT_PATH}/collection`, e)}
          >
            사계절 화보집
          </a>
          <a
            className="eh-side-link"
            href="#anchor4"
            onClick={(e) => onNavigate('#anchor4', e)}
          >
            컬러·코디 북
          </a>

          <div className="eh-acc-group">
            <button
              type="button"
              className={`eh-acc-trigger ${openAccordion === 'community' ? 'is-open' : ''}`}
              aria-expanded={openAccordion === 'community'}
              onClick={() => setOpenAccordion(openAccordion === 'community' ? null : 'community')}
            >
              <span>커뮤니티</span>
              <span className="eh-acc-icon">{openAccordion === 'community' ? '−' : '+'}</span>
            </button>
            {openAccordion === 'community' && (
              <div className="eh-acc-panel">
                {COMMUNITY_MENUS.map((m) => {
                  const href = `${ROOT_PATH}/community/${m.slug}`
                  return (
                    <a
                      key={m.slug}
                      href={href}
                      className={pathname === href ? 'is-active' : ''}
                      onClick={(e) => onNavigate(href, e)}
                    >
                      {m.label}
                    </a>
                  )
                })}
              </div>
            )}
          </div>
        </nav>
      </div>

      <div className="eh-sidebar-bottom">
        <div className="eh-sns-row" aria-label="공식 채널">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" title="인스타그램">
            인스타
          </a>
          <a href="https://smartstore.naver.com/ehseight" target="_blank" rel="noreferrer" title="네이버 스마트스토어">
            스토어
          </a>
          <a href="#anchor4" onClick={(e) => onNavigate('#anchor4', e)} title="카카오톡">
            카톡
          </a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer" title="유튜브">
            유튜브
          </a>
        </div>
        <a className="eh-back-project" href={import.meta.env.BASE_URL} onClick={(e) => onNavigate('/', e)}>
          ← 프로젝트 목록으로
        </a>
      </div>
    </div>
  )
}

/**
 * 완전 정적(Static) 잡지형 상품 에디토리얼 지면:
 * 1) 상단 서머리: 대표 착장 + 전 컬러 행거 비교 + 스토리텔링 + 스펙/포인트 + 바로 구매
 * 2) 중단 재구성: 컬러별 착장 & 매칭 아카이브 (모든 컬러가 각각의 사진·스토리 카드로 분리 노출)
 * 3) 하단 재구성: 코디별 스타일링 룩북 (코디별로 이미지가 바뀌는 탭이 아니라 직접 분리된 카드 지면)
 */
function ProductEditorialSpread({
  product,
  featureNumber,
  isMainPreview = false,
  onNavigate,
  onAddToCart,
  onQuickBuy,
}: {
  product: ProductItem
  featureNumber?: string
  isMainPreview?: boolean
  onNavigate: (to: string, e?: React.MouseEvent) => void
  onAddToCart: (product: ProductItem, color?: string, size?: string) => void
  onQuickBuy: (product: ProductItem, color?: string, size?: string) => void
}) {
  const [selectedColorName, setSelectedColorName] = useState(product.colors[0].name)
  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [pageIdx, setPageIdx] = useState(0)

  const activeColor = product.colors.find((c) => c.name === selectedColorName) ?? product.colors[0]
  const activeSize = product.sizes.includes(selectedSize) ? selectedSize : product.sizes[0]
  const discount = getDiscountPercent(product.price, product.originalPrice)

  // 옆으로 넘겨 볼 수 있는 매거진 화보 페이지 목록 구성 (중복 제거, 자동 넘김 없음)
  const galleryPages = useMemo(() => {
    const pages: { src: string; caption: string; colorName?: string }[] = []
    const seen = new Set<string>()
    const pushPage = (src: string | undefined, caption: string, colorName?: string) => {
      if (!src || seen.has(src)) return
      seen.add(src)
      pages.push({ src, caption, colorName })
    }

    pushPage(product.image, `${product.colors[0].name} · 대표 착장 핏`, product.colors[0].name)
    pushPage(product.hangerImage, '전 컬러 한눈에 비교')
    product.colors.forEach((col) => {
      pushPage(col.image, `${col.name} · 착장 컷`, col.name)
      pushPage(col.subImage, `${col.name} · 추가 컷`, col.name)
    })
    product.coordiLooks.forEach((look) => {
      pushPage(look.image, `${look.moodTitle}`, look.recommendedColor)
    })
    return pages
  }, [product])

  const safeIdx = pageIdx % galleryPages.length
  const currentPage = galleryPages[safeIdx]

  const goPrev = () => {
    setPageIdx((prev) => (prev - 1 + galleryPages.length) % galleryPages.length)
  }

  const goNext = () => {
    setPageIdx((prev) => (prev + 1) % galleryPages.length)
  }

  const handleSelectColor = (colorName: string) => {
    setSelectedColorName(colorName)
    const targetIdx = galleryPages.findIndex((p) => p.colorName === colorName)
    if (targetIdx >= 0) setPageIdx(targetIdx)
  }

  return (
    <article className={`eh-editorial-spread ${isMainPreview ? 'is-main-preview' : ''}`}>
      {/* 1. 상단 매거진 대표 서머리 (좌측: 옆으로 직접 넘겨 보는 수동 화보 북 + 우측: 정보/옵션) */}
      <div className="eh-spread-summary-grid">
        <div className="eh-summary-book-viewer">
          <div className="eh-book-topbar">
            <span className="eh-book-caption">{currentPage.caption}</span>
            <span className="eh-book-counter">
              {String(safeIdx + 1).padStart(2, '0')} / {String(galleryPages.length).padStart(2, '0')}
            </span>
          </div>

          <div className="eh-book-stage">
            <img src={currentPage.src} alt={`${product.shortName} - ${currentPage.caption}`} />
            {galleryPages.length > 1 && (
              <>
                <button
                  type="button"
                  className="eh-book-arrow eh-arrow-prev"
                  aria-label="이전 사진 넘기기"
                  onClick={goPrev}
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="eh-book-arrow eh-arrow-next"
                  aria-label="다음 사진 넘기기"
                  onClick={goNext}
                >
                  ›
                </button>
              </>
            )}
          </div>

          {galleryPages.length > 1 && (
            <div className="eh-book-thumb-strip" role="tablist" aria-label="화보 페이지 선택">
              {galleryPages.map((pg, idx) => (
                <button
                  key={pg.src}
                  type="button"
                  role="tab"
                  aria-selected={safeIdx === idx}
                  className={`eh-book-thumb ${safeIdx === idx ? 'is-active' : ''}`}
                  onClick={() => setPageIdx(idx)}
                >
                  <img src={pg.src} alt={pg.caption} />
                  <span>{idx === 1 && pg.caption.includes('비교') ? '컬러비교' : `0${idx + 1}`}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="eh-summary-info">
          <div className="eh-panel-kicker">
            <span>{featureNumber ? `매거진 특집 ${featureNumber} · ${product.categoryName}` : `에세잇 매거진 · ${product.categoryName}`}</span>
            <em>{product.trendTag}</em>
          </div>

          <h2 className="eh-panel-title">
            {isMainPreview ? (
              <a href={`${ROOT_PATH}/product/${product.id}`} onClick={(e) => onNavigate(`${ROOT_PATH}/product/${product.id}`, e)}>
                {product.shortName}
              </a>
            ) : (
              product.name
            )}
          </h2>

          <p className="eh-panel-summary">{product.editorSummary}</p>

          <div className="eh-panel-price-row">
            {discount && <span className="eh-discount-badge">{discount}% 할인</span>}
            <strong>{formatPrice(product.price)}</strong>
            {product.originalPrice && <s>{formatPrice(product.originalPrice)}</s>}
          </div>

          {/* 핵심 구매 포인트 & 착용감 스펙 (탭 숨김 없이 한눈에 정적 노출) */}
          <div className="eh-static-points">
            {product.editorPoints.map((pt) => (
              <div className="eh-static-point-item" key={pt.title}>
                <strong>· {pt.title}</strong>
                <span>{pt.desc}</span>
              </div>
            ))}
          </div>

          <div className="eh-spec-grid">
            {product.fitSpecs.map((sp) => (
              <div className="eh-spec-cell" key={sp.label}>
                <span>{sp.label}</span>
                <strong>{sp.value}</strong>
              </div>
            ))}
          </div>

          {/* 빠른 주문 옵션 바 */}
          <div className="eh-quick-order-box">
            <div className="eh-order-row">
              <span className="eh-order-label">색상</span>
              <div className="eh-color-swatch-row">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    className={`eh-color-btn ${activeColor.name === c.name ? 'is-active' : ''}`}
                    onClick={() => handleSelectColor(c.name)}
                  >
                    <span className="eh-color-dot" style={{ backgroundColor: c.hex }} />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="eh-order-row">
              <span className="eh-order-label">사이즈</span>
              <div className="eh-option-chips">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    className={activeSize === sz ? 'is-active' : ''}
                    onClick={() => setSelectedSize(sz)}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div className="eh-panel-cta-row">
              <button
                type="button"
                className="eh-btn-outline"
                onClick={() => onAddToCart(product, activeColor.name, activeSize)}
              >
                {activeColor.name} 장바구니 담기
              </button>
              <button
                type="button"
                className="eh-btn-primary"
                onClick={() => onQuickBuy(product, activeColor.name, activeSize)}
              >
                바로 구매하기 <span>↗</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. 컬러별 착장 & 코디 스토리 분리 섹션 (953번 스타일을 16종 전 상품에 동일 적용) */}
      <div className="eh-separated-block">
        <div className="eh-sub-block-head">
          <span className="eh-overline">컬러별 매거진 아카이브</span>
          <h3>‘{product.shortName}’ 전 컬러 착장 &amp; 코디 스토리</h3>
          <p>스크롤을 길게 내리지 않아도 모든 컬러의 실제 핏과 추천 매치를 한눈에 비교하고 바로 담을 수 있습니다.</p>
        </div>

        <div className={`eh-color-board-grid cols-${Math.min(4, product.colors.length)}`}>
          {product.colors.map((col) => (
            <article className="eh-color-board-card" key={col.name}>
              <div className="eh-color-board-img">
                <img src={col.image} alt={`${product.shortName} - ${col.name}`} loading="lazy" />
              </div>
              <div className="eh-color-board-body">
                <div className="eh-color-board-head">
                  <span className="eh-color-dot" style={{ backgroundColor: col.hex }} />
                  <strong>{col.name}</strong>
                </div>
                <p className="eh-board-story">{col.colorStory}</p>
                <p className="eh-board-coordi">추천 코디: {col.mirrorCoordi}</p>
                <button
                  type="button"
                  className="eh-btn-outline eh-btn-full"
                  onClick={() => onAddToCart(product, col.name, activeSize)}
                >
                  {col.name} 컬러 바로 담기
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 3. 코디별 스타일링 직접 재구성 섹션 (상세 페이지 또는 전체 보기 시 노출, 메인 프리뷰에서는 링크 제공) */}
      {!isMainPreview ? (
        <div className="eh-separated-block">
          <div className="eh-sub-block-head">
            <span className="eh-overline">에디터 스타일링 북</span>
            <h3>‘{product.shortName}’ 코디별 스타일링 가이드</h3>
            <p>이 상품 하나로 연출할 수 있는 다양한 분위기별 코디 공식을 사진과 함께 직접 재구성했습니다.</p>
          </div>

          <div className={`eh-coordi-board-grid cols-${Math.min(3, product.coordiLooks.length)}`}>
            {product.coordiLooks.map((look) => (
              <article className="eh-coordi-card" key={look.lookNumber}>
                <div className="eh-coordi-img">
                  <img src={look.image} alt={`${product.shortName} ${look.moodTitle}`} loading="lazy" />
                  <span className="eh-coordi-num">{look.lookNumber}</span>
                </div>
                <div className="eh-coordi-body">
                  <h4>{look.moodTitle}</h4>
                  <div className="eh-coordi-formula">
                    <span>매칭 공식</span>
                    <strong>{look.formula}</strong>
                  </div>
                  <p>{look.description}</p>
                  <button
                    type="button"
                    className="eh-btn-primary eh-btn-full"
                    onClick={() => onAddToCart(product, look.recommendedColor, activeSize)}
                  >
                    이 코디 ({look.recommendedColor}) 담기
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : (
        <div className="eh-preview-more-bar">
          <span>이 상품의 코디별 스타일링 화보 {product.coordiLooks.length}가지를 상세 지면에서 더 확인해 보세요.</span>
          <a
            className="eh-text-cta"
            href={`${ROOT_PATH}/product/${product.id}`}
            onClick={(e) => onNavigate(`${ROOT_PATH}/product/${product.id}`, e)}
          >
            코디별 스타일링 가이드 전체 보기 ↗
          </a>
        </div>
      )}
    </article>
  )
}

function MainMagazineView({
  activeAnchor,
  onScrollAnchor,
  onNavigate,
  onAddToCart,
  onQuickBuy,
}: {
  activeAnchor: string
  onScrollAnchor: (id: string) => void
  onNavigate: (to: string, e?: React.MouseEvent) => void
  onAddToCart: (product: ProductItem, color?: string, size?: string) => void
  onQuickBuy: (product: ProductItem, color?: string, size?: string) => void
}) {
  const [quickFilter, setQuickFilter] = useState<string>('all')

  const featuredProducts = useMemo(
    () => ['953', '958', '955'].map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean) as ProductItem[],
    [],
  )
  const heroItems = [PRODUCTS[0], PRODUCTS[1]] // 953, 958
  const quickStoreItems = useMemo(() => {
    if (quickFilter === 'all') return PRODUCTS
    if (quickFilter === 'new') return PRODUCTS.filter((p) => p.badge === '신상품' || p.badge === '특집픽')
    return PRODUCTS.filter((p) => p.categorySlug === quickFilter)
  }, [quickFilter])

  return (
    <main className="eh-main">
      <nav className="eh-anchor-dots" aria-label="호수 목차 바로가기">
        {ANCHOR_NAV.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`eh-dot-btn ${activeAnchor === item.id ? 'is-active' : ''}`}
            onClick={() => onScrollAnchor(item.id)}
            aria-label={`${item.label} 이동`}
          >
            <span className="eh-dot-label">
              {item.num} · {item.label}
            </span>
            <span className="eh-dot-circle" />
          </button>
        ))}
      </nav>

      {/* ANCHOR 1: 여성 잡지 커버 (정적 look1.png) */}
      <section id="anchor1" className="eh-mag-cover">
        <div
          className="eh-mag-cover-bg"
          style={{ backgroundImage: `url(${import.meta.env.BASE_URL}ehseight/look1.png)` }}
          role="img"
          aria-label="에세잇 2026 겨울호 표지 화보"
        />
        <div className="eh-mag-cover-scrim" />

        <div className="eh-mag-masthead">
          <div className="eh-masthead-meta">
            <span>여성 패션 · 데일리룩 매거진</span>
            <span>제08호 · 2026년 12월 겨울호</span>
            <span>전 상품 컬러별 · 코디별 매거진 북</span>
          </div>
          <div className="eh-masthead-title" aria-hidden="true">
            EH SEIGHT <em>MAGAZINE</em>
          </div>
        </div>

        <div className="eh-mag-cover-body">
          <div className="eh-mag-cover-copy">
            <span className="eh-eyebrow-pill">표지 특집 · 2026년 12월 겨울 컬렉션</span>
            <h1>
              겨울, 가볍게 빛나는
              <br />
              <em>나만의 실루엣.</em>
            </h1>
            <p className="eh-cover-lead">
              눈이 피로한 움직이는 사진 대신, 종이 잡지를 한 장씩 넘기듯 차분하고 정갈하게 정리했습니다.
              16종 전 상품의 컬러별 착장과 코디별 공식을 한눈에 비교해 보세요.
            </p>

            <ul className="eh-cover-toc">
              <li onClick={() => onScrollAnchor('anchor4')}>
                <b>01</b> 컬러·코디 북: 대표 상품 전 컬러 착장 &amp; 매칭 스토리
              </li>
              <li onClick={() => onScrollAnchor('anchor2')}>
                <b>02</b> 특집 화보: 햇살 아래 흐르는 드레이프 &amp; 부츠 코디
              </li>
              <li onClick={() => onScrollAnchor('anchor3')}>
                <b>03</b> 아우터 특집: 양털 퍼 베스트 &amp; 겨울 니트 레이어드
              </li>
            </ul>

            <div className="eh-hero-cta-row">
              <button
                type="button"
                className="eh-btn-primary"
                onClick={() => onScrollAnchor('anchor4')}
              >
                컬러·코디 북 바로 보기 <span>↓</span>
              </button>
              <a
                className="eh-btn-ghost"
                href={`${ROOT_PATH}/shop/all`}
                onClick={(e) => onNavigate(`${ROOT_PATH}/shop/all`, e)}
              >
                전체 16종 정적 카탈로그 ↗
              </a>
            </div>
          </div>

          <div className="eh-quick-look-card" aria-label="겨울호 추천 아이템">
            <div className="eh-quick-look-head">
              <span>겨울호 에디터 픽</span>
              <strong>지금 가장 주목받는 아이템</strong>
            </div>
            <div className="eh-quick-look-list">
              {heroItems.map((item) => (
                <div className="eh-quick-look-item" key={item.id}>
                  <img
                    src={item.image}
                    alt={item.shortName}
                    onClick={() => onNavigate(`${ROOT_PATH}/product/${item.id}`)}
                  />
                  <div className="eh-quick-look-meta">
                    <a
                      href={`${ROOT_PATH}/product/${item.id}`}
                      onClick={(e) => onNavigate(`${ROOT_PATH}/product/${item.id}`, e)}
                    >
                      {item.shortName}
                    </a>
                    <div className="eh-price-line">
                      <strong>{formatPrice(item.price)}</strong>
                      {item.originalPrice && <s>{formatPrice(item.originalPrice)}</s>}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="eh-mini-add"
                    onClick={() => onAddToCart(item)}
                  >
                    + 담기
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ANCHOR 2 & 3: 정적 매거진 양면 스프레드 화보 */}
      {MAGAZINE_SPREADS.map((spread) => {
        const featured = PRODUCTS.filter((p) => spread.featuredProductIds.includes(p.id))
        return (
          <section id={spread.anchorId} key={spread.anchorId} className="eh-spread-section">
            <div className="eh-spread-visual">
              <img src={spread.image} alt={spread.subtitle} loading="lazy" />
              <div className="eh-spread-scrim" />
              <div className="eh-spread-hotspots">
                {spread.tags.map((t, idx) => (
                  <button
                    key={t.productId}
                    type="button"
                    className={`eh-hotspot-btn eh-hotspot-${idx === 0 ? 'left' : 'right'}`}
                    onClick={() => onNavigate(`${ROOT_PATH}/product/${t.productId}`)}
                  >
                    <em>●</em> {t.label} <b>상세 ↗</b>
                  </button>
                ))}
              </div>
            </div>

            <div className="eh-spread-editorial">
              <div className="eh-spread-article">
                <div className="eh-article-badge">
                  <span>{spread.articleNumber}</span>
                  <em>{spread.issueLabel}</em>
                </div>
                <h2>{spread.title}</h2>
                <p className="eh-editor-note">{spread.editorNote}</p>
              </div>

              <div className="eh-spread-shop-box">
                <span className="eh-box-label">화보 매칭 추천 아이템</span>
                <div className="eh-split-mini-products">
                  {featured.map((item) => (
                    <div className="eh-split-chip" key={item.id}>
                      <img src={item.image} alt={item.shortName} />
                      <div>
                        <a
                          href={`${ROOT_PATH}/product/${item.id}`}
                          onClick={(e) => onNavigate(`${ROOT_PATH}/product/${item.id}`, e)}
                        >
                          {item.shortName}
                        </a>
                        <span>{formatPrice(item.price)}</span>
                      </div>
                      <button type="button" onClick={() => onAddToCart(item)}>
                        담기
                      </button>
                    </div>
                  ))}
                </div>
                <a
                  className="eh-btn-primary eh-btn-full"
                  href={spread.ctaHref}
                  onClick={(e) => onNavigate(spread.ctaHref, e)}
                >
                  {spread.ctaLabel} <span>↗</span>
                </a>
              </div>
            </div>
          </section>
        )
      })}

      {/* ANCHOR 4: 컬러별·코디별 분리 재구성 특집 + 데이터랩 + 전체 16종 정적 카탈로그 */}
      <section id="anchor4" className="eh-store-section">
        <div className="eh-section-container">
          <div className="eh-spotlight-section-wrap">
            <div className="eh-best-header">
              <div>
                <span className="eh-overline">매거진 컬러 &amp; 코디 아카이브</span>
                <h2>하나의 상품도 잡지처럼, 컬러별·코디별 완벽 가이드</h2>
                <p>모든 사진은 눈이 편안한 정적 화보로 고정되어 있으며, 어떤 상품을 클릭하든 컬러별·코디별로 정리된 상세 지면을 보실 수 있습니다.</p>
              </div>
              <a
                className="eh-text-cta"
                href={`${ROOT_PATH}/shop/all`}
                onClick={(e) => onNavigate(`${ROOT_PATH}/shop/all`, e)}
              >
                전체 16종 카탈로그 보기 ↗
              </a>
            </div>

            <div className="eh-featured-stack">
              {featuredProducts.map((fp, idx) => (
                <ProductEditorialSpread
                  key={fp.id}
                  product={fp}
                  featureNumber={String(idx + 1).padStart(2, '0')}
                  isMainPreview
                  onNavigate={onNavigate}
                  onAddToCart={onAddToCart}
                  onQuickBuy={onQuickBuy}
                />
              ))}
            </div>
          </div>

          {/* 데이터랩 트렌드 리포트 */}
          <div className="eh-trend-report">
            <div className="eh-trend-head">
              <div>
                <span className="eh-overline">쇼핑인사이트 데이터랩 · 2026.12.02 ~ 12.05 종합 분석</span>
                <h2>지금 여성들이 가장 많이 찾는 겨울 키워드</h2>
                <p>패션의류 일간 인기 검색어 데이터를 바탕으로 에세잇 겨울 스타일링 해답을 정리했습니다.</p>
              </div>
              <a
                className="eh-text-cta"
                href={`${ROOT_PATH}/shop/all`}
                onClick={(e) => onNavigate(`${ROOT_PATH}/shop/all`, e)}
              >
                전체 상품 보러가기 ↗
              </a>
            </div>

            <div className="eh-trend-grid">
              {DATALAB_TRENDS.map((item) => (
                <button
                  key={item.keyword}
                  type="button"
                  className="eh-trend-card"
                  onClick={() => onNavigate(`${ROOT_PATH}/shop/${item.targetCategory}`)}
                >
                  <div className="eh-trend-card-top">
                    <span className="eh-trend-rank">인기 {item.rank}위</span>
                    <span className="eh-trend-change">{item.change}</span>
                  </div>
                  <strong>{item.keyword}</strong>
                  <p>{item.insight}</p>
                  <span className="eh-trend-go">관련 상품 보기 ↗</span>
                </button>
              ))}
            </div>
          </div>

          {/* 에세잇 전체 16종 정적 카탈로그 */}
          <div className="eh-quick-store">
            <div className="eh-quick-store-head">
              <div>
                <span className="eh-overline">에세잇 전체 컬렉션 · 총 {PRODUCTS.length}종 (정적 화보 적용)</span>
                <h2>카테고리별 전체 상품</h2>
              </div>
              <div className="eh-filter-pills" role="tablist" aria-label="카테고리 필터">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    role="tab"
                    aria-selected={quickFilter === cat.slug}
                    className={quickFilter === cat.slug ? 'is-active' : ''}
                    onClick={() => setQuickFilter(cat.slug)}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <ProductGrid products={quickStoreItems} onNavigate={onNavigate} onAddToCart={onAddToCart} />
          </div>
        </div>
      </section>
    </main>
  )
}

function ProductGrid({
  products,
  onNavigate,
  onAddToCart,
}: {
  products: ProductItem[]
  onNavigate: (to: string, e?: React.MouseEvent) => void
  onAddToCart: (product: ProductItem) => void
}) {
  return (
    <div className="eh-product-grid">
      {products.map((item) => {
        const discount = getDiscountPercent(item.price, item.originalPrice)
        return (
          <article className="eh-product-card" key={item.id}>
            <div
              className="eh-product-thumb"
              onClick={() => onNavigate(`${ROOT_PATH}/product/${item.id}`)}
            >
              {item.badge && <span className={`eh-badge eh-badge-${item.badge}`}>{item.badge}</span>}
              {discount && <span className="eh-card-discount">{discount}%</span>}
              <img src={item.image} alt={item.shortName} loading="lazy" />
              <button
                type="button"
                className="eh-hover-add"
                onClick={(e) => {
                  e.stopPropagation()
                  onAddToCart(item)
                }}
              >
                + 바로 담기
              </button>
            </div>
            <div className="eh-product-meta">
              <div className="eh-cat-row">
                <span className="eh-cat-label">{item.categoryName}</span>
                <div className="eh-mini-swatches" aria-label="컬러 구성">
                  {item.colors.map((c) => (
                    <i key={c.name} title={c.name} style={{ backgroundColor: c.hex }} />
                  ))}
                </div>
              </div>
              <h3>
                <a
                  href={`${ROOT_PATH}/product/${item.id}`}
                  onClick={(e) => onNavigate(`${ROOT_PATH}/product/${item.id}`, e)}
                >
                  {item.shortName}
                </a>
              </h3>
              <p className="eh-item-note">{item.note}</p>
              <div className="eh-price-line">
                <strong>{formatPrice(item.price)}</strong>
                {item.originalPrice && <s>{formatPrice(item.originalPrice)}</s>}
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}

function ShopView({
  slug,
  onNavigate,
  onAddToCart,
}: {
  slug?: string
  onNavigate: (to: string, e?: React.MouseEvent) => void
  onAddToCart: (product: ProductItem) => void
}) {
  const [sort, setSort] = useState<'default' | 'low' | 'high'>('default')
  const currentCat = CATEGORIES.find((c) => c.slug === slug) ?? CATEGORIES[0]

  const list = useMemo(() => {
    let base =
      !slug || slug === 'all'
        ? PRODUCTS
        : slug === 'new'
          ? PRODUCTS.filter((p) => p.badge === '신상품' || p.badge === '특집픽')
          : PRODUCTS.filter((p) => p.categorySlug === slug)

    if (sort === 'low') base = [...base].sort((a, b) => a.price - b.price)
    if (sort === 'high') base = [...base].sort((a, b) => b.price - a.price)
    return base
  }, [slug, sort])

  return (
    <main className="eh-subpage eh-section-container">
      <div className="eh-breadcrumb">
        <a href={ROOT_PATH} onClick={(e) => onNavigate(ROOT_PATH, e)}>
          홈
        </a>{' '}
        / <span>{currentCat.name}</span>
      </div>

      <div className="eh-subpage-head">
        <span className="eh-overline">에세잇 스토어</span>
        <h1>{currentCat.name}</h1>
        <p>{currentCat.description}</p>
      </div>

      <div className="eh-shop-toolbar">
        <div className="eh-filter-pills">
          {CATEGORIES.map((c) => (
            <a
              key={c.slug}
              href={`${ROOT_PATH}/shop/${c.slug}`}
              className={currentCat.slug === c.slug ? 'is-active' : ''}
              onClick={(e) => onNavigate(`${ROOT_PATH}/shop/${c.slug}`, e)}
            >
              {c.name}
            </a>
          ))}
        </div>
        <div className="eh-sort-row">
          <span>총 {list.length}개 상품 (클릭 시 컬러별·코디별 상세 지면 이동)</span>
          <select aria-label="상품 정렬" value={sort} onChange={(e) => setSort(e.target.value as 'default' | 'low' | 'high')}>
            <option value="default">추천순</option>
            <option value="low">낮은 가격순</option>
            <option value="high">높은 가격순</option>
          </select>
        </div>
      </div>

      {list.length === 0 ? (
        <div className="eh-empty-box">
          <p>해당 카테고리에 등록된 상품이 없습니다.</p>
          <a className="eh-btn-primary" href={`${ROOT_PATH}/shop/all`} onClick={(e) => onNavigate(`${ROOT_PATH}/shop/all`, e)}>
            전체 상품 보기 ↗
          </a>
        </div>
      ) : (
        <ProductGrid products={list} onNavigate={onNavigate} onAddToCart={onAddToCart} />
      )}
    </main>
  )
}

function ProductDetailView({
  id,
  onNavigate,
  onAddToCart,
  onQuickBuy,
}: {
  id: string
  onNavigate: (to: string, e?: React.MouseEvent) => void
  onAddToCart: (product: ProductItem, color?: string, size?: string) => void
  onQuickBuy: (product: ProductItem, color?: string, size?: string) => void
}) {
  const item = PRODUCTS.find((p) => p.id === id)

  if (!item) {
    return (
      <InfoView
        title="상품을 찾을 수 없어요"
        description="전체 상품 페이지에서 에세잇의 다른 아이템을 확인해 보세요."
        onNavigate={onNavigate}
      />
    )
  }

  return (
    <main className="eh-subpage eh-section-container">
      <div className="eh-breadcrumb">
        <a href={ROOT_PATH} onClick={(e) => onNavigate(ROOT_PATH, e)}>
          홈
        </a>{' '}
        /{' '}
        <a href={`${ROOT_PATH}/shop/${item.categorySlug}`} onClick={(e) => onNavigate(`${ROOT_PATH}/shop/${item.categorySlug}`, e)}>
          {item.categoryName}
        </a>{' '}
        / <span>{item.shortName}</span>
      </div>

      <ProductEditorialSpread
        key={item.id}
        product={item}
        onNavigate={onNavigate}
        onAddToCart={onAddToCart}
        onQuickBuy={onQuickBuy}
      />
    </main>
  )
}

function AboutView({ onNavigate }: { onNavigate: (to: string, e?: React.MouseEvent) => void }) {
  return (
    <main className="eh-subpage eh-section-container">
      <div className="eh-breadcrumb">
        <a href={ROOT_PATH} onClick={(e) => onNavigate(ROOT_PATH, e)}>
          홈
        </a>{' '}
        / <span>브랜드 소개</span>
      </div>
      <div className="eh-subpage-head">
        <span className="eh-overline">브랜드 철학</span>
        <h1>일상을 가장 나답게 채우는 매거진, 에세잇</h1>
        <p>편안함과 페미닌한 무드가 자연스럽게 공존하는 데일리룩을 제안합니다.</p>
      </div>
      <div className="eh-about-card">
        <img src={`${import.meta.env.BASE_URL}ehseight/look1.png`} alt="에세잇 브랜드 화보" />
        <div>
          <span className="eh-overline">편집장의 편지</span>
          <h2>좋아하는 옷을 입는 것만으로 충분한 하루</h2>
          <p>
            에세잇(Eh Seight)은 과장되지 않은 실루엣과 부드러운 뉴트럴 컬러감을 통해 매일 손이 가는 데일리룩을 제안합니다.
            2026년 12월 겨울호 리뉴얼은 눈이 피로한 움직이는 요소 없이 종이 잡지를 읽듯 차분하게 각 상품의 컬러와 코디를 감상하고 구매할 수 있도록 구성했습니다.
          </p>
          <a className="eh-btn-primary" href={`${ROOT_PATH}/shop/all`} onClick={(e) => onNavigate(`${ROOT_PATH}/shop/all`, e)}>
            전체 컬렉션 보기 ↗
          </a>
        </div>
      </div>
    </main>
  )
}

function CollectionView({
  onNavigate,
  onAddToCart,
}: {
  onNavigate: (to: string, e?: React.MouseEvent) => void
  onAddToCart: (product: ProductItem, color?: string, size?: string) => void
}) {
  // 4계절 x 4작품 = 16개 전 상품을 연속된 책 페이지로 평탄화
  const bookSpreads = useMemo(() => {
    const list: {
      globalIndex: number
      chapterKey: 'spring' | 'summer' | 'autumn' | 'winter'
      chapterNum: string
      koSeason: string
      enSeason: string
      chapterSubtitle: string
      chapterEssay: string
      themeBg: string
      themeAccent: string
      editorialHeadline: string
      seasonStory: string
      product: ProductItem
    }[] = []

    let idx = 0
    SEASON_LOOKBOOK_CHAPTERS.forEach((ch) => {
      ch.items.forEach((entry) => {
        const prod = PRODUCTS.find((p) => p.id === entry.productId)
        if (!prod) return
        list.push({
          globalIndex: idx++,
          chapterKey: ch.key,
          chapterNum: ch.chapterNum,
          koSeason: ch.koTitle,
          enSeason: ch.enTitle,
          chapterSubtitle: ch.subtitle,
          chapterEssay: ch.essay,
          themeBg: ch.themeBg,
          themeAccent: ch.themeAccent,
          editorialHeadline: entry.editorialHeadline,
          seasonStory: entry.seasonStory,
          product: prod,
        })
      })
    })
    return list
  }, [])

  const [spreadIdx, setSpreadIdx] = useState(0)
  const [selectedColorOverride, setSelectedColorOverride] = useState<string | null>(null)
  const [customPhoto, setCustomPhoto] = useState<string | null>(null)

  const current = bookSpreads[spreadIdx] ?? bookSpreads[0]
  const prod = current.product
  const activeColor =
    prod.colors.find((c) => c.name === selectedColorOverride) ?? prod.colors[0]
  const displayPhoto = customPhoto ?? activeColor.image
  const leftPageNum = spreadIdx * 2 + 1
  const rightPageNum = spreadIdx * 2 + 2
  const discount = getDiscountPercent(prod.price, prod.originalPrice)

  // 현재 상품에서 선택 가능한 화보 컷 목록
  const prodPhotos = useMemo(() => {
    const arr: { src: string; label: string }[] = []
    const seen = new Set<string>()
    const add = (src: string | undefined, label: string) => {
      if (!src || seen.has(src)) return
      seen.add(src)
      arr.push({ src, label })
    }
    prod.colors.forEach((c) => {
      add(c.image, c.name)
      add(c.subImage, `${c.name} 서브`)
    })
    add(prod.hangerImage, '컬러비교')
    return arr
  }, [prod])

  const jumpToSpread = (nextIdx: number) => {
    const wrapped = (nextIdx + bookSpreads.length) % bookSpreads.length
    setSpreadIdx(wrapped)
    setSelectedColorOverride(null)
    setCustomPhoto(null)
  }

  const jumpToSeason = (seasonKey: 'spring' | 'summer' | 'autumn' | 'winter') => {
    const found = bookSpreads.findIndex((s) => s.chapterKey === seasonKey)
    if (found >= 0) jumpToSpread(found)
  }

  return (
    <main className="eh-subpage eh-section-container">
      <div className="eh-breadcrumb">
        <a href={ROOT_PATH} onClick={(e) => onNavigate(ROOT_PATH, e)}>
          홈
        </a>{' '}
        / <span>사계절 화보집</span>
      </div>

      <div className="eh-subpage-head eh-lookbook-head">
        <span className="eh-overline">EH SEIGHT FOUR SEASONS PHOTOBOOK</span>
        <h1>에세잇 사계절 화보집</h1>
        <p>봄 · 여름 · 가을 · 겨울 네 개의 계절 챕터로 엮은 16개 전 제품의 아트북입니다. 책장을 옆으로 넘기며 감상해 보세요.</p>
      </div>

      {/* 사계절 책갈피 탭 (Bookmark Index) */}
      <nav className="eh-season-bookmarks" aria-label="사계절 챕터 책갈피">
        {SEASON_LOOKBOOK_CHAPTERS.map((ch) => {
          const isCurrentSeason = current.chapterKey === ch.key
          return (
            <button
              key={ch.key}
              type="button"
              className={`eh-bookmark-tab ${isCurrentSeason ? 'is-active' : ''}`}
              onClick={() => jumpToSeason(ch.key)}
            >
              <span className="eh-bm-num">{ch.chapterNum}</span>
              <strong>{ch.koTitle} · {ch.enTitle.split(' ')[0]}</strong>
              <small>{ch.subtitle}</small>
            </button>
          )
        })}
      </nav>

      {/* 펼쳐진 양면 하드커버 책 (Open Book Spread) */}
      <section
        className="eh-book-outer"
        style={{ '--book-tint': current.themeBg, '--book-accent': current.themeAccent } as React.CSSProperties}
        aria-label="펼쳐진 화보집 페이지"
      >
        <div className="eh-open-book">
          {/* 중앙 책등 제본선 */}
          <div className="eh-book-spine" aria-hidden="true" />

          {/* 왼쪽 페이지: 화보 사진 지면 */}
          <div className="eh-book-page eh-page-left">
            <header className="eh-page-running-head">
              <span>EH SEIGHT PHOTOBOOK</span>
              <span>{current.chapterNum} · {current.koSeason} ({current.enSeason})</span>
            </header>

            <div className="eh-page-photo-frame">
              <img src={displayPhoto} alt={`${prod.shortName} 화보`} />
              <button
                type="button"
                className="eh-book-side-flip eh-flip-prev"
                aria-label="이전 책장 넘기기"
                onClick={() => jumpToSpread(spreadIdx - 1)}
              >
                ‹
              </button>
              <button
                type="button"
                className="eh-book-side-flip eh-flip-next"
                aria-label="다음 책장 넘기기"
                onClick={() => jumpToSpread(spreadIdx + 1)}
              >
                ›
              </button>
            </div>

            {/* 해당 상품 내 다른 컷 미니 필름 스트립 */}
            <div className="eh-page-film-row">
              {prodPhotos.slice(0, 5).map((ph) => (
                <button
                  key={ph.src}
                  type="button"
                  className={displayPhoto === ph.src ? 'is-active' : ''}
                  onClick={() => setCustomPhoto(ph.src)}
                >
                  <img src={ph.src} alt={ph.label} />
                  <span>{ph.label}</span>
                </button>
              ))}
            </div>

            <footer className="eh-page-folio">
              <span>P. {String(leftPageNum).padStart(2, '0')}</span>
              <span>ARCHIVE NO. {prod.id}</span>
            </footer>
          </div>

          {/* 오른쪽 페이지: 에디토리얼 문장 & 제품 큐레이션 지면 */}
          <div className="eh-book-page eh-page-right">
            <header className="eh-page-running-head">
              <span>{current.chapterSubtitle}</span>
              <span>LOOK {String(spreadIdx + 1).padStart(2, '0')} / {bookSpreads.length}</span>
            </header>

            <div className="eh-book-editorial-body">
              <div className="eh-book-season-badge">
                <span>{current.koSeason} 화보</span>
                <em>{prod.categoryName} · {prod.trendTag}</em>
              </div>

              <h2 className="eh-book-headline">“{current.editorialHeadline}”</h2>
              <p className="eh-book-story">{current.seasonStory}</p>

              <div className="eh-book-divider" />

              {/* 수록 작품 카드 */}
              <div className="eh-book-product-spec">
                <div className="eh-book-prod-title-row">
                  <h3>{prod.shortName}</h3>
                  <div className="eh-book-price">
                    {discount && <span className="eh-discount-badge">{discount}%</span>}
                    <strong>{formatPrice(prod.price)}</strong>
                    {prod.originalPrice && <s>{formatPrice(prod.originalPrice)}</s>}
                  </div>
                </div>

                <p className="eh-book-prod-note">{prod.editorSummary}</p>

                {/* 컬러 피팅 선택 */}
                <div className="eh-book-color-picker">
                  <span className="eh-book-label">수록 컬러 선택 (클릭 시 왼쪽 화보 전환)</span>
                  <div className="eh-color-swatch-row">
                    {prod.colors.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        className={`eh-color-btn ${activeColor.name === c.name && !customPhoto ? 'is-active' : ''}`}
                        onClick={() => {
                          setSelectedColorOverride(c.name)
                          setCustomPhoto(null)
                        }}
                      >
                        <span className="eh-color-dot" style={{ backgroundColor: c.hex }} />
                        <span>{c.name}</span>
                      </button>
                    ))}
                  </div>
                  <p className="eh-book-coordi-tip">
                    <strong>매칭 팁:</strong> {activeColor.mirrorCoordi}
                  </p>
                </div>

                {/* 착용감 요약 칩 */}
                <div className="eh-book-mini-specs">
                  {prod.fitSpecs.slice(0, 4).map((sp) => (
                    <div key={sp.label}>
                      <span>{sp.label}</span>
                      <strong>{sp.value}</strong>
                    </div>
                  ))}
                </div>
              </div>

              <div className="eh-book-cta-row">
                <button
                  type="button"
                  className="eh-btn-outline"
                  onClick={() => onAddToCart(prod, activeColor.name, prod.sizes[0])}
                >
                  {activeColor.name} 컬러 담기
                </button>
                <a
                  className="eh-btn-primary"
                  href={`${ROOT_PATH}/product/${prod.id}`}
                  onClick={(e) => onNavigate(`${ROOT_PATH}/product/${prod.id}`, e)}
                >
                  이 작품 상세 지면 열기 <span>↗</span>
                </a>
              </div>
            </div>

            <footer className="eh-page-folio">
              <span>{current.koSeason} 컬렉션</span>
              <span>P. {String(rightPageNum).padStart(2, '0')}</span>
            </footer>
          </div>
        </div>

        {/* 책장 하단 넘기기 컨트롤러 */}
        <div className="eh-book-bottom-bar">
          <button type="button" className="eh-flip-btn" onClick={() => jumpToSpread(spreadIdx - 1)}>
            ‹ 이전 장 넘기기
          </button>
          <span className="eh-flip-status">
            <strong>{current.chapterNum} {current.koSeason}</strong> · 총 {bookSpreads.length}장 중 {spreadIdx + 1}번째 장 (P.{leftPageNum}–{rightPageNum})
          </span>
          <button type="button" className="eh-flip-btn" onClick={() => jumpToSpread(spreadIdx + 1)}>
            다음 장 넘기기 ›
          </button>
        </div>
      </section>

      {/* 하단: 봄 · 여름 · 가을 · 겨울 전체 목차(Index) 한눈에 펼치기 */}
      <section className="eh-book-toc-section" aria-label="사계절 전체 수록 목차">
        <div className="eh-sub-block-head">
          <span className="eh-overline">INDEX OF ALL 16 WORKS</span>
          <h3>사계절 수록 작품 전체 목차 (봄 · 여름 · 가을 · 겨울)</h3>
          <p>원하는 작품을 클릭하면 위 화보집이 해당 페이지로 즉시 펼쳐집니다.</p>
        </div>

        <div className="eh-seasons-index-grid">
          {SEASON_LOOKBOOK_CHAPTERS.map((ch) => {
            const chapterSpreads = bookSpreads.filter((s) => s.chapterKey === ch.key)
            return (
              <div className="eh-season-column" key={ch.key}>
                <div className="eh-season-col-head">
                  <span>{ch.chapterNum} · {ch.enTitle}</span>
                  <h4>{ch.koTitle} 화보 ({chapterSpreads.length})</h4>
                  <p>{ch.essay}</p>
                </div>

                <div className="eh-season-col-items">
                  {chapterSpreads.map((sp) => {
                    const isOpened = sp.globalIndex === spreadIdx
                    return (
                      <button
                        key={sp.product.id}
                        type="button"
                        className={`eh-toc-item-card ${isOpened ? 'is-opened' : ''}`}
                        onClick={() => {
                          jumpToSpread(sp.globalIndex)
                          window.scrollTo({ top: 180, behavior: 'smooth' })
                        }}
                      >
                        <img src={sp.product.image} alt={sp.product.shortName} loading="lazy" />
                        <div className="eh-toc-item-meta">
                          <span className="eh-toc-page">P. {String(sp.globalIndex * 2 + 1).padStart(2, '0')}</span>
                          <strong>{sp.product.shortName}</strong>
                          <small>{sp.editorialHeadline}</small>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </main>
  )
}

function CommunityView({
  slug,
  onNavigate,
}: {
  slug: string
  onNavigate: (to: string, e?: React.MouseEvent) => void
}) {
  const current = COMMUNITY_MENUS.find((m) => m.slug === slug) ?? COMMUNITY_MENUS[1]
  return (
    <main className="eh-subpage eh-section-container">
      <div className="eh-breadcrumb">
        <a href={ROOT_PATH} onClick={(e) => onNavigate(ROOT_PATH, e)}>
          홈
        </a>{' '}
        / <span>{current.label}</span>
      </div>
      <div className="eh-subpage-head">
        <span className="eh-overline">커뮤니티</span>
        <h1>{current.label}</h1>
        <p>상품 후기 작성 시 최대 4,000원 쿠폰 혜택이 지급됩니다.</p>
      </div>

      <div className="eh-filter-pills" style={{ justifyContent: 'center', marginBottom: 36 }}>
        {COMMUNITY_MENUS.map((m) => (
          <a
            key={m.slug}
            href={`${ROOT_PATH}/community/${m.slug}`}
            className={current.slug === m.slug ? 'is-active' : ''}
            onClick={(e) => onNavigate(`${ROOT_PATH}/community/${m.slug}`, e)}
          >
            {m.label}
          </a>
        ))}
      </div>

      {current.slug === 'reviews' ? (
        <div className="eh-review-list">
          {REVIEWS_SAMPLE.map((rev) => (
            <article className="eh-review-card" key={rev.id}>
              <div className="eh-review-top">
                <strong>{rev.product}</strong>
                <span>{'★'.repeat(rev.rating)}</span>
              </div>
              <p>{rev.content}</p>
              <div className="eh-review-meta">
                <span>{rev.author}</span>
                <span>{rev.date}</span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="eh-empty-box">
          <p>{current.label} 게시판입니다. 궁금한 점은 고객센터(010-3385-5834)로 문의해 주세요.</p>
          <a className="eh-btn-primary" href={`${ROOT_PATH}/shop/all`} onClick={(e) => onNavigate(`${ROOT_PATH}/shop/all`, e)}>
            스토어로 돌아가기 ↗
          </a>
        </div>
      )}
    </main>
  )
}

function InfoView({
  title,
  description,
  onNavigate,
}: {
  title: string
  description: string
  onNavigate: (to: string, e?: React.MouseEvent) => void
}) {
  return (
    <main className="eh-subpage eh-section-container">
      <div className="eh-subpage-head">
        <span className="eh-overline">에세잇 안내</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="eh-empty-box">
        <a className="eh-btn-primary" href={ROOT_PATH} onClick={(e) => onNavigate(ROOT_PATH, e)}>
          에세잇 홈으로 이동 ↗
        </a>
      </div>
    </main>
  )
}

function Footer({ onNavigate }: { onNavigate: (to: string, e?: React.MouseEvent) => void }) {
  return (
    <footer className="eh-footer">
      <div className="eh-footer-inner">
        <div className="eh-footer-brand">
          <a className="eh-brand-wordmark" href={ROOT_PATH} onClick={(e) => onNavigate(ROOT_PATH, e)}>
            Eh Seight<span>.</span>
          </a>
          <p>나답게 입는 매일, 여성 패션 매거진 에세잇</p>
          <div className="eh-escrow-badge" aria-label="에스크로 구매안전서비스 가입">
            <span>KICC EasyPay</span>
            <small>구매안전(에스크로) 인증</small>
          </div>
        </div>

        <div className="eh-footer-info">
          <div className="eh-footer-links">
            <a href={ROOT_PATH} onClick={(e) => onNavigate(ROOT_PATH, e)}>홈</a>
            <a href={`${ROOT_PATH}/about`} onClick={(e) => onNavigate(`${ROOT_PATH}/about`, e)}>브랜드 소개</a>
            <a href={`${ROOT_PATH}/community/faq`} onClick={(e) => onNavigate(`${ROOT_PATH}/community/faq`, e)}>이용안내</a>
            <a href={`${ROOT_PATH}/community/notice`} onClick={(e) => onNavigate(`${ROOT_PATH}/community/notice`, e)}>개인정보처리방침</a>
            <a href={import.meta.env.BASE_URL} onClick={(e) => onNavigate('/', e)}>프로젝트 목록</a>
          </div>
          <p>
            <strong>고객센터</strong> 010-3385-5834 · 평일 11:00 - 17:00 · 이메일 sssohyun0311@gmail.com
          </p>
          <p className="eh-footer-biz">
            주식회사 에세잇 · 대표 김소현 · 인천광역시 연수구 송도동 · © Eh Seight. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
