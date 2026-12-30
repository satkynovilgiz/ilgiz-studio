"use client";

import { Component, type ReactNode } from "react";

/** Keeps a crash inside its own window, so the rest of the desktop stays usable. */
export class AppBoundary extends Component<{ name: string; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div data-drag role="alert" className="flex h-full flex-col items-center justify-center bg-chrome px-6 text-center">
        <h2 className="text-[17px] font-bold">{this.props.name} quit unexpectedly</h2>
        <p className="mt-1.5 text-[13px] text-ink-2">Everything else is still running.</p>
        <button
          onClick={() => this.setState({ failed: false })}
          className="mt-5 rounded-full bg-accent px-5 py-2 text-[13px] font-semibold text-white active:opacity-80"
        >
          Reopen
        </button>
      </div>
    );
  }
}
