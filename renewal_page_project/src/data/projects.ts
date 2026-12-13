export type Project = {
  title: string
  category: string
  description: string
  href: string
  image?: string
  originalUrl?: string
}

// 새로운 상품 페이지를 만들면 이 목록에 정보를 추가하세요.
export const projects: Project[] = [
  { title: '에세잇 쇼핑몰 리뉴얼', category: '패션 · 쇼핑몰', description: '상품을 찾기 쉽도록 메뉴를 정리하고, 브랜드 분위기에 맞춰 화면을 새롭게 구성했습니다.', href: `${import.meta.env.BASE_URL}ehseight`, image: `${import.meta.env.BASE_URL}ehseight/look1.png`, originalUrl: 'https://ehseight8.com/index.html' },
  { title: '캠핑 제품 상세페이지 리뉴얼', category: '캠핑 · 상세페이지', description: '캠핑 관련 제품들의 상세페이지를 새롭게 구성해 보여줍니다. 불필요한 스크롤과 복잡한 옵션을 정리해 한눈에 비교하고 구매할 수 있도록 다듬었습니다.', href: `${import.meta.env.BASE_URL}camping`, image: `${import.meta.env.BASE_URL}camping/hero-beige-meadow.jpg`, originalUrl: 'https://smartstore.naver.com/campinggguni/products/11606844649' },
]
