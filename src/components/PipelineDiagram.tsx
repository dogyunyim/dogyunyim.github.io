import { BookOpen, GitBranch } from 'lucide-react';
import { GlossaryTerm, PipelineStep } from '../types/portfolio';

interface PipelineDiagramProps {
  steps: PipelineStep[];
  glossary: GlossaryTerm[];
}

export function PipelineDiagram({ steps, glossary }: PipelineDiagramProps) {
  return (
    <section className="modal-section" aria-label="파이프라인 흐름과 용어 안내">
      <h3 className="modal-section-heading">
        <GitBranch size={17} />
        1. 파이프라인 흐름 &amp; 용어 안내
      </h3>

      <div className="pipeline-flow">
        {steps.map((s) => (
          <div key={s.step} className="pipeline-node">
            <div className="pipeline-step-num">STEP {s.step}</div>
            <h4 className="pipeline-step-title">{s.title}</h4>
            <p className="pipeline-step-detail">{s.detail}</p>
          </div>
        ))}
      </div>

      {glossary.length > 0 && (
        <div className="glossary-box">
          <p className="glossary-title">
            <BookOpen size={14} />
            처음 보시는 분을 위한 용어 안내
          </p>
          <div className="glossary-grid">
            {glossary.map((item) => (
              <div key={item.term} className="glossary-item">
                <span className="glossary-term">{item.term}</span>
                <span>{item.description}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
