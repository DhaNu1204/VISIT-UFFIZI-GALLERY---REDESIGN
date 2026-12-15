type TermsContent = {
  meta: {
    title: string;
    description: string;
  };
  breadcrumb: string;
  h1: string;
  lastUpdated: string;
  disclaimer: {
    title: string;
    text: string;
  };
  sections: {
    title: string;
    paragraphs: string[];
    list?: string[];
  }[];
  contact: {
    title: string;
    text: string;
  };
};

const en: TermsContent = {
  meta: {
    title: "Terms of Service | Visit Uffizi",
    description:
      "Terms of service for VisitUffizi.com - the independent Uffizi information website run by Dhanushka Gunawardana, with Uffizi ticket products sold by Florence With Locals S.r.l. and tour bookings via partners.",
  },
  breadcrumb: "Terms of Service",
  h1: "Terms of Service",
  lastUpdated: "Last updated: 15 December 2026",
  disclaimer: {
    title: "Important Notice",
    text: "This website is run by Dhanushka Gunawardana, Florence, Italy (contact: contact@florencewithlocals.com). VisitUffizi.com is an independent information website and NOT the official website of the Uffizi Galleries. Uffizi ticket products shown on this site are sold by the independent travel agency Florence With Locals S.r.l. (Via Taddea 35/R, 50123 Florence (FI), Italy · VAT IT07564730484 · REA FI-712305); some tours are booked through partners who pay a commission.",
  },
  sections: [
    {
      title: "1. Acceptance of Terms",
      paragraphs: [
        "By accessing and using VisitUffizi.com, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website.",
        "We reserve the right to modify these terms at any time. Your continued use of the website after changes constitutes acceptance of the updated terms.",
      ],
    },
    {
      title: "2. Website Purpose and Nature",
      paragraphs: [
        "VisitUffizi.com is an independent travel information website run by Dhanushka Gunawardana that provides:",
      ],
      list: [
        "Information about the Uffizi Gallery in Florence, Italy",
        "Travel tips, visitor guides, and artwork information",
        "Uffizi ticket products and a small-group guided tour sold directly by Florence With Locals S.r.l., and links to third-party partners for other tours",
        "Advertising through Google AdSense",
        "",
        "We are NOT affiliated with, endorsed by, or officially connected to the Gallerie degli Uffizi, the Italian Ministry of Culture, or the city of Florence.",
      ],
    },
    {
      title: "3. Ticket and Guided Tour Sales by Florence With Locals S.r.l.",
      paragraphs: [
        "Uffizi Gallery ticket products offered on this website (for example the reserved timed-entry ticket with digital guide-book app, or with audio guide) and the small-group Uffizi guided tour are sold by Florence With Locals S.r.l., an independent travel agency in Florence, through its own online checkout (powered by Bokun). When you purchase one of these products, your contract is with Florence With Locals S.r.l., which is responsible for booking confirmation, fulfilment, customer service, cancellations and refunds in accordance with the booking conditions shown at checkout and applicable Italian consumer law (Codice del Consumo, Legislative Decree 206/2005).",
        "Right of withdrawal: our ticket products and guided tour are leisure services for a specific date and time slot. Under art. 59(1)(n) of the Italian Consumer Code (Legislative Decree 206/2005), the 14-day right of withdrawal for distance contracts does not apply to them. Cancellation and refund conditions are those shown at checkout before you pay.",
        "Florence With Locals S.r.l. is an independent travel agency and is NOT the Uffizi Galleries' official ticket office. Museum tickets at the base price are available from the museum's own service (b-ticket.com/uffizi). Our ticket products include additional services (reservation handling, digital guide content and customer support) and are priced accordingly; the price shown is the total price including these services.",
      ],
    },
    {
      title: "4. Tour Bookings via Partners and Affiliate Commissions",
      paragraphs: [
        "Other guided tours and certain other experiences on this website may be booked through third-party partners such as GetYourGuide and its tour operators. When you click such a link you are redirected to the partner's website; your contract is with that partner (or the tour operator it represents) and the partner's terms and conditions apply. We are not responsible for fulfilment, refunds, cancellations or customer service for bookings made with partners.",
        "VisitUffizi.com participates in these partners' affiliate programmes and may earn a commission on bookings made through such links, at no additional cost to you. Prices on partner sites may differ from the museum's official prices.",
      ],
    },
    {
      title: "5. Content Accuracy",
      paragraphs: [
        "We strive to provide accurate and up-to-date information about the Uffizi Gallery, including:",
      ],
      list: [
        "Opening hours and ticket prices",
        "Exhibition and artwork information",
        "Visitor guidelines and museum policies",
        "Directions and accessibility information",
        "",
        "However, information may change without notice. We recommend verifying critical information (opening hours, ticket availability, COVID-19 policies) directly with the official Uffizi Gallery website before your visit.",
        "We are not responsible for inaccuracies, outdated information, or changes made by the Uffizi Gallery after publication.",
      ],
    },
    {
      title: "6. Intellectual Property",
      paragraphs: [
        "The content on VisitUffizi.com, including text, images, graphics, logos, and design, is protected by copyright and other intellectual property laws.",
        "Artwork images displayed on our website are in the public domain or used under fair use provisions for educational and informational purposes. We do not claim ownership of artwork images.",
        "You may not reproduce, distribute, modify, or republish content from this website without prior written permission, except for personal, non-commercial use.",
      ],
    },
    {
      title: "7. User Conduct",
      paragraphs: ["You agree NOT to:"],
      list: [
        "Use the website for any illegal or unauthorized purpose",
        "Attempt to gain unauthorized access to our systems",
        "Transmit viruses, malware, or harmful code",
        "Scrape or harvest content using automated tools",
        "Impersonate another person or entity",
        "Interfere with website functionality or other users' access",
      ],
    },
    {
      title: "8. Third-Party Links",
      paragraphs: [
        "Our website contains links to third-party websites (ticket vendors, tour operators, official Uffizi website). These links are provided for convenience.",
        "We are not responsible for the content, privacy practices, or terms of service of third-party websites. Your interactions with these sites are at your own risk.",
      ],
    },
    {
      title: "9. Disclaimer of Warranties",
      paragraphs: [
        "VisitUffizi.com is provided \"as is\" and \"as available\" without warranties of any kind, either express or implied.",
        "We do not guarantee that the website will be error-free, uninterrupted, secure, or free from viruses. We make no warranties regarding the accuracy, reliability, or completeness of content.",
      ],
    },
    {
      title: "10. Limitation of Liability",
      paragraphs: [
        "To the fullest extent permitted by law, VisitUffizi.com and its operators shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising from:",
      ],
      list: [
        "Use or inability to use the website",
        "Reliance on information provided on the website",
        "Bookings made through affiliate partners",
        "Unauthorized access to your data",
        "Errors, omissions, or inaccuracies in content",
      ],
    },
    {
      title: "11. Indemnification",
      paragraphs: [
        "You agree to indemnify and hold harmless VisitUffizi.com and its operators from any claims, damages, losses, or expenses (including legal fees) arising from your use of the website or violation of these terms.",
      ],
    },
    {
      title: "12. Advertising",
      paragraphs: [
        "Our website displays advertisements through Google AdSense. We do not control ad content and are not responsible for advertiser claims or products.",
        "Ad blockers may affect website functionality. We rely on advertising revenue to maintain this free resource.",
      ],
    },
    {
      title: "13. Governing Law",
      paragraphs: [
        "These Terms are governed by Italian law. If you are a consumer, this choice of law does not deprive you of the protection of the mandatory consumer law of the country where you live.",
        "If you are a consumer resident in Italy, the competent court is that of your place of residence or domicile (art. 66-bis of the Italian Consumer Code). In all other cases the courts of Florence have jurisdiction, without prejudice to the mandatory rights of consumers resident in other EU countries.",
      ],
    },
    {
      title: "14. Severability",
      paragraphs: [
        "If any provision of these terms is found to be invalid or unenforceable, the remaining provisions shall remain in full force and effect.",
      ],
    },
  ],
  contact: {
    title: "Contact Us",
    text: "If you have questions about these Terms of Service or a ticket booking, write to contact@florencewithlocals.com.",
  },
};

