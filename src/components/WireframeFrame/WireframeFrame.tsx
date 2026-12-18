import React from 'react';
import './WireframeFrame.css';
import type { WireframeFrameProps } from './wireframeFrameTypes';

export const WireframeFrame: React.FC<WireframeFrameProps> = ({
  title,
  device,
  caption,
  sidebarItems = ['Dashboard', 'Modules', 'Reports'],
  blocks,
}) => {
  return (
    <div className="wireframe-card">
      <div className="wireframe-card__header">
        <span className="wireframe-card__title">{title}</span>
        <span className="wireframe-card__tag">{device} wireframe</span>
      </div>

      {device === 'mobile' ? (
        <div className="wireframe-shell--mobile">
          {blocks.map((block, index) => (
            <div
              key={`${block.label}-${index}`}
              className={`wireframe-block wireframe-block--${block.tone ?? 'light'}`}
              style={{
                minHeight: block.height ?? 36,
                width: block.width ?? '100%',
              }}
            >
              {block.label}
            </div>
          ))}
        </div>
      ) : (
        <div className="wireframe-shell--web">
          <div className="wireframe-web-sidebar">
            {sidebarItems.map((item) => (
              <div key={item} className="wireframe-web-nav-item">
                {item}
              </div>
            ))}
          </div>
          <div className="wireframe-web-main">
            {blocks.map((block, index) => (
              <div
                key={`${block.label}-${index}`}
                className={`wireframe-block wireframe-block--${block.tone ?? 'light'}`}
                style={{
                  minHeight: block.height ?? 44,
                  width: block.width ?? '100%',
                }}
              >
                {block.label}
              </div>
            ))}
          </div>
        </div>
      )}

      {caption ? <div className="wireframe-card__caption">{caption}</div> : null}
    </div>
  );
};
