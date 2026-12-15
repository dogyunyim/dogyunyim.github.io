import { Check, Copy, ExternalLink, FileText, FolderDown, Mail } from 'lucide-react';
import { PROFILE, THESIS_ITEMS } from '../data/portfolioData';

interface HeaderProfileProps {
  copiedEmail: boolean;
  onCopyEmail: () => void;
}

export function HeaderProfile({ copiedEmail, onCopyEmail }: HeaderProfileProps) {
  return (
    <section className="hero-card" aria-label="프로필 요약">
      <div className="hero-top">
        <img
          src={PROFILE.photo}
          alt="임도균 증명사진"
          className="hero-avatar"
        />
        <div>
          <span className="hero-kicker">
            AI · 자율주행 시뮬레이션 · Sim2Real · RAG 운영 검증
          </span>
          <h1 className="hero-title">
            {PROFILE.nameKo} ({PROFILE.nameEn}) — {PROFILE.headline}
          </h1>
          <p className="hero-subtitle">{PROFILE.subheadline}</p>

          <div className="hero-meta-row">
            <span className="hero-meta-item">{PROFILE.education}</span>
            <span className="hero-meta-item">{PROFILE.military}</span>
            <span className="hero-meta-item">생년월일 {PROFILE.birth}</span>
          </div>

          <div className="hero-cta-row">
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <FileText size={15} />
              이력서 PDF 열기
            </a>
            <a
              href={PROFILE.portfolioPdf}
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              <FolderDown size={15} />
              포트폴리오 PDF 열기
            </a>
            <button type="button" className="btn" onClick={onCopyEmail}>
              {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
              {copiedEmail ? '이메일 복사됨' : PROFILE.email}
            </button>
            <a
              href={`mailto:${PROFILE.email}`}
              className="btn"
              aria-label="메일 보내기"
            >
              <Mail size={15} />
              메일
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              <ExternalLink size={15} />
              GitHub
            </a>
          </div>
        </div>
      </div>

      <div className="thesis-strip" aria-label="세 경험의 공통 검증 원칙">
        {THESIS_ITEMS.map((item) => (
          <div key={item.domain} className="thesis-box">
            <div className="thesis-head">
              <span className="thesis-domain">{item.domain}</span>
              <span className="thesis-period">{item.period}</span>
            </div>
            <p className="thesis-lesson">“{item.lesson}”</p>
            <p className="thesis-summary">{item.summary}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