const it: TermsContent = {
  meta: {
    title: "Termini di Servizio | Visit Uffizi",
    description:
      "Termini di servizio per VisitUffizi.com - il sito indipendente di informazioni sugli Uffizi gestito da Dhanushka Gunawardana, con prodotti biglietto venduti da Florence With Locals S.r.l. e tour prenotabili tramite partner.",
  },
  breadcrumb: "Termini di Servizio",
  h1: "Termini di Servizio",
  lastUpdated: "Ultimo aggiornamento: 15 dicembre 2026",
  disclaimer: {
    title: "Avviso Importante",
    text: "Questo sito è gestito da Dhanushka Gunawardana, Firenze (contatto: contact@florencewithlocals.com). VisitUffizi.com è un sito indipendente di informazione e NON è il sito ufficiale delle Gallerie degli Uffizi. I prodotti biglietto per gli Uffizi presenti sul sito sono venduti dall'agenzia di viaggi indipendente Florence With Locals S.r.l. (Via Taddea 35/R, 50123 Firenze (FI) · P.IVA IT07564730484 · REA FI-712305); alcuni tour si prenotano tramite partner che ci riconoscono una commissione.",
  },
  sections: [
    {
      title: "1. Accettazione dei Termini",
      paragraphs: [
        "Accedendo e utilizzando VisitUffizi.com, accetti e acconsenti a essere vincolato da questi Termini di Servizio. Se non sei d'accordo con questi termini, ti preghiamo di non utilizzare il nostro sito web.",
        "Ci riserviamo il diritto di modificare questi termini in qualsiasi momento. Il tuo uso continuato del sito web dopo le modifiche costituisce l'accettazione dei termini aggiornati.",
      ],
    },
    {
      title: "2. Scopo e Natura del Sito Web",
      paragraphs: [
        "VisitUffizi.com è un sito indipendente di informazione turistica gestito da Dhanushka Gunawardana che fornisce:",
      ],
      list: [
        "Informazioni sulla Galleria degli Uffizi a Firenze, Italia",
        "Consigli di viaggio, guide per visitatori e informazioni sulle opere d'arte",
        "Prodotti biglietto per gli Uffizi e una visita guidata in piccolo gruppo venduti direttamente da Florence With Locals S.r.l., e link a partner terzi per altri tour",
        "Pubblicità tramite Google AdSense",
        "",
        "NON siamo affiliati, approvati o ufficialmente collegati alle Gallerie degli Uffizi, al Ministero della Cultura italiano o alla città di Firenze.",
      ],
    },
    {
      title: "3. Vendita di Biglietti e Visite Guidate da parte di Florence With Locals S.r.l.",
      paragraphs: [
        "I prodotti biglietto per la Galleria degli Uffizi offerti su questo sito (ad esempio il biglietto a orario riservato con app guida digitale o con audioguida) e la visita guidata agli Uffizi in piccolo gruppo sono venduti da Florence With Locals S.r.l., agenzia di viaggi indipendente di Firenze, tramite il proprio sistema di acquisto online (basato su Bokun). Acquistando uno di questi prodotti, il tuo contratto è con Florence With Locals S.r.l., responsabile della conferma della prenotazione, dell'erogazione del servizio, dell'assistenza clienti, delle cancellazioni e dei rimborsi secondo le condizioni di prenotazione mostrate al momento dell'acquisto e la normativa italiana applicabile (Codice del Consumo, D.lgs. 206/2005).",
        "Diritto di recesso: i nostri prodotti biglietto e la visita guidata sono servizi relativi al tempo libero con data e fascia oraria specifiche. Ai sensi dell'art. 59, comma 1, lett. n) del Codice del Consumo (D.Lgs. 206/2005), il diritto di recesso di 14 giorni previsto per i contratti a distanza non si applica. Le condizioni di cancellazione e rimborso sono quelle indicate al checkout prima del pagamento.",
        "Florence With Locals S.r.l. è un'agenzia di viaggi indipendente e NON è la biglietteria ufficiale delle Gallerie degli Uffizi. I biglietti del museo al prezzo base sono disponibili tramite il servizio ufficiale del museo (b-ticket.com/uffizi). I nostri prodotti biglietto includono servizi aggiuntivi (gestione della prenotazione, contenuti guida digitali e assistenza clienti) e hanno un prezzo corrispondente; il prezzo indicato è il prezzo totale comprensivo di tali servizi.",
      ],
    },
    {
      title: "4. Prenotazione di Tour tramite Partner e Commissioni di Affiliazione",
      paragraphs: [
        "Altre visite guidate e alcune altre esperienze presenti su questo sito possono essere prenotate tramite partner terzi come GetYourGuide e i relativi operatori. Cliccando su tali link verrai reindirizzato al sito del partner; il tuo contratto è con quel partner (o con l'operatore turistico che rappresenta) e si applicano i termini e le condizioni del partner. Non siamo responsabili dell'erogazione, dei rimborsi, delle cancellazioni o dell'assistenza clienti per le prenotazioni effettuate con i partner.",
        "VisitUffizi.com partecipa ai programmi di affiliazione di questi partner e può ricevere una commissione sulle prenotazioni effettuate tramite tali link, senza costi aggiuntivi per te. I prezzi sui siti dei partner possono differire dai prezzi ufficiali del museo.",
      ],
    },
    {
      title: "5. Precisione dei Contenuti",
      paragraphs: [
        "Ci sforziamo di fornire informazioni accurate e aggiornate sulla Galleria degli Uffizi, tra cui:",
      ],
      list: [
        "Orari di apertura e prezzi dei biglietti",
        "Informazioni su mostre e opere d'arte",
        "Linee guida per i visitatori e politiche del museo",
        "Indicazioni e informazioni sull'accessibilità",
        "",
        "Tuttavia, le informazioni potrebbero cambiare senza preavviso. Ti consigliamo di verificare le informazioni critiche (orari di apertura, disponibilità dei biglietti, politiche COVID-19) direttamente con il sito ufficiale della Galleria degli Uffizi prima della tua visita.",
        "Non siamo responsabili per inesattezze, informazioni obsolete o modifiche apportate dalla Galleria degli Uffizi dopo la pubblicazione.",
      ],
    },
    {
      title: "6. Proprietà Intellettuale",
      paragraphs: [
        "I contenuti su VisitUffizi.com, inclusi testo, immagini, grafici, loghi e design, sono protetti da copyright e altre leggi sulla proprietà intellettuale.",
        "Le immagini delle opere d'arte visualizzate sul nostro sito web sono di pubblico dominio o utilizzate secondo le disposizioni del fair use per scopi educativi e informativi. Non rivendichiamo la proprietà delle immagini delle opere d'arte.",
        "Non puoi riprodurre, distribuire, modificare o ripubblicare contenuti da questo sito web senza previa autorizzazione scritta, ad eccezione dell'uso personale e non commerciale.",
      ],
    },
    {
      title: "7. Condotta dell'Utente",
      paragraphs: ["Accetti di NON:"],
      list: [
        "Utilizzare il sito web per scopi illegali o non autorizzati",
        "Tentare di ottenere accesso non autorizzato ai nostri sistemi",
        "Trasmettere virus, malware o codice dannoso",
        "Raschiare o raccogliere contenuti utilizzando strumenti automatizzati",
        "Impersonare un'altra persona o entità",
        "Interferire con la funzionalità del sito web o l'accesso di altri utenti",
      ],
    },
    {
      title: "8. Link di Terze Parti",
      paragraphs: [
        "Il nostro sito web contiene link a siti web di terze parti (venditori di biglietti, operatori turistici, sito ufficiale degli Uffizi). Questi link sono forniti per comodità.",
        "Non siamo responsabili per i contenuti, le pratiche sulla privacy o i termini di servizio dei siti web di terze parti. Le tue interazioni con questi siti sono a tuo rischio.",
      ],
    },
    {
      title: "9. Esclusione di Garanzie",
      paragraphs: [
        "VisitUffizi.com è fornito \"così com'è\" e \"come disponibile\" senza garanzie di alcun tipo, espresse o implicite.",
        "Non garantiamo che il sito web sarà privo di errori, ininterrotto, sicuro o privo di virus. Non facciamo garanzie riguardo all'accuratezza, affidabilità o completezza dei contenuti.",
      ],
    },
    {
      title: "10. Limitazione di Responsabilità",
      paragraphs: [
        "Nella misura massima consentita dalla legge, VisitUffizi.com e i suoi operatori non saranno responsabili per danni diretti, indiretti, incidentali, consequenziali o punitivi derivanti da:",
      ],
      list: [
        "Uso o impossibilità di utilizzare il sito web",
        "Affidamento su informazioni fornite sul sito web",
        "Prenotazioni effettuate tramite partner affiliati",
        "Accesso non autorizzato ai tuoi dati",
        "Errori, omissioni o inesattezze nei contenuti",
      ],
    },
    {
      title: "11. Indennizzo",
      paragraphs: [
        "Accetti di indennizzare e manlevare VisitUffizi.com e i suoi operatori da qualsiasi reclamo, danno, perdita o spesa (incluse le spese legali) derivanti dal tuo uso del sito web o dalla violazione di questi termini.",
      ],
    },
    {
      title: "12. Pubblicità",
      paragraphs: [
        "Il nostro sito web visualizza annunci pubblicitari tramite Google AdSense. Non controlliamo i contenuti degli annunci e non siamo responsabili per le affermazioni o i prodotti degli inserzionisti.",
        "I blocchi degli annunci potrebbero influire sulla funzionalità del sito web. Ci affidiamo alle entrate pubblicitarie per mantenere questa risorsa gratuita.",
      ],
    },
    {
      title: "13. Legge Applicabile",
      paragraphs: [
        "I presenti Termini sono regolati dalla legge italiana. Se sei un consumatore, questa scelta non ti priva della tutela delle norme imperative a protezione dei consumatori del Paese in cui risiedi.",
        "Se sei un consumatore residente in Italia, è competente il giudice del luogo di tua residenza o domicilio (art. 66-bis del Codice del Consumo). In tutti gli altri casi è competente il Foro di Firenze, fatti salvi i diritti inderogabili dei consumatori residenti in altri Paesi UE.",
      ],
    },
    {
      title: "14. Divisibilità",
      paragraphs: [
        "Se una qualsiasi disposizione di questi termini viene ritenuta non valida o inapplicabile, le disposizioni rimanenti rimarranno pienamente in vigore ed effetto.",
      ],
    },
  ],
  contact: {
    title: "Contattaci",
    text: "Per domande su questi Termini di Servizio o su una prenotazione di biglietti, scrivi a contact@florencewithlocals.com.",
  },
};

