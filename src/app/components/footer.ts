import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { whatsappUrl } from "../core/site.config";
@Component({
  selector: "app-footer",
  imports: [RouterLink],
  template: ` <footer class="site-footer">
    <div class="container footer-main">
      <div class="footer-brand">
        <a class="brand" routerLink="/" fragment="inicio"
          ><img
            src="media/andre-logo.webp"
            width="56"
            height="56"
            alt=""
          /><span
            >André Nunes Ladislau<small
              >FISIOTERAPEUTA
              <span class="brand-registration">CREFITO 421269-F</span></small
            ></span
          ></a
        >
        <p class="footer-tagline">
          Cuidado próximo.<br /><em>Movimento para a vida.</em>
        </p>
      </div>
      <nav aria-label="Navegação do rodapé">
        <span class="footer-title">Navegação</span>
        <a routerLink="/" fragment="inicio">Início</a
        ><a routerLink="/" fragment="sobre">Sobre</a
        ><a routerLink="/" fragment="servicos">Serviços</a
        ><a routerLink="/" fragment="contato">Contato</a>
      </nav>
      <div class="footer-contact">
        <span class="footer-title">Contato</span>
        <a [href]="contactUrl" target="_blank" rel="noopener noreferrer"
          >WhatsApp: (27) 99785-4696</a
        >
        <span>Colatina e região — ES</span>
        <span>Em clínicas e em domicílio</span>
      </div>
    </div>
    <div class="container footer-bottom">
      <span
        >© {{ year }} André Nunes Ladislau. Todos os direitos reservados.</span
      ><a routerLink="/privacidade">Política de Privacidade</a>
    </div>
    <p class="container footer-credit">Desenvolvido por Heitor Bailke de Bem</p>
  </footer>`,
})
export class FooterComponent {
  year = new Date().getFullYear();
  contactUrl = whatsappUrl();
}
