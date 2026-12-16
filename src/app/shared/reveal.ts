import {
  afterNextRender,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  input,
} from "@angular/core";

export type RevealVariant = "" | "up" | "left" | "right" | "scale";

/**
 * Fades an element in when it scrolls into view.
 * `appReveal="left"` picks the direction; `[revealDelay]="i"` staggers
 * siblings in 100 ms steps. Elements already on screen at load stay visible.
 */
@Directive({ selector: "[appReveal]" })
export class RevealDirective {
  variant = input<RevealVariant>("", { alias: "appReveal" });
  revealDelay = input(0);
  private element = inject(ElementRef<HTMLElement>);
  private destroy = inject(DestroyRef);
  constructor() {
    afterNextRender(() => {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !("IntersectionObserver" in window)
      )
        return;
      const node: HTMLElement = this.element.nativeElement;
      if (node.getBoundingClientRect().top < window.innerHeight) return;
      node.dataset["reveal"] = this.variant() || "up";
      node.style.setProperty(
        "--reveal-delay",
        `${Math.min(this.revealDelay(), 6) * 100}ms`,
      );
      node.classList.add("reveal-pending");
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            node.classList.replace("reveal-pending", "reveal-in");
            observer.disconnect();
          }
        },
        { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
      );
      observer.observe(node);
      this.destroy.onDestroy(() => observer.disconnect());
    });
  }
}
