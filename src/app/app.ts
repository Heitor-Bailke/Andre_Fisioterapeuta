import {
  afterNextRender,
  Component,
  HostListener,
  inject,
  signal,
} from "@angular/core";
import { DOCUMENT, ViewportScroller } from "@angular/common";
import { RouterOutlet } from "@angular/router";
import { HeaderComponent } from "./components/header";
import { FooterComponent } from "./components/footer";
import { IconComponent } from "./shared/icon";
import { whatsappUrl } from "./core/site.config";
@Component({
  selector: "app-root",
  imports: [RouterOutlet, HeaderComponent, FooterComponent, IconComponent],
  template: ` <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <app-header />
    <main id="conteudo" tabindex="-1"><router-outlet /></main>
    <app-footer />
    <a
      class="floating-whatsapp"
      [href]="contactUrl"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Converse comigo pelo WhatsApp (abre em nova aba)"
      ><app-icon name="whatsapp" /><span>Converse comigo</span></a
    >
    <button
      type="button"
      class="back-to-top"
      [class.is-visible]="showTop()"
      [attr.tabindex]="showTop() ? null : -1"
      [attr.aria-hidden]="showTop() ? null : true"
      aria-label="Voltar ao topo"
      (click)="toTop()"
    >
      <app-icon name="arrow" />
    </button>`,
})
export class AppComponent {
  contactUrl = whatsappUrl();
  showTop = signal(false);
  @HostListener("window:scroll") onScroll() {
    this.showTop.set(window.scrollY > 500);
  }
  toTop() {
    window.scrollTo({ top: 0 });
  }
  constructor() {
    const document = inject(DOCUMENT);
    const scroller = inject(ViewportScroller);
    afterNextRender(() => {
      const hash = document.location.hash;
      if (!hash) return;
      // Hydration skips the router's initial scroll; align deep links after fonts settle.
      void document.fonts.ready.then(() => {
        if (document.location.hash !== hash) return;
        try {
          scroller.scrollToAnchor(decodeURIComponent(hash.slice(1)), {
            behavior: "instant",
          });
        } catch {
          // Ignore malformed URL fragments.
        }
      });
    });
  }
}
