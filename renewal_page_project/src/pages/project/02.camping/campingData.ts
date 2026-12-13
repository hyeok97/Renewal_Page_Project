export const CAMPING_ROOT_PATH = `${import.meta.env.BASE_URL}camping`

export type CampingCategoryId =
  | 'all'
  | 'tarp-shelter'
  | 'tent'
  | 'furniture'
  | 'sleeping'
  | 'lighting'
  | 'cooking'

export interface CampingCategorySpec {
  id: CampingCategoryId
  name: string
  engName: string
  description: string
}

export type TarpColorId = 'black' | 'beige' | 'khaki'
export type PoleColorId = 'black' | 'khaki' | 'titanium-grey'
export type PreviewModeId = 'mesh' | 'screen' | 'detail'

export interface TarpColorSpec {
  id: TarpColorId
  name: string
  engName: string
  hex: string
  accentHex: string
  weight: string
  coatingNote: string
  moodTag: string
  summary: string
  recommendFor: string
  recommendedPoleColor: PoleColorId
  images: {
    mesh: string
    screen: string
    detail: string
    detailCaption: string
  }
}

export interface ConfigModuleOption {
  id: string
  groupKey: 'tarp' | 'mesh' | 'screen' | 'tpu' | 'accessory'
  smartstoreGroupLabel: string
  name: string
  shortName: string
  badge?: string
  price: number
  originalPrice: number
  weight: string
  bagIncluded: string
  description: string
  hasColorChoice?: 'tarp' | 'pole'
  maxQty: number
  wallCoverage?: 'all-mesh' | 'all-screen' | 'front-screen' | 'side-screen' | 'front-tpu' | 'side-tpu'
}

export interface SeasonalPreset {
  id: string
  sceneNum: string
  headline: string
  seasonBadge: string
  title: string
  subtitle: string
  painSolved: string
  sceneImage: string
  recommendedColor: TarpColorId
  recommendedPoleColor: PoleColorId
  items: { moduleId: string; qty: number }[]
  highlightSpecs: string[]
  hammerOnlyReady: boolean
}

export interface CoreAdvantage {
  id: string
  num: string
  metric: string
  title: string
  subtitle: string
  description: string
  bullets: string[]
  label: string
  staticImage?: string
  gifImage?: string
  gifLabel?: string
}

export interface CompetitorRow {
  criterion: string
  mirabell: string
  mirabellWin: boolean
  premiumZipper: string
  classicScreen: string
  hexaZipper: string
  budget300d: string
}

export interface StoreProductItem {
  id: string
  slug: string
  issueNumber: string
  brandName: string
  categoryId: Exclude<CampingCategoryId, 'all'>
  categoryLabel: string
  name: string
  shortName: string
  curatorTitle: string
  editorNote: string
  price: number
  originalPrice: number
  rating: number
  reviewCount: number
  scene: { image: string; x: number; y: number; width: number; placed: boolean; note: string }
  thumbnail: string
  colorSwatches: { id: TarpColorId; name: string; hex: string; image: string; weight: string }[]
  curatorReasons: { num: string; title: string; desc: string }[]
  originalUrl: string
}

export interface RealReviewItem {
  id: string
  author: string
  date: string
  rating: number
  purchasedOption: string
  seasonTag: string
  highlight: string
  content: string
  image: string
}

export interface FaqItem {
  category: '구성·조합' | '설치·폴대높이' | '우천·관리'
  question: string
  answer: string
}

const asset = (rel: string) => `${import.meta.env.BASE_URL}camping/${rel}`

/**
 * 상단 GNB 및 독립 카테고리 페이지(/camping/category/:id)에서 사용하는 단일 카테고리 체계
 */
export const CAMPING_CATEGORIES: CampingCategorySpec[] = [
  {
    id: 'all',
    name: '전체 장비',
    engName: 'ALL ARCHIVE',
    description: '브랜드에 상관없이 직접 분석하고 검증해 소개하는 전체 캠핑 장비 아카이브입니다.',
  },
  {
    id: 'tarp-shelter',
    name: '타프 · 쉘터',
    engName: 'TARP & SHELTER',
    description: '강한 햇빛과 비바람을 막아주고 사계절 거실 공간을 만들어 주는 타프 및 모듈형 쉘터입니다.',
  },
  {
    id: 'tent',
    name: '텐트',
    engName: 'TENT',
    description: '설치 편의성과 공간 활용도가 뛰어난 텐트를 선별해 소개하는 공간입니다.',
  },
  {
    id: 'furniture',
    name: '체어 · 테이블',
    engName: 'FURNITURE',
    description: '오래 앉아도 편안한 캠핑 체어와 실용적인 테이블을 모았습니다.',
  },
  {
    id: 'sleeping',
    name: '침낭 · 매트',
    engName: 'SLEEPING',
    description: '야외에서도 쾌적한 수면을 돕는 매트, 코트, 침낭 라인업입니다.',
  },
  {
    id: 'lighting',
    name: '랜턴 · 조명',
    engName: 'LIGHTING',
    description: '밤의 캠핑 사이트를 은은하고 밝게 비춰주는 랜턴과 조명 장비입니다.',
  },
  {
    id: 'cooking',
    name: '키친 · 화로',
    engName: 'KITCHEN & FIRE',
    description: '캠핑 요리와 불멍의 즐거움을 더해 주는 화로대, 버너, 쿡웨어입니다.',
  },
]

