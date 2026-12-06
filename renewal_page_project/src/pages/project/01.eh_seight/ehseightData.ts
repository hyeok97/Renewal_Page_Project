export interface Category {
  slug: string
  name: string
  description: string
}

export interface ColorOption {
  name: string
  hex: string
  image: string
  subImage?: string
  mirrorCoordi: string
  colorStory: string
}

export interface CoordiLook {
  lookNumber: string
  moodTitle: string
  image: string
  formula: string
  description: string
  recommendedColor: string
}

export interface ProductItem {
  id: string
  name: string
  shortName: string
  categorySlug: string
  categoryName: string
  price: number
  originalPrice?: number
  badge?: '베스트' | '신상품' | '특집픽'
  colors: ColorOption[]
  sizes: string[]
  image: string
  hangerImage: string
  note: string
  editorSummary: string
  trendTag: string
  isBest?: boolean
  fitSpecs: { label: string; value: string }[]
  editorPoints: { title: string; desc: string }[]
  coordiLooks: CoordiLook[]
}

export interface MagazineSpread {
  anchorId: string
  issueLabel: string
  articleNumber: string
  title: string
  subtitle: string
  editorNote: string
  ctaLabel: string
  ctaHref: string
  image: string
  tags: { label: string; productId: string }[]
  featuredProductIds: string[]
}

export interface TrendKeyword {
  rank: number
  keyword: string
  change: string
  insight: string
  targetCategory: string
}

export const ROOT_PATH = `${import.meta.env.BASE_URL}ehseight`

export const CATEGORIES: Category[] = [
  { slug: 'all', name: '전체상품', description: '움직임 없이 차분하게 감상하는 에세잇 16종 정적 매거진 카탈로그' },
  { slug: 'new', name: '신상품', description: '2026년 12월, 가장 먼저 만나는 에세잇의 겨울 신상' },
  { slug: 'set', name: '셋업', description: '코디 고민 없이 비율이 완성되는 니트 투피스 · 쓰리피스' },
  { slug: 'outwear', name: '아우터', description: '데이터랩 인기 키워드 퍼 무드를 담은 겨울 아우터' },
  { slug: 'tops', name: '상의', description: '글리터·아가일·폴라 등 아우터 속을 채우는 니트 탑' },
  { slug: 'bottoms', name: '하의', description: '코듀로이 와이드·머메이드 스커트 등 하체 커버 하의' },
  { slug: 'dress', name: '원피스', description: '하나만으로 여리한 라인이 사는 겨울 니트 원피스' },
  { slug: 'acc', name: '잡화', description: '미들 워머부츠, 바게트 숄더백 등 룩의 완성도' },
]

