import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
  Tailwind,
  Row,
  Column,
  Link,
} from 'react-email';

export type ContactEmailInquiryType =
  'clojure-engineering' | 'local-web' | 'advisory-audit' | 'general';

export type ContactEmailSourcePage = 'home' | 'local-web' | 'unknown';

interface ContactEmailProps {
  name: string;
  email: string;
  message: string;
  language?: 'es' | 'eu' | 'en';
  inquiryType?: ContactEmailInquiryType;
  sourcePage?: ContactEmailSourcePage;
}

const translations = {
  es: {
    preview: (inquiryLabel: string, sourceLabel: string) =>
      `[${inquiryLabel}] Nuevo mensaje de contacto (${sourceLabel})`,
    subject: (inquiryLabel: string, name: string, sourceLabel: string) =>
      `[${inquiryLabel}] Nueva consulta de ${name} (${sourceLabel})`,
    heading: 'Nuevo mensaje',
    subheading: 'Has recibido una nueva consulta a través de tu portafolio.',
    inquiryTypeLabel: 'Tipo de consulta',
    sourcePageLabel: 'Página de origen',
    nameLabel: 'Nombre',
    emailLabel: 'Email',
    messageLabel: 'Mensaje',
    footer:
      'Este mensaje fue enviado desde el formulario de contacto de tu portafolio.',
    viewProfile: 'Ver perfil del remitente',
    inquiryTypes: {
      'clojure-engineering': 'Ingeniería Clojure / Datomic',
      'local-web': 'Web para negocio local',
      'advisory-audit': 'Asesoría / auditoría',
      general: 'Consulta general',
    },
    sourcePages: {
      home: 'Inicio',
      'local-web': 'Webs para negocios (Gipuzkoa)',
      unknown: 'No especificado',
    },
  },
  eu: {
    preview: (inquiryLabel: string, sourceLabel: string) =>
      `[${inquiryLabel}] Kontaktu mezu berria (${sourceLabel})`,
    subject: (inquiryLabel: string, name: string, sourceLabel: string) =>
      `[${inquiryLabel}] Kontsulta berria: ${name} (${sourceLabel})`,
    heading: 'Mezu berria',
    subheading: 'Kontsulta berri bat jaso duzu zure portfolioaren bidez.',
    inquiryTypeLabel: 'Kontsulta mota',
    sourcePageLabel: 'Jatorriko orria',
    nameLabel: 'Izena',
    emailLabel: 'Posta elektronikoa',
    messageLabel: 'Mezua',
    footer: 'Mezu hau zure portfolioko kontaktu formulariotik bidali da.',
    viewProfile: 'Ikusi bidaltzailearen profila',
    inquiryTypes: {
      'clojure-engineering': 'Clojure / Datomic ingeniaritza',
      'local-web': 'Negozio lokalarentzako weba',
      'advisory-audit': 'Aholkularitza / auditoria',
      general: 'Orokorra',
    },
    sourcePages: {
      home: 'Hasiera',
      'local-web': 'Negozioentzako webak (Gipuzkoa)',
      unknown: 'Zehaztu gabea',
    },
  },
  en: {
    preview: (inquiryLabel: string, sourceLabel: string) =>
      `[${inquiryLabel}] New contact message (${sourceLabel})`,
    subject: (inquiryLabel: string, name: string, sourceLabel: string) =>
      `[${inquiryLabel}] New inquiry from ${name} (${sourceLabel})`,
    heading: 'New message',
    subheading: 'You have received a new inquiry via your portfolio.',
    inquiryTypeLabel: 'Inquiry type',
    sourcePageLabel: 'Source page',
    nameLabel: 'Name',
    emailLabel: 'Email',
    messageLabel: 'Message',
    footer: 'This message was sent from your portfolio contact form.',
    viewProfile: 'View sender profile',
    inquiryTypes: {
      'clojure-engineering': 'Clojure / Datomic engineering',
      'local-web': 'Local business website',
      'advisory-audit': 'Advisory / audit',
      general: 'General',
    },
    sourcePages: {
      home: 'Homepage',
      'local-web': 'Local business websites (Gipuzkoa)',
      unknown: 'Not specified',
    },
  },
};

export function formatContactEmailSubject({
  language = 'en',
  inquiryType = 'general',
  sourcePage = 'unknown',
  name,
}: {
  language?: 'es' | 'eu' | 'en';
  inquiryType?: ContactEmailInquiryType;
  sourcePage?: ContactEmailSourcePage;
  name: string;
}) {
  const t = translations[language] || translations.en;
  const inquiryLabel = t.inquiryTypes[inquiryType] || t.inquiryTypes.general;
  const sourceLabel = t.sourcePages[sourcePage] || t.sourcePages.unknown;
  return t.subject(inquiryLabel, name, sourceLabel);
}