export const TARP_COLORS: TarpColorSpec[] = [
  {
    id: 'khaki',
    name: '내추럴 카키',
    engName: 'FOREST KHAKI',
    hex: '#4B5340',
    accentHex: '#5F6A50',
    weight: '4.6kg',
    coatingNote: '실리콘 + 건식 유성 블랙코팅 (빛 차단 99.99%)',
    moodTag: '숲·계곡 일체형 무드',
    summary:
      '숲속과 강변 파쇄석 어디에 피칭해도 가장 자연스럽게 어우러지는 어스 카키. 블랙 메쉬 및 투명 TPU창과 체결했을 때 차분하고 정돈된 투톤 밸런스를 보여줍니다.',
    recommendFor: '자연 친화적인 아웃도어 무드와 가벼운 4.6kg 휴대성, 오염 관리 편의성을 중시하는 캠퍼',
    recommendedPoleColor: 'khaki',
    images: {
      mesh: asset('products/tarp-khaki-mesh.png'),
      screen: asset('products/tarp-khaki-screen.png'),
      detail: asset('products/tarp-khaki-tpu.png'),
      detailCaption: '내추럴 카키 타프 + 클리어 TPU창 & 타프스크린 하이브리드 세팅',
    },
  },
  {
    id: 'beige',
    name: '감성 베이지',
    engName: 'SAND BEIGE',
    hex: '#D8CEB8',
    accentHex: '#B6A686',
    weight: '5.6kg',
    coatingNote: '실리콘 + 화이트코팅 추가 + 유성 블랙코팅',
    moodTag: '화사한 감성 · 암막 반전 그늘',
    summary:
      '겉면은 자연광에 부드럽게 녹아드는 샌드 베이지, 안쪽은 화이트코팅 위에 유성 블랙코팅을 더해 밝은 스킨인데도 한낮 99.99% 암막 그늘을 만들어 냅니다.',
    recommendFor: '우드·아이보리 톤 감성 캠핑과 시원한 차광력을 동시에 원하는 가족 캠퍼',
    recommendedPoleColor: 'titanium-grey',
    images: {
      mesh: asset('products/tarp-beige-mesh.jpg'),
      screen: asset('products/tarp-beige-inside.png'),
      detail: asset('products/tarp-beige-explode.jpg'),
      detailCaption: '감성 베이지 타프 + 4면 완전 분리형 메쉬스크린 전개 구조',
    },
  },
  {
    id: 'black',
    name: '시크 블랙',
    engName: 'CHIC BLACK',
    hex: '#1F2124',
    accentHex: '#374151',
    weight: '4.6kg',
    coatingNote: '실리콘 + 건식 유성 블랙코팅 (빛 차단 99.99%)',
    moodTag: '깊고 서늘한 차광 · 모던 블랙',
    summary:
      '한여름 직사광선 아래서도 가장 깊고 서늘한 그늘을 드리우는 블랙 컬러. 블랙 메쉬·블랙 TPU 프레임과 하나의 쉘터처럼 깔끔한 일체감을 완성합니다.',
    recommendFor: '모던한 블랙 사이트 구성과 오염 걱정 없는 실용성을 선호하는 캠퍼',
    recommendedPoleColor: 'black',
    images: {
      mesh: asset('products/tarp-black-mesh.png'),
      screen: asset('products/tarp-black-screen.png'),
      detail: asset('products/feat-black-coating.png'),
      detailCaption: '시크 블랙 타프 내부 암막 차광(99.99%) 실제 시야',
    },
  },
]

/**
 * 스토어 등록 상품 아카이브 (현재 1호 선정작 1종만 등록, 추후 타 브랜드 장비 순차 추가)
 */
