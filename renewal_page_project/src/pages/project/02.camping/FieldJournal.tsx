import { useState } from 'react'
import { type StoreProductItem, type TarpColorId } from './campingData'

const won = (price: number) => price.toLocaleString('ko-KR') + '원'

export function GearShowcase({ item, color, onColor, onQuickAdd, onOpen }: {
  item: StoreProductItem
  color: TarpColorId
  onColor: (id: TarpColorId) => void
  onQuickAdd: () => void
  onOpen: () => void
}) {
  const [shot, setShot] = useState(0)
  const selected = item.colorSwatches.find(c => c.id === color) ?? item.colorSwatches[0]
  const shots = [{src: selected.image, label: selected.name + ' · 메쉬 설치'}]
  if (item.slug === 'outfitx-zipper-tarp') {
    shots.push(
      {src: import.meta.env.BASE_URL + 'camping/products/rev-6.jpg', label:'그늘 아래 · 개방형'},
      {src: import.meta.env.BASE_URL + 'camping/products/rev-1.jpg', label:'바람을 막는 스크린'},
      {src: import.meta.env.BASE_URL + 'camping/products/rev-4.jpg', label:'저녁 캠핑 · 전면 개방'},
    )
  }
  return <article className="night-gear">
    <div className="shop-gallery">
      <button className="night-photo" aria-label={item.shortName + ' 상세 보기'} onClick={onOpen}>
        <img src={shots[shot].src} alt={item.shortName + ' ' + shots[shot].label} />
      </button>
      {shots.length > 1 && <div className="shop-strip">
        {shots.map((image,index) => <button key={image.src} aria-pressed={index === shot} onClick={() => setShot(index)}>
          <img src={image.src} alt={image.label} loading="lazy" />
        </button>)}
        <small>{shots[shot].label}</small>
      </div>}
    </div>
    <div>
      <span className="night-label">{item.brandName} / {item.categoryLabel}</span>
      <h2>{item.shortName}</h2>
      {item.slug === 'outfitx-zipper-tarp' && <p className="shop-pitch">한낮에는 바람이 통하는 그늘로, 저녁에는 스크린을 내려 아늑한 거실로.</p>}
      <p>{item.scene.note}</p>
      <div className="night-swatches" role="group" aria-label="본품 색상">
        {item.colorSwatches.map(s => <button key={s.id} onClick={() => {setShot(0); onColor(s.id)}} aria-pressed={s.id === selected.id}>
          <i style={{background:s.hex}} />{s.name}
        </button>)}
      </div>
      <div className="night-price"><strong>{won(item.price)}</strong> <del>{won(item.originalPrice)}</del> · 본품 {selected.weight}</div>
      <div className="night-actions">
        <button className="night-main" onClick={onOpen}>상세 보기 →</button>
        <button onClick={onQuickAdd}>본품 담기</button>
      </div>
    </div>
  </article>
}

