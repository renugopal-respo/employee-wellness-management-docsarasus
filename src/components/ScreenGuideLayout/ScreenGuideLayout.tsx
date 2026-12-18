import React, { useEffect, useState } from 'react';
import './ScreenGuideLayout.css';
import type { ScreenGuideLayoutProps } from './screenGuideLayoutTypes';

interface ZoomedImage {
  src: string;
  alt: string;
}

export const ScreenGuideLayout: React.FC<ScreenGuideLayoutProps> = ({ steps, media }) => {
  const [zoomedImage, setZoomedImage] = useState<ZoomedImage | null>(null);

  useEffect(() => {
    if (!zoomedImage) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setZoomedImage(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [zoomedImage]);

  const handleMediaClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    if (target?.tagName === 'IMG') {
      const img = target as HTMLImageElement;
      setZoomedImage({
        src: img.currentSrc || img.src,
        alt: img.alt || 'Screenshot preview',
      });
    }
  };

  return (
    <>
      <div className="screen-guide-split">
        <div className="screen-guide-split__steps">{steps}</div>
        <div className="screen-guide-split__media" onClick={handleMediaClick}>
          {media}
        </div>
      </div>

      {zoomedImage && (
        <div
          className="screen-guide-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={zoomedImage.alt}
          onClick={() => setZoomedImage(null)}
        >
          <div
            className="screen-guide-lightbox__content"
            onClick={() => setZoomedImage(null)}
          >
            <img
              className="screen-guide-lightbox__img"
              src={zoomedImage.src}
              alt={zoomedImage.alt}
            />
            {zoomedImage.alt && (
              <div className="screen-guide-lightbox__caption">{zoomedImage.alt}</div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