export const STORE_PRODUCTS: StoreProductItem[] = [
  {
    id: '11606844649',
    scene: {
      image: asset('outfitx.png'), x: 64, y: 77, width: 38, placed: true,
      note: '550 × 440cm · 4면 지퍼 · 메쉬 별도',
    },
    slug: 'outfitx-zipper-tarp',
    issueNumber: 'SELECTION 01',
    brandName: '미라벨가든',
    categoryId: 'tarp-shelter',
    categoryLabel: '타프 · 쉘터',
    name: '아웃핏X 블랙코팅 실리콘 지퍼타프 & 사계절 모듈 시스템',
    shortName: '아웃핏X 실리콘 지퍼타프',
    curatorTitle: '계절마다 텐트와 쉘터를 따로 사지 않아도 되는 이유',
    editorNote:
      '여름에는 타프, 벌레가 많은 날엔 모기장, 찬 바람이 불면 리빙쉘까지. 캠핑을 다닐수록 늘어나는 장비와 중복 지출을 지퍼 하나로 명쾌하게 해결한 대형 렉타 타프입니다. 40만 원대 프리미엄 타프쉘의 소재와 모듈 확장성을 절반 수준의 합리적인 가격으로 구현했습니다.',
    price: 157000,
    originalPrice: 290000,
    rating: 4.94,
    reviewCount: 1615,
    thumbnail: asset('products/tarp-khaki-mesh.png'),
    colorSwatches: TARP_COLORS.map((c) => ({
      id: c.id,
      name: c.name,
      hex: c.hex,
      image: c.images.mesh,
      weight: c.weight,
    })),
    curatorReasons: [
      {
        num: '01',
        title: '무거운 300D 대신, 4.6kg 그래핀 실리콘 원단',
        desc: '두껍고 무거운 수성코팅 원단이 아닌 75D 그래핀 립스탑에 실리콘·건식 유성 블랙코팅을 입혀 내수압 10,000mm와 99.99% 암막을 가볍게 구현했습니다.',
      },
      {
        num: '02',
        title: '3.5초 자석 출입문과 4면 독립 지퍼 모듈',
        desc: '양손에 짐을 들고 지나가도 스스로 닫히는 마그네틱 도어와, 메쉬·타프스크린·-30°C 무독성 TPU창을 면 단위로 자유롭게 섞어 쓰는 구조가 돋보입니다.',
      },
      {
        num: '03',
        title: '1,615건의 실사용 리뷰가 증명한 압도적 가성비',
        desc: '550×440cm 대형 렉타 공간을 온전히 쓰면서도 본품 15만 원대, 메쉬 풀세트 29만 원대로 동급 지퍼형 타프쉘 대비 가격 경쟁력이 확실합니다.',
      },
    ],
    originalUrl: 'https://smartstore.naver.com/campinggguni/products/11606844649',
  },
]

export const POLE_COLORS: { id: PoleColorId; name: string; hex: string }[] = [
  { id: 'khaki', name: '올리브 카키 폴대', hex: '#4E5842' },
  { id: 'titanium-grey', name: '티타늄 그레이 폴대', hex: '#76797E' },
  { id: 'black', name: '매트 블랙 폴대', hex: '#202225' },
]