export const PRODUCTS: ProductItem[] = [
  {
    id: '953',
    name: '[4COLOR/버뮤다 니트 투피스] 도톰 울 브이넥 니트 & 와이드 버뮤다 팬츠 겨울 셋업',
    shortName: '버뮤다 니트 투피스 (4COLOR)',
    categorySlug: 'set',
    categoryName: '셋업',
    price: 52900,
    originalPrice: 62900,
    badge: '특집픽',
    image: `${import.meta.env.BASE_URL}ehseight/products/953-charcoal-1.jpg`,
    hangerImage: `${import.meta.env.BASE_URL}ehseight/products/953-hanger.jpg`,
    colors: [
      {
        name: '차콜',
        hex: '#474747',
        image: `${import.meta.env.BASE_URL}ehseight/products/953-charcoal-1.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/953-charcoal-2.jpg`,
        colorStory: '가장 슬림해 보이는 다크 톤으로, 실내에서도 흐트러짐 없는 세련된 무드를 완성합니다.',
        mirrorCoordi: '블랙 레더 미들부츠 + 화이트 이너 티셔츠 레이어드',
      },
      {
        name: '연베이지',
        hex: '#E2CCA5',
        image: `${import.meta.env.BASE_URL}ehseight/products/953-beige-1.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/953-beige-2.jpg`,
        colorStory: '얼굴빛을 화사하게 밝혀주는 크리미한 베이지로, 부드럽고 여성스러운 인상을 줍니다.',
        mirrorCoordi: '아이보리 목폴라 이너 + 브라운 바게트 숄더백',
      },
      {
        name: '브라운',
        hex: '#501704',
        image: `${import.meta.env.BASE_URL}ehseight/products/953-brown-1.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/953-brown-2.jpg`,
        colorStory: '깊이감 있는 딥 브라운 컬러가 니트 특유의 포근한 텍스처를 가장 고급스럽게 살려줍니다.',
        mirrorCoordi: '블랙 버클 미들부츠 + 숄더백으로 완성하는 클래식 윈터룩',
      },
      {
        name: '블랙',
        hex: '#000000',
        image: `${import.meta.env.BASE_URL}ehseight/products/953-black-1.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/953-black-2.jpg`,
        colorStory: '군살을 가장 확실하게 정리해 주는 베이직 블랙으로, 상·하의 단독 활용도가 가장 높습니다.',
        mirrorCoordi: '화이트 이너 배색 포인트 + 블랙 워머부츠 모던룩',
      },
    ],
    sizes: ['FREE (44~66)'],
    note: '여리한 브이넥 니트와 하체 커버 와이드 버뮤다 팬츠의 완벽한 겨울 셋업',
    editorSummary:
      '따뜻한 울 블렌딩 니트 텍스처로 포근함을 살리면서도, 깔끔한 브이넥과 와이드 버뮤다 기장으로 부해 보이지 않고 세련된 비율을 만들어 주는 에세잇 대표 셋업입니다.',
    trendTag: '#겨울니트셋업',
    isBest: true,
    fitSpecs: [
      { label: '권장 사이즈', value: 'FREE (44~66)' },
      { label: '두께감', value: '도톰한 겨울 니트' },
      { label: '신축성', value: '보통 (편안한 활동성)' },
      { label: '안감 / 비침', value: '없음 / 비침 없음' },
      { label: '소재', value: '폴리 · 아크릴 · 비스코스 · 울' },
      { label: '모델 스펙', value: '160cm · Top 44 · Pants 25' },
    ],
    editorPoints: [
      { title: '포근한 도톰 울 텍스처', desc: '부드럽게 감기는 니트 원단으로 까슬거림을 줄이고 보온성을 높였습니다.' },
      { title: '여리여리한 브이넥 라인', desc: '목선이 길어 보이는 브이넥과 여유로운 드롭 핏으로 상체 라인을 깔끔하게 정리합니다.' },
      { title: '하체 커버 와이드 버뮤다', desc: '미들부츠·롱부츠와 매치하기 가장 좋은 크롭 와이드 핏과 실용적인 포켓 디테일.' },
    ],
    coordiLooks: [
      {
        lookNumber: 'COORDINATE 01',
        moodTitle: '시크 도심 꾸안꾸룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/953-charcoal-2.jpg`,
        formula: '차콜 니트 투피스 + 화이트 얇은 티셔츠 레이어드 + 6cm 버클 미들부츠',
        description: '상의 밑단으로 화이트 이너를 살짝 빼어 입으면 시선이 분산되면서 다리가 한층 길어 보입니다.',
        recommendedColor: '차콜',
      },
      {
        lookNumber: 'COORDINATE 02',
        moodTitle: '포근한 크림 라떼 데이트룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/953-beige-2.jpg`,
        formula: '연베이지 투피스 + 화이트 반목 폴라티 + 딥브라운 숄더백',
        description: '목선을 따뜻하게 감싸는 화이트 폴라를 브이넥 안에 받쳐 입어 한겨울 실내 데이트룩으로 제격입니다.',
        recommendedColor: '연베이지',
      },
      {
        lookNumber: 'COORDINATE 03',
        moodTitle: '모던 클래식 하객·모임룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/953-brown-2.jpg`,
        formula: '브라운/블랙 투피스 + 바게트 레더백 + 롱코트 아우터',
        description: '차분한 브라운·블랙 셋업 위에 롱코트를 걸치면 격식 있는 연말 모임이나 오피스룩으로도 손색없습니다.',
        recommendedColor: '브라운',
      },
    ],
  },
  {
    id: '958',
    name: '[2COLOR/뒷포켓 디테일] 코듀로이 와이드팬츠 겨울 하체커버 골덴 포켓팬츠',
    shortName: '코듀로이 와이드팬츠 (2COLOR)',
    categorySlug: 'bottoms',
    categoryName: '하의',
    price: 59900,
    originalPrice: 69900,
    badge: '베스트',
    image: `${import.meta.env.BASE_URL}ehseight/products/d1204-1.jpg`,
    hangerImage: `${import.meta.env.BASE_URL}ehseight/products/958-hanger.jpg`,
    colors: [
      {
        name: '아이보리',
        hex: '#FEFFEF',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1204-1.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/d1204-11.jpg`,
        colorStory: '겨울 코듀로이의 따뜻함을 가장 화사하게 살려주며 비침 걱정 없이 탄탄하게 잡아주는 크림 아이보리입니다.',
        mirrorCoordi: '딥퍼플·차콜 브이넥 니트와 매치해 상체에 포인트를 주는 화사한 겨울 코디',
      },
      {
        name: '네이비',
        hex: '#000082',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1204-7.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/d1204-8.jpg`,
        colorStory: '블랙보다 부드럽고 세련된 딥 네이비 톤이 와이드 핏의 부피감을 차분하게 눌러 더욱 슬림해 보입니다.',
        mirrorCoordi: '연베이지 니트 + 크림 숄더백으로 완성하는 담백한 겨울 출근룩',
      },
    ],
    sizes: ['S', 'M', 'L'],
    note: '데이터랩 인기 키워드 코듀로이! 뒷포켓 디테일로 힙 라인까지 예쁜 와이드 팬츠',
    editorSummary:
      '도톰한 골덴 소재가 찬 바람을 든든하게 막아주고, 허벅지부터 발목까지 일자로 툭 떨어지는 와이드 핏이 하체 체형을 완벽하게 커버합니다.',
    trendTag: '#코듀로이팬츠',
    isBest: true,
    fitSpecs: [
      { label: '사이즈', value: 'S / M / L' },
      { label: '두께감', value: '도톰함 (한겨울 착용)' },
      { label: '신축성', value: '약간 있음 (편안한 착용)' },
      { label: '비침 / 안감', value: '비침 없음 / 기모감 결' },
    ],
    editorPoints: [
      { title: '하체 완벽 커버 일자 와이드', desc: '골반부터 밑단까지 곧게 뻗어 다리가 길고 곧아 보입니다.' },
      { title: '입체적인 뒷포켓 포인트', desc: '높게 설계된 아웃포켓이 힙업 효과를 주며 뒷모습까지 정돈합니다.' },
    ],
    coordiLooks: [
      {
        lookNumber: 'COORDINATE 01',
        moodTitle: '포인트 컬러 니트 매치 (아이보리)',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1204-1.jpg`,
        formula: '아이보리 코듀로이 팬츠 + 딥퍼플 글리터 브이넥 니트',
        description: '깨끗한 아이보리 팬츠가 컬러감 있는 니트를 자연스럽게 받아주어 얼굴이 살아나는 겨울 데이트룩을 완성합니다.',
        recommendedColor: '아이보리',
      },
      {
        lookNumber: 'COORDINATE 02',
        moodTitle: '차분한 모노톤 출근룩 (아이보리)',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1204-11.jpg`,
        formula: '아이보리 코듀로이 팬츠 + 차콜 브이넥 니트 + 화이트 백',
        description: '차콜과 아이보리의 클래식한 조합으로 매일 입어도 질리지 않는 단정한 데일리 코디입니다.',
        recommendedColor: '아이보리',
      },
      {
        lookNumber: 'COORDINATE 03',
        moodTitle: '담백한 크림 & 네이비 밸런스 (네이비)',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1204-8.jpg`,
        formula: '네이비 코듀로이 팬츠 + 연베이지 니트 + 호보 숄더백',
        description: '어두운 하의로 무게중심을 잡고 밝은 베이지 상의를 매치해 안정감 있고 날씬해 보입니다.',
        recommendedColor: '네이비',
      },
    ],
  },
  {
    id: '957',
    name: '[4COLOR/스팽글포인트] 글리터 브이넥 모헤어 루즈핏 니트',
    shortName: '글리터 브이넥 니트 (4COLOR)',
    categorySlug: 'tops',
    categoryName: '상의',
    price: 39900,
    originalPrice: 49900,
    badge: '신상품',
    image: `${import.meta.env.BASE_URL}ehseight/products/d1204-3.jpg`,
    hangerImage: `${import.meta.env.BASE_URL}ehseight/products/957-hanger.jpg`,
    colors: [
      {
        name: '연베이지',
        hex: '#E2CCA5',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1204-9.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/d1204-7.jpg`,
        colorStory: '모헤어의 포근한 결감과 은은한 글리터가 가장 부드럽고 청순하게 어우러지는 컬러입니다.',
        mirrorCoordi: '네이비 코듀로이 팬츠 또는 새틴 롱스커트와 여리하게 매치',
      },
      {
        name: '차콜',
        hex: '#474747',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1204-13.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/d1204-11.jpg`,
        colorStory: '차분한 차콜 바탕 위로 미세한 스팽글이 은은하게 빛나 세련된 연말 분위기를 자아냅니다.',
        mirrorCoordi: '아이보리 와이드 팬츠와 깔끔한 모노톤 코디',
      },
      {
        name: '딥퍼플',
        hex: '#8D068E',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1204-3.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/d1204-1.jpg`,
        colorStory: '쿨톤·웜톤 구애 없이 얼굴에 화사한 생기를 불어넣는 매력적인 플럼 퍼플 컬러입니다.',
        mirrorCoordi: '크림/아이보리 팬츠 + 블랙 미니백으로 포인트 스타일링',
      },
      {
        name: '네이비',
        hex: '#000082',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1204-15.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/d1204-14.jpg`,
        colorStory: '단정하면서도 밤 조명 아래 은근한 반짝임이 돋보이는 클래식 네이비입니다.',
        mirrorCoordi: '아이보리 코듀로이 팬츠 또는 그레이 스커트와 단정한 매치',
      },
    ],
    sizes: ['FREE (44~66)'],
    note: '은은한 스팽글 포인트와 포근한 모헤어 터치감이 돋보이는 연말·데이트 브이넥 니트',
    editorSummary:
      '과하지 않은 미세 스팽글 원사가 움직일 때마다 은은하게 반짝이며, 루즈한 드롭 숄더와 적당한 브이넥 파임으로 쇄골 라인을 여리하게 살려줍니다.',
    trendTag: '#글리터니트',
    fitSpecs: [
      { label: '권장 사이즈', value: 'FREE (44~66)' },
      { label: '촉감', value: '포근한 모헤어 블렌드' },
      { label: '신축성', value: '좋음 (여유로운 루즈핏)' },
      { label: '두께감', value: '보통 (아우터 이너 최적)' },
    ],
    editorPoints: [
      { title: '일상에서도 부담 없는 글리터', desc: '잔잔한 스팽글 포인트로 출근룩부터 연말 모임까지 자연스럽게 어울립니다.' },
      { title: '체형 커버 루즈핏 브이넥', desc: '어깨선이 자연스럽게 드롭되어 상체가 여리여리해 보입니다.' },
    ],
    coordiLooks: [
      {
        lookNumber: 'COORDINATE 01',
        moodTitle: '화사한 연말 포인트룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1204-5.jpg`,
        formula: '딥퍼플 글리터 니트 + 아이보리 코듀로이 와이드팬츠',
        description: '아우터를 벗었을 때 단번에 시선을 사로잡는 컬러 매치로 연말 저녁 약속에 추천합니다.',
        recommendedColor: '딥퍼플',
      },
      {
        lookNumber: 'COORDINATE 02',
        moodTitle: '청순 내추럴 크림룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1204-7.jpg`,
        formula: '연베이지 글리터 니트 + 네이비 와이드 팬츠',
        description: '밝은 상의와 짙은 하의의 정석 배색으로 부드러우면서도 깔끔한 인상을 남깁니다.',
        recommendedColor: '연베이지',
      },
      {
        lookNumber: 'COORDINATE 03',
        moodTitle: '모던 시티 캐주얼',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1204-14.jpg`,
        formula: '차콜 글리터 니트 + 앞코 살짝 넣은 아이보리 팬츠',
        description: '니트 앞부분만 바지에 살짝 넣어 입으면 다리가 길어 보이는 세련된 비율이 완성됩니다.',
        recommendedColor: '차콜',
      },
    ],
  },
  {
    id: '955',
    name: '[3COLOR/롱지퍼원피스] 반집업 카라 골지 니트 롱 원피스',
    shortName: '반집업 니트 롱원피스 (3COLOR)',
    categorySlug: 'dress',
    categoryName: '원피스',
    price: 49900,
    originalPrice: 59900,
    badge: '베스트',
    image: `${import.meta.env.BASE_URL}ehseight/products/955-1.jpg`,
    hangerImage: `${import.meta.env.BASE_URL}ehseight/products/955-hanger.jpg`,
    colors: [
      {
        name: '베이지',
        hex: '#D7B170',
        image: `${import.meta.env.BASE_URL}ehseight/products/955-1.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/955-a.jpg`,
        colorStory: '부드러운 오트밀 베이지 톤이 골지 결을 따라 따뜻하고 우아한 분위기를 연출합니다.',
        mirrorCoordi: '브라운 바게트 숄더백 + 블랙 앵클부츠 데이트룩',
      },
      {
        name: '차콜',
        hex: '#474747',
        image: `${import.meta.env.BASE_URL}ehseight/products/955-2.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/955-6.jpg`,
        colorStory: '세로 골지 조직과 차콜 컬러가 만나 바디 실루엣을 한층 길고 슬림하게 정돈해 줍니다.',
        mirrorCoordi: '블랙 스퀘어 숄더백 + 미들부츠로 시크한 도심 원피스룩',
      },
      {
        name: '블랙',
        hex: '#000000',
        image: `${import.meta.env.BASE_URL}ehseight/products/955-b.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/955-hanger.jpg`,
        colorStory: '군더더기 없이 깔끔하게 떨어지는 블랙으로, 엠버브라운 가방 하나만 매치해도 멋스럽습니다.',
        mirrorCoordi: '엠버브라운 숄더백 포인트 + 롱코트 하객룩',
      },
    ],
    sizes: ['FREE (44~66)'],
    note: '쇼핑인사이트 8위 니트원피스! 반집업 카라로 분위기 조절이 가능한 골지 롱원피스',
    editorSummary:
      '지퍼를 올리면 포근한 하이넥으로, 살짝 내리면 여리한 오픈 카라 브이넥으로 두 가지 분위기를 연출할 수 있는 활용도 만점 겨울 원피스입니다.',
    trendTag: '#니트원피스',
    isBest: true,
    fitSpecs: [
      { label: '권장 사이즈', value: 'FREE (44~66)' },
      { label: '두께감', value: '도톰한 겨울 골지' },
      { label: '신축성', value: '매우 좋음 (편안한 착용)' },
      { label: '비침', value: '없음' },
    ],
    editorPoints: [
      { title: '투웨이 롱 지퍼 카라', desc: '지퍼 깊이에 따라 캐주얼과 페미닌 무드를 자유롭게 넘나듭니다.' },
      { title: '부해 보이지 않는 세로 골지', desc: '체형에 달라붙지 않으면서도 세로 라인을 강조해 슬림해 보입니다.' },
    ],
    coordiLooks: [
      {
        lookNumber: 'COORDINATE 01',
        moodTitle: '우아한 베이지 & 브라운 톤온톤',
        image: `${import.meta.env.BASE_URL}ehseight/products/955-a.jpg`,
        formula: '베이지 반집업 원피스 + 딥브라운 바게트 숄더백',
        description: '따뜻한 베이지 원피스에 짙은 브라운 가방을 매치해 차분하고 고급스러운 겨울 약속룩을 연출합니다.',
        recommendedColor: '베이지',
      },
      {
        lookNumber: 'COORDINATE 02',
        moodTitle: '시크 차콜 오피스·모임룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/955-6.jpg`,
        formula: '차콜 반집업 원피스 + 블랙 스퀘어백 + 앵클부츠',
        description: '지퍼를 쇄골선까지 살짝 열어 목선을 시원하게 연출한 세련된 차콜 스타일링입니다.',
        recommendedColor: '차콜',
      },
      {
        lookNumber: 'COORDINATE 03',
        moodTitle: '블랙 & 엠버 포인트룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/955-b.jpg`,
        formula: '블랙 반집업 원피스 + 엠버브라운 레더백 포인트',
        description: '올블랙의 단조로움을 카멜빛 엠버브라운 백으로 화사하게 깨운 센스 있는 매치입니다.',
        recommendedColor: '블랙',
      },
    ],
  },
  {
    id: '952',
    name: '[3COLOR/머메이드 니트 롱스커트] 골반핏 밴딩 골지 니트 스커트',
    shortName: '머메이드 니트 롱스커트 (3COLOR)',
    categorySlug: 'bottoms',
    categoryName: '하의',
    price: 39900,
    originalPrice: 49900,
    badge: '베스트',
    image: `${import.meta.env.BASE_URL}ehseight/products/952-1.jpg`,
    hangerImage: `${import.meta.env.BASE_URL}ehseight/products/952-hanger.jpg`,
    colors: [
      {
        name: '베이지',
        hex: '#D7B170',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1201-7.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/952-hanger.jpg`,
        colorStory: '걸을 때마다 유려하게 퍼지는 머메이드 주름 결이 가장 입체적이고 우아하게 드러나는 베이지입니다.',
        mirrorCoordi: '연베이지 양털 퍼 베스트 + 스웨이드 부츠 톤온톤 코디',
      },
      {
        name: '차콜',
        hex: '#474747',
        image: `${import.meta.env.BASE_URL}ehseight/products/952-1.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/952-hanger.jpg`,
        colorStory: '골반부터 허벅지 라인은 슬림하게 잡아주고 발목에서 은은하게 퍼지는 세련된 그레이시 차콜입니다.',
        mirrorCoordi: '크림 니트 + 연베이지 퍼 조끼 + 블랙 체인백',
      },
      {
        name: '블랙',
        hex: '#000000',
        image: `${import.meta.env.BASE_URL}ehseight/products/952-3.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/d1201-12.jpg`,
        colorStory: '가장 날씬해 보이는 클래식 블랙으로, 어떤 겨울 아우터나 컬러 니트와도 완벽히 어울립니다.',
        mirrorCoordi: '진베이지 양털 베스트 + 블랙 폴라티 레이어드',
      },
    ],
    sizes: ['FREE (44~66)'],
    note: '골반 라인을 예쁘게 살려주고 밑단으로 갈수록 우아하게 퍼지는 머메이드 니트 스커트',
    editorSummary:
      '편안한 전체 허리 밴딩과 탄력 있는 골지 니트 짜임으로 복부 압박 없이 하루 종일 편안하며, 드라마틱한 머메이드 밑단이 여성스러운 실루엣을 완성합니다.',
    trendTag: '#머메이드스커트',
    isBest: true,
    fitSpecs: [
      { label: '권장 사이즈', value: 'FREE (44~66)' },
      { label: '허리 디테일', value: '탄탄한 전체 밴딩' },
      { label: '신축성', value: '매우 좋음' },
      { label: '비침', value: '없음 (도톰 니트)' },
    ],
    editorPoints: [
      { title: '체형 보정 머메이드 라인', desc: '무릎 위는 슬림하게, 아래는 풍성하게 퍼져 다리가 길어 보입니다.' },
      { title: '무릎 나옴 적은 탄탄 골지', desc: '밀도 높은 니트 조직으로 복원력이 뛰어납니다.' },
    ],
    coordiLooks: [
      {
        lookNumber: 'COORDINATE 01',
        moodTitle: '화사한 올베이지 여신룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1201-7.jpg`,
        formula: '베이지 머메이드 스커트 + 아이보리 이너 + 연베이지 양털 베스트',
        description: '머리부터 발끝까지 밝은 크림·베이지 톤을 겹쳐 입어 사랑스러운 연말 데이트룩을 완성합니다.',
        recommendedColor: '베이지',
      },
      {
        lookNumber: 'COORDINATE 02',
        moodTitle: '밸런스 좋은 크림 & 차콜룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/952-1.jpg`,
        formula: '차콜 머메이드 스커트 + 연베이지 퍼 베스트 + 미니 숄더백',
        description: '포근한 상의 볼륨감을 차콜 머메이드 스커트가 슬림하게 받아주는 황금 비율 코디입니다.',
        recommendedColor: '차콜',
      },
      {
        lookNumber: 'COORDINATE 03',
        moodTitle: '모던 모카 & 블랙 코디',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1201-12.jpg`,
        formula: '블랙 머메이드 스커트 + 블랙 이너 + 진베이지 퍼 베스트',
        description: '이너와 스커트를 블랙으로 통일해 세로선을 강조하고 아우터로 포인트를 준 날씬한 겨울 코디입니다.',
        recommendedColor: '블랙',
      },
    ],
  },
  {
    id: '956',
    name: '[3COLOR/자석 숄더백] 바게트 스퀘어 레더 미니멀 숄더백',
    shortName: '바게트 자석 숄더백 (3COLOR)',
    categorySlug: 'acc',
    categoryName: '잡화',
    price: 39900,
    originalPrice: 49900,
    badge: '신상품',
    image: `${import.meta.env.BASE_URL}ehseight/products/956-main.jpg`,
    hangerImage: `${import.meta.env.BASE_URL}ehseight/products/956-main.jpg`,
    colors: [
      {
        name: '블랙',
        hex: '#000000',
        image: `${import.meta.env.BASE_URL}ehseight/products/956-black.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/955-3.jpg`,
        colorStory: '매끈한 은은한 광택의 블랙 레더로 하객룩과 오피스룩에 가장 손이 자주 가는 기본 컬러입니다.',
        mirrorCoordi: '차콜·그레이 니트 원피스 및 모노톤 코트에 시크하게 매치',
      },
      {
        name: '브라운',
        hex: '#501704',
        image: `${import.meta.env.BASE_URL}ehseight/products/956-brown.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/955-a.jpg`,
        colorStory: '에스프레소처럼 깊고 진한 다크 브라운으로 베이지·크림 계열 겨울옷에 고급스럽게 어우러집니다.',
        mirrorCoordi: '베이지 니트 원피스 또는 버뮤다 투피스와 톤온톤 매치',
      },
      {
        name: '엠버브라운',
        hex: '#9A5B25',
        image: `${import.meta.env.BASE_URL}ehseight/products/956-amber.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/955-b.jpg`,
        colorStory: '따뜻한 카멜빛이 감도는 엠버브라운으로 어두운 겨울 아우터 위에 확실한 포인트가 됩니다.',
        mirrorCoordi: '블랙 원피스·블랙 코트 위에 경쾌한 컬러 포인트',
      },
    ],
    sizes: ['FREE'],
    note: '겨울 코트와 셋업에 깔끔하게 어울리는 스퀘어 바게트 쉐입의 자석 숄더백',
    editorSummary:
      '어깨에서 흘러내리지 않는 안정적인 롱 스트랩과 간편한 원터치 자석 플랩으로 디자인과 수납 실용성을 모두 갖춘 데일리 바게트백입니다.',
    trendTag: '#바게트백',
    fitSpecs: [
      { label: '사이즈', value: 'FREE (수납력 우수)' },
      { label: '여밈 방식', value: '원터치 자석 클로징' },
      { label: '스트랩', value: '겨울 아우터 위 착용 가능' },
      { label: '무게감', value: '가벼운 데일리 경량' },
    ],
    editorPoints: [
      { title: '두꺼운 코트 위에도 편안한 스트랩', desc: '여유 있는 핸들 드롭 길이로 패딩·코트 위에도 거뜬히 멜 수 있습니다.' },
      { title: '흐트러짐 없는 탄탄한 스퀘어 각', desc: '소지품을 넣어도 가방 밑단이 처지지 않고 단정한 쉐입을 유지합니다.' },
    ],
    coordiLooks: [
      {
        lookNumber: 'COORDINATE 01',
        moodTitle: '차콜 원피스 & 블랙 백 매치',
        image: `${import.meta.env.BASE_URL}ehseight/products/955-3.jpg`,
        formula: '블랙 바게트백 + 차콜 골지 니트 원피스',
        description: '차분한 모노톤 룩에 단정한 직사각 레더 쉐입이 더해져 깔끔한 도심 출근룩이 완성됩니다.',
        recommendedColor: '블랙',
      },
      {
        lookNumber: 'COORDINATE 02',
        moodTitle: '베이지 원피스 & 딥브라운 백 매치',
        image: `${import.meta.env.BASE_URL}ehseight/products/955-a.jpg`,
        formula: '브라운 바게트백 + 베이지 니트 원피스',
        description: '부드러운 니트 질감과 매끈한 브라운 가죽의 텍스처 대비가 세련된 분위기를 연출합니다.',
        recommendedColor: '브라운',
      },
      {
        lookNumber: 'COORDINATE 03',
        moodTitle: '올블랙 룩 & 엠버 포인트 매치',
        image: `${import.meta.env.BASE_URL}ehseight/products/955-b.jpg`,
        formula: '엠버브라운 바게트백 + 블랙 니트 룩',
        description: '무채색 겨울 옷차림에 따뜻한 엠버브라운 백 하나로 감각적인 포인트를 더합니다.',
        recommendedColor: '엠버브라운',
      },
    ],
  },
  {
    id: '954',
    name: '[6cm/미들 워머부츠] 레더 버클 셔링 빈티지 미들부츠',
    shortName: '레더 버클 미들부츠 (6cm)',
    categorySlug: 'acc',
    categoryName: '잡화',
    price: 65900,
    originalPrice: 75900,
    badge: '신상품',
    image: `${import.meta.env.BASE_URL}ehseight/products/954-main.jpg`,
    hangerImage: `${import.meta.env.BASE_URL}ehseight/products/954-detail.jpg`,
    colors: [
      {
        name: '블랙 · 데일리 셔링핏',
        hex: '#000000',
        image: `${import.meta.env.BASE_URL}ehseight/products/954-main.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/954-detail.jpg`,
        colorStory: '종아리 알을 자연스럽게 감싸주는 루즈한 워머 셔링 핏으로 다리가 곧고 얇아 보입니다.',
        mirrorCoordi: '버뮤다 와이드 팬츠 아래 매치해 빈틈없이 따뜻한 겨울 코디',
      },
      {
        name: '블랙 · 스커트/쇼츠 매치',
        hex: '#222222',
        image: `${import.meta.env.BASE_URL}ehseight/products/954-sub1.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/954-sub2.jpg`,
        colorStory: '과하지 않은 세미 포인티드 토와 빈티지 실버 버클이 다리 라인을 길어 보이게 합니다.',
        mirrorCoordi: '미니스커트·골지 숏팬츠와 함께 세련된 연말룩 연출',
      },
    ],
    sizes: ['230', '235', '240', '245', '250'],
    note: '버뮤다 팬츠·미니스커트와 찰떡궁합! 6cm 굽과 셔링 버클 디테일의 워머부츠',
    editorSummary:
      '안정적인 6cm 미들 굽과 발목을 압박하지 않는 워머 스타일 셔링 디자인으로, 오래 걸어도 편안하면서 비율을 확실히 살려주는 겨울 필수 부츠입니다.',
    trendTag: '#미들워머부츠',
    fitSpecs: [
      { label: '사이즈', value: '230 ~ 250 (5mm 단위)' },
      { label: '굽 높이', value: '6cm 안정적인 청키미들힐' },
      { label: '통 핏', value: '여유 있는 워머 커버 핏' },
      { label: '포인트', value: '측면 쓰리 버클 스트랩' },
    ],
    editorPoints: [
      { title: '종아리 미운 살 커버 워머 디자인', desc: '통이 여유롭게 잡혀 있어 종아리 라인에 구애받지 않고 예쁘게 떨어집니다.' },
      { title: '비율 보정 6cm 굽', desc: '키높이 효과는 확실하면서 발바닥 피로도는 낮춘 데일리 굽 높이입니다.' },
    ],
    coordiLooks: [
      {
        lookNumber: 'COORDINATE 01',
        moodTitle: '차콜 버뮤다 투피스 매치',
        image: `${import.meta.env.BASE_URL}ehseight/products/953-charcoal-1.jpg`,
        formula: '버클 미들부츠 + 차콜 버뮤다 니트 투피스',
        description: '7~8부 버뮤다 팬츠 밑단과 미들부츠가 자연스럽게 이어져 다리가 드러나지 않고 따뜻합니다.',
        recommendedColor: '블랙 · 데일리 셔링핏',
      },
      {
        lookNumber: 'COORDINATE 02',
        moodTitle: '브라운 셋업 빈티지 매치',
        image: `${import.meta.env.BASE_URL}ehseight/products/953-brown-1.jpg`,
        formula: '버클 미들부츠 + 딥브라운 니트 셋업',
        description: '측면 버클 디테일이 걸을 때마다 은근한 포인트가 되어 심플한 니트 룩을 살려줍니다.',
        recommendedColor: '블랙 · 데일리 셔링핏',
      },
      {
        lookNumber: 'COORDINATE 03',
        moodTitle: '쇼츠 & 미니스커트 매치',
        image: `${import.meta.env.BASE_URL}ehseight/products/954-sub2.jpg`,
        formula: '버클 미들부츠 + 겨울 골지 숏팬츠/미니스커트',
        description: '무릎 아래 미들 기장이 허벅지와 종아리 비율을 가장 이상적으로 나누어 줍니다.',
        recommendedColor: '블랙 · 스커트/쇼츠 매치',
      },
    ],
  },
  {
    id: '951',
    name: '[2COLOR/양털 퍼 베스트] 카라 뽀글이 양털 퍼 조끼 레이어드 아우터',
    shortName: '양털 카라 퍼 베스트 (2COLOR)',
    categorySlug: 'outwear',
    categoryName: '아우터',
    price: 58900,
    originalPrice: 68900,
    badge: '신상품',
    image: `${import.meta.env.BASE_URL}ehseight/products/d1201-3.jpg`,
    hangerImage: `${import.meta.env.BASE_URL}ehseight/products/951-hanger.jpg`,
    colors: [
      {
        name: '연베이지',
        hex: '#EAE0D0',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1201-3.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/952-1.jpg`,
        colorStory: '뽀송하고 화사한 아이보리빛 연베이지로 얼굴 주변에 반사판을 댄 듯 환하게 밝혀줍니다.',
        mirrorCoordi: '크림 폴라티 + 차콜/베이지 머메이드 스커트와 사랑스럽게 매치',
      },
      {
        name: '진베이지',
        hex: '#B89B72',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1201-9.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/952-3.jpg`,
        colorStory: '따뜻한 밀크티 브라운 톤의 진베이지로 블랙 이너 위에 걸쳤을 때 가장 고급스럽습니다.',
        mirrorCoordi: '블랙 니트 + 블랙 머메이드 롱스커트와 모던 페미닌 코디',
      },
    ],
    sizes: ['FREE (44~66)'],
    note: '데이터랩 인기 키워드 퍼자켓·패딩조끼 무드! 포근한 양털 카라 더블 버튼 퍼 베스트',
    editorSummary:
      '넓은 빅 카라가 얼굴을 작아 보이게 하고, 넉넉한 암홀과 더블 버튼 디자인으로 두꺼운 겨울 니트나 코트 안팎에 자유롭게 레이어드할 수 있습니다.',
    trendTag: '#양털퍼베스트',
    fitSpecs: [
      { label: '권장 사이즈', value: 'FREE (44~66)' },
      { label: '두께감 / 보온', value: '도톰하고 포근한 퍼' },
      { label: '안감', value: '전체 안감 처리 (깔끔한 착용)' },
      { label: '클로징', value: '더블 버튼 여밈' },
    ],
    editorPoints: [
      { title: '얼굴 소멸 와이드 퍼 카라', desc: '볼륨감 있는 카라 라인이 시선을 위로 끌어올려 비율이 좋아 보입니다.' },
      { title: '끼임 없는 여유 암홀', desc: '니트, 원피스, 얇은 자켓 위에도 편안하게 걸칠 수 있습니다.' },
    ],
    coordiLooks: [
      {
        lookNumber: 'COORDINATE 01',
        moodTitle: '러블리 크림 레이어드룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/952-2.jpg`,
        formula: '연베이지 퍼 베스트 + 크림 니트 + 차콜 롱스커트',
        description: '실내외 온도 차가 큰 겨울철, 팔 활동성은 편하면서도 체온을 따뜻하게 지켜주는 데이트 코디입니다.',
        recommendedColor: '연베이지',
      },
      {
        lookNumber: 'COORDINATE 02',
        moodTitle: '우아한 올베이지 톤온톤',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1201-7.jpg`,
        formula: '연베이지 퍼 베스트 + 베이지 머메이드 니트 스커트',
        description: '부드러운 뉴트럴 컬러끼리 매치해 여성 잡지 화보 같은 분위기를 연출합니다.',
        recommendedColor: '연베이지',
      },
      {
        lookNumber: 'COORDINATE 03',
        moodTitle: '시크 블랙 & 진베이지 매치',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1201-14.jpg`,
        formula: '진베이지 퍼 베스트 + 올블랙 상·하의 + 체인 숄더백',
        description: '차분한 올블랙 코디 위에 진베이지 퍼 베스트 하나로 고급스러운 연말 모임룩이 완성됩니다.',
        recommendedColor: '진베이지',
      },
    ],
  },
  {
    id: '927',
    name: '[2COLOR/가디건&밴딩스커트 셋업] 꽈배기 카라가디건 니트 스커트 투피스',
    shortName: '꽈배기 카라가디건 & 스커트 셋업',
    categorySlug: 'set',
    categoryName: '셋업',
    price: 47900,
    originalPrice: 57900,
    badge: '베스트',
    image: `${import.meta.env.BASE_URL}ehseight/products/927-1.jpg`,
    hangerImage: `${import.meta.env.BASE_URL}ehseight/products/927-hanger.jpg`,
    colors: [
      {
        name: '그레이',
        hex: '#8E9094',
        image: `${import.meta.env.BASE_URL}ehseight/products/927-1.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/927-4.jpg`,
        colorStory: '입체적인 꽈배기 케이블 조직과 플리츠 스커트 주름 결이 가장 선명하고 단정하게 살아나는 그레이입니다.',
        mirrorCoordi: '블랙 미들부츠 + 미니 토트백으로 발랄하고 단정한 데이트룩',
      },
      {
        name: '블랙',
        hex: '#000000',
        image: `${import.meta.env.BASE_URL}ehseight/products/927-7.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/927-10.jpg`,
        colorStory: '단정한 카라넥과 어우러져 격식 있는 자리에서도 빛나는 깔끔하고 슬림한 올블랙 셋업입니다.',
        mirrorCoordi: '롱부츠 또는 로퍼와 함께 하객룩·연말 모임룩 연출',
      },
    ],
    sizes: ['FREE (44~66)'],
    note: '단정한 카라 디테일과 클래식한 꽈배기 짜임이 매력적인 가디건 & 플리츠 스커트 투피스',
    editorSummary:
      '클래식한 케이블 카라 가디건과 걸을 때마다 사랑스럽게 퍼지는 뒷밴딩 니트 미니 플리츠 스커트 세트로, 함께 입어도 따로 입어도 활용도가 높습니다.',
    trendTag: '#꽈배기투피스',
    fitSpecs: [
      { label: '권장 사이즈', value: 'FREE (44~66)' },
      { label: '스커트 허리', value: '편안한 뒷밴딩' },
      { label: '두께감', value: '도톰한 케이블 니트' },
      { label: '신축성', value: '좋음' },
    ],
    editorPoints: [
      { title: '단정한 카라넥 가디건', desc: '단추를 모두 채우면 니트 탑처럼, 열면 아우터 가디건처럼 착용됩니다.' },
      { title: 'A라인 플리츠 니트 스커트', desc: '허벅지 라인을 자연스럽게 커버해 다리가 날씬해 보입니다.' },
    ],
    coordiLooks: [
      {
        lookNumber: 'COORDINATE 01',
        moodTitle: '클래식 프레피 그레이룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/927-4.jpg`,
        formula: '그레이 꽈배기 셋업 + 블랙 버클 미들부츠',
        description: '경쾌한 미니 기장 스커트에 미들부츠를 매치해 귀엽고 세련된 겨울 프레피 무드를 냅니다.',
        recommendedColor: '그레이',
      },
      {
        lookNumber: 'COORDINATE 02',
        moodTitle: '시크 & 러블리 블랙 하객룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/927-10.jpg`,
        formula: '블랙 꽈배기 셋업 + 블랙 삭스부츠 + 핸드백',
        description: '군더더기 없는 블랙 컬러로 격식 있는 모임이나 소개팅룩으로 추천합니다.',
        recommendedColor: '블랙',
      },
    ],
  },
  {
    id: '864',
    name: '[4COLOR/글램투피스] 브이넥 골지 가디건 플레어 니트 롱스커트 셋업',
    shortName: '글램 브이넥 플레어 투피스 (4COLOR)',
    categorySlug: 'set',
    categoryName: '셋업',
    price: 42900,
    originalPrice: 52900,
    image: `${import.meta.env.BASE_URL}ehseight/products/864-charcoal.jpg`,
    hangerImage: `${import.meta.env.BASE_URL}ehseight/products/864-hanger.jpg`,
    colors: [
      {
        name: '아이보리',
        hex: '#FEFFEF',
        image: `${import.meta.env.BASE_URL}ehseight/products/864-ivory.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/864-cream.jpg`,
        colorStory: '깨끗하고 우아한 크림 아이보리 톤이 여성스러운 허리·골반 라인을 부드럽게 살려줍니다.',
        mirrorCoordi: '블랙 숄더백으로 모던한 대비를 준 연말 모임룩',
      },
      {
        name: '브라운',
        hex: '#501704',
        image: `${import.meta.env.BASE_URL}ehseight/products/864-brown.jpg`,
        colorStory: '차분하고 분위기 있는 초콜릿 브라운으로 가을부터 한겨울 코트 속 이너까지 고급스럽습니다.',
        mirrorCoordi: '블랙 레더백 + 앵클부츠로 완성하는 성숙한 무드',
      },
      {
        name: '차콜',
        hex: '#474747',
        image: `${import.meta.env.BASE_URL}ehseight/products/864-charcoal.jpg`,
        colorStory: '잘록한 허리 절개와 플레어 롱스커트 실루엣이 가장 슬림하고 도회적으로 보이는 베스트 컬러입니다.',
        mirrorCoordi: '블랙 토트백 + 심플한 실버 주얼리 오피스룩',
      },
      {
        name: '블랙',
        hex: '#000000',
        image: `${import.meta.env.BASE_URL}ehseight/products/864-black-crop.jpg`,
        colorStory: '중요한 모임이나 하객 자리에서 원피스 이상으로 단정하고 날씬해 보이는 클래식 블랙입니다.',
        mirrorCoordi: '진주 목걸이 또는 골드 버클 백으로 포인트 하객룩',
      },
    ],
    sizes: ['FREE (44~66)'],
    note: '허리 라인을 슬림하게 잡아주는 브이넥 가디건과 플레어 롱스커트 셋업',
    editorSummary:
      '허리는 잘록하게 잡아주고 아랫배와 하체는 플레어 롱스커트로 우아하게 커버해 입는 순간 고급스러운 실루엣이 완성되는 셋업입니다.',
    trendTag: '#글램롱셋업',
    fitSpecs: [
      { label: '권장 사이즈', value: 'FREE (44~66)' },
      { label: '핏 특징', value: '허리 슬림 · 스커트 플레어' },
      { label: '신축성', value: '좋음 (탄탄한 골지)' },
      { label: '비침', value: '없음' },
    ],
    editorPoints: [
      { title: '잘록한 허리 라인 메이킹', desc: '가디건 밑단 절개가 허리선을 높고 가늘어 보이게 연출합니다.' },
      { title: '발목까지 우아한 롱 플레어', desc: '체형 부담 없이 우아하게 떨어지는 맥시 롱 기장입니다.' },
    ],
    coordiLooks: [
      {
        lookNumber: 'COORDINATE 01',
        moodTitle: '화사한 아이보리 연말룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/864-cream.jpg`,
        formula: '아이보리 플레어 투피스 + 블랙 레더 백 & 부츠',
        description: '화사한 아이보리 셋업에 블랙 소품으로 포인트를 주어 단정하고 세련된 인상을 줍니다.',
        recommendedColor: '아이보리',
      },
      {
        lookNumber: 'COORDINATE 02',
        moodTitle: '분위기 있는 브라운 스튜디오룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/864-brown.jpg`,
        formula: '브라운 플레어 투피스 + 심플 숄더백',
        description: '별다른 액세서리 없이도 브라운 골지 텍스처만으로 깊이 있는 무드가 살아납니다.',
        recommendedColor: '브라운',
      },
      {
        lookNumber: 'COORDINATE 03',
        moodTitle: '도회적인 차콜 오피스룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/864-charcoal.jpg`,
        formula: '차콜 플레어 투피스 + 블랙 토트백',
        description: '출근룩부터 저녁 약속까지 완벽하게 소화하는 슬림 핏 차콜 코디입니다.',
        recommendedColor: '차콜',
      },
    ],
  },
  {
    id: '862',
    name: '[4COLOR/랩니트 투피스] 상체커버 허리잘록 니트 밴딩 와이드 투피스',
    shortName: '랩니트 와이드 투피스 (4COLOR)',
    categorySlug: 'set',
    categoryName: '셋업',
    price: 49900,
    originalPrice: 59900,
    image: `${import.meta.env.BASE_URL}ehseight/products/862-4.jpg`,
    hangerImage: `${import.meta.env.BASE_URL}ehseight/products/862-1.jpg`,
    colors: [
      {
        name: '베이지',
        hex: '#C5B39B',
        image: `${import.meta.env.BASE_URL}ehseight/products/862-4.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/862-5.jpg`,
        colorStory: '부드러운 오트밀 베이지 톤으로 랩 디자인의 자연스러운 셔링 결이 가장 우아하게 살아납니다.',
        mirrorCoordi: '블랙 숄더백 하나로 완성하는 편안하고 고급스러운 라운지·외출룩',
      },
      {
        name: '아이보리',
        hex: '#FEFFEF',
        image: `${import.meta.env.BASE_URL}ehseight/products/862-ivory-crop.jpg`,
        colorStory: '깨끗한 크림 아이보리 컬러가 얼굴을 화사하게 밝혀주며 포근한 겨울 감성을 더합니다.',
        mirrorCoordi: '카멜 코트 속 화사한 이너 셋업으로 추천',
      },
      {
        name: '그레이',
        hex: '#A9A9A9',
        image: `${import.meta.env.BASE_URL}ehseight/products/862-grey-crop.jpg`,
        colorStory: '쿨하고 모던한 미디엄 그레이 톤으로 데일리하게 입기 가장 실용적인 컬러입니다.',
        mirrorCoordi: '스니커즈나 앵클부츠 모두 잘 어울리는 이지 캐주얼',
      },
      {
        name: '차콜',
        hex: '#474747',
        image: `${import.meta.env.BASE_URL}ehseight/products/862-charcoal-crop.jpg`,
        colorStory: '상체와 하체 라인을 가장 슬림하게 정돈해 주는 차분한 다크 차콜 컬러입니다.',
        mirrorCoordi: '블랙 롱코트 + 레더백으로 모던한 오피스·모임룩',
      },
    ],
    sizes: ['FREE (44~66)'],
    note: '상체를 자연스럽게 감싸는 랩 디자인과 편안한 밴딩 와이드 팬츠 투피스',
    editorSummary:
      '크로스 랩 디자인이 쇄골은 살려주고 허리는 잘록하게 잡아주며, 고탄력 밴딩 와이드 팬츠로 장시간 착용이나 임부복·미시룩으로도 극찬받는 셋업입니다.',
    trendTag: '#랩니트셋업',
    fitSpecs: [
      { label: '권장 사이즈', value: 'FREE (44~66반)' },
      { label: '팬츠 허리', value: '넓고 편안한 소프트 밴딩' },
      { label: '신축성', value: '매우 좋음' },
      { label: '착용감', value: '조임 없는 릴렉스 핏' },
    ],
    editorPoints: [
      { title: '체형 커버 크로스 랩 니트', desc: '자연스러운 주름이 상체 라인을 슬림하고 볼륨감 있게 정돈합니다.' },
      { title: '편안함 끝판왕 와이드 팬츠', desc: '앉았다 일어날 때도 배 조임 없이 하루 종일 편안합니다.' },
    ],
    coordiLooks: [
      {
        lookNumber: 'COORDINATE 01',
        moodTitle: '우아한 데일리 외출룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/862-2.jpg`,
        formula: '베이지 랩니트 투피스 + 블랙 호보백',
        description: '꾸미지 않은 듯 우아한 실루엣으로 브런치 모임이나 가벼운 외출에 제격입니다.',
        recommendedColor: '베이지',
      },
      {
        lookNumber: 'COORDINATE 02',
        moodTitle: '여리한 브이넥 & 백라인 무드',
        image: `${import.meta.env.BASE_URL}ehseight/products/862-7.jpg`,
        formula: '베이지 랩니트 투피스 단독 착용 + 심플 이어링',
        description: '뒷모습까지 깔끔하게 떨어지는 랩 디자인으로 실내에서 아우터를 벗었을 때 더욱 빛납니다.',
        recommendedColor: '베이지',
      },
    ],
  },
  {
    id: '850',
    name: '[2COLOR/니트+베스트+벨트] 터틀넥 니트 조끼 레이어드 쓰리피스 세트',
    shortName: '터틀넥 니트 벨트 쓰리피스 (2COLOR)',
    categorySlug: 'set',
    categoryName: '셋업',
    price: 43900,
    originalPrice: 53900,
    image: `${import.meta.env.BASE_URL}ehseight/products/850-3.jpg`,
    hangerImage: `${import.meta.env.BASE_URL}ehseight/products/850-1.jpg`,
    colors: [
      {
        name: '아이보리 배색',
        hex: '#F5EFE6',
        image: `${import.meta.env.BASE_URL}ehseight/products/850-3.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/850-2.jpg`,
        colorStory: '블랙 터틀넥과 아이보리 버튼 베스트의 명쾌한 배색으로 입는 즉시 얼굴이 또렷하고 화사해 보입니다.',
        mirrorCoordi: '블랙 미니스커트 + 블랙 롱부츠로 완벽한 비율의 하객·데이트룩',
      },
      {
        name: '그레이 배색',
        hex: '#6E7075',
        image: `${import.meta.env.BASE_URL}ehseight/products/850-grey-crop.jpg`,
        colorStory: '차분한 차콜 그레이 베스트와 블랙 이너 조합으로 시크하고 지적인 무드를 연출합니다.',
        mirrorCoordi: '슬랙스 또는 롱스커트와 매치해 단정한 겨울 출근룩',
      },
    ],
    sizes: ['FREE (44~66)'],
    note: '터틀넥 니트 + 버튼 베스트 + 슬림 벨트 3종 구성으로 완성되는 레이어드 세트',
    editorSummary:
      '따로 코디할 필요 없이 터틀넥 이너, 골드버튼 니트 베스트, 허리 벨트까지 3가지가 한 세트로 구성되어 가성비와 스타일을 동시에 잡았습니다.',
    trendTag: '#벨트쓰리피스',
    fitSpecs: [
      { label: '세트 구성', value: '폴라니트 + 베스트 + 벨트' },
      { label: '권장 사이즈', value: 'FREE (44~66)' },
      { label: '벨트 활용', value: '탈부착 가능 (투웨이 핏)' },
    ],
    editorPoints: [
      { title: '실속 있는 3종 풀세트', desc: '단품으로도 각각 활용할 수 있어 코디 가짓수가 배로 늘어납니다.' },
      { title: '다리 길어 보이는 벨트 포인트', desc: '허리선 위에 벨트를 잡아주어 상체는 짧고 다리는 길어 보입니다.' },
    ],
    coordiLooks: [
      {
        lookNumber: 'COORDINATE 01',
        moodTitle: '롱부츠 시크 카페룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/850-4.jpg`,
        formula: '아이보리 쓰리피스 + 블랙 미니스커트 + 레더 롱부츠',
        description: '블랙 이너와 하의·부츠를 연결하고 아이보리 베스트로 시선을 집중시킨 세련된 코디입니다.',
        recommendedColor: '아이보리 배색',
      },
      {
        lookNumber: 'COORDINATE 02',
        moodTitle: '모던 미니멀 하객룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/850-5.jpg`,
        formula: '아이보리 쓰리피스 + 미니 보스턴백',
        description: '단정한 버튼 디테일과 벨트 라인이 격식 있는 자리에서도 깔끔한 인상을 남깁니다.',
        recommendedColor: '아이보리 배색',
      },
    ],
  },
  {
    id: '950',
    name: '[3COLOR] 울 블렌딩 데일리 여리핏 빈티지 아가일 니트',
    shortName: '빈티지 아가일 울 니트 (3COLOR)',
    categorySlug: 'tops',
    categoryName: '상의',
    price: 39900,
    originalPrice: 49900,
    image: `${import.meta.env.BASE_URL}ehseight/products/950-4.jpg`,
    hangerImage: `${import.meta.env.BASE_URL}ehseight/products/950-1.jpg`,
    colors: [
      {
        name: '베이지·브라운',
        hex: '#B38456',
        image: `${import.meta.env.BASE_URL}ehseight/products/950-4.jpg`,
        colorStory: '따뜻한 오트밀과 브라운 다이아몬드 패턴이 어우러진 가장 클래식하고 포근한 감성의 컬러입니다.',
        mirrorCoordi: '브라운 미니스커트 또는 아이보리 코듀로이 팬츠 매치',
      },
      {
        name: '차콜·블루',
        hex: '#506B8C',
        image: `${import.meta.env.BASE_URL}ehseight/products/950-3.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/950-2.jpg`,
        colorStory: '차콜 베이스에 산뜻한 스카이블루 아가일 포인트가 들어가 경쾌하고 스타일리시합니다.',
        mirrorCoordi: '브라운/블랙 스커트 + 미들부츠로 트렌디한 캠퍼스·주말룩',
      },
      {
        name: '딥그린·브라운',
        hex: '#3F5243',
        image: `${import.meta.env.BASE_URL}ehseight/products/950-5.jpg`,
        colorStory: '연말 홀리데이 무드가 물씬 느껴지는 빈티지 포레스트 그린 배색으로 소장 가치가 높습니다.',
        mirrorCoordi: '모카 브라운 스커트 + 숄더백으로 빈티지 윈터룩',
      },
    ],
    sizes: ['FREE (44~66)'],
    note: '겨울 감성이 물씬 느껴지는 클래식한 아가일 패턴의 울 블렌딩 니트',
    editorSummary:
      '부드러운 울 블렌딩 원사로 포근하며, 단품은 물론 겨울 코트나 패딩 지퍼 사이로 살짝 보일 때 확실한 포인트가 되어주는 아가일 니트입니다.',
    trendTag: '#아가일니트',
    fitSpecs: [
      { label: '권장 사이즈', value: 'FREE (44~66)' },
      { label: '소재', value: '따뜻한 울 블렌딩' },
      { label: '핏', value: '여유 있는 여리 루즈핏' },
    ],
    editorPoints: [
      { title: '촌스럽지 않은 톤온톤 아가일', desc: '채도를 세련되게 조절해 어른스럽고 감성적인 겨울 무드를 냅니다.' },
    ],
    coordiLooks: [
      {
        lookNumber: 'COORDINATE 01',
        moodTitle: '블루 아가일 & 미들부츠 위켄드룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/950-3.jpg`,
        formula: '차콜·블루 아가일 니트 + 브라운 미니스커트 + 블랙 미들부츠',
        description: '블루와 브라운의 감각적인 컬러 조합으로 주말 나들이나 카페 투어에 잘 어울립니다.',
        recommendedColor: '차콜·블루',
      },
      {
        lookNumber: 'COORDINATE 02',
        moodTitle: '홀리데이 빈티지 그린룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/950-5.jpg`,
        formula: '딥그린 아가일 니트 + 브라운 스커트 + 스웨이드 백',
        description: '따뜻한 그린과 브라운 톤을 매치해 연말 크리스마스 시즌 분위기를 자연스럽게 살립니다.',
        recommendedColor: '딥그린·브라운',
      },
    ],
  },
  {
    id: '949',
    name: '[2COLOR/버튼 골지 숏팬츠] 골드버튼 하이웨스트 겨울 A라인 숏팬츠',
    shortName: '골드버튼 골지 숏팬츠 (2COLOR)',
    categorySlug: 'bottoms',
    categoryName: '하의',
    price: 39900,
    originalPrice: 49900,
    image: `${import.meta.env.BASE_URL}ehseight/products/d1129-1.jpg`,
    hangerImage: `${import.meta.env.BASE_URL}ehseight/products/949-hanger.jpg`,
    colors: [
      {
        name: '아이보리',
        hex: '#FEFFEF',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1129-1.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/d1129-13.jpg`,
        colorStory: '골드 버튼 장식이 가장 고급스럽게 빛나는 크림 아이보리로, 어두운 상의와 입었을 때 화사합니다.',
        mirrorCoordi: '그레이·블랙 폴라니트 + 시스루 타이즈 + 롱부츠',
      },
      {
        name: '블랙',
        hex: '#000000',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1129-7.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/d1129-10.jpg`,
        colorStory: '블랙 바탕 위 골드 버튼이 선명한 대비를 이루어 허리와 골반 라인을 더욱 또렷하고 날씬하게 잡아줍니다.',
        mirrorCoordi: '아이보리·브라운 폴라니트 + 블랙 부츠로 연말 파티룩',
      },
    ],
    sizes: ['S', 'M', 'L'],
    note: '고급스러운 골드 버튼과 세미 A라인 핏으로 허벅지가 얇아 보이는 겨울 숏팬츠',
    editorSummary:
      '치마처럼 우아하게 퍼지는 세미 A라인 실루엣으로 허벅지 군살을 감춰주며, 도톰한 겨울 원단과 하이웨스트 설계로 다리가 길어 보입니다.',
    trendTag: '#골드버튼숏팬츠',
    fitSpecs: [
      { label: '사이즈', value: 'S / M / L' },
      { label: '실루엣', value: '하이웨스트 세미 A라인' },
      { label: '포인트', value: '전면 더블 골드 버튼' },
    ],
    editorPoints: [
      { title: '허벅지 미운 살 커버 A라인', desc: '밑단 통이 여유 있어 다리가 한층 가늘어 보입니다.' },
      { title: '벨트 없이도 완성되는 포인트', desc: '더블 골드 버튼이 시선을 위쪽으로 모아 비율을 살려줍니다.' },
    ],
    coordiLooks: [
      {
        lookNumber: 'COORDINATE 01',
        moodTitle: '그레이 & 아이보리 페미닌 부츠룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1129-1.jpg`,
        formula: '아이보리 숏팬츠 + 그레이 폴라니트 + 블랙 롱부츠',
        description: '롱부츠와 함께 매치하면 추위 걱정 없이 세련된 겨울 하객·데이트룩이 완성됩니다.',
        recommendedColor: '아이보리',
      },
      {
        lookNumber: 'COORDINATE 02',
        moodTitle: '클래식 아이보리 & 블랙 매치',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1129-7.jpg`,
        formula: '블랙 골드버튼 숏팬츠 + 아이보리 버튼 폴라니트',
        description: '깔끔한 블랙 앤 화이트 배색에 골드 버튼이 주얼리 같은 포인트를 더합니다.',
        recommendedColor: '블랙',
      },
    ],
  },
  {
    id: '948',
    name: '[4COLOR/소매트임 버튼폴라니트] 반목 터틀넥 소프트 글램 니트',
    shortName: '소매트임 버튼 폴라니트 (4COLOR)',
    categorySlug: 'tops',
    categoryName: '상의',
    price: 38900,
    originalPrice: 48900,
    image: `${import.meta.env.BASE_URL}ehseight/products/d1129-4.jpg`,
    hangerImage: `${import.meta.env.BASE_URL}ehseight/products/948-hanger.jpg`,
    colors: [
      {
        name: '아이보리',
        hex: '#FEFFEF',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1129-7.jpg`,
        colorStory: '깨끗하고 화사한 아이보리 컬러로 겨울철 모든 자켓·코트·베스트 안에 필수인 기본 컬러입니다.',
        mirrorCoordi: '블랙 골드버튼 숏팬츠 또는 머메이드 스커트와 단정한 매치',
      },
      {
        name: '브라운',
        hex: '#4A3228',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1129-10.jpg`,
        colorStory: '그윽하고 분위기 있는 모카 딥브라운 컬러로 글램한 실루엣을 더욱 돋보이게 합니다.',
        mirrorCoordi: '블랙 하의 + 골드 주얼리로 성숙한 연말 모임룩',
      },
      {
        name: '그레이',
        hex: '#6E7075',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1129-4.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/d1129-1.jpg`,
        colorStory: '목선과 소매 끝 버튼 디테일이 가장 세련되게 드러나는 도회적인 쿨 그레이입니다.',
        mirrorCoordi: '아이보리 숏팬츠 또는 와이드 팬츠와 깔끔한 출근룩',
      },
      {
        name: '블랙',
        hex: '#000000',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1129-13.jpg`,
        colorStory: '상체를 가장 슬림하고 탄탄하게 잡아주는 베이직 블랙으로 소장 가치 1순위입니다.',
        mirrorCoordi: '아이보리 하의와 명쾌한 대비를 주는 시크 코디',
      },
    ],
    sizes: ['FREE (44~66)'],
    note: '답답하지 않은 반목 높이와 소매 트임·버튼 디테일이 돋보이는 소프트 폴라 니트',
    editorSummary:
      '목을 조이지 않는 편안한 반폴라 넥라인에 세로 버튼 포인트를 더하고, 손등을 덮는 소매 트임으로 여리여리한 손목 라인을 연출하는 만능 이너 니트입니다.',
    trendTag: '#소매트임폴라',
    fitSpecs: [
      { label: '권장 사이즈', value: 'FREE (44~66)' },
      { label: '촉감', value: '맨살에도 부드러운 소프트 원사' },
      { label: '디테일', value: '넥 버튼 + 소매 끝 슬릿 트임' },
    ],
    editorPoints: [
      { title: '답답함 제로 반목 높이', desc: '턱선에 닿지 않는 적당한 높이로 화장 묻어남 걱정을 덜었습니다.' },
      { title: '여리한 소매 슬릿', desc: '움직일 때마다 손등을 감싸는 트임 디테일이 은근한 멋을 더합니다.' },
    ],
    coordiLooks: [
      {
        lookNumber: 'COORDINATE 01',
        moodTitle: '그레이 & 아이보리 모던룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1129-4.jpg`,
        formula: '그레이 버튼 폴라 + 아이보리 골드버튼 숏팬츠',
        description: '단품으로 입어도 허전하지 않은 넥 버튼 디테일로 실내에서 아우터를 벗었을 때 더욱 예쁩니다.',
        recommendedColor: '그레이',
      },
      {
        lookNumber: 'COORDINATE 02',
        moodTitle: '딥브라운 & 블랙 글램룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/d1129-10.jpg`,
        formula: '브라운 버튼 폴라 + 블랙 하이웨스트 쇼츠',
        description: '짙은 브라운과 블랙의 차분한 조합으로 시크한 저녁 약속 코디를 완성합니다.',
        recommendedColor: '브라운',
      },
    ],
  },
  {
    id: '947',
    name: '[기모안감/롱카프리팬츠] 슬림 일자핏 9부 카프리 롱부츠코디 팬츠',
    shortName: '기모 슬림 9부 카프리팬츠',
    categorySlug: 'bottoms',
    categoryName: '하의',
    price: 48900,
    originalPrice: 58900,
    image: `${import.meta.env.BASE_URL}ehseight/products/947-1.jpg`,
    hangerImage: `${import.meta.env.BASE_URL}ehseight/products/947-hanger.jpg`,
    colors: [
      {
        name: '블랙 · 롱부츠 슬림핏',
        hex: '#000000',
        image: `${import.meta.env.BASE_URL}ehseight/products/947-1.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/947-10.jpg`,
        colorStory: '롱부츠 안에 구김 없이 쏙 들어가는 9부 슬림 일자 핏으로 다리가 곧고 길어 보입니다.',
        mirrorCoordi: '아이보리 숏 퍼자켓 + 블랙 롱부츠로 깔끔한 승마룩 무드',
      },
      {
        name: '블랙 · 데일리 보온기모',
        hex: '#1F1F1F',
        image: `${import.meta.env.BASE_URL}ehseight/products/947-5.jpg`,
        subImage: `${import.meta.env.BASE_URL}ehseight/products/947-hanger.jpg`,
        colorStory: '부드러운 속기모 안감을 더해 부해 보이지 않으면서도 한겨울까지 따뜻하게 착용됩니다.',
        mirrorCoordi: '루즈핏 니트나 하프코트 아래 군더더기 없는 슬림 하의로 매치',
      },
    ],
    sizes: ['S', 'M', 'L'],
    note: '따뜻한 기모 안감과 깔끔한 9부 슬림 일자핏으로 부츠 안에 쏙 들어가는 카프리 팬츠',
    editorSummary:
      '스키니처럼 과하게 조이지 않으면서 종아리를 곧게 잡아주는 세미 슬림 일자핏으로, 겨울철 롱부츠·앵클부츠 코디에 최적화된 속기모 팬츠입니다.',
    trendTag: '#기모부츠컷팬츠',
    fitSpecs: [
      { label: '사이즈', value: 'S / M / L' },
      { label: '안감', value: '포근한 겨울 속기모' },
      { label: '기장', value: '부츠 매칭 최적화 9부' },
      { label: '신축성', value: '좋음 (편안한 스판)' },
    ],
    editorPoints: [
      { title: '부츠 속 울지 않는 깔끔 9부', desc: '롱부츠를 신었을 때 무릎이나 발목이 뭉치지 않아 실루엣이 매끈합니다.' },
      { title: '부해 보이지 않는 슬림 속기모', desc: '보온성은 챙기면서도 겉에서 봤을 때 날씬한 핏을 그대로 유지합니다.' },
    ],
    coordiLooks: [
      {
        lookNumber: 'COORDINATE 01',
        moodTitle: '아이보리 퍼자켓 & 롱부츠 승마룩',
        image: `${import.meta.env.BASE_URL}ehseight/products/947-1.jpg`,
        formula: '블랙 기모 카프리팬츠 + 아이보리 퍼 숏자켓 + 롱부츠',
        description: '볼륨감 있는 숏 아우터에 슬림한 블랙 팬츠와 롱부츠를 매치해 경쾌하고 길어 보이는 비율을 만듭니다.',
        recommendedColor: '블랙 · 롱부츠 슬림핏',
      },
      {
        lookNumber: 'COORDINATE 02',
        moodTitle: '깔끔한 슬림 레그 클로즈업',
        image: `${import.meta.env.BASE_URL}ehseight/products/947-10.jpg`,
        formula: '블랙 기모 카프리팬츠 + 일자 통 롱부츠',
        description: '허벅지부터 무릎까지 군살을 탄탄하게 잡아주어 겨울 데일리 기본 블랙진으로 손색없습니다.',
        recommendedColor: '블랙 · 롱부츠 슬림핏',
      },
    ],
  },
]

