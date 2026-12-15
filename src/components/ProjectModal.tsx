import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Check,
  ChevronLeft,
  ChevronRight,
  Link2,
  Maximize2,
  ShieldCheck,
  Video,
  X,
} from 'lucide-react';
import { Project } from '../types/portfolio';
import { InteractiveWidgets } from './InteractiveWidgets';
import { PipelineDiagram } from './PipelineDiagram';

interface ProjectModalProps {
  project: Project;
  projectIndex: number;
  totalProjects: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onOpenLightbox: (index: number) => void;
}

export function ProjectModal({
  project,
  projectIndex,
  totalProjects,
  onClose,
  onPrev,
  onNext,
  onOpenLightbox,
}: ProjectModalProps) {
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const handleCopyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} 상세 페이지`}
      onClick={onClose}
    >
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="modal-topbar">
          <div className="modal-nav-group">
            <button type="button" className="btn" onClick={onPrev} aria-label="이전 프로젝트">
              <ChevronLeft size={15} />
              이전
            </button>
            <button type="button" className="btn" onClick={onNext} aria-label="다음 프로젝트">
              다음
              <ChevronRight size={15} />
            </button>
            <span style={{ fontSize: 12, color: 'var(--ink-muted)', fontFamily: 'var(--font-mono)', marginLeft: 4 }}>
              {projectIndex + 1} / {totalProjects}
            </span>
          </div>

          <div className="modal-nav-group">
            <button type="button" className="btn" onClick={handleCopyShareUrl}>
              {copiedLink ? <Check size={14} /> : <Link2 size={14} />}
              {copiedLink ? '링크 복사됨' : '프로젝트 링크'}
            </button>
            <button type="button" className="btn btn-primary" onClick={onClose}>
              <X size={15} />
              닫기
            </button>
          </div>
        </div>

        <div className="modal-content">
          <div className="modal-kicker-row">
            <span className="tag-accent">{project.categoryLabel}</span>
            <span className="skill-pill">{project.badgeText}</span>
          </div>
          <h2 className="modal-title">{project.title}</h2>
          <p className="modal-subtitle">{project.subtitle}</p>

          <div className="prop-table">
            <div>
              <div className="prop-label">수행 기간</div>
              <div className="prop-val">{project.period}</div>
            </div>
            <div>
              <div className="prop-label">소속 · 프로젝트</div>
              <div className="prop-val">{project.organization}</div>
            </div>
            <div>
              <div className="prop-label">본인 담당 영역</div>
              <div className="prop-val">{project.roleSummary}</div>
            </div>
          </div>

          {/* 1. First Content: Pipeline Flow & Glossary */}
          <PipelineDiagram steps={project.pipeline} glossary={project.glossary} />

          {/* 2. Problem, Solution, Verified Metrics & Interactive Inspector */}
          <section className="modal-section" aria-label="문제 해결과 정량 검증">
            <h3 className="modal-section-heading">
              <BarChart3 size={17} />
              2. 문제 · 구현 · 정량 검증
            </h3>

            <div className="two-col-detail">
              <div className="callout-panel">
                <div className="callout-label">해결하고자 한 문제</div>
                <p className="callout-text">{project.problem}</p>
              </div>
              <div className="callout-panel">
                <div className="callout-label">설계 · 구현 및 검증 방법</div>
                <ul className="solution-list">
                  {project.solution.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="metrics-grid">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="metric-card">
                  <div className="metric-card-label">{metric.label}</div>
                  <div className="metric-card-value">{metric.value}</div>
                  {metric.note && (
                    <div className="metric-card-note">{metric.note}</div>
                  )}
                </div>
              ))}
            </div>

            <InteractiveWidgets type={project.interactiveType} />
          </section>

          {/* 3. Videos & Screenshot Gallery */}
          <section className="modal-section" aria-label="시연 영상 및 화면 캡처">
            <h3 className="modal-section-heading">
              <Video size={17} />
              3. 시연 영상 &amp; 주요 산출물 ({project.videos.length > 0 ? `영상 ${project.videos.length} · ` : ''}이미지 {project.images.length})
            </h3>

            {project.videos.length > 0 && (
              <div className={`video-grid ${project.videos.length === 1 ? 'single' : ''}`}>
                {project.videos.map((v) => (
                  <div key={v.src} className="media-frame">
                    <video
                      src={v.src}
                      controls
                      preload="metadata"
                      playsInline
                      className="media-video"
                    />
                    <div className="media-caption-box">
                      <p className="media-caption-title">{v.title}</p>
                      <p className="media-caption-text">{v.caption}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="image-gallery-grid">
              {project.images.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  className="thumb-btn"
                  onClick={() => onOpenLightbox(idx)}
                >
                  <div className="thumb-img-box">
                    <img
                      src={img.src}
                      alt={img.title}
                      className="thumb-img"
                      loading="lazy"
                    />
                    <span className="zoom-hint">
                      <Maximize2 size={11} />
                      확대
                    </span>
                  </div>
                  <div className="media-caption-box">
                    <p className="media-caption-title">{img.title}</p>
                    <p className="media-caption-text">{img.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* 4. Role Boundary, Caveat & Tech Stack */}
          <section className="modal-section" aria-label="역할 구분 및 해석 주의">
            <h3 className="modal-section-heading">
              <ShieldCheck size={17} />
              4. 역할 구분 · 해석 주의 · 사용 기술
            </h3>

            <div className="boundary-grid" style={{ marginBottom: 14 }}>
              <div className="boundary-box">
                <p className="boundary-title">개인 / 팀 역할 구분</p>
                <p className="boundary-text">{project.roleBoundary}</p>
              </div>
              <div className="boundary-box warn">
                <p className="boundary-title" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <AlertTriangle size={14} />
                  수치 해석 및 범위 주의
                </p>
                <p className="boundary-text">{project.caveat}</p>
              </div>
            </div>

            <div className="pill-list">
              {project.techStack.map((tech) => (
                <span key={tech} className="skill-pill">
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