const de: TermsContent = {
  meta: {
    title: "Nutzungsbedingungen | Visit Uffizi",
    description:
      "Nutzungsbedingungen für VisitUffizi.com - die unabhängige, von Dhanushka Gunawardana betriebene Informationswebsite über die Uffizien; Ticketprodukte werden von Florence With Locals S.r.l. verkauft, Touren über Partner gebucht.",
  },
  breadcrumb: "Nutzungsbedingungen",
  h1: "Nutzungsbedingungen",
  lastUpdated: "Zuletzt aktualisiert: 15. Dezember 2026",
  disclaimer: {
    title: "Wichtiger Hinweis",
    text: "Diese Website wird von Dhanushka Gunawardana, Florenz, Italien, betrieben (Kontakt: contact@florencewithlocals.com). VisitUffizi.com ist eine unabhängige Informationswebsite und NICHT die offizielle Website der Uffizien. Die hier angezeigten Uffizien-Ticketprodukte verkauft das unabhängige Reisebüro Florence With Locals S.r.l. (Via Taddea 35/R, 50123 Florenz (FI), Italien · USt-IdNr. IT07564730484 · REA FI-712305); einige Touren werden über Partner gebucht, die uns eine Provision zahlen.",
  },
  sections: [
    {
      title: "1. Annahme der Bedingungen",
      paragraphs: [
        "Durch den Zugriff auf und die Nutzung von VisitUffizi.com akzeptieren Sie diese Nutzungsbedingungen und erklären sich damit einverstanden, an sie gebunden zu sein. Wenn Sie mit diesen Bedingungen nicht einverstanden sind, nutzen Sie bitte unsere Website nicht.",
        "Wir behalten uns das Recht vor, diese Bedingungen jederzeit zu ändern. Ihre fortgesetzte Nutzung der Website nach Änderungen stellt die Annahme der aktualisierten Bedingungen dar.",
      ],
    },
    {
      title: "2. Zweck und Art der Website",
      paragraphs: [
        "VisitUffizi.com ist eine unabhängige, von Dhanushka Gunawardana betriebene Reiseinformationswebsite, die Folgendes bietet:",
      ],
      list: [
        "Informationen über die Uffizien in Florenz, Italien",
        "Reisetipps, Besucherführer und Kunstwerkinformationen",
        "Direkt von Florence With Locals S.r.l. verkaufte Uffizien-Ticketprodukte sowie Links zu Drittpartnern für Führungen",
        "Werbung über Google AdSense",
        "",
        "Wir sind NICHT verbunden mit, unterstützt von oder offiziell verbunden mit den Gallerie degli Uffizi, dem italienischen Kulturministerium oder der Stadt Florenz.",
      ],
    },
    {
      title: "3. Verkauf von Tickets und Führungen durch Florence With Locals S.r.l.",
      paragraphs: [
        "Die auf dieser Website angebotenen Ticketprodukte für die Uffizien (z. B. das Ticket mit reserviertem Zeitfenster und digitaler Guide-App oder mit Audioguide) und die Kleingruppen-Führung durch die Uffizien werden von Florence With Locals S.r.l., einem unabhängigen Reisebüro in Florenz, über dessen eigenen Online-Checkout (auf Basis von Bokun) verkauft. Beim Kauf eines dieser Produkte kommt Ihr Vertrag mit Florence With Locals S.r.l. zustande, die für Buchungsbestätigung, Leistungserbringung, Kundenservice, Stornierungen und Rückerstattungen gemäß den beim Checkout angezeigten Buchungsbedingungen und dem anwendbaren italienischen Verbraucherrecht (Codice del Consumo, Gesetzesdekret 206/2005) verantwortlich ist.",
        "Widerrufsrecht: Unsere Ticketprodukte und die Führung sind Freizeitdienstleistungen für einen bestimmten Termin und ein bestimmtes Zeitfenster. Nach Art. 59 Abs. 1 Buchst. n des italienischen Verbrauchergesetzbuchs (Codice del Consumo, Gesetzesdekret 206/2005) besteht für sie kein 14-tägiges Widerrufsrecht für Fernabsatzverträge. Es gelten die vor der Zahlung im Checkout angezeigten Stornierungs- und Erstattungsbedingungen.",
        "Florence With Locals S.r.l. ist ein unabhängiges Reisebüro und NICHT die offizielle Ticketstelle der Uffizien. Museumstickets zum Grundpreis sind über den eigenen Dienst des Museums (b-ticket.com/uffizi) erhältlich. Unsere Ticketprodukte enthalten zusätzliche Leistungen (Reservierungsabwicklung, digitale Guide-Inhalte und Kundensupport) und sind entsprechend bepreist; der angezeigte Preis ist der Gesamtpreis einschließlich dieser Leistungen.",
      ],
    },
    {
      title: "4. Tourbuchungen über Partner und Affiliate-Provisionen",
      paragraphs: [
        "Andere Führungen und bestimmte weitere Erlebnisse auf dieser Website können über Drittpartner wie GetYourGuide und deren Tourveranstalter gebucht werden. Wenn Sie auf einen solchen Link klicken, werden Sie auf die Website des Partners weitergeleitet; Ihr Vertrag kommt mit diesem Partner (bzw. dem von ihm vertretenen Tourveranstalter) zustande, und es gelten dessen Geschäftsbedingungen. Für Leistungserbringung, Rückerstattungen, Stornierungen oder Kundenservice bei Buchungen über Partner sind wir nicht verantwortlich.",
        "VisitUffizi.com nimmt an den Affiliate-Programmen dieser Partner teil und kann für über solche Links getätigte Buchungen eine Provision erhalten, ohne zusätzliche Kosten für Sie. Die Preise auf Partnerseiten können von den offiziellen Museumspreisen abweichen.",
      ],
    },
    {
      title: "5. Inhaltsgenauigkeit",
      paragraphs: [
        "Wir bemühen uns, genaue und aktuelle Informationen über die Uffizien bereitzustellen, einschließlich:",
      ],
      list: [
        "Öffnungszeiten und Ticketpreise",
        "Ausstellungs- und Kunstwerkinformationen",
        "Besucherrichtlinien und Museumsrichtlinien",
        "Wegbeschreibungen und Informationen zur Barrierefreiheit",
        "",
        "Informationen können sich jedoch ohne Vorankündigung ändern. Wir empfehlen, kritische Informationen (Öffnungszeiten, Ticketverfügbarkeit, COVID-19-Richtlinien) direkt auf der offiziellen Website der Uffizien zu überprüfen, bevor Sie Ihren Besuch planen.",
        "Wir sind nicht verantwortlich für Ungenauigkeiten, veraltete Informationen oder Änderungen, die nach der Veröffentlichung von den Uffizien vorgenommen werden.",
      ],
    },
    {
      title: "6. Geistiges Eigentum",
      paragraphs: [
        "Die Inhalte auf VisitUffizi.com, einschließlich Text, Bilder, Grafiken, Logos und Design, sind durch Urheberrecht und andere Gesetze zum Schutz geistigen Eigentums geschützt.",
        "Auf unserer Website angezeigte Kunstwerkbilder sind gemeinfrei oder werden unter Fair-Use-Bestimmungen für Bildungs- und Informationszwecke verwendet. Wir beanspruchen kein Eigentum an Kunstwerkbildern.",
        "Sie dürfen Inhalte dieser Website ohne vorherige schriftliche Genehmigung nicht reproduzieren, verteilen, modifizieren oder erneut veröffentlichen, außer für den persönlichen, nicht-kommerziellen Gebrauch.",
      ],
    },
    {
      title: "7. Benutzerverhalten",
      paragraphs: ["Sie erklären sich einverstanden, NICHT:"],
      list: [
        "Die Website für illegale oder unbefugte Zwecke zu nutzen",
        "Zu versuchen, unbefugten Zugang zu unseren Systemen zu erhalten",
        "Viren, Malware oder schädlichen Code zu übertragen",
        "Inhalte mit automatisierten Tools zu scrapen oder zu sammeln",
        "Sich als eine andere Person oder Entität auszugeben",
        "Die Website-Funktionalität oder den Zugang anderer Benutzer zu beeinträchtigen",
      ],
    },
    {
      title: "8. Links zu Drittanbietern",
      paragraphs: [
        "Unsere Website enthält Links zu Websites Dritter (Ticketanbieter, Tourveranstalter, offizielle Uffizien-Website). Diese Links werden zur Bequemlichkeit bereitgestellt.",
        "Wir sind nicht verantwortlich für den Inhalt, die Datenschutzpraktiken oder die Nutzungsbedingungen von Websites Dritter. Ihre Interaktionen mit diesen Websites erfolgen auf eigenes Risiko.",
      ],
    },
    {
      title: "9. Haftungsausschluss für Garantien",
      paragraphs: [
        "VisitUffizi.com wird \"wie besehen\" und \"wie verfügbar\" ohne Garantien jeglicher Art, weder ausdrücklich noch stillschweigend, bereitgestellt.",
        "Wir garantieren nicht, dass die Website fehlerfrei, ununterbrochen, sicher oder frei von Viren sein wird. Wir geben keine Garantien hinsichtlich der Genauigkeit, Zuverlässigkeit oder Vollständigkeit der Inhalte.",
      ],
    },
    {
      title: "10. Haftungsbeschränkung",
      paragraphs: [
        "Im größtmöglichen gesetzlich zulässigen Umfang haften VisitUffizi.com und seine Betreiber nicht für direkte, indirekte, zufällige, Folge- oder Strafschäden, die sich ergeben aus:",
      ],
      list: [
        "Nutzung oder Unfähigkeit zur Nutzung der Website",
        "Vertrauen auf auf der Website bereitgestellte Informationen",
        "Über Affiliate-Partner getätigte Buchungen",
        "Unbefugter Zugriff auf Ihre Daten",
        "Fehler, Auslassungen oder Ungenauigkeiten in Inhalten",
      ],
    },
    {
      title: "11. Schadloshaltung",
      paragraphs: [
        "Sie erklären sich damit einverstanden, VisitUffizi.com und seine Betreiber von allen Ansprüchen, Schäden, Verlusten oder Ausgaben (einschließlich Anwaltskosten) freizustellen, die sich aus Ihrer Nutzung der Website oder Verletzung dieser Bedingungen ergeben.",
      ],
    },
    {
      title: "12. Werbung",
      paragraphs: [
        "Unsere Website zeigt Werbung über Google AdSense an. Wir kontrollieren keine Werbeinhalte und sind nicht verantwortlich für Werbeansprüche oder Produkte.",
        "Werbeblocker können die Website-Funktionalität beeinträchtigen. Wir sind auf Werbeeinnahmen angewiesen, um diese kostenlose Ressource zu unterhalten.",
      ],
    },
    {
      title: "13. Anwendbares Recht",
      paragraphs: [
        "Diese Bedingungen unterliegen italienischem Recht. Wenn Sie Verbraucher sind, entzieht Ihnen diese Rechtswahl nicht den Schutz der zwingenden Verbraucherschutzvorschriften des Landes, in dem Sie leben.",
        "Für Verbraucher mit Wohnsitz in Italien ist das Gericht ihres Wohnsitzes oder gewöhnlichen Aufenthalts zuständig (Art. 66-bis des italienischen Verbrauchergesetzbuchs). In allen anderen Fällen sind die Gerichte von Florenz zuständig, unbeschadet der zwingenden Rechte von Verbrauchern mit Wohnsitz in anderen EU-Ländern.",
      ],
    },
    {
      title: "14. Salvatorische Klausel",
      paragraphs: [
        "Sollte eine Bestimmung dieser Bedingungen für ungültig oder nicht durchsetzbar befunden werden, bleiben die übrigen Bestimmungen in vollem Umfang gültig und wirksam.",
      ],
    },
  ],
  contact: {
    title: "Kontaktieren Sie Uns",
    text: "Bei Fragen zu diesen Nutzungsbedingungen oder zu einer Ticketbuchung schreiben Sie an contact@florencewithlocals.com.",
  },
};