export const DATALAB_TRENDS: TrendKeyword[] = [
  {
    rank: 1,
    keyword: '경량패딩 · 퍼 아우터',
    change: '4일 연속 최상위',
    insight: '부피감을 줄이고 실내외에서 가볍게 걸치는 양털 퍼 베스트와 슬림 아우터가 강세입니다.',
    targetCategory: 'outwear',
  },
  {
    rank: 2,
    keyword: '겨울 니트 셋업',
    change: '구매 전환 베스트',
    insight: '코디 고민 없이 비율이 완성되는 버뮤다 투피스·플레어 셋업이 연말 모임룩으로 인기입니다.',
    targetCategory: 'set',
  },
  {
    rank: 8,
    keyword: '니트원피스',
    change: '아우터 이너 강세',
    insight: '코트나 패딩 속에 하나만 입어도 따뜻한 반집업 골지 니트 롱원피스 검색량이 높습니다.',
    targetCategory: 'dress',
  },
  {
    rank: 10,
    keyword: '코듀로이팬츠',
    change: '겨울 하의 TOP 진입',
    insight: '찬 바람을 막아주는 도톰한 골덴 와이드 팬츠가 겨울 데일리 하의로 주목받고 있습니다.',
    targetCategory: 'bottoms',
  },
]

export const MAGAZINE_SPREADS: MagazineSpread[] = [
  {
    anchorId: 'anchor2',
    issueLabel: '특집 화보 01 · 데일리 페미닌',
    articleNumber: '01',
    title: '햇살 아래 자연스럽게 흐르는\n드레이프와 미니멀한 비율',
    subtitle: '에세잇 2026 겨울호 첫 번째 스프레드',
    editorNote:
      '두꺼운 겨울옷 사이에서도 실내에서는 가볍고 우아한 실루엣을 잃지 않는 것이 이번 시즌의 핵심입니다. 크림·퍼플 톤 니트와 골드버튼 숏팬츠, 미들부츠의 조화로 과하지 않은 데일리룩을 완성해 보세요.',
    ctaLabel: '상의 · 하의 전체 보기',
    ctaHref: `${ROOT_PATH}/shop/tops`,
    image: `${import.meta.env.BASE_URL}ehseight/look2.png`,
    tags: [
      { label: '글리터 브이넥 니트 보기', productId: '957' },
      { label: '골드버튼 골지 숏팬츠 보기', productId: '949' },
    ],
    featuredProductIds: ['957', '949'],
  },
  {
    anchorId: 'anchor3',
    issueLabel: '특집 화보 02 · 데이터랩 상위 아우터 & 셋업',
    articleNumber: '02',
    title: '검색어 상위 ‘퍼 아우터 & 니트 셋업’,\n에세잇의 해답은 슬림 레이어드',
    subtitle: '쇼핑인사이트 12월 트렌드 집중 조명',
    editorNote:
      '12월 첫째 주 쇼핑인사이트 상위권을 휩쓴 키워드는 ‘퍼 아우터’와 ‘니트원피스·셋업’입니다. 포근한 양털 퍼 베스트와 도톰한 울 버뮤다 투피스로 부해 보이지 않는 겨울 실루엣을 제안합니다.',
    ctaLabel: '셋업 · 아우터 보기',
    ctaHref: `${ROOT_PATH}/shop/set`,
    image: `${import.meta.env.BASE_URL}ehseight/look3.png`,
    tags: [
      { label: '양털 카라 퍼 베스트 보기', productId: '951' },
      { label: '버뮤다 니트 투피스 보기', productId: '953' },
    ],
    featuredProductIds: ['951', '953'],
  },
]

