import { Component, ChangeDetectionStrategy, input, computed, inject } from '@angular/core';
import { TextLink } from '../text-link/text-link';
import { Icon } from '../icon/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { ContactCard as contactModel } from './models/contact-card.model';
import { AppLanguageService } from '../../core/services/app-language.service';

@Component({
  selector: 'app-contact-card',
  imports: [TextLink, Icon, TranslatePipe],
  templateUrl: './contact-card.html',
  styleUrl: './contact-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactCard {
  private readonly languageService = inject(AppLanguageService);
  private readonly whatsappPhone = '573112360676';
  private readonly whatsappMessages = {
    es: 'Hola Ricardo, vi tu portfolio y me gustaría ponerme en contacto contigo para conversar sobre una oportunidad profesional.',
    en: 'Hi Ricardo, I visited your portfolio and would like to get in touch with you to discuss a professional opportunity.',
  };
  
  private whatsappUrl = computed(() => {
    const language = this.languageService.language();
    const message = this.whatsappMessages[language];
    return `https://wa.me/${this.whatsappPhone}?text=${encodeURIComponent(message)}`;
  });

  readonly options = computed<contactModel[]>(() => [
    {
      id: 'email',
      icon: 'email',
      title: 'contact.options.email.title',
      description: 'contact.options.email.description',
      actionLabel: 'contact.options.email.action',
      href: 'mailto:ricardo1981.dev@gmail.com',
      ariaLabel: 'contact.options.email.arialabel',
    },
    {
      id: 'linkedin',
      icon: 'linkedin',
      title: 'contact.options.linkedin.title',
      description: 'contact.options.linkedin.description',
      actionLabel: 'contact.options.linkedin.action',
      href: 'https://linkedin.com/in/ricardo-pacheco-escobar',
      ariaLabel: 'contact.options.linkedin.arialabel',
    },
    {
      id: 'github',
      icon: 'github',
      title: 'contact.options.github.title',
      description: 'contact.options.github.description',
      actionLabel: 'contact.options.github.action',
      href: 'https://github.com/JoseRicardoPE',
      ariaLabel: 'contact.options.github.arialabel',
    },
    {
      id: 'whatsapp',
      icon: 'whatsapp',
      title: 'contact.options.whatsapp.title',
      description: 'contact.options.whatsapp.description',
      actionLabel: 'contact.options.whatsapp.action',
      href: this.whatsappUrl(),
      ariaLabel: 'contact.options.whatsapp.arialabel',
    },
  ])
}
