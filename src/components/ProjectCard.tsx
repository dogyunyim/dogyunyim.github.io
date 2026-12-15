import { ArrowRight, PlayCircle } from 'lucide-react';
import { Project } from '../types/portfolio';

interface ProjectCardProps {
  project: Project;
  onSelect: (projectId: string) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <button
      type="button"
      className="project-card"
      onClick={() => onSelect(project.id)}
      aria-label={`${project.title} 상세 보기`}
    >
      <div className="card-cover-wrap">
        <img
          src={project.thumbnail}
          alt={project.thumbnailAlt}
          className="card-cover-img"
          loading="lazy"
        />
        <span className="card-badge-top">{project.categoryLabel}</span>
        {project.videos.length > 0 && (
          <span className="card-media-pill">
            <PlayCircle size={12} />
            시연 영상 {project.videos.length}
          </span>
        )}
      </div>

      <div className="card-body">
        <div className="card-pipeline-mini" aria-label="핵심 파이프라인 요약">
          {project.miniPipeline.map((node, idx) => (
            <span key={node} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <span>{node}</span>
              {idx < project.miniPipeline.length - 1 && (
                <span className="card-pipeline-arrow">→</span>
              )}
            </span>
          ))}
        </div>

        <h3 className="card-title">{project.title}</h3>
        <p className="card-subtitle">{project.subtitle}</p>

        <div className="card-metrics">
          {project.cardMetrics.map((m) => (
            <span key={m.label} className="metric-chip">
              <span>{m.label}</span>
              <strong>{m.value}</strong>
            </span>
          ))}
        </div>
      </div>

      <div className="card-footer">
        <span>{project.period}</span>
        <span className="card-open-hint">
          상세 · 파이프라인 <ArrowRight size={13} />
        </span>
      </div>
    </button>
  );
}
