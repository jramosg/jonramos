import type { Langs } from '@/i18n/ui';

/** ISO date of the last legal copy revision, used in page display and sitemap. */
export const legalUpdated = '2026-12-30';

export interface LegalContent {
  metaTitle: string;
  metaDescription: string;
  breadcrumb: string;
  eyebrow: string;
  title: string;
  intro: string;
  updatedLabel: string;
  tocLabel: string;
  toc: {
    legalNotice: string;
    privacy: string;
    analytics: string;
  };
  legalNotice: {
    heading: string;
    intro: string;
    fields: {
      ownerLabel: string;
      taxIdLabel: string;
      taxIdFallback: string;
      addressLabel: string;
      addressFallback: string;
      emailLabel: string;
      domainLabel: string;
      activityLabel: string;
      activityValue: string;
    };
    paragraphs: string[];
  };
  privacy: {
    heading: string;
    intro: string;
    items: Array<{
      term: string;
      detail: string;
    }>;
    rightsTitle: string;
    rightsBody: string;
    aepdBefore: string;
    aepdLinkText: string;
    aepdAfter: string;
  };
  analytics: {
    heading: string;
    intro: string;
    scriptNote: string;
    points: Array<{
      term: string;
      detail: string;
    }>;
    closing: string;
  };
  backToContact: string;
}

