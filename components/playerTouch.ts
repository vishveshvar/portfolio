type Contact = {
  id: number;
  x: number;
  y: number;
  bounds: DOMRect;
  moved: boolean;
};

// Leave panning, zooming and click synthesis to the browser. A horizontal
// gesture can steer the portrait, but should never turn into a tap on release.
export function bindPlayerTouch(
  button: HTMLButtonElement,
  steer: (x: number, y: number) => void,
  release: () => void,
  wink: () => void,
) {
  let contact: Contact | undefined;
  let suppressTap = false;

  function track(event: PointerEvent) {
    if (!contact || event.pointerId !== contact.id) return;
    const { x, y, bounds } = contact;
    const dx = event.clientX - x;
    const dy = event.clientY - y;
    if (Math.hypot(dx, dy) > 10) {
      contact.moved = true;
      if (Math.abs(dy) > Math.abs(dx) * 1.25) {
        cancel();
        return;
      }
    }
    const limit = (n: number) => Math.max(-1, Math.min(1, n));
    steer(
      limit(((event.clientX - bounds.left) / bounds.width - 0.47) * 2.6),
      limit(((event.clientY - bounds.top) / bounds.height - 0.28) * 2),
    );
  }

  function start(event: PointerEvent) {
    if (!event.isPrimary) {
      cancel();
      return;
    }
    suppressTap = false;
    if (event.pointerType === "mouse" || event.button !== 0) return;
    contact = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      bounds: button.getBoundingClientRect(),
      moved: false,
    };
    button.setPointerCapture(event.pointerId);
    button.dataset.pressed = "true";
    track(event);
  }

  function cancel() {
    if (!contact) return;
    suppressTap = true;
    contact = undefined;
    delete button.dataset.pressed;
    release();
  }

  function finish(event: PointerEvent) {
    if (contact?.id !== event.pointerId) return;
    track(event);
    if (!contact) return;
    const tapped = !contact.moved;
    cancel();
    suppressTap = !tapped;
  }

  function activate(event: MouseEvent) {
    if (!suppressTap || event.detail === 0) wink();
    suppressTap = false;
  }

  const controller = new AbortController();
  const options = { passive: true, signal: controller.signal };
  button.addEventListener("pointerdown", start, options);
  button.addEventListener("pointermove", track, options);
  button.addEventListener("pointerup", finish, options);
  button.addEventListener("pointercancel", cancel, options);
  button.addEventListener("lostpointercapture", cancel, options);
  button.addEventListener("click", activate, options);
  window.addEventListener("blur", cancel, options);
  document.addEventListener("visibilitychange", cancel, options);
  return () => {
    controller.abort();
    delete button.dataset.pressed;
  };
}
