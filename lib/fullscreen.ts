export function toggleFullscreen() {
  if (document.fullscreenElement) {
    void document.exitFullscreen();
  } else {
    // Rejected when the browser forbids it (some embeds, iPhone Safari); nothing to recover.
    document.documentElement.requestFullscreen?.().catch(() => {});
  }
}
