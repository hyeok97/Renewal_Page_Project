import { TarpPreview, PartIcon } from './TarpPreview'
import { useRef, useMemo, useState } from 'react'
import {
  COMPETITOR_COMPARISON,
  CONFIG_MODULES,
  CORE_ADVANTAGES,
  FIVE_LAYER_COATING,
  POLE_COLORS,
  PRODUCT_FAQS,
  STORE_PRODUCTS,
  REAL_REVIEWS,
  SEASONAL_PRESETS,
  TARP_COLORS,
  type CampingCategoryId,
  type ConfigModuleOption,
  type PoleColorId,
  type PreviewModeId,
  type TarpColorId,
} from './campingData'

export interface BundleCartPayload {
  id: string
  title: string
  optionDetail: string
  unitPrice: number
  originalUnitPrice: number
  quantity: number
  image: string
}

interface OutfitxProductViewProps {
  initialColor?: TarpColorId
  initialPresetId?: string | null
  onBackToMain: () => void
  onGoCategory: (catId: CampingCategoryId) => void
  onAddItemsToCart: (items: BundleCartPayload[], openDrawer?: boolean) => void
}

const formatWon = (n: number) => `${n.toLocaleString('ko-KR')}원`

const product = STORE_PRODUCTS.find(item => item.slug === 'outfitx-zipper-tarp')!
const base = CONFIG_MODULES.find(item => item.id === 'zipper-tarp')!
const SECTION_TABS = [
  { id: 'sec-studio', num: '01', label: '상품 요약' },
  { id: 'sec-advantages', num: '02', label: '제품 특징' },
  { id: 'sec-compare', num: '03', label: '사양 비교' },
  { id: 'sec-builder', num: '04', label: '구성·견적' },
  { id: 'sec-pitching', num: '05', label: '설치 가이드' },
  { id: 'sec-reviews', num: '06', label: '실구매 리뷰 · FAQ' },
]

function buildInitialQuantities(presetId?: string | null): Record<string, number> {
  if (!presetId) return { [base.id]: 1 }
  const found = SEASONAL_PRESETS.find((p) => p.id === presetId) ?? SEASONAL_PRESETS[0]
  const map: Record<string, number> = {}
  CONFIG_MODULES.forEach((m) => {
    map[m.id] = 0
  })
  found.items.forEach(({ moduleId, qty }) => {
    map[moduleId] = qty
  })
  return map
}

function getWalls(quantities: Record<string, number>) {
  const hasMesh4 = (quantities['mesh-screen-4p'] ?? 0) > 0
  const hasScreen4 = (quantities['tarp-screen-4p'] ?? 0) > 0
  const tpuFrontQty = quantities['tpu-front-magnetic'] ?? 0
  const tpuSideQty = quantities['tpu-side'] ?? 0
  const screenFrontQty = quantities['tarp-screen-front'] ?? 0
  const screenSideQty = quantities['tarp-screen-side'] ?? 0

  const baseWall = hasScreen4 ? '타프스크린' : hasMesh4 ? '마그네틱 메쉬' : '오픈(개방)'

  const front =
    tpuFrontQty >= 1
      ? '클리어 TPU (자석도어)'
      : screenFrontQty >= 1
        ? '타프스크린 프론트'
        : hasMesh4
          ? '마그네틱 메쉬 (자석도어)'
          : baseWall
  const back =
    tpuFrontQty >= 2
      ? '클리어 TPU (자석도어)'
      : screenFrontQty + tpuFrontQty >= 2
        ? '타프스크린 프론트'
        : baseWall
  const left =
    tpuSideQty >= 1 ? '클리어 TPU 사이드' : screenSideQty >= 1 ? '타프스크린 사이드' : baseWall
  const right =
    tpuSideQty >= 2 ? '클리어 TPU 사이드' : screenSideQty + tpuSideQty >= 2 ? '타프스크린 사이드' : baseWall

  return { front, back, left, right }
}

