export type WireframeDevice = 'mobile' | 'web';

export interface WireframeBlock {
  label: string;
  height?: number;
  width?: string;
  tone?: 'light' | 'medium' | 'dark';
}

export interface WireframeFrameProps {
  title: string;
  device: WireframeDevice;
  caption?: string;
  sidebarItems?: string[];
  blocks: WireframeBlock[];
}
