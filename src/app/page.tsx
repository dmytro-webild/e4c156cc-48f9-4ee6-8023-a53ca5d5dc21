"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="mediumLargeSizeLargeTitles"
        background="blurBottom"
        cardStyle="subtle-shadow"
        primaryButtonStyle="flat"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Início",
          id: "#hero",
        },
        {
          name: "Benefícios",
          id: "#beneficios",
        },
        {
          name: "Serviços",
          id: "#servicos",
        },
        {
          name: "Depoimentos",
          id: "#depoimentos",
        },
        {
          name: "Parceiros",
          id: "#parceiros",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contato",
          id: "#contato",
        },
      ]}
      button={{
        text: "Agendar Avaliação",
        href: "https://wa.me/YOUR_PHONE_NUMBER",
      }}
      logoSrc="http://img.b2bpic.net/free-photo/aerial-shot-urban-island-black-white_181624-258.jpg"
      logoAlt="Logo AutoCenter Palhoça"
      brandName="AutoCenter Palhoça"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="Alta Tecnologia em Mecânica Automotiva para Veículos Nacionais e Importados."
      description="A precisão de um diagnóstico de concessionária com a agilidade e o preço justo que você procura. Traga seu veículo na oficina de referência no Centro de Palhoça."
      tag="*Atendimento imediato via WhatsApp"
      buttons={[
        {
          text: "Agendar Avaliação Técnica →",
          href: "https://wa.me/YOUR_PHONE_NUMBER",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/close-up-car-engine_1170-1501.jpg"
      videoSrc="http://img.b2bpic.net/free-photo/car-steering-wheel-view-night-road-from-car-closeup_169016-50606.jpg"
      imageAlt="Mecânica automotiva de alta tecnologia para veículos nacionais e importados"
      showDimOverlay={true}
      showBlur={true}
      textPosition="bottom"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-corporate-woman-looks-dreamy-smiles-stands-outside-street-leans-her-head-hands_1258-193992.jpg",
          alt: "Cliente satisfeito 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/content-business-woman-talking-smartphone-outdoors_1262-20534.jpg",
          alt: "Cliente satisfeito 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-young-woman-sitting-black-blanket-reading-book_114579-58763.jpg",
          alt: "Cliente satisfeito 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/lovely-african-american-woman-with-dreadlocks-blue-stylish-jeans-jacket-cafe-hold-mobile-phone-beautiful-cool-fashionable-black-young-girl-indoor-drink-coffee_627829-4800.jpg",
          alt: "Cliente satisfeito 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/bored-young-man-looking-indifferent-tired-camera-listening-someone-standing-winter-sweater_1258-128409.jpg",
          alt: "Cliente satisfeito 5",
        },
      ]}
      avatarText="Junte-se a mais de 1000 clientes satisfeitos em Palhoça!"
    />
  </div>

  <div id="beneficios" data-section="beneficios">
      <FeatureCardMedia
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          id: "diag1",
          title: "Diagnóstico Computadorizado",
          description: "Equipamentos de leitura avançada que detectam falhas elétricas e mecânicas com precisão de concessionária, evitando a troca desnecessária de peças.",
          tag: "Precisão",
          imageSrc: "http://img.b2bpic.net/free-photo/mechanic-explaining-quotation-customer_1170-1482.jpg",
          imageAlt: "Diagnóstico computadorizado de veículo",
        },
        {
          id: "transp2",
          title: "Transparência Total",
          description: "Orçamentos detalhados e explicados passo a passo antes de qualquer intervenção. Sem surpresas na sua fatura final.",
          tag: "Confiança",
          imageSrc: "http://img.b2bpic.net/free-photo/young-male-taking-notes-clipboard-t-shirt-jacket-looking-busy-front-view_176474-91723.jpg",
          imageAlt: "Documentos transparentes e orçamento detalhado",
        },
        {
          id: "prem3",
          title: "Especialização Premium",
          description: "Estrutura completa e conhecimento técnico para cuidar desde o seu veículo nacional do dia a dia até modelos importados complexos.",
          tag: "Qualidade",
          imageSrc: "http://img.b2bpic.net/free-photo/car-being-taking-care-workshop_23-2149580563.jpg",
          imageAlt: "Mecânico trabalhando em carro premium",
        },
      ]}
      title="Nossos Diferenciais"
      description="Com a AutoCenter Palhoça, você garante um serviço de excelência com total confiança."
    />
  </div>

  <div id="servicos" data-section="servicos">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "serv1",
          name: "Mecânica Geral & Revisão por KM",
          price: "Sob Consulta",
          imageSrc: "http://img.b2bpic.net/free-photo/car-mechanic-using-lamp-while-repairing-engine-workshop_637285-4295.jpg",
          imageAlt: "Mecânica geral e revisão preventiva",
        },
        {
          id: "serv2",
          name: "Injeção Eletrônica Avançada",
          price: "Sob Consulta",
          imageSrc: "http://img.b2bpic.net/free-photo/auto-mechanic-opening-radiator-cap-while-repairing-car-repair-workshop_637285-4223.jpg",
          imageAlt: "Serviço de injeção eletrônica avançada",
        },
        {
          id: "serv3",
          name: "Freios e Suspensão de Segurança",
          price: "Sob Consulta",
          imageSrc: "http://img.b2bpic.net/free-photo/female-mechanic-examining-car-wheel_1170-1383.jpg",
          imageAlt: "Reparo de freios e suspensão",
        },
        {
          id: "serv4",
          name: "Especialista em Importados",
          price: "Sob Consulta",
          imageSrc: "http://img.b2bpic.net/free-photo/mechanic-servicing-car-engine_1170-1691.jpg",
          imageAlt: "Mecânico especializado em carros importados",
        },
      ]}
      title="Soluções Completas para seu Veículo"
      description="Manutenção preventiva e corretiva com garantia de qualidade"
    />
  </div>

  <div id="depoimentos" data-section="depoimentos">
      <TestimonialCardFifteen
      useInvertedBackground={true}
      testimonial="A AutoCenter Palhoça é a melhor oficina que já encontrei! O diagnóstico é preciso e o atendimento, transparente. Meu carro importado está em ótimas mãos."
      rating={5}
      author="Cliente Satisfeito"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/coworkers-throw-party-congratulating-woman-accomplishment-portrait-surprised-grateful-satisfied-happy-young-attractive-female-pressing-palms-chest-thankful-smiling-upbeat-white-wall_176420-35571.jpg",
          alt: "Foto de Sarah Johnson",
        },
        {
          src: "http://img.b2bpic.net/free-photo/businessman-close-up_1139-650.jpg",
          alt: "Foto de Michael Chen",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiley-woman-portrait-medium-shot_23-2149213123.jpg",
          alt: "Foto de Emily Rodriguez",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-handsome-young-man-with-arms-crossed-holding-white-headphone-around-his-neck_23-2148096439.jpg",
          alt: "Foto de David Kim",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-girl-looking-inspiration_1149-195.jpg",
          alt: "Foto de Jessica Lee",
        },
      ]}
      ratingAnimation="opacity"
      avatarsAnimation="opacity"
    />
  </div>

  <div id="parceiros" data-section="parceiros">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Bosch",
        "Castrol",
        "Pirelli",
        "Continental",
        "Magneti Marelli",
        "Cofap",
        "Mobil",
      ]}
      title="Nossos Parceiros e Certificações"
      description="Trabalhamos com as melhores marcas e somos certificados para garantir a excelência no seu atendimento."
      speed={40}
      showCard={true}
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq1",
          title: "Vocês trabalham com todas as marcas?",
          content: "Sim, nossa equipe é qualificada para atender veículos nacionais e importados de diversas marcas, oferecendo o mesmo padrão de excelência.",
        },
        {
          id: "faq2",
          title: "Como faço para agendar um serviço?",
          content: "Você pode solicitar um pré-agendamento rápido em nossa seção de contato ou nos chamar diretamente via WhatsApp para atendimento imediato.",
        },
        {
          id: "faq3",
          title: "Aceitam cartões de crédito?",
          content: "Sim, aceitamos as principais bandeiras de cartões de crédito e débito, além de oferecer opções de parcelamento.",
        },
      ]}
      title="Perguntas Frequentes"
      description="Encontre respostas para suas dúvidas sobre nossos serviços e atendimento."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contato" data-section="contato">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Atendimento Rápido"
      title="Solicite um Pré-Agendamento Rápido"
      description="Preencha os dados abaixo para adiantar o seu atendimento. Responderemos via WhatsApp!"
      inputPlaceholder="Marca, Modelo e Ano do Veículo (Ex: Hyundai HB20 2017)"
      buttonText="Enviar e Falar com Especialista"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Serviços",
          items: [
            {
              label: "Mecânica Geral",
              href: "#servicos",
            },
            {
              label: "Injeção Eletrônica",
              href: "#servicos",
            },
            {
              label: "Freios e Suspensão",
              href: "#servicos",
            },
            {
              label: "Especialista em Importados",
              href: "#servicos",
            },
          ],
        },
        {
          title: "Atendimento",
          items: [
            {
              label: "Agendamento Online",
              href: "#contato",
            },
            {
              label: "Horário de Funcionamento",
              href: "#footer",
            },
            {
              label: "Localização",
              href: "#footer",
            },
          ],
        },
        {
          title: "Links Rápidos",
          items: [
            {
              label: "Política de Privacidade",
              href: "#",
            },
            {
              label: "Termos de Uso",
              href: "#",
            },
          ],
        },
      ]}
      logoText="AutoCenter Palhoça"
      copyrightText="© 2026 AutoCenter Palhoça. Todos os direitos reservados."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