export const CONFIG_MODULES: ConfigModuleOption[] = [
  {
    id: 'zipper-tarp',
    groupKey: 'tarp',
    smartstoreGroupLabel: '구성 1 · 지퍼 타프 단품',
    name: '아웃핏X 블랙코팅 실리콘 지퍼타프 본품 (550×440cm)',
    shortName: '지퍼 타프 본품',
    badge: '베이스 스킨',
    price: 157000,
    originalPrice: 290000,
    weight: '4.6kg (베이지 5.6kg)',
    bagIncluded: '300D 전용 수납가방 포함 (75×23×27cm)',
    description:
      '75D 그래핀 립스탑 + 실리콘·유성 블랙코팅(내수압 10,000mm). 4면 오토락 비슬론 지퍼 레일 및 빗물 커버 일체형.',
    hasColorChoice: 'tarp',
    maxQty: 1,
  },
  {
    id: 'mesh-screen-4p',
    groupKey: 'mesh',
    smartstoreGroupLabel: '구성 3 · 메쉬스크린(타프별도)',
    name: '블랙 메쉬스크린 4면 세트 (3.5초 마그네틱 출입문 적용)',
    shortName: '마그네틱 메쉬 4면 세트',
    badge: '하절기 · 방충',
    price: 139000,
    originalPrice: 210000,
    weight: '4.0kg',
    bagIncluded: '타프 가방에 함께 수납 가능 (별도 가방 미포함)',
    description:
      '촘촘한 75D 메쉬 + 20cm 하단 스커트(150D). 양손이 자유로운 자석 출입문 1면 포함, 4면 개별 분리 가능.',
    maxQty: 1,
    wallCoverage: 'all-mesh',
  },
  {
    id: 'tarp-screen-4p',
    groupKey: 'screen',
    smartstoreGroupLabel: '구성 2 · 타프스크린(타프 별도)',
    name: '타프스크린 4면 세트 (U자 메쉬창 개폐형 · 전용가방 제공)',
    shortName: '타프스크린 4면 세트',
    badge: '간절기 · 리빙쉘',
    price: 197000,
    originalPrice: 290000,
    weight: '10.0kg',
    bagIncluded: '전용 수납가방 기본 제공 (73×19×29.5cm)',
    description:
      '150D 테프론 발수·내수압 3,000mm+. 창문을 열면 대형 메쉬창, 닫으면 찬바람과 시선을 막아주는 프라이빗 타프쉘.',
    hasColorChoice: 'tarp',
    maxQty: 1,
    wallCoverage: 'all-screen',
  },
  {
    id: 'tarp-screen-front',
    groupKey: 'screen',
    smartstoreGroupLabel: '구성 2 · 타프스크린 낱개',
    name: '타프스크린 프론트 1면 (512cm 정면/후면용 · 파우치 제공)',
    shortName: '타프스크린 프론트 1면',
    price: 67000,
    originalPrice: 95000,
    weight: '3.2kg',
    bagIncluded: '전용 보관 파우치 제공',
    description: '메쉬스크린이나 TPU창과 섞어 쓸 때 바람이 부는 앞·뒤 방향만 선택적으로 막아주는 단면 모듈.',
    hasColorChoice: 'tarp',
    maxQty: 2,
    wallCoverage: 'front-screen',
  },
  {
    id: 'tarp-screen-side',
    groupKey: 'screen',
    smartstoreGroupLabel: '구성 2 · 타프스크린 낱개',
    name: '타프스크린 사이드 1면 (438cm 좌/우 측면용 · 파우치 제공)',
    shortName: '타프스크린 사이드 1면',
    price: 49000,
    originalPrice: 75000,
    weight: '1.8kg',
    bagIncluded: '전용 보관 파우치 제공',
    description: '옆 사이트 시선 차단(프라이버시 월)이나 측면 강풍 방어용으로 메쉬·TPU와 자유롭게 교차 체결.',
    hasColorChoice: 'tarp',
    maxQty: 2,
    wallCoverage: 'side-screen',
  },
  {
    id: 'tpu-front-magnetic',
    groupKey: 'tpu',
    smartstoreGroupLabel: '구성 5 · TPU창',
    name: '클리어 TPU 프론트 1면 — 마그네틱 출입문 + 상단 환기창 (512×200cm)',
    shortName: '마그네틱 TPU 프론트 1면',
    badge: '-30°C 무독성',
    price: 107000,
    originalPrice: 165000,
    weight: '3.7kg',
    bagIncluded: '개별 보호 포장 (앞·뒤 구분 없이 체결 가능)',
    description:
      '실판매가 107,000원. SGS EU REACH 256종 유해물질 불검출 인증 0.3T 투명창으로 동계 개방감 확보.',
    maxQty: 2,
    wallCoverage: 'front-tpu',
  },
  {
    id: 'tpu-side',
    groupKey: 'tpu',
    smartstoreGroupLabel: '구성 5 · TPU창',
    name: '클리어 TPU 사이드 1면 — 파노라마 측면 뷰 (440×200cm)',
    shortName: '클리어 TPU 사이드 1면',
    price: 67000,
    originalPrice: 110000,
    weight: '2.6kg',
    bagIncluded: '개별 보호 포장 (좌·우 구분 없이 체결 가능)',
    description:
      '실판매가 67,000원. 3가지 타프 컬러 모두와 자연스럽게 어울리는 블랙 150D 테프론 프레임.',
    maxQty: 2,
    wallCoverage: 'side-tpu',
  },
  {
    id: 'accessory-pack',
    groupKey: 'accessory',
    smartstoreGroupLabel: '구성 4 · 부속품 패키지',
    name: '부속품 패키지 (6061-T6 사각 슬라이드 폴대 6P + S55C 단조팩 8P + 웨빙스트랩 6P)',
    shortName: '폴대·단조팩·웨빙 패키지',
    badge: '설치 하드웨어',
    price: 99000,
    originalPrice: 142000,
    weight: '전용 93cm 폴대 수납가방 포함',
    bagIncluded: '93×10×11cm 폴대가방 + 팩/웨빙 파우치 포함',
    description:
      '메인폴 2개 + 사이드폴 4개 + 2중 담금질 트라이던트 단조팩(40cm×4, 30cm×4) + 타프 컬러 매칭 웨빙스트랩 세트.',
    hasColorChoice: 'pole',
    maxQty: 1,
  },
]

