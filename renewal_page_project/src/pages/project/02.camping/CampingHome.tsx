import CampScene from './CampScene'
import { GearShowcase } from './FieldJournal'
import { useEffect, useMemo, useState } from 'react'
import {
  CAMPING_CATEGORIES,
  CAMPING_ROOT_PATH,
  initialLayout,
  type Layout,
  STORE_PRODUCTS,
  type CampingCategoryId,
  type StoreProductItem,
  type TarpColorId,
} from './campingData'
import OutfitxProductView, { type BundleCartPayload } from './OutfitxProductView'
import './CampingRenewal.css'
import './NightStore.css'

const storePath = CAMPING_ROOT_PATH + '/category/all'

const formatWon = (n: number) => `${n.toLocaleString('ko-KR')}원`

export default function CampingHome() {
  const [layout, setLayout] = useState<Layout>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('field-note-layout') ?? '{}')
      return Object.fromEntries(Object.entries(initialLayout).map(([id, start]) => {
        const entry = saved[id]
        const valid = typeof entry?.placed === 'boolean' && Number.isFinite(entry.x) && Number.isFinite(entry.y)
          && typeof entry.scale === 'number' && typeof entry.flipped === 'boolean'
          && entry.y >= 66 && entry.y <= 81 && entry.x >= 0 && entry.x <= 100 && entry.scale >= .6 && entry.scale <= 1.4
        return [id, valid ? entry : start]
      }))
    } catch { return initialLayout }
  })
  const [pathname, setPathname] = useState(() => window.location.pathname)
  const [colors, setColors] = useState<Record<string, TarpColorId>>({})
  const [pendingPresetForPdp, setPendingPresetForPdp] = useState<string | null>(null)

  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [cartOpen, setCartOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [orderNotice, setOrderNotice] = useState<string | null>(null)
  const [toastMsg, setToastMsg] = useState<string | null>(null)

  const [cart, setCart] = useState<BundleCartPayload[]>([])

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const parts = pathname.slice(CAMPING_ROOT_PATH.length).split('/').filter(Boolean)
  const isCategoryPage = parts[0] === 'category'
  const activeCategorySlug = (isCategoryPage ? parts[1] : undefined) as CampingCategoryId | undefined
  const product = parts[0] === 'product' ? STORE_PRODUCTS.find(item => item.slug === parts[1]) : undefined
  const home = !product && !isCategoryPage

  useEffect(() => {
    const sections = document.querySelectorAll('.cp-shell main section:not(.wc):not(#sec-studio)')
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('fn-visible')
          observer.unobserve(entry.target)
        }
      }
    })
    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [pathname])

  useEffect(() => {
    const modal = document.querySelector<HTMLElement>('.cp-shell .cp-overlay')
    const opener = document.activeElement
    if (modal) {
      modal.querySelector<HTMLElement>('input, .cp-cart-drawer button')?.focus()
    }
    const close = (event: KeyboardEvent) => {
      if (modal && event.key === 'Tab') {
        const controls = modal.querySelectorAll<HTMLElement>('input, button:not(:disabled)')
        const first = controls[0]
        const last = controls[controls.length - 1]
        if (document.activeElement === (event.shiftKey ? first : last)) {
          event.preventDefault()
          const target = event.shiftKey ? last : first
          target.focus()
        }
      }
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
        setCartOpen(false)
        setSearchOpen(false)
      }
    }
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('keydown', close)
      if (modal && opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [cartOpen, searchOpen])

  const showToast = (msg: string) => {
    setToastMsg(msg)
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev))
    }, 2400)
  }

  const navigate = (to: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault()
    setMobileMenuOpen(false)
    setSearchOpen(false)
    if (to === '/') {
      window.location.href = import.meta.env.BASE_URL
      return
    }
    if (to === pathname && !window.location.hash) {
      window.scrollTo({ top: 0 })
      return
    }
    if (to !== pathname || window.location.hash) {
      window.history.pushState({}, '', to)
      setPathname(to)
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }

  const openProductDetail = (slug: string, presetId: string | null = null, colorId?: TarpColorId) => {
    setPendingPresetForPdp(presetId)
    if (colorId) setColors(prev => ({ ...prev, [slug]: colorId }))
    navigate(`${CAMPING_ROOT_PATH}/product/${slug}`)
  }

  const addItemsToCart = (items: BundleCartPayload[], openDrawer = false) => {
    if (items.length === 0) return
    setCart((prev) => {
      const next = [...prev]
      items.forEach((incoming) => {
        const idx = next.findIndex((c) => c.id === incoming.id)
        if (idx > -1) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + incoming.quantity }
        } else {
          next.push({ ...incoming })
        }
      })
      return next
    })
    setOrderNotice(null)
    if (openDrawer) {
      setCartOpen(true)
    } else {
      showToast('장바구니에 담았습니다.')
    }
  }

  const addBaseProductToCart = (product: StoreProductItem, colorId: TarpColorId = 'khaki') => {
    const swatch = product.colorSwatches.find((s) => s.id === colorId) ?? product.colorSwatches[0]
    addItemsToCart(
      [
        {
          id: (product.slug === 'outfitx-zipper-tarp' ? 'zipper-tarp' : product.id) + '-' + swatch.id,
          title: `[${product.brandName}] ${product.shortName}`,
          optionDetail: `본품 · 컬러: ${swatch.name}`,
          unitPrice: product.price,
          originalUnitPrice: product.originalPrice,
          quantity: 1,
          image: swatch.image,
        },
      ],
      false,
    )
  }

  const updateCartQty = (id: string, delta: number) => {
    setOrderNotice(null)
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    )
  }

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.quantity, 0), [cart])
  const cartTotal = useMemo(() => cart.reduce((s, i) => s + i.unitPrice * i.quantity, 0), [cart])

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return []
    return STORE_PRODUCTS.filter((p) =>
      [p.name, p.shortName, p.brandName, p.categoryLabel, p.editorNote].join(' ').toLowerCase().includes(q),
    )
  }, [searchQuery])

  return (
    <div className="cp-shell">
      {/* 단일 미니멀 헤더 — 카테고리 중복 없이 클릭 시 전용 페이지로 이동 */}
      <header className={home ? 'cp-header fn-header' : 'cp-header'}>
        <div className="cp-wrap cp-header-inner">
          <div className="cp-header-left">
            <button
              type="button"
              className="cp-mobile-menu-btn"
              aria-expanded={mobileMenuOpen} aria-label={mobileMenuOpen ? "메뉴 닫기" : "메뉴 열기"}
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
            <a
              href={CAMPING_ROOT_PATH}
              className="cp-wordmark"
              onClick={(e) => navigate(CAMPING_ROOT_PATH, e)}
            >
              <svg aria-hidden="true" width="43" height="32" viewBox="0 0 46 32" fill="none"><path d="M2 28 17 4l7 11 6-9 14 22H33L17 4M15 28l6-9 6 9Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/><circle cx="39" cy="5" r="3.5" fill="#ff862f"/></svg>FIELD NOTE
            </a>
          </div>

          {!home && <nav className="cp-nav" aria-label="캠핑 메뉴">
            <a href={CAMPING_ROOT_PATH} onClick={e => navigate(CAMPING_ROOT_PATH, e)}>캠핑장 꾸미기</a>
            <a className={isCategoryPage ? 'is-active' : ''} href={storePath} onClick={e => navigate(storePath, e)}>전체 상품</a>
          </nav>}

          <div className="cp-header-utils">
            {home && <a className="wc-shop" href={storePath} onClick={e => navigate(storePath, e)}>스토어 보기 <span aria-hidden="true">→</span></a>}
            <button aria-label="검색" onClick={() => setSearchOpen(true)}>
              <svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 6 6"/></svg>
            </button>
            <button aria-label={'장바구니 ' + cartCount + '개'} onClick={() => setCartOpen(true)}>
              <svg viewBox="0 0 24 24"><path d="M4 7h16l1 15H3ZM8 10V6a4 4 0 1 1 8 0v4"/></svg>
              <span>{cartCount}</span>
            </button>
          </div>
        </div>

        {/* 모바일 카테고리 드롭다운 */}
        {mobileMenuOpen && (
          <nav className="cp-mobile-nav" aria-label="모바일 카테고리 메뉴">
            <a href={CAMPING_ROOT_PATH} onClick={e => navigate(CAMPING_ROOT_PATH, e)}>캠핑장 꾸미기</a>
            {CAMPING_CATEGORIES.map((cat) => {
              const href = `${CAMPING_ROOT_PATH}/category/${cat.id}`
              return (
                <a key={cat.id} href={href} onClick={(e) => navigate(href, e)}>
                  {cat.name}
                </a>
              )
            })}
            <button type="button" onClick={() => navigate('/')}>
              ← RE:PAGE 프로젝트 목록으로
            </button>
          </nav>
        )}
      </header>

      {/* 라우트 분기: 메인 에디토리얼 vs 독립 카테고리 페이지 vs 상품 상세 지면 */}
      {product?.slug === 'outfitx-zipper-tarp' ? (
        <OutfitxProductView
          initialColor={colors[product.slug] ?? 'khaki'}
          initialPresetId={pendingPresetForPdp}
          onBackToMain={() => navigate(CAMPING_ROOT_PATH)}
          onGoCategory={(catId) => navigate(`${CAMPING_ROOT_PATH}/category/${catId}`)}
          onAddItemsToCart={addItemsToCart}
        />
      ) : product ? (
        <main className="cp-wrap cp-pdp-hero wc-basic">
          <img src={product.thumbnail} alt={product.name} />
          <div>
            <small>{product.brandName}</small>
            <h1>{product.name}</h1>
            <strong>{formatWon(product.price)}</strong>
            <p>{product.editorNote}</p>
            <a href={product.originalUrl} target="_blank" rel="noreferrer">판매처에서 보기 ↗</a>
          </div>
        </main>
      ) : isCategoryPage ? (
        <CategoryArchivePage
          categoryId={activeCategorySlug ?? 'all'}
          onNavigate={navigate}
          onOpenProduct={openProductDetail}
          colors={colors}
          onSelectColor={(slug,color) => setColors(prev => ({...prev, [slug]:color}))}
          onQuickAdd={item => addBaseProductToCart(item, colors[item.slug])}
        />
      ) : (
        <main>
          <CampScene layout={layout} change={setLayout} onOpen={slug => openProductDetail(slug, null)} />
        </main>
      )}

      {/* 정갈한 공통 푸터 */}
      {!home && <footer className="cp-footer">
        <div className="cp-wrap cp-footer-inner">
          <div className="cp-footer-brand">
            <strong>FIELD NOTE<span>.</span></strong>
            <p>
              자연 속에서 더 편안한 밤을 보낼 수 있도록 캠핑 장비와 계절별 구성을 소개합니다.
              <br />RE:PAGE 개인 리뉴얼 프로젝트
            </p>
          </div>
          <div className="cp-footer-nav">
            <a href={import.meta.env.BASE_URL}>RE:PAGE ↗</a>
            {CAMPING_CATEGORIES.map((cat) => (
              <a
                key={cat.id}
                href={`${CAMPING_ROOT_PATH}/category/${cat.id}`}
                onClick={(e) => navigate(`${CAMPING_ROOT_PATH}/category/${cat.id}`, e)}
              >
                {cat.name}
              </a>
            ))}
          </div>
        </div>
      </footer>}

      {/* 심플 검색 모달 */}
      {searchOpen && (
        <div className="cp-overlay" role="dialog" aria-modal="true" aria-label="장비 검색" onClick={() => setSearchOpen(false)}>
          <div className="cp-search-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cp-modal-head">
              <span>장비 아카이브 검색</span>
              <button type="button" onClick={() => setSearchOpen(false)} aria-label="닫기">
                ✕
              </button>
            </div>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="브랜드명 또는 장비 키워드를 입력해 주세요 (예: 미라벨가든, 지퍼타프, 타프쉘)"
            />
            <div className="cp-search-body">
              {searchQuery.trim() === '' ? (
                <p className="cp-search-empty">등록된 장비 {STORE_PRODUCTS.length}종</p>
              ) : searchResults.length === 0 ? (
                <p className="cp-search-empty">‘{searchQuery}’에 해당하는 선정 장비가 아직 없습니다.</p>
              ) : (
                <div className="cp-search-list">
                  {searchResults.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="cp-search-hit"
                      onClick={() => openProductDetail(item.slug)}
                    >
                      <img src={item.thumbnail} alt={item.shortName} />
                      <div>
                        <small>{item.brandName} · {item.categoryLabel}</small>
                        <strong>{item.name}</strong>
                        <span>{formatWon(item.price)}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 장바구니 드로어 */}
      {cartOpen && (
        <div className="cp-overlay" role="dialog" aria-modal="true" aria-label="장바구니" onClick={() => setCartOpen(false)}>
          <aside className="cp-cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cp-modal-head">
              <div>
                <strong>장바구니</strong>
                <small>총 {cartCount}점</small>
              </div>
              <button type="button" onClick={() => setCartOpen(false)} aria-label="닫기">
                ✕
              </button>
            </div>

            <div className="cp-drawer-body">
              {cart.length === 0 ? (
                <div className="cp-cart-empty">
                  <p>담긴 장비가 없습니다.</p>
                  <button
                    type="button"
                    className="cp-btn-solid"
                    onClick={() => {
                      setCartOpen(false)
                      navigate(storePath)
                    }}
                  >
                    스토어 보기
                  </button>
                </div>
              ) : (
                <ul className="cp-cart-list">
                  {cart.map((item) => (
                    <li key={item.id} className="cp-cart-row">
                      <img src={item.image} alt={item.title} />
                      <div className="cp-cart-row-info">
                        <strong>{item.title}</strong>
                        <small>{item.optionDetail}</small>
                        <div className="cp-cart-row-ctrl">
                          <div className="cp-qty-box">
                            <button type="button" onClick={() => updateCartQty(item.id, -1)}>−</button>
                            <span>{item.quantity}</span>
                            <button type="button" onClick={() => updateCartQty(item.id, 1)}>+</button>
                          </div>
                          <strong>{formatWon(item.unitPrice * item.quantity)}</strong>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              {orderNotice && <div role="status" className="cp-order-notice">{orderNotice}</div>}
            </div>

            {cart.length > 0 && (
              <div className="cp-drawer-foot">
                <div className="cp-foot-line">
                  <span>배송비</span>
                  <span>3,000원</span>
                </div>
                <div className="cp-foot-total">
                  <span>총 결제 예정 금액</span>
                  <strong>{formatWon(cartTotal + 3000)}</strong>
                </div>
                <button
                  type="button"
                  className="cp-btn-solid cp-btn-full"
                  onClick={() =>
                    setOrderNotice(
                      `선택하신 ${cartCount}개 구성(${formatWon(cartTotal + 3000)}) 확인이 완료되었습니다.`,
                    )
                  }
                >
                  주문 구성 확인하기
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {toastMsg && <div role="status" className="cp-toast">{toastMsg}</div>}
    </div>
  )
}

function CategoryArchivePage({
  categoryId,
  colors,
  onSelectColor,
  onNavigate,
  onOpenProduct,
  onQuickAdd,
}: {
  colors: Record<string, TarpColorId>
  onSelectColor: (slug: string, color: TarpColorId) => void
  categoryId: CampingCategoryId
  onNavigate: (to: string, e?: React.MouseEvent) => void
  onOpenProduct: (slug: string) => void
  onQuickAdd: (product: StoreProductItem) => void
}) {
  const [sort, setSort] = useState<'curated' | 'price-asc' | 'price-desc'>('curated')

  const shelter = STORE_PRODUCTS.find(item => item.categoryId === 'tarp-shelter')
  const currentCat = CAMPING_CATEGORIES.find((c) => c.id === categoryId) ?? CAMPING_CATEGORIES[0]

  const products = useMemo(() => {
    const base =
      currentCat.id === 'all'
        ? STORE_PRODUCTS
        : STORE_PRODUCTS.filter((p) => p.categoryId === currentCat.id)
    if (sort === 'price-asc') return [...base].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') return [...base].sort((a, b) => b.price - a.price)
    return base
  }, [currentCat.id, sort])

  return (
    <main className="cp-category-page night-store">
      <header className="night-banner">
        <div className="cp-wrap">
          <span className="night-label">FIELD NOTE / STORE</span>
          <h1>{currentCat.id === 'all' ? '캠핑 스토어' : currentCat.name}</h1>
          <a href={CAMPING_ROOT_PATH} onClick={e => onNavigate(CAMPING_ROOT_PATH, e)}>← 캠핑장으로 돌아가기</a>
        </div>
      </header>
      <div className="cp-wrap night-catalog">
        <nav className="night-filters" aria-label="상품 카테고리">
          {CAMPING_CATEGORIES.map(cat => {
            const href = CAMPING_ROOT_PATH + '/category/' + cat.id
            return <a key={cat.id} href={href} onClick={e => onNavigate(href, e)} aria-current={currentCat.id === cat.id ? 'page' : undefined}>{cat.name}</a>
          })}
        </nav>
        {products.length === 0 ? (
          <section className="night-empty">
            <div>
              <h2>아직 등록된 {currentCat.name} 상품이 없습니다.</h2>
              <p>현재 판매 중인 타프를 겨울 캠핑장에 직접 배치해 보세요.</p>
              <div className="night-actions">
                <a className="night-main" href={CAMPING_ROOT_PATH + '/category/tarp-shelter'} onClick={e => onNavigate(CAMPING_ROOT_PATH + '/category/tarp-shelter',e)}>타프 · 쉘터 보기 →</a>
                <a href={CAMPING_ROOT_PATH} onClick={e => onNavigate(CAMPING_ROOT_PATH,e)}>캠핑장 꾸미기</a>
              </div>
            </div>
            {shelter && <img src={shelter.scene.image} alt="타프 설치 연출" />}
          </section>
        ) : <>
          <div className="night-head">
            <span>상품 {products.length}개</span>
            {products.length > 1 && (
              <select aria-label="정렬 기준" value={sort} onChange={e => setSort(e.target.value as typeof sort)}>
                <option value="curated">추천순</option>
                <option value="price-asc">낮은 가격순</option>
                <option value="price-desc">높은 가격순</option>
              </select>
            )}
          </div>
          {products.map(item => <GearShowcase key={item.id} item={item} color={colors[item.slug] ?? item.colorSwatches[0]?.id} onColor={color => onSelectColor(item.slug,color)}
            onOpen={() => onOpenProduct(item.slug)} onQuickAdd={() => onQuickAdd(item)} />)}
        </>}
      </div>
    </main>
  )
}
