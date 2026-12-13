import { type CSSProperties, useEffect, useRef, useState } from 'react'
import { CAMPING_ROOT_PATH, CAMPING_CATEGORIES, initialLayout, STORE_PRODUCTS, type Layout, type StoreProductItem } from './campingData'
import CampWeather from './CampWeather'
import './CampScene.css'

const icons = {
  layers: 'M2 8 12 3 22 8 12 13ZM2 12l10 5 10-5M2 16l10 5 10-5',
  save: 'M4 3h13l4 4v14H3V3ZM8 3v6h8V3M7 21v-8h10v8',
  undo: 'M9 5 3 11l6 6M3 11h11a6 6 0 0 1 6 6v2',
  snow: 'M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l3.6-.6L7 6M17 18l-.6-3.4L20 14M4 14l3.6.6L7 18M17 6l-.6 3.4L20 10',
  reset: 'M3 4v6h6M3 10a9 9 0 1 1 2 8',
  pause: 'M9 5v14M15 5v14',
  play: 'M7 4l12 8-12 8Z',
  more: 'M5 12h14M12 5v14',
  less: 'M5 12h14',
  arrow: 'M3 12h18m-7-7 7 7-7 7',
  close: 'M6 6l12 12M6 18 18 6',
  move: 'M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3',
}

function Icon({ name }: { name: keyof typeof icons }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]} /></svg>
}

type GearProps = {
  product: StoreProductItem
  position: Layout[string]
  beforeMove: () => void
  update: (next: Layout[string]) => void
  selected: boolean
  select: () => void
}

function PlacedGear({ product, position, beforeMove, update, selected, select }: GearProps) {
  const drag = useRef<{ x: number; y: number; id: number; moving: boolean } | null>(null)
  const { x, y, placed } = position
  function move(x: number, y: number, button: HTMLButtonElement) {
    const half = 50 * button.offsetWidth / button.parentElement!.clientWidth
    update({ ...position, x: Math.max(half, Math.min(100 - half, x)), y: Math.max(66, Math.min(81, y)) })
  }
  return <button type="button" className="wc-object" aria-label={product.shortName + ' 선택, 방향키로 이동'}
    aria-pressed={selected} disabled={!placed} aria-hidden={!placed}
    style={{ left: 'clamp(var(--half), ' + x + '%, 100% - var(--half))', top: y + '%',
      '--size': product.scene.width * position.scale + '%', zIndex: selected ? 2 : 1 } as CSSProperties}
    onClick={select}
    onKeyDown={event => {
      const keys: Record<string, number[]> = { ArrowUp: [0,-2], ArrowDown: [0,2], ArrowLeft: [-2,0], ArrowRight: [2,0] }
      const delta = keys[event.key]
      if (!delta) return
      event.preventDefault()
      beforeMove()
      select()
      move(x + delta[0], y + delta[1], event.currentTarget)
    }}
    onPointerDown={event => {
      if (event.button !== 0 || !event.isPrimary) return
      const button = event.currentTarget
      const rect = button.parentElement!.getBoundingClientRect()
      const bounds = button.getBoundingClientRect()
      button.setPointerCapture(event.pointerId)
      drag.current = { moving: false, id: event.pointerId, x: event.clientX - (bounds.left + bounds.width / 2 - rect.left), y: event.clientY - y * rect.height / 100 }
    }}
    onPointerMove={event => {
      const start = drag.current
      if (!start || start.id !== event.pointerId) return
      const rect = event.currentTarget.parentElement!.getBoundingClientRect()
      if (!start.moving) {
        if (Math.hypot(event.movementX, event.movementY) === 0 && event.pointerType === 'mouse') return
        start.moving = true
        beforeMove()
      }
      move(100 * (event.clientX - start.x) / rect.width, 100 * (event.clientY - start.y) / rect.height, event.currentTarget)
    }}
    onLostPointerCapture={() => { drag.current = null }}>
    <img loading={placed ? 'eager' : 'lazy'} style={{ transform: position.flipped ? "scaleX(-1)" : undefined }} src={product.scene.image} draggable={false} alt="" />
    <span><Icon name={selected ? 'move' : 'more'} /></span>
  </button>
}