export const SEASONAL_PRESETS: SeasonalPreset[] = [
  {
    id: 'summer-breeze',
    headline: '바람은 들이고 벌레는 막고',
    sceneNum: 'SCENE 01',
    seasonBadge: '봄 · 여름 · 초가을',
    title: '한여름 직사광선과 해충을 막는 통풍 세팅',
    subtitle: '지퍼타프 + 마그네틱 메쉬 4면 + 폴대·팩 패키지',
    painSolved:
      '폴대와 팩이 없는 입문자도 망치만 챙기면 시원한 암막 그늘과 4면 모기장 쉘터를 한 번에 완성하는 기본 구성입니다.',
    sceneImage: asset('products/tarp-khaki-mesh.png'),
    recommendedColor: 'khaki',
    recommendedPoleColor: 'khaki',
    items: [
      { moduleId: 'zipper-tarp', qty: 1 },
      { moduleId: 'mesh-screen-4p', qty: 1 },
      { moduleId: 'accessory-pack', qty: 1 },
    ],
    highlightSpecs: ['99.99% 암막 그늘', '3.5초 자석 출입문', '설치 부속품 일체 포함'],
    hammerOnlyReady: true,
  },
  {
    id: 'autumn-shelter',
    headline: '저녁엔 포근한 거실로',
    sceneNum: 'SCENE 02',
    seasonBadge: '봄 · 가을 · 간절기',
    title: '낮에는 메쉬창, 밤에는 아늑한 프라이빗 리빙룸',
    subtitle: '지퍼타프 + 타프스크린 4면 + 폴대·팩 패키지',
    painSolved:
      '내부 U자 지퍼 창문을 열면 개방감 있는 메쉬 쉘터로, 쌀쌀한 저녁엔 창문을 모두 닫아 아늑한 거실 텐트로 활용합니다.',
    sceneImage: asset('products/tarp-beige-inside.png'),
    recommendedColor: 'beige',
    recommendedPoleColor: 'titanium-grey',
    items: [
      { moduleId: 'zipper-tarp', qty: 1 },
      { moduleId: 'tarp-screen-4p', qty: 1 },
      { moduleId: 'accessory-pack', qty: 1 },
    ],
    highlightSpecs: ['U자 이중 메쉬/스킨 창문', '옆 사이트 시선 차단', '전용 수납가방 완비'],
    hammerOnlyReady: true,
  },
  {
    id: 'winter-panorama',
    headline: '찬 바람 너머 탁 트인 시야',
    sceneNum: 'SCENE 03',
    seasonBadge: '동계 · 우중 캠핑',
    title: '찬 바람은 막고 바깥 풍경은 살린 TPU 파노라마',
    subtitle: '지퍼타프 + 타프스크린 4면 + TPU 프론트·사이드 + 폴대·팩 패키지',
    painSolved:
      '비나 눈이 오는 날 스크린을 닫아도 답답하지 않도록 정면과 측면을 영하 30°C 내한 투명 TPU창으로 조합한 사계절 풀세팅입니다.',
    sceneImage: asset('products/tarp-khaki-tpu.png'),
    recommendedColor: 'khaki',
    recommendedPoleColor: 'khaki',
    items: [
      { moduleId: 'zipper-tarp', qty: 1 },
      { moduleId: 'tarp-screen-4p', qty: 1 },
      { moduleId: 'tpu-front-magnetic', qty: 1 },
      { moduleId: 'tpu-side', qty: 1 },
      { moduleId: 'accessory-pack', qty: 1 },
    ],
    highlightSpecs: ['-30°C 내한 투명 TPU', 'SGS 256종 무독성 인증', '사계절 전천후 구성'],
    hammerOnlyReady: true,
  },
  {
    id: 'skin-mesh-light',
    headline: '폴대는 그대로, 메쉬만 더하기',
    sceneNum: 'SCENE 04',
    seasonBadge: '기존 폴대 보유자용',
    title: '중복 구매 없이 스킨과 메쉬만 담는 실속 세팅',
    subtitle: '지퍼타프 + 마그네틱 메쉬 4면 (폴대·팩 제외)',
    painSolved:
      '이미 메인폴(270~280cm)과 사이드폴(170~180cm)을 보유한 캠퍼가 불필요한 지출 없이 지퍼 타프쉘로 업그레이드할 수 있는 구성입니다.',
    sceneImage: asset('products/tarp-black-mesh.png'),
    recommendedColor: 'black',
    recommendedPoleColor: 'black',
    items: [
      { moduleId: 'zipper-tarp', qty: 1 },
      { moduleId: 'mesh-screen-4p', qty: 1 },
    ],
    highlightSpecs: ['폴대 중복 지출 절감', '총 8.6kg 경량 수납', '29만 원대 합리적 구성'],
    hammerOnlyReady: false,
  },
]

export const FIVE_LAYER_COATING = [
  { layer: '01 TOP', code: 'SILICON', name: '실리콘 코팅', desc: '원단 표면 발수력과 인열 강도(찢김 저항)를 높이고 부드러운 촉감 구현' },
  { layer: '02 SURFACE', code: 'DWR', name: '초발수 테프론 가공', desc: '표면 장력을 낮춰 우천 시 빗방울이 스며들지 않고 흘러내림' },
  { layer: '03 CORE', code: '75D GRAPHENE', name: '75D 그래핀 립스탑 원단', desc: '300D의 무거운 무게를 줄이고 촘촘한 격자 직조로 경량성과 내구성 확보' },
  { layer: '04 BARRIER', code: 'WP 10,000mm', name: '고내수압 방수 레이어', desc: '장마철 우중 캠핑에서도 안심할 수 있는 내수압 10,000mm 이상 방수층' },
  { layer: '05 INSIDE', code: 'DRY OIL PU', name: '건식 유성 PU 블랙코팅', desc: '습식 수성코팅 대비 접착 내구력 300% 향상, 99.99% 자외선·열기 차단' },
]

