import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { MediaImage } from '../types/portfolio';

interface LightboxProps {
  images: MediaImage[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function Lightbox({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % images.length);
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [activeIndex, images.length, onChangeIndex, onClose]);

  if (activeIndex === null || !images[activeIndex]) return null;
  const current = images[activeIndex];

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="이미지 확대 보기"
      onClick={onClose}
    >
      <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-bar">
          <div>
            <strong style={{ fontSize: 15 }}>{current.title}</strong>
            <div style={{ fontSize: 12.5, color: '#cbd5d1', marginTop: 2 }}>
              {current.caption} ({activeIndex + 1} / {images.length})
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  className="btn"
                  onClick={() =>
                    onChangeIndex((activeIndex - 1 + images.length) % images.length)
                  }
                  aria-label="이전 이미지"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
                  aria-label="다음 이미지"
                >
                  <ChevronRight size={16} />
                </button>
              </>
            )}
            <button
              type="button"
              className="btn"
              onClick={onClose}
              aria-label="닫기"
            >
              <X size={16} />
              닫기
            </button>
          </div>
        </div>
        <img src={current.src} alt={current.title} className="lightbox-img" />
      </div>
    </div>
  );
}