export const ContactEmail = ({
  name = 'Jon Ramos',
  email = 'jon@example.com',
  message = 'I am interested in collaborating on a new project. I really like your work and would love to discuss further details.',
  language = 'en',
  inquiryType = 'general',
  sourcePage = 'unknown',
}: ContactEmailProps) => {
  const t = translations[language] || translations.en;
  const inquiryLabel = t.inquiryTypes[inquiryType] || t.inquiryTypes.general;
  const sourceLabel = t.sourcePages[sourcePage] || t.sourcePages.unknown;

  return (
    <Html lang={language}>
      <Head />
      <Preview>{t.preview(inquiryLabel, sourceLabel)}</Preview>
      <Tailwind
        config={{
          theme: {
            extend: {
              colors: {
                brand: '#000000',
                offwhite: '#fafafa',
                gray: '#666666',
              },
              fontFamily: {
                sans: [
                  '-apple-system',
                  'BlinkMacSystemFont',
                  '"Segoe UI"',
                  'Roboto',
                  '"Helvetica Neue"',
                  'Ubuntu',
                  'sans-serif',
                ],
              },
            },
          },
        }}
      >
        <Body
          lang={language}
          className="bg-white font-sans text-brand my-auto mx-auto px-2"
        >
          <Container className="border border-solid border-[#eaeaea] rounded-lg my-[40px] mx-auto p-[20px] max-w-[465px]">
            <Section className="mt-[32px]">
              <div className="w-12 h-12 bg-black rounded-full mx-auto flex items-center justify-center mb-6">
                <span className="text-white font-bold text-xl">JR</span>
              </div>
              <Heading className="text-black text-[24px] font-normal text-center p-0 my-[30px] mx-0">
                {t.heading}
              </Heading>
              <Text className="text-black text-[14px] leading-[24px] text-center">
                {t.subheading}
              </Text>
              <Text className="text-[#444444] text-[12px] leading-[20px] text-center m-0 mt-[8px]">
                <strong>{inquiryLabel}</strong> · {t.sourcePageLabel}:{' '}
                {sourceLabel}
              </Text>
            </Section>

            <Section className="my-[32px] p-[24px] bg-[#f9f9f9] rounded-lg">
              <Row className="mb-[16px]">
                <Column>
                  <Text className="text-[#666666] text-[12px] font-bold uppercase tracking-wider m-0 mb-[4px]">
                    {t.inquiryTypeLabel}
                  </Text>
                  <Text className="text-black text-[14px] m-0 font-semibold">
                    {inquiryLabel}
                  </Text>
                </Column>
              </Row>
              <Row className="mb-[16px]">
                <Column>
                  <Text className="text-[#666666] text-[12px] font-bold uppercase tracking-wider m-0 mb-[4px]">
                    {t.sourcePageLabel}
                  </Text>
                  <Text className="text-black text-[14px] m-0 font-medium">
                    {sourceLabel}
                  </Text>
                </Column>
              </Row>
              <Row className="mb-[16px]">
                <Column>
                  <Text className="text-[#666666] text-[12px] font-bold uppercase tracking-wider m-0 mb-[4px]">
                    {t.nameLabel}
                  </Text>
                  <Text className="text-black text-[14px] m-0 font-medium">
                    {name}
                  </Text>
                </Column>
              </Row>
              <Row className="mb-[16px]">
                <Column>
                  <Text className="text-[#666666] text-[12px] font-bold uppercase tracking-wider m-0 mb-[4px]">
                    {t.emailLabel}
                  </Text>
                  <Link
                    href={`mailto:${email}`}
                    className="text-blue-600 text-[14px] m-0 font-medium no-underline"
                  >
                    {email}
                  </Link>
                </Column>
              </Row>
              <Row>
                <Column>
                  <Text className="text-[#666666] text-[12px] font-bold uppercase tracking-wider m-0 mb-[8px]">
                    {t.messageLabel}
                  </Text>
                  <Text className="text-black text-[14px] leading-[24px] m-0 whitespace-pre-wrap">
                    {message}
                  </Text>
                </Column>
              </Row>
            </Section>

            <Hr className="border border-solid border-[#eaeaea] my-[26px] mx-0 w-full" />

            <Text className="text-[#666666] text-[12px] leading-[24px] text-center">
              {t.footer}
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

export default ContactEmail;