export const CORE_ADVANTAGES: CoreAdvantage[] = [
  {
    id: 'graphene-coating',
    num: '01',
    metric: '카키·블랙 4.6kg · 내수압 10,000mm',
    title: '75D 그래핀 립스탑과 건식 블랙코팅',
    subtitle: '가벼운 무게와 견고한 코팅의 균형',
    description:
      '두꺼운 300D 원단에 습식 수성코팅을 여러 번 덧바르면 무겁고 접을 때 코팅이 박리되기 쉽습니다. 아웃핏X는 75D 그래핀 립스탑에 실리콘 코팅과 건식 유성 블랙코팅 공정을 적용해 무게는 카키·블랙 4.6kg, 베이지 5.6kg입니다.',
    bullets: [
      '빛 차단율 99.99% — 한낮에도 서늘한 암막 그늘 형성',
      '내수압 10,000mm 이상 — 우천 시에도 든든한 초발수·방수 성능',
      '촘촘한 육각 그래핀 립스탑 직조로 찢어짐 확산 방지',
    ],
    label: '원단 · 방수',
    staticImage: asset('products/feat-graphene-ripstop.png'),
    gifImage: asset('products/feat-waterproof.gif'),
    gifLabel: '실리콘 초발수 테스트 영상(GIF) 보기',
  },
  {
    id: 'magnetic-door',
    num: '02',
    metric: '3.5초 자동 닫힘',
    title: '양손에 짐을 들고 그대로 통과하는 마그네틱 출입문',
    subtitle: '지퍼를 여닫는 번거로움을 없앤 자석 도어',
    description:
      '드나들 때마다 지퍼를 끝까지 잠그지 않아 벌레가 들어오던 불편함을 해결했습니다. 메쉬스크린 정면과 클리어 TPU 프론트면에 자석 출입문을 적용해 지나가면 3.5초 만에 스스로 닫힙니다.',
    bullets: [
      '메쉬스크린 4면 세트 & TPU 프론트 1면에 마그네틱 도어 기본 적용',
      '양쪽 사이드폴을 안쪽으로 약 5° 기울여 피칭하면 자석 밀착력 향상',
      '상·하단 2중 폴대 고정끈과 팩다운 포인트로 흔들림 최소화',
    ],
    label: '자석 출입문',
    staticImage: asset('products/tarp-khaki-tpu.png'),
    gifImage: asset('products/feat-magnetic-door.gif'),
    gifLabel: '3.5초 자동 닫힘 작동 영상(GIF) 보기',
  },
  {
    id: 'modular-zipper',
    num: '03',
    metric: '4면 독립 분리 · 오토락',
    title: '날씨와 바람 방향에 맞춰 조합하는 4면 독립 지퍼 모듈',
    subtitle: '메쉬 · 스크린 · TPU를 면 단위로 자유롭게 체결',
    description:
      '전·후(512cm)·좌·우(438cm) 4면이 모두 분리되어 해가 비치는 방향은 스크린, 풍경이 좋은 방향은 메쉬나 TPU창으로 상황에 맞게 배치를 바꿀 수 있습니다.',
    bullets: [
      '강한 바람에도 쉽게 풀리지 않는 대형 오토락(Auto-Lock) 비슬론 지퍼',
      '메인 방향(크롬)과 사이드 방향(블랙) 슬라이더 색상 구분으로 손쉬운 체결',
      '지퍼 라인 상단을 덮어주는 빗물 방지 타프 플랩 커버 설계',
    ],
    label: '4면 분리',
    staticImage: asset('products/tarp-beige-explode.jpg'),
    gifImage: asset('products/feat-autolock-zipper.gif'),
    gifLabel: '오토락 비슬론 지퍼 강도 영상(GIF) 보기',
  },
  {
    id: 'safe-winter-tpu',
    num: '04',
    metric: '-30°C · 256종 불검출',
    title: '영하 30°C 한겨울에도 유연한 무독성 클리어 TPU창',
    subtitle: 'SGS 국제 공인 EU REACH 유해물질 256종 통과',
    description:
      '밀폐된 동계 쉘터 내부에서 안심하고 사용할 수 있도록 국제 공인 시험기관 SGS의 유럽 REACH 기준 검사를 통과한 원단을 사용했으며, 한겨울에도 쉽게 굳거나 갈라지지 않습니다.',
    bullets: [
      '유럽 고위험 우려물질(SVHC) 256종 전 항목 불검출 성적서 보유',
      '프론트 TPU 상단 벤틸레이션(환기창) 설계로 실내 환기 및 결로 대응',
      '원하는 면만 낱개(프론트 10.7만 / 사이드 6.7만)로 합리적 추가 가능',
    ],
    label: 'TPU 창',
    staticImage: asset('products/feat-tpu-sgs.png'),
  },
  {
    id: 'recta-space-hardware',
    num: '05',
    metric: '550 × 440cm 대형 렉타',
    title: '죽는 모서리 없이 여유로운 550×440cm 직사각 공간감',
    subtitle: '4~6인 가족 캠핑에 넉넉한 리빙 공간',
    description:
      '모서리가 좁아지는 헥사 형태와 달리 정통 직사각 렉타 구조로 설계되어, 스크린 체결 시에도 512×438cm의 넓은 실내 면적을 온전히 활용할 수 있습니다.',
    bullets: [
      '강한 텐션을 견디는 고강도 크롬도금 사각고리 & 빗물 유입 방지 마개 2개',
      '랜턴·소품을 걸기 좋은 내부 웨빙 D링 총 8곳(모서리 4 + 중앙 4) 배치',
      '하단 20cm 스커트와 팩고리로 바닥 틈새 바람 및 해충 차단',
    ],
    label: '공간 · 치수',
    staticImage: asset('products/guide-mesh-height.jpg'),
  },
  {
    id: 'warranty-dispatch',
    num: '06',
    metric: '1년 무상 · 이후 유상 수리',
    title: '평일 발송과 구매 후 수리 안내',
    subtitle: '오래 믿고 쓸 수 있는 사후 관리',
    description:
      '평일 오후 4시 이전 주문 건은 당일 출고되며, 구매 후 1년 이내 발견된 초기 하자는 무상 수리를, 사용 중 부주의로 인한 파손도 평생 유상 A/S를 지원합니다.',
    bullets: [
      '평일 16:00 이전 결제 완료 건 당일 발송',
      '구매 후 1년 이내 제조 하자 무상 수리 보장',
      '사용 기간 제한 없는 평생 유상 수리 케어',
    ],
    label: '배송 · 수리',
  },
]

