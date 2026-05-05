import { Component } from '@angular/core';
import { assetUrl } from '../single-spa/asset-url';

@Component({
  selector: 'app-mfe-portifolio',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class PortifolioComponent {
  title = 'mfe-portifolio';
  avatarUrl = assetUrl('avatar.png');
  spaceBgUrl = assetUrl('space-bg.png');

  technologies = [
    { name: 'JavaScript' },
    { name: 'HTML' },
    { name: 'CSS' },
    { name: 'Angular' },
    { name: 'React' },
    { name: 'Python' },
    { name: 'TypeScript' },
    { name: 'C#' },
    { name: 'GitHub' },
  ];

  projects = [
    {
      title: 'BMG Ecosystem - MFE',
      description:
        'Um dashboard dinâmico construído com arquitetura de micro-frontends para maximizar performance e escalabilidade.',
      tags: ['FEATURED', 'ANGULAR'],
      link: '/login',
    },
  ];

  experiences = [
    {
      date: 'Jan 2026',
      title: 'Pós-Graduação Full Stack',
      company: 'Faculdade Descomplica',
      description:
        'Especialização em desenvolvimento web completo voltada para as melhores práticas do mercado.',
      type: 'edu',
    },
    {
      date: '2025 - Presente',
      title: 'Desenvolvedora de Software - Junior',
      company: 'DM',
      description: '',
      type: 'work',
    },
    {
      date: '2022 - 2025',
      title: 'Assistente de Desenvolvimento de Software',
      company: 'DM',
      description: '',
      type: 'work',
    },
    {
      date: '2021 - 2025',
      title: 'Bacharelado em Ciência da Computação',
      company: 'Faculdade Descomplica',
      description: '',
      type: 'edu',
    },
  ];

  //colocar uma modal de fato, não apenas abrir o whatsapp logo de cara
  openContactModal() {
    window.open('https://wa.me/5512981353761', '_blank');
  }

  //colocar o cv verdadeiro em pdf para download
  downloadCV() {
    window.open(assetUrl('cv.pdf'), '_blank');
  }
}
