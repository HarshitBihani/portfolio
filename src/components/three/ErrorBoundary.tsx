import { Component, type ReactNode } from "react";

/** WebGL can fail to init in some environments (old GPUs, some sandboxes).
 *  Rather than crash the page, quietly render nothing and let the rest of
 *  the hero (text, photo, CTAs) stand on its own. */
export default class ThreeErrorBoundary extends Component<
  { children: ReactNode; fallback?: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.warn("3D scene failed to render, falling back gracefully:", error);
  }

  render() {
    if (this.state.hasError) return this.props.fallback ?? null;
    return this.props.children;
  }
}