export const COMPETITOR_COMPARISON: CompetitorRow[] = [
  {
    criterion: '타프 형태 및 실사용 면적',
    mirabell: '550×440cm 대형 렉타 (스크린 512×438cm 직사각 공간)',
    mirabellWin: true,
    premiumZipper: '렉타/커브드 대형 (공간 우수)',
    classicScreen: '렉타 하부 걸이식 (공간 우수)',
    hexaZipper: '헥사(육각) 구조 — 모서리 공간 손실',
    budget300d: '렉타 구조이나 지퍼 도킹 미지원',
  },
  {
    criterion: '스킨 원단 · 코팅 · 내수압',
    mirabell: '75D 그래핀 립스탑 + 실리콘 + 건식 유성 블랙코팅 (10,000mm+)',
    mirabellWin: true,
    premiumZipper: '고밀도 폴리 블랙코팅 (고급 사양)',
    classicScreen: '립스탑 폴리 (내수압 약 3,000mm 급)',
    hexaZipper: '210D 폴리 블랙코팅 (약 3,000~5,000mm)',
    budget300d: '300D 습식 수성코팅 (무겁고 장기 내구성 열세)',
  },
  {
    criterion: '스킨 무게 (휴대·피칭 부담)',
    mirabell: '4.6kg 경량 (화이트코팅 추가 베이지만 5.6kg)',
    mirabellWin: true,
    premiumZipper: '약 5.2~6.5kg',
    classicScreen: '타프+일체형 스크린 합산 14~17kg+',
    hexaZipper: '약 4.5~5.2kg (면적 대비 무거움)',
    budget300d: '스킨 단품만 7~8.5kg 이상',
  },
  {
    criterion: '출입문 편의성',
    mirabell: '3.5초 자동 닫힘 마그네틱 도어 (메쉬 & TPU 프론트 적용)',
    mirabellWin: true,
    premiumZipper: '일반 지퍼 개폐식',
    classicScreen: 'D-Door 여닫이 도어 (편리함)',
    hexaZipper: '지퍼 개폐식 (보조 자석 후크)',
    budget300d: '일반 지퍼 개폐식',
  },
  {
    criterion: '4면 모듈 교차 확장성',
    mirabell: '4면 완전 분리 지퍼 (메쉬·스크린·TPU 면 단위 자유 조합)',
    mirabellWin: true,
    premiumZipper: '지퍼 도킹 지원 (전용 옵션가 높음)',
    classicScreen: '4면 일체형 — 면별 소재 교체 불가',
    hexaZipper: '지퍼 결합 지원하나 렉타 공간 확장 한계',
    budget300d: '호환 모듈 없음',
  },
  {
    criterion: '동계 TPU 안전성 · 내한 온도',
    mirabell: '영하 30°C 내한 + SGS EU REACH 256종 불검출 + 상단 환기창',
    mirabellWin: true,
    premiumZipper: '전용 TPU 옵션 고가',
    classicScreen: '사설 우레탄창 개조 필요',
    hexaZipper: '순정 TPU 옵션 보유 (일반 내한 스펙)',
    budget300d: 'TPU 도킹 불가',
  },
  {
    criterion: '타프 + 메쉬 4면 세트 가격대',
    mirabell: '296,000원 (타프 15.7만 + 마그네틱 메쉬 13.9만)',
    mirabellWin: true,
    premiumZipper: '약 450,000 ~ 490,000원+',
    classicScreen: '약 450,000원+ (타프 별도 합산 시)',
    hexaZipper: '약 180,000 ~ 250,000원 (소형 헥사 기준)',
    budget300d: '약 230,000 ~ 280,000원 (지퍼 일체형 아님)',
  },
]

