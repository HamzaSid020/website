export type Side = 'left' | 'right' | 'top' | 'bottom';

export interface DiagramNode {
  id: string;
  label: string;
  /** Second line, rendered in mono: service name, route, config detail. */
  sub?: string;
  /** Lucide icon name without prefix, e.g. "database". */
  icon: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  /** Visual emphasis for nodes outside the system boundary. */
  external?: boolean;
  /** Short explanation shown on hover/focus and in the text version. */
  note?: string;
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
  fromSide?: Side;
  toSide?: Side;
  /** Explicit intermediate points; otherwise an orthogonal elbow is drawn. */
  via?: [number, number][];
  /** X (horizontal sides) or Y (vertical sides) of the elbow segment. */
  bend?: number;
  dashed?: boolean;
}

export interface DiagramGroup {
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  dashed?: boolean;
}

export interface DiagramSpec {
  id: string;
  title: string;
  /** One-sentence description used for the SVG <desc>. */
  description: string;
  width: number;
  height: number;
  groups: DiagramGroup[];
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  /** Plain-language walk-through: the text equivalent of the drawing. */
  steps: string[];
}
