import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Briefcase,
  Cpu,
  FileText,
  FolderKanban,
  Github,
  Layers,
} from 'lucide-react';
import { HeaderProfile } from './components/HeaderProfile';
import { Lightbox } from './components/Lightbox';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import {
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  TIMELINE_ITEMS,
} from './data/portfolioData';
import { ProjectCategory } from './types/portfolio';

type FilterValue = 'all' | ProjectCategory;

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'sim2real', label: '자율주행 · Sim2Real' },
  { value: 'rag', label: 'RAG · AI 도구' },
  { value: 'control', label: '차량 제어 · 연구' },
];

function getProjectIdFromHash(): string | null {
  const match = window.location.hash.match(/^#project\/([^/?#]+)$/);
  return match ? decodeURIComponent(match[1]) : null;
}

export default function App() {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [selectedId, setSelectedId] = useState<string | null>(() => getProjectIdFromHash());
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  const countsByCategory = useMemo(() => {
    return {
      all: PROJECTS.length,
      sim2real: PROJECTS.filter((p) => p.category === 'sim2real').length,
      rag: PROJECTS.filter((p) => p.category === 'rag').length,
      control: PROJECTS.filter((p) => p.category === 'control').length,
    };
  }, []);

  const selectedProject = useMemo(
    () => PROJECTS.find((p) => p.id === selectedId) ?? null,
    [selectedId],
  );

  const selectedIndex = useMemo(
    () => (selectedProject ? PROJECTS.findIndex((p) => p.id === selectedProject.id) : -1),
    [selectedProject],
  );

  const openProject = useCallback((projectId: string) => {
    setSelectedId(projectId);
    setLightboxIndex(null);
    const targetHash = `#project/${encodeURIComponent(projectId)}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
  }, []);

  const closeProject = useCallback(() => {
    setSelectedId(null);
    setLightboxIndex(null);
    if (window.location.hash.startsWith('#project/')) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setSelectedId(getProjectIdFromHash());
      setLightboxIndex(null);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <>
      <header className="top-nav-wrap">
        <div className="top-nav">
          <div className="brand-group">
            <span className="brand-mark">YD</span>
            <div className="brand-text">
              <span className="brand-name">{PROFILE.nameKo} 포트폴리오</span>
              <span className="brand-role">자율주행 시뮬레이션 · Sim2Real · AI 운영 검증</span>
            </div>
          </div>

          <nav className="top-nav-actions" aria-label="상단 빠른 메뉴">
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              <FileText size={14} />
              이력서 PDF
            </a>
            <a
              href={PROFILE.portfolioPdf}
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              <Layers size={14} />
              포트폴리오 PDF
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <Github size={14} />
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <main className="page-shell">
        <HeaderProfile copiedEmail={copiedEmail} onCopyEmail={handleCopyEmail} />

        <section aria-label="프로젝트 갤러리">
          <div className="section-header">
            <div className="section-title-wrap">
              <FolderKanban size={19} color="#0F5C4E" />
              <h2 className="section-title">프로젝트</h2>
              <span className="section-count">{filteredProjects.length} / {PROJECTS.length}</span>
            </div>

            <div className="controls-row">
              <div className="filter-tabs" role="tablist" aria-label="프로젝트 분야 필터">
                {FILTER_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    role="tab"
                    aria-selected={filter === opt.value}
                    className={`filter-tab ${filter === opt.value ? 'active' : ''}`}
                    onClick={() => setFilter(opt.value)}
                  >
                    {opt.label} ({countsByCategory[opt.value]})
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="gallery-grid">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={openProject}
              />
            ))}
          </div>
        </section>

        <section className="lower-grid" aria-label="경력 타임라인 및 기술 스택">
          <div className="panel-card">
            <h2 className="panel-title">
              <Briefcase size={17} color="#0F5C4E" />
              주요 이력 &amp; 연구 타임라인
            </h2>
            <div className="timeline-list">
              {TIMELINE_ITEMS.map((item) => (
                <div key={`${item.period}-${item.title}`} className="timeline-row">
                  <span className="timeline-period">{item.period}</span>
                  <div>
                    <div className="timeline-org">
                      [{item.kind}] {item.organization}
                    </div>
                    <h3 className="timeline-main-title">{item.title}</h3>
                    <p className="timeline-detail">{item.detail}</p>
                  </div>
                  {item.relatedProjectId ? (
                    <button
                      type="button"
                      className="timeline-link-btn"
                      onClick={() => openProject(item.relatedProjectId!)}
                    >
                      상세 보기
                    </button>
                  ) : (
                    <span />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="panel-card">
            <h2 className="panel-title">
              <Cpu size={17} color="#0F5C4E" />
              다룬 기술 · 도구 스택
            </h2>
            <div className="skills-groups">
              {SKILL_GROUPS.map((group) => (
                <div key={group.name} className="skill-group">
                  <h3 className="skill-group-name">{group.name}</h3>
                  <div className="pill-list">
                    {group.items.map((skill) => (
                      <span key={skill} className="skill-pill">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="site-footer">
          <span>
            © 2026 {PROFILE.nameKo} ({PROFILE.nameEn}) · 본 페이지의 모든 수치와 산출물은 실제 연구·교육·인턴 기록에 기반합니다.
          </span>
          <span>
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a> ·{' '}
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer">
              github.com/dogyunyim
            </a>
          </span>
        </footer>
      </main>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          projectIndex={selectedIndex}
          totalProjects={PROJECTS.length}
          onClose={closeProject}
          onPrev={() =>
            openProject(
              PROJECTS[(selectedIndex - 1 + PROJECTS.length) % PROJECTS.length].id,
            )
          }
          onNext={() =>
            openProject(PROJECTS[(selectedIndex + 1) % PROJECTS.length].id)
          }
          onOpenLightbox={(idx) => setLightboxIndex(idx)}
        />
      )}

      {selectedProject && lightboxIndex !== null && (
        <Lightbox
          images={selectedProject.images}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={(next) => setLightboxIndex(next)}
        />
      )}

      {copiedEmail && <div className="toast">이메일 주소가 복사되었습니다 ({PROFILE.email})</div>}
    </>
  );
}