function GearLibrary({ layout, placedOnly, choose, close }: {
  layout: Layout
  placedOnly: boolean
  choose: (id: string) => void
  close: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const products = STORE_PRODUCTS.filter(p => (!placedOnly || layout[p.id].placed)
    && (category === 'all' || p.categoryId === category)
    && [p.name, p.brandName, p.categoryLabel].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  useEffect(() => { dialog.current?.showModal() }, [])
  return <dialog className="wc-library" ref={dialog} onCancel={close} onClick={e => {
    if (e.target === dialog.current) close()
  }} aria-label="캠핑 장비">
    <div>
      <header><strong>{placedOnly ? '배치한 장비' : '장비 선택'}</strong>
        <button onClick={close} aria-label="목록 닫기"><Icon name="close" /></button>
      </header>
      {STORE_PRODUCTS.length > 4 && <div className="wc-filters">
        <input aria-label="장비 검색" placeholder="장비 검색" value={query} onChange={e => setQuery(e.target.value)} />
        <select aria-label="종류" value={category} onChange={e => setCategory(e.target.value)}>
          {CAMPING_CATEGORIES.map(c => <option value={c.id} key={c.id}>{c.name}</option>)}
        </select>
      </div>}
      <div className="wc-library-list">
        {products.map(p => <button key={p.id} onClick={() => choose(p.id)}>
          <img src={p.scene.image} alt="" loading="lazy" />
          <span>{p.shortName}</span>
          <b>{layout[p.id].placed ? '편집' : '＋ 놓기'}</b>
        </button>)}
        {!products.length && <p>{placedOnly && !query && category === 'all' ? '장비 추가를 눌러 첫 장비를 놓아보세요.' : '일치하는 장비가 없습니다.'}</p>}
      </div>
    </div>
  </dialog>
}

export default function CampScene({ layout, change, onOpen }: {
  layout: Layout
  change: (layout: Layout) => void
  onOpen: (slug: string) => void
}) {
  const [library, setLibrary] = useState<'all' | 'placed' | null>(null)
  const [history, setHistory] = useState<Layout[]>([])
  const [notice, setNotice] = useState('')
  const [active, setActive] = useState('')
  const [snow, setSnow] = useState(true)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(true)
  const root = useRef<HTMLElement>(null)
  const count = STORE_PRODUCTS.filter(p => layout[p.id].placed).length
  const remember = () => setHistory(previous => [...previous.slice(-29), layout])
  const edit = (id: string, patch: Partial<Layout[string]>) => {
    remember()
    change({ ...layout, [id]: { ...layout[id], ...patch } })
  }
  const save = () => {
    try {
      localStorage.setItem('field-note-layout', JSON.stringify(layout))
      setNotice('이 브라우저에 배치를 저장했습니다.')
    } catch { setNotice('브라우저 저장 공간을 사용할 수 없습니다.') }
  }
  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 2200)
    return () => clearTimeout(timer)
  }, [notice])
  const current = STORE_PRODUCTS.find(p => p.id === active)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(root.current!)
    return () => observer.disconnect()
  }, [])
  return <section id="camp" ref={root} className="wc" data-paused={paused || !visible}
    onKeyDown={e => { if (e.key === 'Escape' && !library) setActive('') }}>
    <div className="wc-world" onClick={e => { if (e.target === e.currentTarget) setActive('') }}>
      <img className="wc-hills" src={CAMPING_ROOT_PATH + '/winter.jpg'} fetchPriority="high" alt="달빛 비치는 설산과 호숫가 모닥불" />
      <span className="wc-flame"><i /><i /><i /></span>
      {STORE_PRODUCTS.map(product => <PlacedGear key={product.id} product={product}
        beforeMove={remember} position={layout[product.id]} selected={product.id === active}
        update={next => change({ ...layout, [product.id]: next })}
        select={() => setActive(product.id)} />)}
    </div>
    <CampWeather snow={snow} paused={paused || !visible} />
    <div className="wc-heading">
      <span><Icon name="snow" /> WINTER CAMP</span>
      <h1>나만의 겨울 캠핑장</h1>
      <p>장비를 눌러 크기와 방향을 바꾸고, 원하는 곳으로 옮겨보세요.</p>
    </div>
    <div className="wc-controls">
      <button aria-label="눈 내리기" aria-pressed={snow} title={snow ? '눈 끄기' : '눈 켜기'} onClick={() => setSnow(!snow)}><Icon name="snow" /></button>
      <button aria-label={paused ? '재생' : '일시 정지'} title={paused ? '재생' : '일시 정지'} onClick={() => setPaused(!paused)}><Icon name={paused ? 'play' : 'pause'} /></button>
      <button aria-label="배치 초기화" title="배치 초기화" onClick={() => { remember(); change(initialLayout); setActive('') }}><Icon name="reset" /></button>
    </div>
    {current && <div className={layout[active].x < 48 ? 'wc-edit is-left' : 'wc-edit'} role="region" aria-label="장비 편집">
      <header><strong>{current.shortName}</strong><button aria-label="편집 닫기" onClick={() => setActive('')}><Icon name="close" /></button></header>
      <div className="wc-size">
        <button aria-label="크기 줄이기" disabled={layout[active].scale <= .6} onClick={() => edit(active, {scale: +(layout[active].scale - .1).toFixed(1)})}><Icon name="less" /></button>
        <output>{Math.round(layout[active].scale * 100)}%</output>
        <button aria-label="크기 키우기" disabled={layout[active].scale >= 1.4} onClick={() => edit(active, {scale: +(layout[active].scale + .1).toFixed(1)})}><Icon name="more" /></button>
        <button aria-pressed={layout[active].flipped} onClick={() => edit(active, {flipped: !layout[active].flipped})}>좌우 반전</button>
      </div>
      <footer>
        <button onClick={() => { edit(active, {placed:false}); setActive('') }}>빼기</button>
        <button onClick={() => onOpen(current.slug)}>스토어에서 보기 →</button>
      </footer>
    </div>}
    <div className="wc-dock" aria-label="캠핑장 도구" role="group">
      <button onClick={() => setLibrary('all')}><Icon name="more" />장비 추가</button>
      <button onClick={() => setLibrary('placed')}><Icon name="layers" />배치 목록 <b>{count}</b></button>
      <button disabled={!history.length} aria-label="실행 취소" title="실행 취소" onClick={() => {
        change(history[history.length - 1])
        setHistory(history.slice(0,-1))
        setActive('')
      }}><Icon name="undo" /></button>
      <button onClick={save} aria-label="배치 저장" title="배치 저장"><Icon name="save" /><span>배치 저장</span></button>
    </div>
    {library && <GearLibrary layout={layout} placedOnly={library === 'placed'} close={() => setLibrary(null)}
      choose={id => {
        if (!layout[id].placed) edit(id, {placed:true})
        setActive(id)
        setLibrary(null)
      }} />}
    {notice && <div className="wc-saved" role="status">{notice}</div>}
    <small className="wc-note">배치한 장비의 크기와 모습은 연출 예시입니다.</small>
  </section>
}