export interface SeasonChapter {
  key: 'spring' | 'summer' | 'autumn' | 'winter'
  koTitle: string
  enTitle: string
  chapterNum: string
  subtitle: string
  essay: string
  themeBg: string
  themeAccent: string
  coverImage: string
  items: {
    productId: string
    editorialHeadline: string
    seasonStory: string
  }[]
}

export const SEASON_LOOKBOOK_CHAPTERS: SeasonChapter[] = [
  {
    key: 'spring',
    koTitle: '봄',
    enTitle: 'SPRING CHAPTER',
    chapterNum: '제1장',
    subtitle: '따스한 햇살과 설레는 첫 레이어드',
    essay: '무거운 외투를 벗고 화사한 아이보리와 부드러운 니트 결로 계절의 시작을 여는 봄의 기록.',
    themeBg: '#fdf9f6',
    themeAccent: '#8c5368',
    coverImage: `${import.meta.env.BASE_URL}ehseight/look1.png`,
    items: [
      {
        productId: '850',
        editorialHeadline: '단정한 배색으로 여는 봄의 첫인상',
        seasonStory: '아이보리 베스트와 블랙 이너의 선명한 대비에 슬림 벨트를 더해, 봄 하객룩과 출근길에 가볍고 산뜻한 비율을 선사합니다.',
      },
      {
        productId: '864',
        editorialHeadline: '봄바람을 따라 흐르는 플레어 실루엣',
        seasonStory: '아우터 없이 단품 셋업으로 입었을 때 진가가 드러나는 잘록한 허리선과 우아한 롱 플레어 스커트의 조화입니다.',
      },
      {
        productId: '948',
        editorialHeadline: '손끝까지 여리한 봄날의 소프트 니트',
        seasonStory: '답답하지 않은 반목 버튼 디테일과 손등을 덮는 소매 슬릿 트임으로 일교차 큰 봄날 단독으로 입기 가장 좋은 니트입니다.',
      },
      {
        productId: '956',
        editorialHeadline: '가벼워진 옷차림을 완성하는 스퀘어 쉐입',
        seasonStory: '산뜻한 봄 원피스와 니트 셋업 어깨 위에 군더더기 없이 안착하는 미니멀 자석 바게트 숄더백입니다.',
      },
    ],
  },
  {
    key: 'summer',
    koTitle: '여름',
    enTitle: 'SUMMER BREEZE',
    chapterNum: '제2장',
    subtitle: '간결한 비율과 여유로운 실내의 오후',
    essay: '가볍고 정돈된 라인으로 시원한 비율을 살리고, 냉방이 강한 실내와 간절기까지 우아하게 이어지는 컬렉션.',
    themeBg: '#f8fafb',
    themeAccent: '#4a6670',
    coverImage: `${import.meta.env.BASE_URL}ehseight/look2.png`,
    items: [
      {
        productId: '949',
        editorialHeadline: '경쾌한 하이웨스트와 골드 버튼의 조화',
        seasonStory: '다리 라인이 가장 길고 시원해 보이는 세미 A라인 숏팬츠로, 가벼운 탑부터 간절기 부츠 코디까지 폭넓게 활약합니다.',
      },
      {
        productId: '862',
        editorialHeadline: '휴양지 라운지처럼 편안하고 우아한 랩 핏',
        seasonStory: '시원하게 열리는 크로스 브이넥 랩 디자인과 조임 없는 와이드 팬츠로 여유로운 오후의 무드를 담아냈습니다.',
      },
      {
        productId: '952',
        editorialHeadline: '걸음마다 물결치는 머메이드 라인',
        seasonStory: '군더더기 없이 매끈하게 떨어지다 발목에서 유려하게 퍼지는 실루엣이 체형을 가볍고 날씬하게 정돈해 줍니다.',
      },
      {
        productId: '954',
        editorialHeadline: '사계절 쇼츠 룩에 힘을 더하는 빈티지 버클',
        seasonStory: '짧은 하의와 매치했을 때 가장 스타일리시한 6cm 워머 셔링 미들부츠로 감각적인 비율을 완성합니다.',
      },
    ],
  },
  {
    key: 'autumn',
    koTitle: '가을',
    enTitle: 'AUTUMN MOOD',
    chapterNum: '제3장',
    subtitle: '깊어지는 브라운 톤과 클래식의 계절',
    essay: '낙엽을 닮은 모카·브라운 색감과 아가일, 케이블 짜임이 어우러져 가장 분위기 있는 하루를 만드는 가을의 문장들.',
    themeBg: '#fbf7f3',
    themeAccent: '#6e4736',
    coverImage: `${import.meta.env.BASE_URL}ehseight/products/950-3.jpg`,
    items: [
      {
        productId: '950',
        editorialHeadline: '가을 카페 창가와 가장 잘 어울리는 아가일',
        seasonStory: '차분한 톤온톤 다이아몬드 패턴이 별다른 액세서리 없이도 감성적이고 클래식한 가을 위켄드 룩을 만들어 줍니다.',
      },
      {
        productId: '927',
        editorialHeadline: '단정한 카라와 케이블 짜임의 프레피 무드',
        seasonStory: '가디건과 플리츠 미니스커트를 함께 입어 가을 데이트룩부터 단정한 모임 자리까지 사랑스럽게 소화합니다.',
      },
      {
        productId: '957',
        editorialHeadline: '저녁 조명 아래 은은하게 빛나는 글리터',
        seasonStory: '선선한 가을밤 공기와 어울리는 포근한 모헤어 결 위로 잔잔한 스팽글이 반짝여 얼굴빛을 밝혀줍니다.',
      },
      {
        productId: '955',
        editorialHeadline: '트렌치와 코트 속 가장 완벽한 원피스',
        seasonStory: '지퍼 높이에 따라 하이넥과 오픈 카라를 오가는 세로 골지 롱원피스로 가을부터 겨울까지 매일 손이 갑니다.',
      },
    ],
  },
  {
    key: 'winter',
    koTitle: '겨울',
    enTitle: 'WINTER EDITION',
    chapterNum: '제4장',
    subtitle: '포근한 온기와 부하지 않은 겨울 실루엣',
    essay: '도톰한 울 니트와 양털 퍼, 코듀로이와 속기모까지. 추운 계절에도 둔탁하지 않고 나답게 빛나는 에세잇의 겨울 해답.',
    themeBg: '#f9f6f7',
    themeAccent: '#542c3b',
    coverImage: `${import.meta.env.BASE_URL}ehseight/look3.png`,
    items: [
      {
        productId: '953',
        editorialHeadline: '올겨울 에세잇을 대표하는 시그니처 셋업',
        seasonStory: '도톰한 울 블렌딩 브이넥 니트와 와이드 버뮤다 팬츠가 만나 보온성과 세련된 비율을 동시에 완성합니다.',
      },
      {
        productId: '951',
        editorialHeadline: '얼굴까지 화사해지는 포근한 양털 퍼 레이어드',
        seasonStory: '넓은 퍼 카라와 더블 버튼 디자인으로 니트·원피스 위에 가볍게 걸쳐 한겨울 무드를 극대화합니다.',
      },
      {
        productId: '958',
        editorialHeadline: '찬 바람을 막아주는 도톰 골덴 와이드 핏',
        seasonStory: '입체적인 뒷포켓과 곧게 떨어지는 코듀로이 와이드 라인으로 겨울 하체 커버의 정석을 보여줍니다.',
      },
      {
        productId: '947',
        editorialHeadline: '롱부츠 속 감춰진 따뜻한 속기모의 비밀',
        seasonStory: '겉으로 보기엔 군더더기 없이 매끈한 9부 슬림핏이지만, 포근한 기모 안감으로 한겨울 추위를 든든히 지켜줍니다.',
      },
    ],
  },
]