export const legalCopy: Record<Langs, LegalContent> = {
  es: {
    metaTitle: 'Aviso legal y política de privacidad | Jon Ramos',
    metaDescription:
      'Aviso legal (LSSI-CE), política de privacidad (RGPD) y uso de analítica sin cookies (Umami) en jonramos.dev.',
    breadcrumb: 'Aviso legal y privacidad',
    eyebrow: 'Información legal',
    title: 'Aviso legal y privacidad',
    intro:
      'Aquí encontrarás los datos identificativos exigidos por la LSSI-CE, cómo se tratan los datos personales enviados a través del formulario de contacto conforme al RGPD y qué métricas anónimas recoge este sitio.',
    updatedLabel: 'Última actualización',
    tocLabel: 'Secciones legales',
    toc: {
      legalNotice: 'Aviso legal (LSSI-CE)',
      privacy: 'Política de privacidad (RGPD)',
      analytics: 'Analítica y cookies',
    },
    legalNotice: {
      heading: '1. Aviso legal (LSSI-CE)',
      intro:
        'En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se ponen a disposición los siguientes datos identificativos del titular del sitio web:',
      fields: {
        ownerLabel: 'Titular',
        taxIdLabel: 'NIF / CIF',
        taxIdFallback:
          'Disponible previa solicitud por correo electrónico antes de contratar.',
        addressLabel: 'Domicilio',
        addressFallback:
          'Urnieta (20130), Gipuzkoa, España. Dirección postal completa disponible previa solicitud.',
        emailLabel: 'Correo electrónico',
        domainLabel: 'Sitio web',
        activityLabel: 'Actividad',
        activityValue:
          'Desarrollo de software y creación de páginas web profesionales.',
      },
      paragraphs: [
        'El acceso y la navegación por jonramos.dev atribuyen la condición de usuario e implican el uso diligente y lícito de sus contenidos. Los textos, el código fuente propio, el diseño y los elementos gráficos publicados pertenecen a su titular o se utilizan con la licencia correspondiente.',
        'Este sitio puede incluir enlaces a páginas externas (como GitHub, LinkedIn o publicaciones técnicas). El titular no asume responsabilidad por los contenidos ni por las políticas de privacidad de sitios de terceros.',
      ],
    },
    privacy: {
      heading: '2. Política de privacidad (RGPD)',
      intro:
        'De conformidad con el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD), a continuación se detalla el tratamiento de los datos personales recogidos mediante el formulario de contacto:',
      items: [
        {
          term: 'Responsable del tratamiento',
          detail:
            'Jon Ramos, con domicilio en Urnieta (20130), Gipuzkoa, España. Contacto: jonurnieta@gmail.com.',
        },
        {
          term: 'Datos tratados y finalidad',
          detail:
            'Se recogen únicamente tu nombre, dirección de correo electrónico, idioma preferido y el contenido del mensaje, con la exclusiva finalidad de atender tu consulta profesional o propuesta de proyecto y mantener la comunicación derivada.',
        },
        {
          term: 'Base jurídica (legitimación)',
          detail:
            'Tu consentimiento explícito (art. 6.1.a del RGPD), otorgado al marcar la casilla de aceptación antes de enviar el formulario. Puedes retirar tu consentimiento en cualquier momento escribiendo al correo de contacto.',
        },
        {
          term: 'Plazo de conservación',
          detail:
            'Los datos se conservarán únicamente durante el tiempo necesario para gestionar y responder tu consulta y, posteriormente, debidamente bloqueados durante los plazos legalmente exigibles para atender posibles responsabilidades.',
        },
        {
          term: 'Destinatarios y encargado del tratamiento',
          detail:
            'No se venden ni ceden datos a terceros con fines comerciales. Para entregar los mensajes del formulario por correo electrónico se utiliza Resend (Resend, Inc.) como encargado del tratamiento, sujeto a las garantías adecuadas para transferencias internacionales de datos (Cláusulas Contractuales Tipo de la UE).',
        },
      ],
      rightsTitle: 'Derechos de protección de datos',
      rightsBody:
        'Puedes ejercer en cualquier momento tus derechos de acceso, rectificación, supresión, limitación del tratamiento, oposición y portabilidad enviando un correo a jonurnieta@gmail.com con el asunto «Protección de datos».',
      aepdBefore:
        'Si consideras que el tratamiento de tus datos no se ajusta a la normativa vigente, tienes derecho a presentar una reclamación ante la ',
      aepdLinkText: 'Agencia Española de Protección de Datos (AEPD)',
      aepdAfter: '.',
    },
    analytics: {
      heading: '3. Analítica sin cookies (Umami)',
      intro:
        'Este sitio utiliza Umami, una herramienta de analítica web respetuosa con la privacidad, para conocer de forma agregada qué páginas se visitan y mejorar los contenidos.',
      scriptNote:
        'El script de medición se sirve desde este mismo dominio en la ruta /u/s.js y se carga únicamente tras la interacción del visitante o cuando la página queda inactiva.',
      points: [
        {
          term: 'Sin cookies de seguimiento',
          detail:
            'Umami no instala cookies en tu navegador, no almacena identificadores personales ni realiza seguimiento entre distintos sitios web.',
        },
        {
          term: 'Datos agregados y anónimos',
          detail:
            'Solo se registran métricas agregadas como la página visitada, el sitio de procedencia (referrer), el tipo de dispositivo o navegador y el país aproximado. No se almacena tu dirección IP completa ni perfiles individuales.',
        },
        {
          term: 'Preferencia técnica de tema',
          detail:
            'Cuando cambias entre modo claro y modo oscuro, el navegador guarda únicamente la preferencia «theme» en localStorage para recordar tu elección visual. No se utiliza con fines publicitarios ni de seguimiento.',
        },
      ],
      closing:
        'Dado que este sitio no emplea cookies de seguimiento ni publicitarias, no se muestra un banner invasivo de consentimiento de cookies.',
    },
    backToContact: 'Ir al formulario de contacto',
  },
  eu: {
    metaTitle: 'Lege oharra eta pribatutasun politika | Jon Ramos',
    metaDescription:
      'Lege oharra (LSSI-CE), pribatutasun politika (DBEO) eta cookierik gabeko analitikaren (Umami) azalpena jonramos.dev webgunean.',
    breadcrumb: 'Lege oharra eta pribatutasuna',
    eyebrow: 'Lege informazioa',
    title: 'Lege oharra eta pribatutasuna',
    intro:
      'Hemen aurkituko dituzu LSSI-CE legeak eskatzen dituen identifikazio-datuak, harremanetarako formularioaren bidez bidalitako datu pertsonalen tratamendua (DBEO/RGPD) eta webgune honek jasotzen dituen metrika anonimoen azalpena.',
    updatedLabel: 'Azken eguneratzea',
    tocLabel: 'Lege atalak',
    toc: {
      legalNotice: 'Lege oharra (LSSI-CE)',
      privacy: 'Pribatutasun politika (DBEO)',
      analytics: 'Analitika eta cookieak',
    },
    legalNotice: {
      heading: '1. Lege oharra (LSSI-CE)',
      intro:
        'Informazioaren Gizartearen eta Merkataritza Elektronikoaren Zerbitzuei buruzko uztailaren 11ko 34/2002 Legearen (LSSI-CE) 10. artikulua betez, webgune honen titularraren identifikazio-datuak ematen dira:',
      fields: {
        ownerLabel: 'Titularra',
        taxIdLabel: 'IFZ / NAN',
        taxIdFallback:
          'Eskuragarri posta elektroniko bidez eskatuta, kontratazioa egin aurretik.',
        addressLabel: 'Helbidea',
        addressFallback:
          'Urnieta (20130), Gipuzkoa, Espainia. Posta-helbide osoa eskuragarri eskatuz gero.',
        emailLabel: 'Posta elektronikoa',
        domainLabel: 'Webgunea',
        activityLabel: 'Jarduera',
        activityValue:
          'Software garapena eta webgune profesionalen diseinua eta garapena.',
      },
      paragraphs: [
        'jonramos.dev webgunera sartzeak eta bertan nabigatzeak erabiltzaile-izaera ematen du, eta edukiak modu arduratsuan eta legezkoan erabiltzea dakar. Testuak, iturburu-kode propioa, diseinua eta elementu grafikoak titularrarenak dira edo dagokion lizentziapean erabiltzen dira.',
        'Webgune honek kanpoko orrietarako estekak izan ditzake (hala nola GitHub, LinkedIn edo argitalpen teknikoak). Titularrak ez du bere gain hartzen hirugarrenen webguneetako edukien edo pribatutasun-politiken ardura.',
      ],
    },
    privacy: {
      heading: '2. Pribatutasun politika (DBEO / RGPD)',
      intro:
        '2016/679 (EB) Erregelamenduarekin (DBEO) eta 3/2018 Lege Organikoarekin (DBLO) bat etorriz, harremanetarako formularioaren bidez jasotako datu pertsonalen tratamendua azaltzen da jarraian:',
      items: [
        {
          term: 'Tratamenduaren arduraduna',
          detail:
            'Jon Ramos, Urnietan (20130), Gipuzkoan, Espainian kokatua. Harremana: jonurnieta@gmail.com.',
        },
        {
          term: 'Tratatutako datuak eta helburua',
          detail:
            'Zure izena, posta elektronikoa, hizkuntza eta mezuaren edukia baino ez dira jasotzen, zure kontsulta profesionalari edo proiektu-proposamenari erantzuteko eta horretatik eratorritako komunikazioa kudeatzeko helburu bakarrarekin.',
        },
        {
          term: 'Oinarri juridikoa (legitimazioa)',
          detail:
            'Zure berariazko baimena (DBEOren 6.1.a artikulua), formularioa bidali aurretik onarpen-laukia markatzean emana. Edozein unetan ken dezakezu baimena harremanetarako helbidera idatziz.',
        },
        {
          term: 'Kontserbazio-epea',
          detail:
            'Datuak zure kontsulta kudeatzeko eta erantzuteko behar den denboran bakarrik gordeko dira, eta ondoren behar bezala blokeatuta legeak ezartzen dituen epeetan, balizko erantzukizunei aurre egiteko.',
        },
        {
          term: 'Hartzaileak eta tratamendu-eragilea',
          detail:
            'Datuak ez zaizkie hirugarrenei saltzen edo lagatzen helburu komertzialekin. Formularioko mezuak posta elektronikoz helarazteko Resend (Resend, Inc.) erabiltzen da tratamendu-eragile gisa, nazioarteko datu-transferentzietarako berme egokiekin (EBko Kontratu Klausula Tipoak).',
        },
      ],
      rightsTitle: 'Datuak babesteko eskubideak',
      rightsBody:
        'Edozein unetan balia ditzakezu sarbide-, zuzenketa-, ezabatze-, tratamendua mugatze-, aurka egite- eta eramangarritasun-eskubideak, jonurnieta@gmail.com helbidera idatziz («Datuen babesa» gaiarekin).',
      aepdBefore:
        'Zure datuen tratamendua indarreko araudiarekin bat ez datorrela uste baduzu, erreklamazioa aurkez dezakezu ',
      aepdLinkText: 'Datuak Babesteko Espainiako Agentzian (AEPD)',
      aepdAfter: '.',
    },
    analytics: {
      heading: '3. Cookierik gabeko analitika (Umami)',
      intro:
        'Webgune honek Umami erabiltzen du, pribatutasuna errespetatzen duen web-analitika tresna bat, bisitatzen diren orriak modu agregatuan ezagutzeko eta edukiak hobetzeko.',
      scriptNote:
        'Neurketarako scripta domeinu honetatik bertatik zerbitzatzen da /u/s.js bidean, eta bisitariak elkarrekintza duenean edo orria egonkortutakoan soilik kargatzen da.',
      points: [
        {
          term: 'Jarraipen-cookierik gabe',
          detail:
            'Umamik ez du cookierik instalatzen zure nabigatzailean, ez du identifikatzaile pertsonalik gordetzen eta ez du webguneen arteko jarraipenik egiten.',
        },
        {
          term: 'Datu agregatuak eta anonimoak',
          detail:
            'Metrika agregatuak baino ez dira erregistratzen: bisitatutako orria, jatorrizko webgunea (referrer), gailu edo nabigatzaile mota eta gutxi gorabeherako herrialdea. Ez da IP helbide osoa edo profil indibidualik gordetzen.',
        },
        {
          term: 'Gai bisualaren hobespen teknikoa',
          detail:
            'Modu argia eta iluna aldatzean, nabigatzaileak «theme» hobespena soilik gordetzen du localStorage-n zure aukera bisuala gogoratzeko. Ez da publizitaterako edo jarraipenerako erabiltzen.',
        },
      ],
      closing:
        'Webgune honek jarraipen- edo publizitate-cookierik erabiltzen ez duenez, ez da cookie-baimenaren banner inbasiborik erakusten.',
    },
    backToContact: 'Joan harremanetarako formulariora',
  },
  en: {
    metaTitle: 'Legal Notice & Privacy Policy | Jon Ramos',
    metaDescription:
      'LSSI-CE legal notice, GDPR privacy policy, and cookieless Umami analytics disclosure for jonramos.dev.',
    breadcrumb: 'Legal notice & privacy',
    eyebrow: 'Legal information',
    title: 'Legal Notice & Privacy Policy',
    intro:
      'This page sets out the owner identification required under Spanish law (LSSI-CE), how personal data submitted through the contact form is processed under the EU GDPR, and what anonymous metrics this website collects.',
    updatedLabel: 'Last updated',
    tocLabel: 'Legal sections',
    toc: {
      legalNotice: 'Legal notice (LSSI-CE)',
      privacy: 'Privacy policy (GDPR)',
      analytics: 'Analytics & cookies',
    },
    legalNotice: {
      heading: '1. Legal Notice (LSSI-CE)',
      intro:
        'In accordance with Article 10 of Spanish Law 34/2002 of 11 July on Information Society Services and Electronic Commerce (LSSI-CE), the identifying details of the website owner are provided below:',
      fields: {
        ownerLabel: 'Owner',
        taxIdLabel: 'Tax ID (NIF / CIF)',
        taxIdFallback:
          'Available upon request by email prior to entering into any agreement.',
        addressLabel: 'Location & address',
        addressFallback:
          'Urnieta (20130), Gipuzkoa, Spain. Full postal address available upon request.',
        emailLabel: 'Contact email',
        domainLabel: 'Website',
        activityLabel: 'Activity',
        activityValue:
          'Software engineering and professional website design and development.',
      },
      paragraphs: [
        'Accessing and browsing jonramos.dev confers user status and implies lawful, diligent use of its contents. Texts, original source code, design, and visual assets belong to the owner or are used under their respective licenses.',
        'This website may contain links to external sites (such as GitHub, LinkedIn, or research publications). The owner is not responsible for the content or privacy practices of third-party websites.',
      ],
    },
    privacy: {
      heading: '2. Privacy Policy (GDPR)',
      intro:
        'In accordance with Regulation (EU) 2016/679 (GDPR) and Spanish Organic Law 3/2018 (LOPDGDD), personal data submitted through the contact form is handled as follows:',
      items: [
        {
          term: 'Data controller',
          detail:
            'Jon Ramos, based in Urnieta (20130), Gipuzkoa, Spain. Contact: jonurnieta@gmail.com.',
        },
        {
          term: 'Data collected & purpose',
          detail:
            'Only your name, email address, language preference, and message content are collected, solely to respond to your inquiry or project proposal and follow up on our conversation.',
        },
        {
          term: 'Legal basis',
          detail:
            'Your explicit consent (Art. 6(1)(a) GDPR), provided by ticking the consent checkbox before submitting the form. You may withdraw your consent at any time by emailing the address above.',
        },
        {
          term: 'Retention period',
          detail:
            'Data is kept only for as long as needed to handle and reply to your inquiry, and thereafter blocked for any statutory limitation periods required to address potential legal obligations.',
        },
        {
          term: 'Recipients & email processor',
          detail:
            'Personal data is never sold or shared with third parties for marketing. Contact form messages are delivered via Resend (Resend, Inc.) acting as a data processor under appropriate international transfer safeguards (EU Standard Contractual Clauses).',
        },
      ],
      rightsTitle: 'Your data protection rights',
      rightsBody:
        'You may exercise your rights of access, rectification, erasure, restriction of processing, objection, and data portability at any time by emailing jonurnieta@gmail.com with the subject "Data protection".',
      aepdBefore:
        'If you believe your personal data has not been processed in compliance with applicable law, you have the right to lodge a complaint with the ',
      aepdLinkText: 'Spanish Data Protection Agency (AEPD)',
      aepdAfter: ' or your local EU supervisory authority.',
    },
    analytics: {
      heading: '3. Cookieless Analytics (Umami)',
      intro:
        'This website uses Umami, a privacy-focused web analytics tool, to understand overall page traffic in aggregate and improve the site.',
      scriptNote:
        'The analytics script is proxied from this domain at /u/s.js and is loaded lazily after user interaction or once the page is idle.',
      points: [
        {
          term: 'No tracking cookies',
          detail:
            'Umami does not set cookies on your device, does not store personal identifiers, and does not track visitors across websites.',
        },
        {
          term: 'Aggregated, anonymous metrics',
          detail:
            'Only aggregated data such as visited URLs, referrer, browser/device type, and approximate country is collected. Full IP addresses and individual visitor profiles are not stored.',
        },
        {
          term: 'Functional theme preference',
          detail:
            'When you switch between light and dark mode, the browser stores only the "theme" preference in localStorage to remember your display choice. It is not used for analytics or advertising.',
        },
      ],
      closing:
        'Because this website does not use tracking or advertising cookies, no intrusive cookie consent banner is shown.',
    },
    backToContact: 'Go to contact form',
  },
};