export default function OutfitxProductView({
  initialColor = 'khaki',
  initialPresetId = null,
  onBackToMain,
  onGoCategory,
  onAddItemsToCart,
}: OutfitxProductViewProps) {
  const defaultPreset = SEASONAL_PRESETS.find((p) => p.id === initialPresetId) ?? SEASONAL_PRESETS[0]

  const photoDialog = useRef<HTMLDialogElement>(null)
  const [selectedColor, setSelectedColor] = useState<TarpColorId>(
    initialPresetId ? defaultPreset.recommendedColor : initialColor,
  )
  const [selectedPoleColor, setSelectedPoleColor] = useState<PoleColorId>(defaultPreset.recommendedPoleColor)
  const [previewMode, setPreviewMode] = useState<PreviewModeId>(
    initialPresetId === 'autumn-shelter' ? 'screen' : defaultPreset.items.some(item => item.moduleId.startsWith('tpu-')) ? 'detail' : 'mesh',
  )
  const [activePresetId, setActivePresetId] = useState<string | null>(initialPresetId)
  const [quantities, setQuantities] = useState<Record<string, number>>(() => buildInitialQuantities(initialPresetId))
  const [alreadyHasTarp, setAlreadyHasTarp] = useState(false)


  const [pitchingTab, setPitchingTab] = useState<'height' | 'eyelet' | 'steps'>('height')
  const [faqFilter, setFaqFilter] = useState<'전체' | '구성·조합' | '설치·폴대높이' | '우천·관리'>('전체')
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0)

  const activeColorSpec = useMemo(
    () => TARP_COLORS.find((c) => c.id === selectedColor) ?? TARP_COLORS[0],
    [selectedColor],
  )

  const activePoleSpec = useMemo(
    () => POLE_COLORS.find((p) => p.id === selectedPoleColor) ?? POLE_COLORS[0],
    [selectedPoleColor],
  )

  const handleSelectColor = (colorId: TarpColorId) => {
    setActivePresetId(null)
    setSelectedColor(colorId)
    const spec = TARP_COLORS.find((c) => c.id === colorId)
    if (spec) {
      setSelectedPoleColor(spec.recommendedPoleColor)
    }
  }

  const applyPreset = (presetId: string) => {
    const preset = SEASONAL_PRESETS.find((p) => p.id === presetId)
    if (!preset) return
    setReverse(false)
    setActivePresetId(preset.id)
    setSelectedColor(preset.recommendedColor)
    setSelectedPoleColor(preset.recommendedPoleColor)
    setQuantities(buildInitialQuantities(preset.id))
    setAlreadyHasTarp(false)
    if (preset.id === 'summer-breeze' || preset.id === 'skin-mesh-light') {
      setPreviewMode('mesh')
    } else if (preset.id === 'autumn-shelter') {
      setPreviewMode('screen')
    } else {
      setPreviewMode('detail')
    }

  }

  const updateModuleQty = (mod: ConfigModuleOption, nextQty: number) => {
    const clamped = Math.max(0, Math.min(mod.maxQty, nextQty))
    setActivePresetId(null)
    setQuantities((prev) => ({ ...prev, [mod.id]: clamped }))
  }

  // 4면 실시간 도킹 다이어그램 계산
  const wallStatus = getWalls(quantities)
  const [reverse, setReverse] = useState(false)

  const selectedLineItems = useMemo(() => {
    const lines: BundleCartPayload[] = []
    CONFIG_MODULES.forEach((m) => {
      const qty = quantities[m.id] ?? 0
      if (qty <= 0) return
      let optLabel = m.smartstoreGroupLabel
      if (m.hasColorChoice === 'tarp') {
        optLabel = `${m.smartstoreGroupLabel} · 컬러: ${activeColorSpec.name}`
      } else if (m.hasColorChoice === 'pole') {
        optLabel = `${m.smartstoreGroupLabel} · 컬러: ${activePoleSpec.name}`
      }
      lines.push({
        id: `${m.id}-${m.hasColorChoice === 'tarp' ? selectedColor : m.hasColorChoice === 'pole' ? selectedPoleColor : 'std'}`,
        title: `[미라벨가든] ${m.shortName}`,
        optionDetail: optLabel,
        unitPrice: m.price,
        originalUnitPrice: m.originalPrice,
        quantity: qty,
        image: activeColorSpec.images.mesh,
      })
    })
    return lines
  }, [quantities, selectedColor, selectedPoleColor, activeColorSpec, activePoleSpec])

  const pricingSummary = useMemo(() => {
    const totalSale = selectedLineItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
    const totalOriginal = selectedLineItems.reduce((sum, item) => sum + item.originalUnitPrice * item.quantity, 0)
    const saved = Math.max(0, totalOriginal - totalSale)
    const shipping = totalSale > 0 ? 3000 : 0
    return { totalSale, totalOriginal, saved, shipping }
  }, [selectedLineItems])

  const hasTarpSelected = (quantities['zipper-tarp'] ?? 0) > 0
  const hasAnySubModule = CONFIG_MODULES.some((m) => m.id !== 'zipper-tarp' && m.id !== 'accessory-pack' && (quantities[m.id] ?? 0) > 0)
  const hasAccessoryPack = (quantities['accessory-pack'] ?? 0) > 0
  const needsTarpWarning = !hasTarpSelected && hasAnySubModule && !alreadyHasTarp

  const filteredFaqs = useMemo(
    () => (faqFilter === '전체' ? PRODUCT_FAQS : PRODUCT_FAQS.filter((f) => f.category === faqFilter)),
    [faqFilter],
  )

  const currentHeroImage =
    previewMode === 'mesh'
      ? activeColorSpec.images.mesh
      : previewMode === 'screen'
        ? activeColorSpec.images.screen
        : activeColorSpec.images.detail

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ block: 'start' })
  }

  return (
    <main className="cp-product-page">
      {/* 상단 브레드크럼 — 카테고리 클릭 시 독립 카테고리 페이지로 이동 */}
      <div className="cp-wrap cp-breadcrumb-bar">
        <div className="cp-breadcrumb-path">
          <button type="button" className="cp-back-link" onClick={onBackToMain}>
            ← 캠핑장
          </button>
          <span>/</span>
          <button type="button" className="cp-back-link" onClick={() => onGoCategory('tarp-shelter')}>
            타프 · 쉘터
          </button>
          <span>/</span>
          <strong>미라벨가든 아웃핏X</strong>
        </div>
        <div className="cp-breadcrumb-tags">
          <span className="cp-pill-live">SELECTION 01 · 미라벨가든</span>
          <a
            href={product.originalUrl}
            target="_blank"
            rel="noreferrer"
            className="cp-origin-ext"
          >
            스마트스토어에서 보기 ↗
          </a>
        </div>
      </div>

      {/* 01. 히어로 컬러 & 모듈 인터랙티브 스튜디오 (기존 세로 색상 나열 완전 대체) */}
      <section className="cp-wrap cp-pdp-hero" id="sec-studio">
        <div className="cp-studio-visual">
          <div className="cp-studio-frame">
            <button type="button" className="fn-zoom" aria-label="상품 사진 확대" onClick={() => photoDialog.current?.showModal()}>
              <img key={currentHeroImage} src={currentHeroImage} alt={`${activeColorSpec.name} ${previewMode}`} />
              <span aria-hidden="true">＋</span>
            </button>
            <dialog ref={photoDialog} className="fn-photo" aria-label="상품 사진 크게 보기">
              <button type="button" onClick={() => photoDialog.current?.close()}>닫기 ✕</button>
              <img src={currentHeroImage} alt={product.shortName + ' ' + activeColorSpec.name} />
            </dialog>
            <div className="cp-studio-mode-bar" role="group" aria-label="결합 모드 미리보기">
              <button
                type="button"
                aria-pressed={previewMode === 'mesh'}
                className={previewMode === 'mesh' ? 'is-active' : ''}
                onClick={() => setPreviewMode('mesh')}
              >
                메쉬
              </button>
              <button
                type="button"
                aria-pressed={previewMode === 'screen'}
                className={previewMode === 'screen' ? 'is-active' : ''}
                onClick={() => setPreviewMode('screen')}
              >
                {selectedColor === 'beige' ? '내부 상세' : '타프스크린'}
              </button>
              <button
                type="button"
                aria-pressed={previewMode === 'detail'}
                className={previewMode === 'detail' ? 'is-active' : ''}
                onClick={() => setPreviewMode('detail')}
              >
                {selectedColor === 'beige' ? '분리 구조' : selectedColor === 'black' ? '암막' : 'TPU 창'}
              </button>
            </div>
          </div>

          <div className="cp-color-comparison-note">
            <strong>추가 구성 예시</strong>{' '}
            {previewMode === 'detail'
              ? activeColorSpec.images.detailCaption
              : previewMode === 'screen'
                ? selectedColor === 'beige' ? '베이지 타프의 내부 공간과 연결부' : activeColorSpec.name + ' 타프스크린 설치 예시'
                : `${activeColorSpec.name} 지퍼타프 + 블랙 마그네틱 메쉬스크린 4면 도킹 실사`}
          </div>
        </div>

        <div className="cp-studio-panel">
          <div className="cp-pdp-rating-row">
            <span className="cp-stars">★★★★★ <strong>{product.rating}</strong></span>
            <span className="cp-divider">|</span>
            <span>실구매 리뷰 <strong>{product.reviewCount.toLocaleString('ko-KR')}건</strong> (4점 이상 99%)</span>
            <span className="cp-divider">|</span>
            <span className="cp-dispatch-tag">16시 당일발송</span>
          </div>

          <h1 className="cp-pdp-title">
            {product.brandName} {product.shortName}
            <span>블랙코팅 렉타 타프 · 550 × 440cm · 4면 분리형 지퍼</span>
          </h1>

          <p className="wc-intro">그늘만 필요할 땐 타프 한 장으로, 벌레가 많은 날엔 메쉬를, 찬 바람이 불면 스크린을 지퍼로 연결하세요.</p>
          <div className="cp-pdp-price-box">
            <div>
              <span className="cp-discount-rate">45%</span>
              <strong className="cp-base-price">{product.price.toLocaleString('ko-KR')}<span>원</span></strong>
              <del className="cp-orig-price">{product.originalPrice.toLocaleString('ko-KR')}원</del>
            </div>
            <span className="cp-price-caption">지퍼타프 본품 기준 · 최대 19,540원 포인트 적립 혜택</span>
          </div>

          <dl className="wc-spec">
            <dt>본품</dt><dd>지퍼타프 · {base.bagIncluded}</dd>
            <dt>별도 구매</dt><dd>폴대·팩, 메쉬, 타프스크린, TPU 창</dd>
            <dt>원단</dt><dd>75D 그래핀 립스탑 · {activeColorSpec.name} {activeColorSpec.weight}</dd>
          </dl>
          {/* 원클릭 컬러 전환 스튜디오 컨트롤 (세로 스크롤 폭증 해결) */}
          <div className="cp-color-selector-card">
            <div className="cp-color-selector-head">
              <span>색상 선택</span>
              <strong>{activeColorSpec.engName}</strong>
            </div>
            <div className="cp-color-swatches">
              {TARP_COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`cp-swatch-btn ${selectedColor === c.id ? 'is-selected' : ''}`}
                  aria-pressed={selectedColor === c.id}
                  onClick={() => handleSelectColor(c.id)}
                >
                  <span className="cp-swatch-dot" style={{ backgroundColor: c.hex }} />
                  <span className="cp-swatch-text">
                    <strong>{c.name}</strong>
                    <small>{c.weight}</small>
                  </span>
                </button>
              ))}
            </div>
            <details className="cp-color-spec-callout">
              <summary>{activeColorSpec.name} 코팅과 추천 환경</summary>
              <p>{activeColorSpec.summary}</p>
              <ul>
                <li><strong>코팅 구조:</strong> {activeColorSpec.coatingNote}</li>
                <li><strong>추천 매칭:</strong> {activeColorSpec.recommendFor}</li>
              </ul>
            </details>
          </div>

          <div className="cp-hero-cta-pair">
            <button
              type="button"
              className="cp-btn-primary cp-btn-lg"
              onClick={() => scrollToSection('sec-builder')}
            >
              추가 구성 선택 ↓
            </button>
            <button
              type="button"
              className="cp-btn-outline cp-btn-lg"
              onClick={() => scrollToSection('sec-compare')}
            >
              사양 비교
            </button>
          </div>

          <div className="wc-selection">
            <strong>현재 선택 · {formatWon(pricingSummary.totalSale)}</strong>
            <p>{selectedLineItems.map(line => line.title.replace('[미라벨가든] ', '') + (line.quantity > 1 ? ' × ' + line.quantity : '')).join(' + ') || '구성품을 선택해 주세요.'}</p>
            <button className="cp-btn-primary" disabled={!selectedLineItems.length || needsTarpWarning} onClick={() => onAddItemsToCart(selectedLineItems, true)}>선택 구성 장바구니에 담기</button>
          </div>

        </div>
      </section>

      {/* 스티키 섹션 점프 바 (끝없는 세로 탐색 피로 제거) */}
      <nav className="cp-sticky-subnav" aria-label="상세 정보 빠른 이동">
        <div className="cp-wrap cp-sticky-subnav-inner">
          {SECTION_TABS.map((t) => (
            <button key={t.id} type="button" onClick={() => scrollToSection(t.id)}>
              <span>{t.num}</span> {t.label}
            </button>
          ))}
        </div>
      </nav>

      {/* 02. 왜 좋은 제품인지 한눈에 각인시키는 6대 핵심 기술 & 5중 레이어 */}
      <section className="cp-wrap wc-guide">
        <h2>본품과 추가 장비 한눈에 보기</h2>
          <div className="cp-key-metrics-grid">
            <div>
              <strong>550 × 440cm</strong>
              <span>타프 크기</span>
            </div>
            <div>
              <strong>10,000mm+</strong>
              <span>75D 그래핀 실리콘 방수</span>
            </div>
            <div>
              <strong>3.5초 자동닫힘</strong>
              <span>양손 자유 자석 출입문</span>
            </div>
            <div>
              <strong>-30°C · 256종 Pass</strong>
              <span>SGS 무독성 클리어 TPU</span>
            </div>
          </div>
        <p>메쉬의 자석 출입문과 TPU 창은 별도 구성입니다. 처음 설치한다면 폴대와 팩 보유 여부도 확인하세요.</p>
        <div className="night-field">
          {[
            ['rev-6.jpg', '타프 아래로 바람이 통하는 개방형 설치'],
            ['rev-1.jpg', '측면까지 스크린을 연결한 캠핑 공간'],
            ['rev-4.jpg', '전면을 열고 테이블과 의자를 배치한 모습'],
          ].map(([file, caption]) => <figure key={file}>
            <img src={import.meta.env.BASE_URL + 'camping/products/' + file} alt={caption} loading="lazy" />
            <figcaption>{caption}</figcaption>
          </figure>)}
        </div>
      </section>
      <section className="cp-section cp-section-dark" id="sec-advantages">
        <div className="cp-wrap">
          <div className="cp-sec-header">
            <span className="cp-kicker">OUTFIT X / DETAILS</span>
            <h2>원단부터 설치 공간까지</h2>
          </div>
          <FeatureGallery />

          {/* 5중 레이어 + 75D vs 300D 핵심 압축 비교 */}
          <details className="setup-more"><summary>원단과 코팅 구조 자세히 보기</summary>
          <div className="cp-layer-showcase">
            <div className="cp-layer-visual-card">
              <img src={`${import.meta.env.BASE_URL}camping/products/feat-5layer-coating.jpg`} alt="5중 프리미엄 코팅 구조" loading="lazy" />
            </div>
            <div className="cp-layer-stack-list">
              <h3>원단과 코팅의 다섯 층</h3>
              <div className="cp-layer-items">
                {FIVE_LAYER_COATING.map((item) => (
                  <div key={item.code} className="cp-layer-row">
                    <span className="cp-layer-badge">{item.layer}</span>
                    <div>
                      <strong>{item.name} <em>({item.code})</em></strong>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="cp-75d-vs-300d-mini">
                <div>
                  <span>일반 보급형 300D 수성코팅 타프</span>
                  <p>스킨만 7~8kg 이상 무거움 · 빛 차단 위해 3~4회 습식 도포 → 접을 때 코팅 박리 취약 · 제조원가 낮음</p>
                </div>
                <div className="is-win">
                  <span>미라벨 아웃핏X 75D 실리콘 + 건식 유성코팅</span>
                  <p>4.6kg 초경량 휴대성 · 1회 건식 유성코팅으로 99.99% 암막 & 내구력 300% 향상 · 고원가 프리미엄 공정</p>
                </div>
              </div>
            </div>
          </div>
          </details>
        </div>
      </section>

      {/* 03. 타사 제품 정밀 비교 & 중복 투자 절감 분석 */}
      <section className="cp-section" id="sec-compare">
        <div className="cp-wrap">
          <div className="cp-sec-header">
            <span className="cp-kicker">MARKET BENCHMARK · WHY MIRABELL OUTFITX</span>
            <h2>타프쉘과 모기장 타프의 사양·가격 비교</h2>
            <p>실제 구매자 리뷰에서 가장 많이 언급된 비교군 4종과 핵심 구매 기준 7가지를 나란히 놓았습니다.</p>
          </div>

          <div className="cp-compare-table-wrap">
            <table className="cp-compare-table">
              <thead>
                <tr>
                  <th>비교 항목</th>
                  <th className="is-mirabell-col">
                    <span className="cp-col-crown">BEST VALUE</span>
                    미라벨가든 아웃핏X
                  </th>
                  <th>타사 프리미엄<br />커넥터블 지퍼타프 (F사 급)</th>
                  <th>타사 전통 걸이식<br />타프스크린 (H·I사 급)</th>
                  <th>타사 보급형<br />헥사 지퍼타프 (V사 급)</th>
                  <th>일반 저가형<br />300D 수성코팅 타프</th>
                </tr>
              </thead>
              <tbody>
                {COMPETITOR_COMPARISON.map((row) => (
                  <tr key={row.criterion}>
                    <th>{row.criterion}</th>
                    <td className="is-mirabell-col">
                      <strong>✓ {row.mirabell}</strong>
                    </td>
                    <td>{row.premiumZipper}</td>
                    <td>{row.classicScreen}</td>
                    <td>{row.hexaZipper}</td>
                    <td>{row.budget300d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="cp-roi-banner">
            <div>
              <span className="cp-roi-tag">계절별 장비 선택</span>
              <h3>이미 갖고 있는 장비를 확인하세요.</h3>
              <p>폴대와 팩이 있다면 본품과 필요한 면만 선택해 구성 금액을 비교할 수 있습니다.</p>
            </div>
            <button type="button" className="cp-btn-primary" onClick={() => scrollToSection('sec-builder')}>
              구성 선택하기 →
            </button>
          </div>
        </div>
      </section>

      {/* 04. 귀찮은 옵션 계산 제로! 3초 시즌 프리셋 + 4면 실시간 모듈 컨피규레이터 */}
      <section className="cp-section cp-section-stone" id="sec-builder">
        <div className="cp-wrap">
          <div className="cp-sec-header">
            <span className="cp-kicker">OUTFIT X / SETUP</span>
            <h2>어떤 캠핑을 떠나시나요?</h2>
            <p>원하는 장면을 고르면 타프의 네 면과 가격이 함께 바뀝니다.</p>
          </div>

          <div className="cp-preset-grid">
            {SEASONAL_PRESETS.map((preset) => {
              const presetTotal = preset.items.reduce((sum, it) => {
                const mod = CONFIG_MODULES.find((m) => m.id === it.moduleId)
                return sum + (mod ? mod.price * it.qty : 0)
              }, 0)
              const presetOrig = preset.items.reduce((sum, it) => {
                const mod = CONFIG_MODULES.find((m) => m.id === it.moduleId)
                return sum + (mod ? mod.originalPrice * it.qty : 0)
              }, 0)
              const isSelected = activePresetId === preset.id
              return (
                <button
                  key={preset.id}
                  type="button"
                  className={`cp-preset-card ${isSelected ? 'is-selected' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => applyPreset(preset.id)}
                >
                  <span className="cp-preset-season">{preset.seasonBadge}</span>
                  <TarpPreview color={preset.recommendedColor} walls={getWalls(buildInitialQuantities(preset.id))} poles={preset.hammerOnlyReady} />
                  <strong className="setup-name">{preset.headline}</strong>
                  <span className="cp-preset-sub">{preset.subtitle}</span>
                  <div className="cp-preset-price-row">
                    <div>
                      <del>{formatWon(presetOrig)}</del>
                      <strong>{formatWon(presetTotal)}</strong>
                    </div>
                    <span className="cp-preset-apply-label">{isSelected ? '✓ 적용 중' : '선택 →'}</span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* STEP B: 커스텀 모듈 체크 & 실시간 4면 도킹 시뮬레이터 */}
          <div className="cp-builder-workspace">
            <div className="cp-builder-modules">
              <div className="cp-builder-box">
                <div className="cp-builder-box-head">
                  <span>01</span>
                  <strong>타프 색상</strong>
                </div>
                <div className="cp-builder-color-row">
                  {TARP_COLORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className={`cp-mini-color-btn ${selectedColor === c.id ? 'is-active' : ''}`}
                      onClick={() => handleSelectColor(c.id)}
                    >
                      <i style={{ backgroundColor: c.hex }} />
                      <span>{c.name}</span>
                      <small>{c.weight}</small>
                    </button>
                  ))}
                </div>
              </div>

              <div className="cp-builder-box">
                <div className="cp-builder-box-head">
                  <span>02</span>
                  <strong>필요한 면과 부속품 선택</strong>
                </div>

                <div className="cp-module-list">
                  {CONFIG_MODULES.map((mod) => {
                    const qty = quantities[mod.id] ?? 0
                    const active = qty > 0
                    return (
                      <div key={mod.id} className={`cp-module-item ${active ? 'is-checked' : ''}`}>
                        <PartIcon group={mod.groupKey} side={mod.wallCoverage} />
                        <div className="cp-module-main">
                          <h4>{mod.shortName}</h4>
                          <details>
                            <summary>사양 · 구성품</summary>
                            <strong>{mod.name}</strong>
                            <p>{mod.description}</p>
                            <div className="cp-module-meta">
                              <span>무게 {mod.weight}</span>
                              <span>수납 {mod.bagIncluded}</span>
                            </div>
                          </details>
                          {mod.hasColorChoice === 'pole' && active && (
                            <div className="cp-pole-color-picker">
                              <span>폴대 색상 선택:</span>
                              {POLE_COLORS.map((pc) => (
                                <button
                                  key={pc.id}
                                  type="button"
                                  className={selectedPoleColor === pc.id ? 'is-active' : ''}
                                  onClick={() => setSelectedPoleColor(pc.id)}
                                >
                                  <i style={{ backgroundColor: pc.hex }} />
                                  {pc.name}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="cp-module-right">
                          <div className="cp-module-price">
                            <del>{formatWon(mod.originalPrice)}</del>
                            <strong>{formatWon(mod.price)}</strong>
                          </div>

                          {mod.maxQty === 1 ? (
                            <button
                              type="button"
                              aria-pressed={active}
                              className={`cp-toggle-check-btn ${active ? 'is-on' : ''}`}
                              onClick={() => updateModuleQty(mod, active ? 0 : 1)}
                            >
                              {active ? '✓ 선택됨' : '+ 구성 추가'}
                            </button>
                          ) : (
                            <div className="cp-qty-stepper" aria-label={`${mod.shortName} 수량 조절`}>
                              <button type="button" onClick={() => updateModuleQty(mod, qty - 1)}>
                                −
                              </button>
                              <span>{qty}면</span>
                              <button type="button" onClick={() => updateModuleQty(mod, qty + 1)}>
                                +
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* 우측 스티키 실시간 도면 & 최종 견적 영수증 */}
            <aside className="cp-builder-summary" aria-label="실시간 도킹 설계도 및 견적서">
              <div className="cp-blueprint-card">
                <div className="cp-blueprint-head">
                  <strong>내 타프 미리보기</strong>
                  <button type="button" className="setup-turn" onClick={() => setReverse(!reverse)}>↻ {reverse ? '정면 보기' : '뒤에서 보기'}</button>
                </div>

                <div className="setup-view">
                  <TarpPreview color={selectedColor} walls={wallStatus} poles={hasAccessoryPack} roof={hasTarpSelected || alreadyHasTarp} reverse={reverse} />
                  <small>{reverse ? '후면 · 우측' : '정면 · 좌측'} 구성 예시 · {hasAccessoryPack ? '폴대 포함' : '폴대 별도'}</small>
                </div>
                {((quantities['tpu-front-magnetic'] ?? 0) + (quantities['tarp-screen-front'] ?? 0) > 2 ||
                  (quantities['tpu-side'] ?? 0) + (quantities['tarp-screen-side'] ?? 0) > 2 ||
                  (quantities['mesh-screen-4p'] && quantities['tarp-screen-4p']) === 1) &&
                  <p className="setup-extra">한 번에 설치할 수 있는 네 면만 표시합니다. 교체용으로 추가한 면도 합계에 포함됩니다.</p>}
                <details className="setup-map">
                  <summary>네 면의 크기와 구성 확인</summary>
                <div className="cp-blueprint-diagram">
                  <div className={`cp-bp-wall cp-bp-top ${wallStatus.back !== '오픈(개방)' ? 'is-docked' : ''}`}>
                    <small>후면 (512cm · 메인폴)</small>
                    <strong>{wallStatus.back}</strong>
                  </div>
                  <div className="cp-bp-middle">
                    <div className={`cp-bp-wall cp-bp-side ${wallStatus.left !== '오픈(개방)' ? 'is-docked' : ''}`}>
                      <small>좌측면 (438cm)</small>
                      <strong>{wallStatus.left}</strong>
                    </div>
                    <div
                      className="cp-bp-roof"
                      style={{
                        borderColor: activeColorSpec.hex,
                      }}
                    >
                      <span className="cp-bp-color-dot" style={{ backgroundColor: activeColorSpec.hex }} />
                      <strong>{hasTarpSelected || alreadyHasTarp ? `${activeColorSpec.name} 지퍼타프` : '타프 미선택'}</strong>
                      <small>{hasAccessoryPack ? `폴대 6P (${activePoleSpec.name}) 포함` : '폴대·팩 별도'}</small>
                    </div>
                    <div className={`cp-bp-wall cp-bp-side ${wallStatus.right !== '오픈(개방)' ? 'is-docked' : ''}`}>
                      <small>우측면 (438cm)</small>
                      <strong>{wallStatus.right}</strong>
                    </div>
                  </div>
                  <div className={`cp-bp-wall cp-bp-bottom ${wallStatus.front !== '오픈(개방)' ? 'is-docked' : ''}`}>
                    <small>정면 출입구 (512cm · 메인폴)</small>
                    <strong>{wallStatus.front}</strong>
                  </div>
                </div>

                </details>
                {!hasTarpSelected && hasAnySubModule && (
                  <label className="cp-smart-guard is-warn">
                    <input
                      type="checkbox"
                      checked={alreadyHasTarp}
                      onChange={(e) => setAlreadyHasTarp(e.target.checked)}
                    />
                    <span>
                      <strong>[필수 확인]</strong> 선택한 스크린/TPU는 <em>타프 별도</em> 상품입니다. 이미 아웃핏X 지퍼타프를 보유 중이라면 체크해 주세요.
                    </span>
                  </label>
                )}

                  { hasTarpSelected && !hasAccessoryPack && (
                  <div className="cp-smart-guard is-tip">
                    <p>
                      보유 중인 폴대(메인 270~280 / 사이드 170~180cm)와 단조팩이 없다면{' '}
                      <button
                        type="button"
                        className="cp-inline-add-btn"
                        onClick={() => updateModuleQty(CONFIG_MODULES.find((m) => m.id === 'accessory-pack')!, 1)}
                      >
                        폴대·단조팩·웨빙 패키지 (+99,000원) 추가하기
                      </button>
                    </p>
                  </div>
                )}
              </div>

              <div className="cp-receipt-card">
                <h3>선택한 구매 구성 ({selectedLineItems.length}건)</h3>
                {selectedLineItems.length === 0 ? (
                  <p className="cp-receipt-empty">위에서 원하는 프리셋이나 모듈을 1개 이상 선택해 주세요.</p>
                ) : (
                  <ul className="cp-receipt-list">
                    {selectedLineItems.map((line) => (
                      <li key={line.id}>
                        <div>
                          <strong>
                            {line.title} {line.quantity > 1 ? `× ${line.quantity}` : ''}
                          </strong>
                          <small>{line.optionDetail}</small>
                        </div>
                        <span>{formatWon(line.unitPrice * line.quantity)}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="cp-receipt-totals">
                  <div className="cp-tot-row">
                    <span>정가 합계</span>
                    <del>{formatWon(pricingSummary.totalOriginal)}</del>
                  </div>
                  <div className="cp-tot-row is-discount">
                    <span>즉시 할인 절약 금액</span>
                    <strong>−{formatWon(pricingSummary.saved)}</strong>
                  </div>
                  <div className="cp-tot-row">
                    <span>묶음 택배 배송비 (CJ대한통운)</span>
                    <span>{formatWon(pricingSummary.shipping)}</span>
                  </div>
                  <div className="cp-tot-final">
                    <span>최종 예상 결제금액</span>
                    <strong>{formatWon(pricingSummary.totalSale + pricingSummary.shipping)}</strong>
                  </div>
                </div>

                <div className="cp-receipt-actions">
                  <button
                    type="button"
                    disabled={selectedLineItems.length === 0 || needsTarpWarning}
                    className="cp-btn-primary cp-btn-block"
                    onClick={() => onAddItemsToCart(selectedLineItems, true)}
                  >
                    {needsTarpWarning
                      ? '위 타프 보유 여부를 확인하거나 타프를 추가해 주세요'
                      : `주문 구성 확인 (${formatWon(pricingSummary.totalSale)})`}
                  </button>
                  <button
                    type="button"
                    disabled={selectedLineItems.length === 0 || needsTarpWarning}
                    className="cp-btn-outline cp-btn-block"
                    onClick={() => onAddItemsToCart(selectedLineItems, false)}
                  >
                    장바구니에 일괄 담기
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 05. Q&A 557건 최다 문의를 해결하는 실패 없는 칼각 피칭 공식 (탭 압축형) */}
      <section className="cp-section" id="sec-pitching">
        <div className="cp-wrap">
          <div className="cp-sec-header">
            <span className="cp-kicker">ZERO-FAIL PITCHING FORMULA</span>
            <h2>설치 전 확인할 세 가지</h2>
            <p>본문 곳곳에 흩어져 있던 12장의 설치 주의사항을 가장 중요한 3개 탭으로 명쾌하게 통합했습니다.</p>
          </div>

          <div className="cp-guide-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={pitchingTab === 'height'}
              className={pitchingTab === 'height' ? 'is-active' : ''}
              onClick={() => setPitchingTab('height')}
            >
              ① 폴대 1m 높이차 공식 (가장 중요!)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={pitchingTab === 'eyelet'}
              className={pitchingTab === 'eyelet' ? 'is-active' : ''}
              onClick={() => setPitchingTab('eyelet')}
            >
              ② 아일렛 홀(O) vs 사각고리(X) 체결법
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={pitchingTab === 'steps'}
              className={pitchingTab === 'steps' ? 'is-active' : ''}
              onClick={() => setPitchingTab('steps')}
            >
              ③ 팩 위치 도면 & 패키지 구성품
            </button>
          </div>

          {pitchingTab === 'height' && (
            <div className="cp-guide-panel">
              <img
                src={`${import.meta.env.BASE_URL}camping/products/guide-mesh-height.jpg`}
                alt="메인폴과 사이드폴 1m 높이차 도면"
                loading="lazy"
              />
              <div className="cp-guide-copy">
                <span className="cp-guide-badge">Q&A 최다 질문 1위 해결</span>
                <h3>메인폴과 사이드폴은 반드시 ‘1m(100cm) 높이차’를 유지하세요</h3>
                <ul>
                  <li><strong>표준 권장 세팅:</strong> 메인폴 <strong>280cm</strong> + 사이드폴 <strong>180cm</strong> (또는 메인 <strong>270cm</strong> + 사이드 <strong>170cm</strong>)</li>
                  <li><strong>마그네틱 도어 밀착 팁:</strong> 타프 장력이 강할 경우 양쪽 사이드폴 하단을 타프 안쪽으로 <strong>약 5° 기울여 설치</strong>하면 자석 출입문이 빈틈없이 착 붙습니다.</li>
                  <li><strong>지퍼 체결 방향:</strong> 타프 안쪽 기준 오른쪽에서 왼쪽으로 잠그며, 모서리 지퍼는 땅에 닿는 지점에서 멈춰 20cm 스커트 각을 살려 팩다운합니다.</li>
                  <li><strong>우천 시 주의:</strong> 비가 올 때는 빗물 커버가 들리지 않도록 사이드면을 사선이 아닌 <strong>수직으로 설치</strong>하고 측면 중앙 스트링으로 물길을 잡아주세요.</li>
                </ul>
              </div>
            </div>
          )}

          {pitchingTab === 'eyelet' && (
            <div className="cp-guide-panel">
              <img
                src={`${import.meta.env.BASE_URL}camping/products/guide-pole-eyelet.png`}
                alt="폴대 아일렛 홀 설치 안내"
                loading="lazy"
              />
              <div className="cp-guide-copy">
                <span className="cp-guide-badge">파손 방지 필수 체크</span>
                <h3>폴대는 반드시 둥근 ‘아일렛 홀’에 꽂고, 그 위에 웨빙을 걸어주세요</h3>
                <ul>
                  <li><strong>올바른 체결(O):</strong> 원단에 타공된 둥근 금속 <strong>아일렛 홀</strong>에 폴대 팁을 관통시킨 뒤 웨빙스트랩 고리를 겁니다.</li>
                  <li><strong>잘못된 체결(X):</strong> 지퍼타프 특성상 윗면에 봉제된 사각/삼각 금속고리에 폴대를 직접 꽂으면 강풍 시 원단 손상 위험이 있습니다.</li>
                  <li><strong>메인폴 방향 확인:</strong> 항상 봉제선 방향인 <strong>550cm 긴 변의 정중앙</strong> 자리에 메인폴 2개를 세워야 지퍼 규격(프론트 512cm / 사이드 438cm)이 정확히 맞습니다.</li>
                </ul>
              </div>
            </div>
          )}

          {pitchingTab === 'steps' && (
            <div className="cp-guide-panel is-two-img">
              <div>
                <h4>혼자서도 15분 만에 세우는 팩 위치 거리 공식</h4>
                <img
                  src={`${import.meta.env.BASE_URL}camping/products/guide-pitching-map.jpg`}
                  alt="렉타 타프 팩 위치 거리 도면"
                  loading="lazy"
                />
              </div>
              <div>
                <h4>옵션별 제공 가방 및 부속품 패키지 상세 구성</h4>
                <img
                  src={`${import.meta.env.BASE_URL}camping/products/guide-components.png`}
                  alt="옵션별 상품 구성 도면"
                  loading="lazy"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 06. 실구매 포토 리뷰 & Q&A 557건 압축 FAQ */}
      <section className="cp-section cp-section-stone" id="sec-reviews">
        <div className="cp-wrap">
          <div className="cp-sec-header">
            <span className="cp-kicker">VERIFIED REVIEWS & FAQ</span>
            <h2>구매 후기와 자주 묻는 질문</h2>
          </div>

          <div className="cp-review-grid">
            {REAL_REVIEWS.map((rev) => (
              <article key={rev.id} className="cp-review-card">
                <div className="cp-review-body">
                  <strong>{rev.seasonTag}</strong>
                  <div className="cp-review-meta">
                    <span className="cp-stars">★★★★★</span>
                    <span>{rev.author} · {rev.date}</span>
                  </div>
                  <div className="cp-review-opt">{rev.purchasedOption}</div>
                  <h3>“{rev.highlight}”</h3>
                  <p>{rev.content}</p>
                </div>
              </article>
            ))}
          </div>

          {/* 핵심 FAQ */}
          <div className="cp-faq-block">
            <div className="cp-faq-header">
              <h3>구매 전 가장 많이 묻는 질문 TOP 5</h3>
              <div className="cp-faq-filters">
                {(['전체', '구성·조합', '설치·폴대높이', '우천·관리'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={faqFilter === cat ? 'is-active' : ''}
                    onClick={() => {
                      setFaqFilter(cat)
                      setOpenFaqIndex(0)
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="cp-faq-list">
              {filteredFaqs.map((item, idx) => {
                const isOpen = openFaqIndex === idx
                return (
                  <div key={item.question} className={`cp-faq-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="cp-faq-q"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    >
                      <span className="cp-faq-cat">{item.category}</span>
                      <strong>Q. {item.question}</strong>
                      <span className="cp-faq-chevron">{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && <div className="cp-faq-a">{item.answer}</div>}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 모바일/데스크톱 하단 플로팅 구매 유도 바 */}
      <div className="cp-floating-buybar">
        <div className="cp-wrap cp-floating-buybar-inner">
          <div className="cp-floating-info">
            <span className="cp-floating-dot" style={{ backgroundColor: activeColorSpec.hex }} />
            <div>
              <strong>아웃핏X {activeColorSpec.name} · 선택 모듈 {selectedLineItems.length}종</strong>
              <small>
                즉시 할인 −{formatWon(pricingSummary.saved)} 적용 · 16시 이전 당일발송
              </small>
            </div>
          </div>
          <div className="cp-floating-cta">
            <strong className="cp-floating-price"><small>선택 구성 합계</small>{formatWon(pricingSummary.totalSale)}</strong>
            <button
              type="button"
              className="cp-btn-outline"
              onClick={() => scrollToSection('sec-builder')}
            >
              구성 변경
            </button>
            <button
              type="button"
              disabled={selectedLineItems.length === 0 || needsTarpWarning}
              className="cp-btn-primary"
              onClick={() => onAddItemsToCart(selectedLineItems, true)}
            >
              주문 구성 확인
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}

function FeatureGallery() {
  const [feature, setFeature] = useState(CORE_ADVANTAGES[0])
  const [playing, setPlaying] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const source = playing ? feature.gifImage : feature.staticImage
  return <div className="night-features">
    <div className="night-filters" role="group" aria-label="제품 특징">
      {CORE_ADVANTAGES.map(item => <button key={item.id} aria-pressed={feature.id === item.id}
        onClick={() => { setFeature(item); setPlaying(false) }}>{item.label}</button>)}
    </div>
    <article className={source ? 'night-feature' : 'night-feature service'}>
      {source && <>
        <button className="night-figure" onClick={() => dialog.current?.showModal()}>
          <img key={source} src={source} alt={feature.label} loading="lazy" />
          <span>＋ 크게 보기</span>
        </button>
        <dialog className="fn-photo" ref={dialog} aria-label={feature.label + ' 확대'}>
          <button onClick={() => dialog.current?.close()}>닫기 ✕</button>
          <img src={source} alt={feature.label} loading="lazy" />
        </dialog>
      </>}
      <div aria-live="polite">
        <span className="night-label">{feature.metric}</span>
        <h3>{feature.title}</h3>
        <p>{feature.description}</p>
        <ul>{feature.bullets.map(text => <li key={text}>{text}</li>)}</ul>
        {feature.gifImage && <button className="night-main" aria-pressed={playing} onClick={() => setPlaying(!playing)}>
          {playing ? '시연 멈추기' : '▶ ' + feature.gifLabel}
        </button>}
      </div>
    </article>
  </div>
}