export const POPULAR_KEYWORDS = ['버뮤다 투피스', '코듀로이', '양털 베스트', '니트 원피스', '미들부츠']

export const COMMUNITY_MENUS = [
  { slug: 'notice', label: '공지사항' },
  { slug: 'reviews', label: '상품후기' },
  { slug: 'qna', label: '문의하기' },
  { slug: 'faq', label: '자주 묻는 질문' },
]

export const REVIEWS_SAMPLE = [
  {
    id: 1,
    product: '버뮤다 니트 투피스 (4COLOR)',
    author: '김*연',
    rating: 5,
    date: '2026.12.05',
    content: '컬러별로 코디가 다 정리되어 있어서 차콜이랑 연베이지 비교하고 바로 골랐어요! 미들부츠랑 입으니 화보 핏 그대로예요.',
  },
  {
    id: 2,
    product: '코듀로이 와이드팬츠 (2COLOR)',
    author: '박*지',
    rating: 5,
    date: '2026.12.04',
    content: '아이보리랑 네이비 둘 다 핏이 깔끔하고 도톰해서 한겨울까지 거뜬합니다. 뒷포켓 덕분에 힙 라인도 예뻐 보여요.',
  },
  {
    id: 3,
    product: '반집업 니트 롱원피스 (3COLOR)',
    author: '이*현',
    rating: 5,
    date: '2026.12.02',
    content: '골지 라인이 날씬해 보이고 반집업이라 답답하지 않아요. 바게트 숄더백이랑 세트로 산 것처럼 잘 어울립니다.',
  },
]