const fr: TermsContent = {
  meta: {
    title: "Conditions d'Utilisation | Visit Uffizi",
    description:
      "Conditions d'utilisation pour VisitUffizi.com - le site indépendant d'information sur les Offices exploité par Dhanushka Gunawardana ; billets vendus par Florence With Locals S.r.l., visites réservées via des partenaires.",
  },
  breadcrumb: "Conditions d'Utilisation",
  h1: "Conditions d'Utilisation",
  lastUpdated: "Dernière mise à jour : 15 décembre 2026",
  disclaimer: {
    title: "Avis Important",
    text: "Ce site est exploité par Dhanushka Gunawardana, Florence, Italie (contact : contact@florencewithlocals.com). VisitUffizi.com est un site d'information indépendant et n'est PAS le site officiel de la Galerie des Offices. Les billets pour les Offices présentés sur ce site sont vendus par l'agence de voyages indépendante Florence With Locals S.r.l. (Via Taddea 35/R, 50123 Florence (FI), Italie · TVA IT07564730484 · REA FI-712305) ; certaines visites sont réservées via des partenaires qui nous versent une commission.",
  },
  sections: [
    {
      title: "1. Acceptation des Conditions",
      paragraphs: [
        "En accédant et en utilisant VisitUffizi.com, vous acceptez et consentez à être lié par ces Conditions d'Utilisation. Si vous n'êtes pas d'accord avec ces conditions, veuillez ne pas utiliser notre site web.",
        "Nous nous réservons le droit de modifier ces conditions à tout moment. Votre utilisation continue du site web après les modifications constitue l'acceptation des conditions mises à jour.",
      ],
    },
    {
      title: "2. Objectif et Nature du Site Web",
      paragraphs: [
        "VisitUffizi.com est un site indépendant d'information touristique exploité par Dhanushka Gunawardana qui fournit :",
      ],
      list: [
        "Des informations sur la Galerie des Offices à Florence, Italie",
        "Des conseils de voyage, des guides pour visiteurs et des informations sur les œuvres d'art",
        "Des produits billetterie pour les Offices et une visite guidée en petit groupe vendus directement par Florence With Locals S.r.l., et des liens vers des partenaires tiers pour d'autres visites",
        "De la publicité via Google AdSense",
        "",
        "Nous ne sommes PAS affiliés, approuvés ou officiellement connectés aux Gallerie degli Uffizi, au Ministère de la Culture italien ou à la ville de Florence.",
      ],
    },
    {
      title: "3. Vente de Billets et de Visites Guidées par Florence With Locals S.r.l.",
      paragraphs: [
        "Les produits billetterie pour la Galerie des Offices proposés sur ce site (par exemple le billet à horaire réservé avec appli guide numérique ou avec audioguide) et la visite guidée des Offices en petit groupe sont vendus par Florence With Locals S.r.l., agence de voyages indépendante à Florence, via son propre système de paiement en ligne (propulsé par Bokun). Lorsque vous achetez l'un de ces produits, votre contrat est conclu avec Florence With Locals S.r.l., responsable de la confirmation de réservation, de l'exécution, du service client, des annulations et des remboursements conformément aux conditions de réservation affichées lors du paiement et au droit italien de la consommation applicable (Codice del Consumo, décret législatif 206/2005).",
        "Droit de rétractation : nos billets et notre visite guidée sont des services de loisirs prévus à une date et un créneau horaire déterminés. Conformément à l'art. 59, al. 1, let. n) du Code italien de la consommation (décret législatif 206/2005), le droit de rétractation de 14 jours applicable aux contrats à distance ne s'applique pas. Les conditions d'annulation et de remboursement sont celles indiquées lors de la commande, avant le paiement.",
        "Florence With Locals S.r.l. est une agence de voyages indépendante et n'est PAS la billetterie officielle des Galeries des Offices. Les billets du musée au tarif de base sont disponibles auprès du service officiel du musée (b-ticket.com/uffizi). Nos produits billetterie incluent des services supplémentaires (gestion de la réservation, contenu de guide numérique et assistance client) et sont tarifés en conséquence ; le prix affiché est le prix total incluant ces services.",
      ],
    },
    {
      title: "4. Réservation de Visites via des Partenaires et Commissions d'Affiliation",
      paragraphs: [
        "D'autres visites guidées et certaines autres expériences présentées sur ce site peuvent être réservées via des partenaires tiers tels que GetYourGuide et ses organisateurs de visites. En cliquant sur un tel lien, vous êtes redirigé vers le site du partenaire ; votre contrat est conclu avec ce partenaire (ou l'opérateur qu'il représente) et les conditions générales du partenaire s'appliquent. Nous ne sommes pas responsables de l'exécution, des remboursements, des annulations ou du service client pour les réservations effectuées auprès de partenaires.",
        "VisitUffizi.com participe aux programmes d'affiliation de ces partenaires et peut percevoir une commission sur les réservations effectuées via ces liens, sans frais supplémentaires pour vous. Les prix sur les sites partenaires peuvent différer des prix officiels du musée.",
      ],
    },
    {
      title: "5. Précision du Contenu",
      paragraphs: [
        "Nous nous efforçons de fournir des informations précises et à jour sur la Galerie des Offices, notamment :",
      ],
      list: [
        "Heures d'ouverture et prix des billets",
        "Informations sur les expositions et les œuvres d'art",
        "Directives pour les visiteurs et politiques du musée",
        "Itinéraires et informations sur l'accessibilité",
        "",
        "Cependant, les informations peuvent changer sans préavis. Nous vous recommandons de vérifier les informations critiques (heures d'ouverture, disponibilité des billets, politiques COVID-19) directement sur le site officiel de la Galerie des Offices avant votre visite.",
        "Nous ne sommes pas responsables des inexactitudes, des informations obsolètes ou des modifications apportées par la Galerie des Offices après publication.",
      ],
    },
    {
      title: "6. Propriété Intellectuelle",
      paragraphs: [
        "Le contenu de VisitUffizi.com, y compris le texte, les images, les graphiques, les logos et le design, est protégé par le droit d'auteur et d'autres lois sur la propriété intellectuelle.",
        "Les images d'œuvres d'art affichées sur notre site web sont dans le domaine public ou utilisées selon les dispositions d'utilisation équitable à des fins éducatives et informatives. Nous ne revendiquons pas la propriété des images d'œuvres d'art.",
        "Vous ne pouvez pas reproduire, distribuer, modifier ou republier le contenu de ce site web sans autorisation écrite préalable, sauf pour un usage personnel et non commercial.",
      ],
    },
    {
      title: "7. Conduite de l'Utilisateur",
      paragraphs: ["Vous acceptez de NE PAS :"],
      list: [
        "Utiliser le site web à des fins illégales ou non autorisées",
        "Tenter d'obtenir un accès non autorisé à nos systèmes",
        "Transmettre des virus, des logiciels malveillants ou du code nuisible",
        "Extraire ou collecter du contenu à l'aide d'outils automatisés",
        "Usurper l'identité d'une autre personne ou entité",
        "Interférer avec les fonctionnalités du site web ou l'accès d'autres utilisateurs",
      ],
    },
    {
      title: "8. Liens Tiers",
      paragraphs: [
        "Notre site web contient des liens vers des sites web tiers (vendeurs de billets, opérateurs de visites, site officiel des Offices). Ces liens sont fournis pour votre commodité.",
        "Nous ne sommes pas responsables du contenu, des pratiques de confidentialité ou des conditions d'utilisation des sites web tiers. Vos interactions avec ces sites sont à vos propres risques.",
      ],
    },
    {
      title: "9. Exclusion de Garanties",
      paragraphs: [
        "VisitUffizi.com est fourni \"tel quel\" et \"tel que disponible\" sans garanties d'aucune sorte, expresses ou implicites.",
        "Nous ne garantissons pas que le site web sera exempt d'erreurs, ininterrompu, sécurisé ou exempt de virus. Nous ne faisons aucune garantie concernant l'exactitude, la fiabilité ou l'exhaustivité du contenu.",
      ],
    },
    {
      title: "10. Limitation de Responsabilité",
      paragraphs: [
        "Dans toute la mesure permise par la loi, VisitUffizi.com et ses opérateurs ne seront pas responsables des dommages directs, indirects, accessoires, consécutifs ou punitifs résultant de :",
      ],
      list: [
        "L'utilisation ou l'impossibilité d'utiliser le site web",
        "La confiance accordée aux informations fournies sur le site web",
        "Les réservations effectuées via des partenaires affiliés",
        "L'accès non autorisé à vos données",
        "Les erreurs, omissions ou inexactitudes dans le contenu",
      ],
    },
    {
      title: "11. Indemnisation",
      paragraphs: [
        "Vous acceptez d'indemniser et de dégager de toute responsabilité VisitUffizi.com et ses opérateurs de toute réclamation, dommage, perte ou dépense (y compris les frais juridiques) résultant de votre utilisation du site web ou de la violation de ces conditions.",
      ],
    },
    {
      title: "12. Publicité",
      paragraphs: [
        "Notre site web affiche des publicités via Google AdSense. Nous ne contrôlons pas le contenu publicitaire et ne sommes pas responsables des revendications ou des produits des annonceurs.",
        "Les bloqueurs de publicités peuvent affecter les fonctionnalités du site web. Nous comptons sur les revenus publicitaires pour maintenir cette ressource gratuite.",
      ],
    },
    {
      title: "13. Loi Applicable",
      paragraphs: [
        "Les présentes Conditions sont régies par le droit italien. Si vous êtes un consommateur, ce choix ne vous prive pas de la protection des dispositions impératives de protection des consommateurs du pays où vous résidez.",
        "Si vous êtes un consommateur résidant en Italie, le tribunal compétent est celui de votre lieu de résidence ou de domicile (art. 66-bis du Code italien de la consommation). Dans tous les autres cas, les tribunaux de Florence sont compétents, sans préjudice des droits impératifs des consommateurs résidant dans d'autres pays de l'UE.",
      ],
    },
    {
      title: "14. Divisibilité",
      paragraphs: [
        "Si une disposition de ces conditions est jugée invalide ou inapplicable, les dispositions restantes resteront pleinement en vigueur et en effet.",
      ],
    },
  ],
  contact: {
    title: "Contactez-nous",
    text: "Pour toute question sur ces Conditions d'Utilisation ou sur une réservation de billets, écrivez à contact@florencewithlocals.com.",
  },
};

