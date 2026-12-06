import { projects } from '../../data/projects'
import './HomePage.css'

export default function HomePage() {
  return (
    <div className="rp-home" id="top">
      <header className="rp-header">
        <a className="rp-logo" href="#top" aria-label="RE:PAGE 홈">RE:PAGE<span>.</span></a>
        <nav aria-label="주 메뉴"><a href="#projects">프로젝트</a><a href="#about">프로젝트 소개</a></nav>
        <span className="rp-header-caption">개인 리뉴얼 프로젝트</span>
      </header>

      <main>
        <section className="rp-intro rp-wrap">
          <div className="rp-intro-label"><span className="rp-dot" /> 개인 리뉴얼 프로젝트</div>
          <div className="rp-intro-main">
            <div><h1>상품을 새롭게 보고,<br /><em>페이지를 다시 만듭니다.</em></h1><p>MD를 향한 관심으로 사이트와 상품 페이지를 살펴보고,<br />고객이 더 쉽게 이해하고 둘러볼 수 있도록 재구성합니다.</p></div>
          </div>
        </section>

        <section className="rp-projects rp-wrap" id="projects">
          <div className="rp-section-head"><div><p className="rp-kicker">PROJECTS <span>({String(projects.length).padStart(2, '0')})</span></p><h2>리뉴얼 프로젝트</h2></div><span className="rp-head-note">직접 살펴보고 새롭게 구성한 작업</span></div>
          {projects.length === 0 ? <div className="rp-empty">첫 번째 프로젝트를 준비하고 있습니다.</div> : <div className="rp-project-list">{projects.map((project, index) => <article className="rp-project-card" key={project.href}><a className="rp-project-visual" href={project.href} aria-label={`${project.title} 프로젝트 보기`}>{project.image && <img src={project.image} alt="" loading="lazy" />}<span className="rp-project-visual-label">개인 리뉴얼 프로젝트</span></a><div className="rp-project-info"><div className="rp-project-meta"><span>PROJECT {String(index + 1).padStart(2, '0')}</span><span>{project.category}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="rp-project-bottom"><span>{project.originalUrl && <a className="rp-original-link" href={project.originalUrl} target="_blank" rel="noreferrer">원본 사이트 보기 ↗</a>}</span><a className="rp-view-project" href={project.href}>프로젝트 보기 <span aria-hidden="true">↗</span></a></div></div></article>)}</div>}
        </section>

        <section className="rp-about" id="about"><div className="rp-wrap rp-about-inner"><div><p className="rp-kicker">ABOUT THIS PROJECT</p><h2>살펴보고, 고민하고,<br />새롭게 구성합니다<span>.</span></h2></div><div className="rp-about-copy"><p>MD를 목표로 상품과 고객을 연결하는 방식을 공부하며, 기존 사이트와 상품 페이지를 직접 분석하고 재구성합니다.</p><p>이곳의 작업은 판매나 수익을 목적으로 하지 않는 개인 리뉴얼 시안입니다. 해당 브랜드의 의뢰를 받거나 공식적으로 운영하는 사이트가 아닙니다.</p><p>시안에 사용된 이미지와 상품 정보는 실제 판매 내용과 다를 수 있습니다. 각 작업의 원본은 프로젝트 카드에서 확인할 수 있습니다.</p><div className="rp-tags"><span>상품 관찰</span><span>화면 구성</span><span>페이지 리뉴얼</span></div></div></div></section>
      </main>
      <footer className="rp-footer rp-wrap"><a className="rp-logo" href="#top">RE:PAGE<span>.</span></a><p>상품을 새롭게 바라보는 작은 시도</p><span>PERSONAL PROJECT ARCHIVE</span></footer>
    </div>
  )
}