export const REAL_REVIEWS: RealReviewItem[] = [
  {
    id: 'r1',
    author: '옥타→렉타 기변 캠퍼',
    date: '2026.08',
    rating: 5,
    purchasedOption: '지퍼타프 + 메쉬스크린 4면 + 타프스크린 4면',
    seasonTag: '사계절 조합',
    highlight: '고가 헥사 모기장 타프 고민하다 이 렉타 지퍼타프로 정착했습니다',
    content:
      '다른 브랜드 모기장 타프는 헥사인데도 가격이 부담스러웠는데, 이 제품은 렉타라 내부 공간이 훨씬 넓고 바다·계곡 어디서든 해 위치나 바람 방향에 맞춰 스크린과 모기장을 면마다 섞어 배치할 수 있어 만족도가 높습니다.',
    image: asset('products/rev-1.jpg'),
  },
  {
    id: 'r2',
    author: 'luvj*** (한달사용)',
    date: '2026.12',
    rating: 5,
    purchasedOption: '시크 블랙 타프 + 메쉬스크린 + 블랙 스크린 4면',
    seasonTag: '여름→초동계 확장',
    highlight: '여름엔 지퍼 메쉬창, 추워져서는 스크린 달아 사계절 잘 쓰고 있어요',
    content:
      '여름 내내 지퍼로 메쉬창만 달아 벌레 걱정 없이 시원하게 썼고, 쌀쌀해지면서 스크린을 추가 도킹하니 아늑한 거실 공간이 됐습니다.',
    image: asset('products/rev-2.jpg'),
  },
  {
    id: 'r3',
    author: 'thex***** / mino****',
    date: '2026.11',
    rating: 5,
    purchasedOption: 'TPU 프론트(마그네틱) + TPU 사이드 추가',
    seasonTag: '동계 · 우중 뷰',
    highlight: '비 오고 추운 날 스크린을 닫아도 밖이 환히 보여 답답하지 않습니다',
    content:
      '기존에는 바람 불 때 스크린을 다 닫으면 실내가 어두웠는데, 마그네틱 TPU 프론트와 사이드를 연결하니 외풍은 막아주면서 개방감이 살아납니다.',
    image: asset('products/rev-5.jpg'),
  },
  {
    id: 'r4',
    author: 'wooj******** (한달사용)',
    date: '2026.11',
    rating: 5,
    purchasedOption: '감성 베이지 타프 + 베이지 타프스크린 4면',
    seasonTag: '가족 감성캠핑',
    highlight: '첫 피칭인데도 공간이 넓고 색감이 차분해 가족 모임에 제격입니다',
    content:
      '처음 설치해 봤는데도 실내 공간이 워낙 여유롭고 베이지 톤이 화사해서 봄·여름·가을 주력 장비로 자주 들고 나갈 것 같습니다.',
    image: asset('products/rev-3.jpg'),
  },
]

export const PRODUCT_FAQS: FaqItem[] = [
  {
    category: '구성·조합',
    question: '처음 구매하는데 폴대나 팩이 없습니다. 어떤 구성을 선택하면 바로 설치할 수 있나요?',
    answer:
      '지퍼 타프 본품에는 폴대와 팩이 포함되어 있지 않습니다. 장비가 없으시다면 조합 빌더에서 [지퍼 타프 본품] + 계절에 맞는 [메쉬 4면 또는 타프스크린 4면] + [폴대·단조팩·웨빙 패키지]를 함께 선택하시면 망치만 챙겨 바로 피칭하실 수 있습니다.',
  },
  {
    category: '구성·조합',
    question: '4면 전체를 투명 TPU창으로 두르거나 타프스크린과 섞어서 연결할 수 있나요?',
    answer:
      '모든 모듈(메쉬·타프스크린·TPU)은 동일한 규격의 비슬론 지퍼를 사용하므로 자유롭게 교차 연결됩니다. 4면 전체 TPU 세팅은 [TPU 프론트 2개 + TPU 사이드 2개], 가장 많이 쓰시는 동계 세팅은 [타프스크린 4면 + 뷰 방향만 TPU 프론트 1개·사이드 1개 교체]입니다.',
  },
  {
    category: '설치·폴대높이',
    question: '스크린이나 TPU창이 울지 않고 깔끔하게 각이 나오는 폴대 높이는 몇 cm인가요?',
    answer:
      '핵심은 "메인폴과 사이드폴의 1m(100cm) 높이차 유지"입니다. [메인폴 280cm + 사이드폴 180cm] 또는 [메인폴 270cm + 사이드폴 170cm]로 맞추고, 자석 출입문이 자연스럽게 붙도록 양쪽 사이드폴 하단을 안쪽으로 약 5° 기울여 세워주세요.',
  },
  {
    category: '설치·폴대높이',
    question: '타프 모서리의 금속 사각고리와 둥근 아일렛 구멍 중 폴대는 어디에 꽂아야 하나요?',
    answer:
      '폴대 팁은 반드시 원단에 타공된 둥근 [아일렛 홀]에 먼저 꽂고 그 위에 웨빙스트랩을 걸어주세요. 윗면에 봉제된 사각 금속고리에 폴대를 직접 꽂으면 강한 장력 시 원단이 손상될 수 있습니다. 또한 메인폴은 반드시 긴 변(550cm) 중앙에 세워야 지퍼 길이가 맞습니다.',
  },
  {
    category: '우천·관리',
    question: '우천 시 빗물 유입을 막는 설치 팁과 베이지 컬러의 무게 차이가 궁금합니다.',
    answer:
      '비가 올 때는 지퍼 빗물 커버가 들리지 않도록 사이드면을 사선이 아닌 수직으로 설치하고, 측면 중앙 아일렛에 보조 스트링을 걸어 물길을 만들어 주세요. 베이지 컬러(5.6kg)는 밝은 색감에서도 99.99% 암막을 유지하기 위해 화이트코팅이 1층 추가되어 블랙·카키(4.6kg)보다 약 1kg 더 도톰합니다.',
  },
]

export type Layout = Record<string, { x: number; y: number; placed: boolean; scale: number; flipped: boolean }>
export const initialLayout: Layout = Object.fromEntries(STORE_PRODUCTS.map(({ id, scene }) =>
  [id, { x: scene.x, y: scene.y, placed: scene.placed, scale: 1, flipped: false }]
))