const es: TermsContent = {
  meta: {
    title: "Términos de Servicio | Visit Uffizi",
    description:
      "Términos de servicio para VisitUffizi.com - el sitio independiente de información sobre los Uffizi gestionado por Dhanushka Gunawardana; entradas vendidas por Florence With Locals S.r.l. y tours reservables a través de socios.",
  },
  breadcrumb: "Términos de Servicio",
  h1: "Términos de Servicio",
  lastUpdated: "Última actualización: 15 de diciembre de 2026",
  disclaimer: {
    title: "Aviso Importante",
    text: "Este sitio web lo gestiona Dhanushka Gunawardana, Florencia, Italia (contacto: contact@florencewithlocals.com). VisitUffizi.com es un sitio de información independiente y NO es el sitio oficial de las Galerías Uffizi. Los productos de entrada a los Uffizi de este sitio los vende la agencia de viajes independiente Florence With Locals S.r.l. (Via Taddea 35/R, 50123 Florencia (FI), Italia · IVA IT07564730484 · REA FI-712305); algunos tours se reservan a través de socios que nos pagan una comisión.",
  },
  sections: [
    {
      title: "1. Aceptación de los Términos",
      paragraphs: [
        "Al acceder y usar VisitUffizi.com, usted acepta y consiente estar sujeto a estos Términos de Servicio. Si no está de acuerdo con estos términos, por favor no use nuestro sitio web.",
        "Nos reservamos el derecho de modificar estos términos en cualquier momento. Su uso continuado del sitio web después de los cambios constituye la aceptación de los términos actualizados.",
      ],
    },
    {
      title: "2. Propósito y Naturaleza del Sitio Web",
      paragraphs: [
        "VisitUffizi.com es un sitio web independiente de información turística gestionado por Dhanushka Gunawardana que proporciona:",
      ],
      list: [
        "Información sobre la Galería Uffizi en Florencia, Italia",
        "Consejos de viaje, guías para visitantes e información sobre obras de arte",
        "Productos de entradas para los Uffizi y una visita guiada en grupo reducido vendidos directamente por Florence With Locals S.r.l., y enlaces a socios externos para otros tours",
        "Publicidad a través de Google AdSense",
        "",
        "NO estamos afiliados, respaldados o conectados oficialmente con las Gallerie degli Uffizi, el Ministerio de Cultura italiano o la ciudad de Florencia.",
      ],
    },
    {
      title: "3. Venta de Entradas y Visitas Guiadas por Florence With Locals S.r.l.",
      paragraphs: [
        "Los productos de entradas para la Galería Uffizi ofrecidos en este sitio web (por ejemplo, la entrada con hora reservada con app guía digital o con audioguía) y la visita guiada a los Uffizi en grupo reducido los vende Florence With Locals S.r.l., agencia de viajes independiente de Florencia, a través de su propio sistema de compra en línea (basado en Bokun). Al comprar uno de estos productos, su contrato es con Florence With Locals S.r.l., responsable de la confirmación de la reserva, la prestación del servicio, la atención al cliente, las cancelaciones y los reembolsos conforme a las condiciones de reserva mostradas al pagar y a la legislación italiana de consumo aplicable (Codice del Consumo, Decreto Legislativo 206/2005).",
        "Derecho de desistimiento: nuestros productos de entrada y la visita guiada son servicios de ocio para una fecha y una franja horaria concretas. Según el art. 59.1.n del Código del Consumo italiano (Decreto Legislativo 206/2005), no se les aplica el derecho de desistimiento de 14 días de los contratos a distancia. Las condiciones de cancelación y reembolso son las indicadas en el proceso de compra antes del pago.",
        "Florence With Locals S.r.l. es una agencia de viajes independiente y NO es la taquilla oficial de las Galerías Uffizi. Las entradas del museo al precio base están disponibles en el servicio oficial del museo (b-ticket.com/uffizi). Nuestros productos de entradas incluyen servicios adicionales (gestión de la reserva, contenido de guía digital y atención al cliente) y tienen el precio correspondiente; el precio mostrado es el precio total con estos servicios incluidos.",
      ],
    },
    {
      title: "4. Reserva de Tours a través de Socios y Comisiones de Afiliados",
      paragraphs: [
        "Otras visitas guiadas y algunas otras experiencias de este sitio web pueden reservarse a través de socios externos como GetYourGuide y sus operadores turísticos. Al hacer clic en uno de esos enlaces será redirigido al sitio web del socio; su contrato es con ese socio (o con el operador turístico al que representa) y se aplican los términos y condiciones del socio. No somos responsables de la prestación, los reembolsos, las cancelaciones ni la atención al cliente de las reservas realizadas con socios.",
        "VisitUffizi.com participa en los programas de afiliados de estos socios y puede recibir una comisión por las reservas realizadas a través de dichos enlaces, sin coste adicional para usted. Los precios en los sitios de los socios pueden diferir de los precios oficiales del museo.",
      ],
    },
    {
      title: "5. Precisión del Contenido",
      paragraphs: [
        "Nos esforzamos por proporcionar información precisa y actualizada sobre la Galería Uffizi, incluyendo:",
      ],
      list: [
        "Horarios de apertura y precios de entradas",
        "Información sobre exposiciones y obras de arte",
        "Pautas para visitantes y políticas del museo",
        "Direcciones e información de accesibilidad",
        "",
        "Sin embargo, la información puede cambiar sin previo aviso. Recomendamos verificar la información crítica (horarios de apertura, disponibilidad de entradas, políticas de COVID-19) directamente en el sitio web oficial de la Galería Uffizi antes de su visita.",
        "No somos responsables de inexactitudes, información desactualizada o cambios realizados por la Galería Uffizi después de la publicación.",
      ],
    },
    {
      title: "6. Propiedad Intelectual",
      paragraphs: [
        "El contenido de VisitUffizi.com, incluido texto, imágenes, gráficos, logotipos y diseño, está protegido por derechos de autor y otras leyes de propiedad intelectual.",
        "Las imágenes de obras de arte que se muestran en nuestro sitio web son de dominio público o se usan bajo disposiciones de uso justo con fines educativos e informativos. No reclamamos la propiedad de las imágenes de obras de arte.",
        "No puede reproducir, distribuir, modificar o volver a publicar el contenido de este sitio web sin permiso previo por escrito, excepto para uso personal y no comercial.",
      ],
    },
    {
      title: "7. Conducta del Usuario",
      paragraphs: ["Usted acepta NO:"],
      list: [
        "Usar el sitio web con fines ilegales o no autorizados",
        "Intentar obtener acceso no autorizado a nuestros sistemas",
        "Transmitir virus, malware o código dañino",
        "Extraer o recopilar contenido usando herramientas automatizadas",
        "Hacerse pasar por otra persona o entidad",
        "Interferir con la funcionalidad del sitio web o el acceso de otros usuarios",
      ],
    },
    {
      title: "8. Enlaces de Terceros",
      paragraphs: [
        "Nuestro sitio web contiene enlaces a sitios web de terceros (vendedores de entradas, operadores turísticos, sitio web oficial de Uffizi). Estos enlaces se proporcionan para su comodidad.",
        "No somos responsables del contenido, las prácticas de privacidad o los términos de servicio de los sitios web de terceros. Sus interacciones con estos sitios son bajo su propio riesgo.",
      ],
    },
    {
      title: "9. Exclusión de Garantías",
      paragraphs: [
        "VisitUffizi.com se proporciona \"tal cual\" y \"según disponibilidad\" sin garantías de ningún tipo, ya sean expresas o implícitas.",
        "No garantizamos que el sitio web esté libre de errores, sea ininterrumpido, seguro o libre de virus. No hacemos garantías con respecto a la precisión, confiabilidad o integridad del contenido.",
      ],
    },
    {
      title: "10. Limitación de Responsabilidad",
      paragraphs: [
        "En la máxima medida permitida por la ley, VisitUffizi.com y sus operadores no serán responsables de ningún daño directo, indirecto, incidental, consecuente o punitivo que surja de:",
      ],
      list: [
        "Uso o imposibilidad de usar el sitio web",
        "Confianza en la información proporcionada en el sitio web",
        "Reservas realizadas a través de socios afiliados",
        "Acceso no autorizado a sus datos",
        "Errores, omisiones o inexactitudes en el contenido",
      ],
    },
    {
      title: "11. Indemnización",
      paragraphs: [
        "Usted acepta indemnizar y eximir de responsabilidad a VisitUffizi.com y sus operadores de cualquier reclamo, daño, pérdida o gasto (incluidos los honorarios legales) que surjan de su uso del sitio web o la violación de estos términos.",
      ],
    },
    {
      title: "12. Publicidad",
      paragraphs: [
        "Nuestro sitio web muestra publicidad a través de Google AdSense. No controlamos el contenido publicitario y no somos responsables de las afirmaciones o productos de los anunciantes.",
        "Los bloqueadores de anuncios pueden afectar la funcionalidad del sitio web. Dependemos de los ingresos publicitarios para mantener este recurso gratuito.",
      ],
    },
    {
      title: "13. Ley Aplicable",
      paragraphs: [
        "Estas Condiciones se rigen por la ley italiana. Si eres consumidor, esta elección no te priva de la protección de las normas imperativas de protección de los consumidores del país donde resides.",
        "Si eres un consumidor residente en Italia, el tribunal competente es el de tu lugar de residencia o domicilio (art. 66-bis del Código del Consumo italiano). En todos los demás casos son competentes los tribunales de Florencia, sin perjuicio de los derechos imperativos de los consumidores residentes en otros países de la UE.",
      ],
    },
    {
      title: "14. Divisibilidad",
      paragraphs: [
        "Si alguna disposición de estos términos se considera inválida o inaplicable, las disposiciones restantes permanecerán en pleno vigor y efecto.",
      ],
    },
  ],
  contact: {
    title: "Contáctenos",
    text: "Si tiene preguntas sobre estos Términos de Servicio o sobre una reserva de entradas, escriba a contact@florencewithlocals.com.",
  },
};

const termsTranslations: Record<string, TermsContent> = {
  en,
  it,
  de,
  fr,
  es,
};

export function getTermsContent(locale: string): TermsContent {
  return termsTranslations[locale] || en;
}
