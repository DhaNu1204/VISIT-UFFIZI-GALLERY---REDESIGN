type PrivacyContent = {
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

const en: PrivacyContent = {
  "meta": {
    "title": "Privacy Policy | Visit Uffizi",
    "description": "How Dhanushka Gunawardana, who runs visituffizi.com, handles personal data: analytics, advertising, partner widgets, legal bases, retention and your rights."
  },
  "breadcrumb": "Privacy Policy",
  "h1": "Privacy Policy",
  "lastUpdated": "Last updated: 15 December 2026",
  "disclaimer": {
    "title": "Important notice",
    "text": "This website is run by Dhanushka Gunawardana, Florence, Italy (contact: contact@florencewithlocals.com). VisitUffizi.com is an independent website and NOT the official website of the Uffizi Galleries. Uffizi ticket products shown on this site are sold by the independent travel agency Florence With Locals S.r.l. (Via Taddea 35/R, 50123 Florence (FI), Italy, VAT IT07564730484); some tours are booked through partners who pay a commission."
  },
  "sections": [
    {
      "title": "1. Data controller",
      "paragraphs": [
        "The data controller for this website is Dhanushka Gunawardana, Florence, Italy. You can contact me about privacy at contact@florencewithlocals.com.",
        "We are not affiliated with the Gallerie degli Uffizi, the Italian Ministry of Culture or the City of Florence."
      ]
    },
    {
      "title": "2. What we process, why, on what legal basis and for how long",
      "paragraphs": [
        "The site has no user accounts and no forms. We process personal data only in the following cases:"
      ],
      "list": [
        "Visiting the site (server logs). Our hosting provider records technical data such as your IP address, date and time, the page requested and your browser type in order to deliver the pages and protect the site against attacks. Legal basis: our legitimate interest in running a secure website (art. 6(1)(f) GDPR). The logs are kept only as long as our hosting provider's log rotation allows, then deleted.",
        "Your consent choice. Google's consent platform stores your choice in a cookie so that it is respected on later visits. Legal basis: our legal obligation to record consent (art. 6(1)(c) and art. 7(1) GDPR). Kept for 13 months.",
        "Statistics (Google Analytics 4), only with your consent. Random identifiers, pages viewed, device and browser type, approximate location and how you reached the site. Legal basis: consent (art. 6(1)(a) GDPR and art. 122 of the Italian Privacy Code). Kept for the retention period set in our Google Analytics property, at most 14 months.",
        "Session recordings and heatmaps (Microsoft Clarity), only with your consent to analytics. How you use the pages (clicks, scrolling, mouse movements, pages viewed), device and browser type, approximate location and a random identifier, so that we can find pages that are hard to use. Text on the page and text you type are masked. Legal basis: consent (art. 6(1)(a) GDPR and art. 122 of the Italian Privacy Code). Microsoft Corporation acts as an independent controller and may also use the data for its own purposes, including advertising; how long Microsoft keeps it is set by Microsoft. See the Microsoft Privacy Statement: https://privacy.microsoft.com/privacystatement.",
        "Advertising (Google AdSense). With your consent, Google uses cookies to show, measure and personalise ads. Without consent, Google may show limited, non-personalised ads. Google decides how it uses this data as an independent controller. Legal basis for cookies: consent (art. 122 Italian Privacy Code).",
        "GetYourGuide widgets, only with your consent. GetYourGuide stores identifiers in your browser to show its tour list and attribute bookings to our partner account. Legal basis: consent.",
        "Ticket bookings. The ticket products and the small-group guided tour on this site are sold by Florence With Locals S.r.l. (Via Taddea 35/R, 50123 Florence (FI), Italy, VAT IT07564730484) through its own checkout on widgets.bokun.io. Florence With Locals S.r.l. is the data controller for the details you enter there, and its privacy notice shown at checkout applies. This website only links to the checkout and does not receive your booking or payment data.",
        "Emails you send us. We use your message and contact details to reply. Legal basis: steps you ask for before a contract, or our legitimate interest in answering enquiries. Kept as long as needed to deal with your request."
      ]
    },
    {
      "title": "3. Who receives the data",
      "paragraphs": [
        "We share personal data only with the following, as far as needed:"
      ],
      "list": [
        "Hostinger (Hostinger International Ltd.), our web hosting and content delivery provider, as data processor.",
        "Florence With Locals S.r.l., the travel agency that sells the ticket products, for bookings you make in its checkout, as an independent controller.",
        "Google Ireland Limited and Google LLC: Google Analytics as our data processor; Google AdSense and Google's consent platform, for which Google acts as an independent controller.",
        "Microsoft Corporation (Redmond, United States), for Microsoft Clarity, as an independent controller.",
        "GetYourGuide Deutschland GmbH (Berlin, Germany), for its widgets and for tours you book on its website, as an independent controller.",
        "Public authorities, where required by law."
      ]
    },
    {
      "title": "4. Transfers outside the EEA",
      "paragraphs": [
        "Google may process data in the United States. Google LLC is certified under the EU-US Data Privacy Framework, for which the European Commission adopted an adequacy decision in July 2023, and Google's data processing terms also include the European Commission's Standard Contractual Clauses. Our other providers named above are based in the EEA. Microsoft Corporation, which provides Microsoft Clarity, processes data in the United States and is also certified under the EU-US Data Privacy Framework."
      ]
    },
    {
      "title": "5. Your rights",
      "paragraphs": [
        "You have the right to access your data, to have it corrected or erased, to restrict or object to its processing, and to data portability. Where processing is based on consent, you can withdraw it at any time without affecting earlier processing; for cookies, use the \"Privacy & cookie settings\" link at the bottom of every page. To exercise your rights, write to contact@florencewithlocals.com.",
        "You also have the right to lodge a complaint with the Italian data protection authority, the Garante per la protezione dei dati personali (Piazza Venezia 11, 00187 Rome, www.garanteprivacy.it), or with the authority of the EU country where you live or work."
      ]
    },
    {
      "title": "6. Do you have to provide your data?",
      "paragraphs": [
        "You can read the site without giving any personal data and without accepting optional cookies. To book a ticket you give your details to Florence With Locals S.r.l. at its checkout; without them the booking cannot be completed."
      ]
    },
    {
      "title": "7. Automated decisions",
      "paragraphs": [
        "We do not make decisions about you based solely on automated processing that have legal or similarly significant effects. If you allow personalised ads, Google selects ads based on your interests; Google's privacy policy explains how."
      ]
    },
    {
      "title": "8. Children",
      "paragraphs": [
        "The site is not directed at children under 14 and we do not knowingly collect their data."
      ]
    },
    {
      "title": "9. Security",
      "paragraphs": [
        "The site is served only over HTTPS and is a static website with no database or login. We use security headers and keep our software up to date. No method of transmission over the internet is completely secure."
      ]
    },
    {
      "title": "10. Changes to this policy",
      "paragraphs": [
        "We update this policy when our processing changes and show the date of the latest update at the top of this page."
      ]
    }
  ],
  "contact": {
    "title": "Contact us",
    "text": "For questions about this policy or to exercise your rights, write to Dhanushka Gunawardana at contact@florencewithlocals.com."
  }
};

const it: PrivacyContent = {
  "meta": {
    "title": "Informativa sulla Privacy | Visit Uffizi",
    "description": "Come Dhanushka Gunawardana, che gestisce visituffizi.com, tratta i dati personali: statistiche, pubblicità, widget dei partner, basi giuridiche, conservazione e diritti."
  },
  "breadcrumb": "Informativa sulla Privacy",
  "h1": "Informativa sulla Privacy",
  "lastUpdated": "Ultimo aggiornamento: 15 dicembre 2026",
  "disclaimer": {
    "title": "Avviso importante",
    "text": "Questo sito è gestito da Dhanushka Gunawardana, Firenze (contatto: contact@florencewithlocals.com). VisitUffizi.com è un sito indipendente e NON è il sito ufficiale delle Gallerie degli Uffizi. I prodotti biglietto per gli Uffizi presenti sul sito sono venduti dall'agenzia di viaggi indipendente Florence With Locals S.r.l. (Via Taddea 35/R, 50123 Firenze (FI), P.IVA IT07564730484); alcuni tour si prenotano tramite partner che ci riconoscono una commissione."
  },
  "sections": [
    {
      "title": "1. Titolare del trattamento",
      "paragraphs": [
        "Il titolare del trattamento per questo sito è Dhanushka Gunawardana, Firenze. Per questioni di privacy puoi scrivere a contact@florencewithlocals.com.",
        "Non siamo affiliati alle Gallerie degli Uffizi, al Ministero della Cultura né al Comune di Firenze."
      ]
    },
    {
      "title": "2. Quali dati trattiamo, perché, su quale base giuridica e per quanto tempo",
      "paragraphs": [
        "Il sito non ha account utente né moduli. Trattiamo dati personali solo nei casi seguenti:"
      ],
      "list": [
        "Navigazione (log del server). Il nostro fornitore di hosting registra dati tecnici come indirizzo IP, data e ora, pagina richiesta e tipo di browser per erogare le pagine e proteggere il sito dagli attacchi. Base giuridica: nostro legittimo interesse a gestire un sito sicuro (art. 6.1.f GDPR). I log sono conservati solo per il periodo di rotazione previsto dal fornitore di hosting e poi cancellati.",
        "La tua scelta sul consenso. La piattaforma di consenso di Google memorizza la tua scelta in un cookie per rispettarla nelle visite successive. Base giuridica: obbligo di documentare il consenso (artt. 6.1.c e 7.1 GDPR). Conservazione: 13 mesi.",
        "Statistiche (Google Analytics 4), solo con il tuo consenso. Identificativi casuali, pagine visualizzate, tipo di dispositivo e browser, posizione approssimativa e modo in cui sei arrivato al sito. Base giuridica: consenso (art. 6.1.a GDPR e art. 122 Codice privacy). Conservazione: periodo impostato nella nostra proprietà Google Analytics, al massimo 14 mesi.",
        "Registrazioni di sessione e mappe di calore (Microsoft Clarity), solo con il tuo consenso alle statistiche. Come usi le pagine (clic, scorrimento, movimenti del mouse, pagine viste), tipo di dispositivo e browser, posizione approssimativa e un identificativo casuale, per capire quali pagine sono difficili da usare. I testi della pagina e quelli che digiti vengono mascherati. Base giuridica: consenso (art. 6.1.a GDPR e art. 122 Codice privacy). Microsoft Corporation agisce come titolare autonomo e può usare i dati anche per scopi propri, inclusa la pubblicità; la durata di conservazione è stabilita da Microsoft. Vedi l'Informativa sulla privacy di Microsoft: https://privacy.microsoft.com/privacystatement.",
        "Pubblicità (Google AdSense). Con il tuo consenso Google usa cookie per mostrare, misurare e personalizzare gli annunci. Senza consenso Google può mostrare annunci limitati non personalizzati. Google decide come usare questi dati come titolare autonomo. Base giuridica per i cookie: consenso (art. 122 Codice privacy).",
        "Widget di GetYourGuide, solo con il tuo consenso. GetYourGuide salva identificativi nel browser per mostrare l'elenco dei tour e attribuire le prenotazioni al nostro account partner. Base giuridica: consenso.",
        "Prenotazione dei biglietti. I prodotti biglietto e la visita guidata in piccolo gruppo presenti sul sito sono venduti da Florence With Locals S.r.l. (Via Taddea 35/R, 50123 Firenze (FI), P.IVA IT07564730484) tramite il proprio sistema di acquisto su widgets.bokun.io. Florence With Locals S.r.l. è titolare del trattamento dei dati che inserisci lì e si applica la sua informativa privacy mostrata al checkout. Questo sito rimanda soltanto al checkout e non riceve i tuoi dati di prenotazione o pagamento.",
        "E-mail che ci invii. Usiamo il messaggio e i tuoi dati di contatto per risponderti. Base giuridica: misure precontrattuali richieste da te o nostro legittimo interesse a rispondere alle richieste. Conservazione: per il tempo necessario a gestire la richiesta."
      ]
    },
    {
      "title": "3. A chi comunichiamo i dati",
      "paragraphs": [
        "Condividiamo dati personali solo con i soggetti seguenti, nella misura necessaria:"
      ],
      "list": [
        "Hostinger (Hostinger International Ltd.), fornitore di hosting e distribuzione dei contenuti, come responsabile del trattamento.",
        "Florence With Locals S.r.l., l'agenzia di viaggi che vende i prodotti biglietto, per le prenotazioni effettuate nel suo checkout, come titolare autonomo.",
        "Google Ireland Limited e Google LLC: Google Analytics come nostro responsabile del trattamento; Google AdSense e la piattaforma di consenso di Google, per i quali Google agisce come titolare autonomo.",
        "Microsoft Corporation (Redmond, Stati Uniti), per Microsoft Clarity, come titolare autonomo.",
        "GetYourGuide Deutschland GmbH (Berlino, Germania), per i suoi widget e per i tour che prenoti sul suo sito, come titolare autonomo.",
        "Autorità pubbliche, quando richiesto dalla legge."
      ]
    },
    {
      "title": "4. Trasferimenti fuori dal SEE",
      "paragraphs": [
        "Google può trattare dati negli Stati Uniti. Google LLC è certificata nell'ambito dell'EU-US Data Privacy Framework, oggetto di una decisione di adeguatezza della Commissione europea del luglio 2023, e i termini di trattamento dei dati di Google includono anche le Clausole contrattuali tipo della Commissione europea. Gli altri fornitori indicati sopra hanno sede nel SEE. Microsoft Corporation, che fornisce Microsoft Clarity, tratta i dati negli Stati Uniti ed è anch'essa certificata nell'ambito dell'EU-US Data Privacy Framework."
      ]
    },
    {
      "title": "5. I tuoi diritti",
      "paragraphs": [
        "Hai diritto di accedere ai tuoi dati, di ottenerne la rettifica o la cancellazione, di limitarne il trattamento o di opporti, e alla portabilità dei dati. Quando il trattamento si basa sul consenso, puoi revocarlo in qualsiasi momento senza pregiudicare il trattamento precedente; per i cookie usa il link \"Impostazioni privacy e cookie\" in fondo a ogni pagina. Per esercitare i tuoi diritti scrivi a contact@florencewithlocals.com.",
        "Hai inoltre diritto di proporre reclamo al Garante per la protezione dei dati personali (Piazza Venezia 11, 00187 Roma, www.garanteprivacy.it) o all'autorità del Paese UE in cui vivi o lavori."
      ]
    },
    {
      "title": "6. Sei obbligato a fornire i dati?",
      "paragraphs": [
        "Puoi consultare il sito senza fornire dati personali e senza accettare cookie facoltativi. Per prenotare un biglietto fornisci i tuoi dati a Florence With Locals S.r.l. nel suo checkout; senza di essi la prenotazione non può essere completata."
      ]
    },
    {
      "title": "7. Decisioni automatizzate",
      "paragraphs": [
        "Non prendiamo decisioni basate unicamente su trattamenti automatizzati che producano effetti giuridici o analogamente significativi su di te. Se consenti gli annunci personalizzati, Google sceglie gli annunci in base ai tuoi interessi; l'informativa privacy di Google spiega come."
      ]
    },
    {
      "title": "8. Minori",
      "paragraphs": [
        "Il sito non è rivolto a minori di 14 anni e non raccogliamo consapevolmente i loro dati."
      ]
    },
    {
      "title": "9. Sicurezza",
      "paragraphs": [
        "Il sito è servito solo tramite HTTPS ed è un sito statico senza database né login. Usiamo intestazioni di sicurezza e manteniamo aggiornato il software. Nessuna trasmissione via internet è completamente sicura."
      ]
    },
    {
      "title": "10. Modifiche a questa informativa",
      "paragraphs": [
        "Aggiorniamo questa informativa quando cambiano i trattamenti e indichiamo in alto la data dell'ultimo aggiornamento."
      ]
    }
  ],
  "contact": {
    "title": "Contatti",
    "text": "Per domande su questa informativa o per esercitare i tuoi diritti scrivi a Dhanushka Gunawardana all'indirizzo contact@florencewithlocals.com."
  }
};

const de: PrivacyContent = {
  "meta": {
    "title": "Datenschutzerklärung | Visit Uffizi",
    "description": "Wie Dhanushka Gunawardana, der visituffizi.com betreibt, personenbezogene Daten verarbeitet: Statistik, Werbung, Partner-Widgets, Rechtsgrundlagen, Speicherdauer und Ihre Rechte."
  },
  "breadcrumb": "Datenschutzerklärung",
  "h1": "Datenschutzerklärung",
  "lastUpdated": "Zuletzt aktualisiert: 15. Dezember 2026",
  "disclaimer": {
    "title": "Wichtiger Hinweis",
    "text": "Diese Website wird von Dhanushka Gunawardana, Florenz, Italien, betrieben (Kontakt: contact@florencewithlocals.com). VisitUffizi.com ist eine unabhängige Website und NICHT die offizielle Website der Uffizien. Die hier angezeigten Uffizien-Ticketprodukte verkauft das unabhängige Reisebüro Florence With Locals S.r.l. (Via Taddea 35/R, 50123 Florenz (FI), Italien, USt-IdNr. IT07564730484); einige Touren werden über Partner gebucht, die uns eine Provision zahlen."
  },
  "sections": [
    {
      "title": "1. Verantwortlicher",
      "paragraphs": [
        "Verantwortlicher für diese Website ist Dhanushka Gunawardana, Florenz, Italien. Bei Datenschutzfragen erreichen Sie mich unter contact@florencewithlocals.com.",
        "Wir sind nicht mit den Gallerie degli Uffizi, dem italienischen Kulturministerium oder der Stadt Florenz verbunden."
      ]
    },
    {
      "title": "2. Welche Daten wir verarbeiten, wozu, auf welcher Rechtsgrundlage und wie lange",
      "paragraphs": [
        "Die Website hat keine Benutzerkonten und keine Formulare. Wir verarbeiten personenbezogene Daten nur in folgenden Fällen:"
      ],
      "list": [
        "Besuch der Website (Server-Logs). Unser Hosting-Anbieter erfasst technische Daten wie IP-Adresse, Datum und Uhrzeit, aufgerufene Seite und Browsertyp, um die Seiten auszuliefern und die Website vor Angriffen zu schützen. Rechtsgrundlage: unser berechtigtes Interesse am sicheren Betrieb der Website (Art. 6 Abs. 1 lit. f DSGVO). Die Logs werden nur so lange gespeichert, wie es die Log-Rotation des Hosting-Anbieters vorsieht, und dann gelöscht.",
        "Ihre Einwilligungsentscheidung. Googles Einwilligungsplattform speichert Ihre Entscheidung in einem Cookie, damit sie bei späteren Besuchen beachtet wird. Rechtsgrundlage: unsere Pflicht zum Nachweis der Einwilligung (Art. 6 Abs. 1 lit. c und Art. 7 Abs. 1 DSGVO). Speicherdauer: 13 Monate.",
        "Statistik (Google Analytics 4), nur mit Ihrer Einwilligung. Zufällige Kennungen, aufgerufene Seiten, Geräte- und Browsertyp, ungefährer Standort und wie Sie auf die Website gelangt sind. Rechtsgrundlage: Einwilligung (Art. 6 Abs. 1 lit. a DSGVO und Art. 122 des italienischen Datenschutzgesetzes). Speicherdauer: die in unserer Google-Analytics-Property eingestellte Frist, höchstens 14 Monate.",
        "Sitzungsaufzeichnungen und Heatmaps (Microsoft Clarity), nur mit Ihrer Einwilligung zur Statistik. Wie Sie die Seiten nutzen (Klicks, Scrollen, Mausbewegungen, aufgerufene Seiten), Geräte- und Browsertyp, ungefährer Standort und eine zufällige Kennung, damit wir schwer bedienbare Seiten erkennen. Texte auf der Seite und von Ihnen eingegebene Texte werden maskiert. Rechtsgrundlage: Einwilligung (Art. 6 Abs. 1 lit. a DSGVO und Art. 122 des italienischen Datenschutzgesetzes). Microsoft Corporation handelt als eigenständiger Verantwortlicher und kann die Daten auch für eigene Zwecke nutzen, einschließlich Werbung; die Speicherdauer legt Microsoft fest. Siehe die Microsoft-Datenschutzerklärung: https://privacy.microsoft.com/privacystatement.",
        "Werbung (Google AdSense). Mit Ihrer Einwilligung verwendet Google Cookies, um Anzeigen auszuliefern, zu messen und zu personalisieren. Ohne Einwilligung kann Google eingeschränkte, nicht personalisierte Anzeigen zeigen. Google entscheidet als eigenständiger Verantwortlicher, wie diese Daten genutzt werden. Rechtsgrundlage für Cookies: Einwilligung (Art. 122 des italienischen Datenschutzgesetzes).",
        "GetYourGuide-Widgets, nur mit Ihrer Einwilligung. GetYourGuide speichert Kennungen in Ihrem Browser, um seine Tourliste anzuzeigen und Buchungen unserem Partnerkonto zuzuordnen. Rechtsgrundlage: Einwilligung.",
        "Ticketbuchungen. Die Ticketprodukte und die Kleingruppen-Führung auf dieser Website verkauft Florence With Locals S.r.l. (Via Taddea 35/R, 50123 Florenz (FI), Italien, USt-IdNr. IT07564730484) über seinen eigenen Checkout auf widgets.bokun.io. Florence With Locals S.r.l. ist Verantwortlicher für die dort eingegebenen Daten; es gilt deren beim Checkout angezeigte Datenschutzerklärung. Diese Website verlinkt nur auf den Checkout und erhält keine Buchungs- oder Zahlungsdaten.",
        "E-Mails an uns. Wir nutzen Ihre Nachricht und Kontaktdaten, um zu antworten. Rechtsgrundlage: von Ihnen angefragte vorvertragliche Maßnahmen oder unser berechtigtes Interesse an der Beantwortung von Anfragen. Speicherdauer: so lange, wie es die Bearbeitung erfordert."
      ]
    },
    {
      "title": "3. Empfänger",
      "paragraphs": [
        "Wir geben personenbezogene Daten nur im erforderlichen Umfang weiter an:"
      ],
      "list": [
        "Hostinger (Hostinger International Ltd.), unseren Hosting- und Content-Delivery-Anbieter, als Auftragsverarbeiter.",
        "Florence With Locals S.r.l., das Reisebüro, das die Ticketprodukte verkauft, für Buchungen in dessen Checkout, als eigenständiger Verantwortlicher.",
        "Google Ireland Limited und Google LLC: Google Analytics als unser Auftragsverarbeiter; Google AdSense und Googles Einwilligungsplattform, für die Google als eigenständiger Verantwortlicher handelt.",
        "Microsoft Corporation (Redmond, USA), für Microsoft Clarity, als eigenständiger Verantwortlicher.",
        "GetYourGuide Deutschland GmbH (Berlin, Deutschland), für ihre Widgets und für Touren, die Sie auf ihrer Website buchen, als eigenständiger Verantwortlicher.",
        "Behörden, soweit gesetzlich vorgeschrieben."
      ]
    },
    {
      "title": "4. Übermittlungen außerhalb des EWR",
      "paragraphs": [
        "Google kann Daten in den USA verarbeiten. Google LLC ist nach dem EU-US Data Privacy Framework zertifiziert, für das die Europäische Kommission im Juli 2023 einen Angemessenheitsbeschluss erlassen hat; die Datenverarbeitungsbedingungen von Google enthalten zudem die Standardvertragsklauseln der Europäischen Kommission. Unsere übrigen oben genannten Anbieter haben ihren Sitz im EWR. Microsoft Corporation, Anbieter von Microsoft Clarity, verarbeitet Daten in den USA und ist ebenfalls nach dem EU-US Data Privacy Framework zertifiziert."
      ]
    },
    {
      "title": "5. Ihre Rechte",
      "paragraphs": [
        "Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Widerspruch und Datenübertragbarkeit. Beruht die Verarbeitung auf Einwilligung, können Sie diese jederzeit widerrufen, ohne dass die bisherige Verarbeitung berührt wird; für Cookies nutzen Sie den Link \"Datenschutz- und Cookie-Einstellungen\" unten auf jeder Seite. Zur Ausübung Ihrer Rechte schreiben Sie an contact@florencewithlocals.com.",
        "Sie haben außerdem das Recht, Beschwerde bei der italienischen Datenschutzbehörde (Garante per la protezione dei dati personali, Piazza Venezia 11, 00187 Rom, www.garanteprivacy.it) oder bei der Aufsichtsbehörde des EU-Landes einzulegen, in dem Sie leben oder arbeiten."
      ]
    },
    {
      "title": "6. Müssen Sie Daten angeben?",
      "paragraphs": [
        "Sie können die Website nutzen, ohne personenbezogene Daten anzugeben und ohne optionale Cookies zu akzeptieren. Für eine Ticketbuchung geben Sie Ihre Daten im Checkout von Florence With Locals S.r.l. an; ohne sie kann die Buchung nicht abgeschlossen werden."
      ]
    },
    {
      "title": "7. Automatisierte Entscheidungen",
      "paragraphs": [
        "Wir treffen keine ausschließlich automatisierten Entscheidungen mit rechtlicher oder ähnlich erheblicher Wirkung für Sie. Wenn Sie personalisierte Anzeigen zulassen, wählt Google Anzeigen nach Ihren Interessen aus; wie, erklärt die Datenschutzerklärung von Google."
      ]
    },
    {
      "title": "8. Kinder",
      "paragraphs": [
        "Die Website richtet sich nicht an Kinder unter 14 Jahren, und wir erheben wissentlich keine Daten von ihnen."
      ]
    },
    {
      "title": "9. Sicherheit",
      "paragraphs": [
        "Die Website wird nur über HTTPS ausgeliefert und ist eine statische Website ohne Datenbank und Login. Wir verwenden Sicherheits-Header und halten unsere Software aktuell. Keine Übertragung über das Internet ist vollständig sicher."
      ]
    },
    {
      "title": "10. Änderungen dieser Erklärung",
      "paragraphs": [
        "Wir aktualisieren diese Erklärung, wenn sich unsere Verarbeitung ändert, und zeigen oben das Datum der letzten Aktualisierung an."
      ]
    }
  ],
  "contact": {
    "title": "Kontakt",
    "text": "Bei Fragen zu dieser Erklärung oder zur Ausübung Ihrer Rechte schreiben Sie an Dhanushka Gunawardana unter contact@florencewithlocals.com."
  }
};

const fr: PrivacyContent = {
  "meta": {
    "title": "Politique de confidentialité | Visit Uffizi",
    "description": "Comment Dhanushka Gunawardana, qui exploite visituffizi.com, traite les données personnelles : mesure d'audience, publicité, widgets partenaires, bases légales, conservation et vos droits."
  },
  "breadcrumb": "Politique de confidentialité",
  "h1": "Politique de confidentialité",
  "lastUpdated": "Dernière mise à jour : 15 décembre 2026",
  "disclaimer": {
    "title": "Avis important",
    "text": "Ce site est exploité par Dhanushka Gunawardana, Florence, Italie (contact : contact@florencewithlocals.com). VisitUffizi.com est un site indépendant et n'est PAS le site officiel de la Galerie des Offices. Les billets pour les Offices présentés sur ce site sont vendus par l'agence de voyages indépendante Florence With Locals S.r.l. (Via Taddea 35/R, 50123 Florence (FI), Italie, n° TVA IT07564730484) ; certaines visites sont réservées via des partenaires qui nous versent une commission."
  },
  "sections": [
    {
      "title": "1. Responsable du traitement",
      "paragraphs": [
        "Le responsable du traitement de ce site est Dhanushka Gunawardana, Florence, Italie. Pour toute question relative à la vie privée, écrivez à contact@florencewithlocals.com.",
        "Nous ne sommes pas affiliés aux Gallerie degli Uffizi, au ministère italien de la Culture ni à la Ville de Florence."
      ]
    },
    {
      "title": "2. Quelles données, pourquoi, sur quelle base légale et pour combien de temps",
      "paragraphs": [
        "Le site n'a ni comptes utilisateurs ni formulaires. Nous ne traitons des données personnelles que dans les cas suivants :"
      ],
      "list": [
        "Navigation (journaux du serveur). Notre hébergeur enregistre des données techniques comme l'adresse IP, la date et l'heure, la page demandée et le type de navigateur afin de servir les pages et de protéger le site contre les attaques. Base légale : notre intérêt légitime à exploiter un site sécurisé (art. 6.1.f RGPD). Les journaux ne sont conservés que pendant la période de rotation prévue par notre hébergeur, puis supprimés.",
        "Votre choix de consentement. La plateforme de consentement de Google enregistre votre choix dans un cookie afin de le respecter lors de vos visites suivantes. Base légale : notre obligation de prouver le consentement (art. 6.1.c et 7.1 RGPD). Durée : 13 mois.",
        "Mesure d'audience (Google Analytics 4), uniquement avec votre consentement. Identifiants aléatoires, pages consultées, type d'appareil et de navigateur, localisation approximative et provenance de la visite. Base légale : consentement (art. 6.1.a RGPD et art. 122 du Code italien de la vie privée). Durée : la période définie dans notre propriété Google Analytics, 14 mois au maximum.",
        "Enregistrements de session et cartes de chaleur (Microsoft Clarity), uniquement avec votre consentement à la mesure d'audience. Votre utilisation des pages (clics, défilement, mouvements de souris, pages consultées), type d'appareil et de navigateur, localisation approximative et un identifiant aléatoire, afin de repérer les pages difficiles à utiliser. Les textes de la page et ceux que vous saisissez sont masqués. Base légale : consentement (art. 6.1.a RGPD et art. 122 du Code italien de la vie privée). Microsoft Corporation agit en tant que responsable indépendant et peut aussi utiliser les données à ses propres fins, y compris la publicité ; la durée de conservation est fixée par Microsoft. Voir la Déclaration de confidentialité de Microsoft : https://privacy.microsoft.com/privacystatement.",
        "Publicité (Google AdSense). Avec votre consentement, Google utilise des cookies pour diffuser, mesurer et personnaliser les annonces. Sans consentement, Google peut afficher des annonces limitées non personnalisées. Google décide de l'usage de ces données en tant que responsable indépendant. Base légale pour les cookies : consentement (art. 122 du Code italien de la vie privée).",
        "Widgets GetYourGuide, uniquement avec votre consentement. GetYourGuide enregistre des identifiants dans votre navigateur pour afficher sa liste de visites et attribuer les réservations à notre compte partenaire. Base légale : consentement.",
        "Réservation de billets. Les billets et la visite guidée en petit groupe proposés sur ce site sont vendus par Florence With Locals S.r.l. (Via Taddea 35/R, 50123 Florence (FI), Italie, n° TVA IT07564730484) via son propre système de commande sur widgets.bokun.io. Florence With Locals S.r.l. est responsable des données que vous y saisissez, et sa politique de confidentialité affichée lors de la commande s'applique. Ce site renvoie seulement vers la commande et ne reçoit pas vos données de réservation ou de paiement.",
        "E-mails que vous nous envoyez. Nous utilisons votre message et vos coordonnées pour vous répondre. Base légale : mesures précontractuelles que vous demandez ou notre intérêt légitime à répondre aux demandes. Durée : le temps nécessaire au traitement de votre demande."
      ]
    },
    {
      "title": "3. Destinataires",
      "paragraphs": [
        "Nous ne partageons des données personnelles qu'avec les destinataires suivants, dans la mesure nécessaire :"
      ],
      "list": [
        "Hostinger (Hostinger International Ltd.), notre hébergeur et fournisseur de diffusion de contenu, en tant que sous-traitant.",
        "Florence With Locals S.r.l., l'agence de voyages qui vend les billets, pour les réservations effectuées sur sa page de commande, en tant que responsable indépendant.",
        "Google Ireland Limited et Google LLC : Google Analytics en tant que notre sous-traitant ; Google AdSense et la plateforme de consentement de Google, pour lesquels Google agit en tant que responsable indépendant.",
        "Microsoft Corporation (Redmond, États-Unis), pour Microsoft Clarity, en tant que responsable indépendant.",
        "GetYourGuide Deutschland GmbH (Berlin, Allemagne), pour ses widgets et pour les visites que vous réservez sur son site, en tant que responsable indépendant.",
        "Les autorités publiques, lorsque la loi l'exige."
      ]
    },
    {
      "title": "4. Transferts hors de l'EEE",
      "paragraphs": [
        "Google peut traiter des données aux États-Unis. Google LLC est certifiée au titre du EU-US Data Privacy Framework, qui a fait l'objet d'une décision d'adéquation de la Commission européenne en juillet 2023, et les conditions de traitement des données de Google incluent également les clauses contractuelles types de la Commission européenne. Nos autres prestataires mentionnés ci-dessus sont établis dans l'EEE. Microsoft Corporation, qui fournit Microsoft Clarity, traite les données aux États-Unis et est également certifiée au titre de l'EU-US Data Privacy Framework."
      ]
    },
    {
      "title": "5. Vos droits",
      "paragraphs": [
        "Vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité. Lorsque le traitement repose sur le consentement, vous pouvez le retirer à tout moment sans remettre en cause le traitement antérieur ; pour les cookies, utilisez le lien « Paramètres de confidentialité et cookies » en bas de chaque page. Pour exercer vos droits, écrivez à contact@florencewithlocals.com.",
        "Vous pouvez également introduire une réclamation auprès de l'autorité italienne de protection des données, le Garante per la protezione dei dati personali (Piazza Venezia 11, 00187 Rome, www.garanteprivacy.it), ou auprès de l'autorité du pays de l'UE où vous vivez ou travaillez."
      ]
    },
    {
      "title": "6. Êtes-vous obligé de fournir vos données ?",
      "paragraphs": [
        "Vous pouvez consulter le site sans fournir de données personnelles et sans accepter de cookies facultatifs. Pour réserver un billet, vous fournissez vos données à Florence With Locals S.r.l. sur sa page de commande ; sans elles, la réservation ne peut pas être finalisée."
      ]
    },
    {
      "title": "7. Décisions automatisées",
      "paragraphs": [
        "Nous ne prenons aucune décision fondée exclusivement sur un traitement automatisé produisant des effets juridiques ou similaires à votre égard. Si vous acceptez les annonces personnalisées, Google choisit les annonces selon vos centres d'intérêt ; la politique de confidentialité de Google explique comment."
      ]
    },
    {
      "title": "8. Mineurs",
      "paragraphs": [
        "Le site ne s'adresse pas aux enfants de moins de 14 ans et nous ne collectons pas sciemment leurs données."
      ]
    },
    {
      "title": "9. Sécurité",
      "paragraphs": [
        "Le site est servi uniquement en HTTPS et c'est un site statique sans base de données ni connexion. Nous utilisons des en-têtes de sécurité et maintenons nos logiciels à jour. Aucune transmission sur internet n'est totalement sûre."
      ]
    },
    {
      "title": "10. Modifications de cette politique",
      "paragraphs": [
        "Nous mettons cette politique à jour lorsque nos traitements changent et indiquons en haut la date de la dernière mise à jour."
      ]
    }
  ],
  "contact": {
    "title": "Nous contacter",
    "text": "Pour toute question sur cette politique ou pour exercer vos droits, écrivez à Dhanushka Gunawardana à contact@florencewithlocals.com."
  }
};

const es: PrivacyContent = {
  "meta": {
    "title": "Política de Privacidad | Visit Uffizi",
    "description": "Cómo trata Dhanushka Gunawardana, que gestiona visituffizi.com, los datos personales: analítica, publicidad, widgets de socios, bases jurídicas, conservación y tus derechos."
  },
  "breadcrumb": "Política de Privacidad",
  "h1": "Política de Privacidad",
  "lastUpdated": "Última actualización: 15 de diciembre de 2026",
  "disclaimer": {
    "title": "Aviso importante",
    "text": "Este sitio web lo gestiona Dhanushka Gunawardana, Florencia, Italia (contacto: contact@florencewithlocals.com). VisitUffizi.com es un sitio independiente y NO es el sitio oficial de las Galerías Uffizi. Los productos de entrada a los Uffizi de este sitio los vende la agencia de viajes independiente Florence With Locals S.r.l. (Via Taddea 35/R, 50123 Florencia (FI), Italia, NIF-IVA IT07564730484); algunos tours se reservan a través de socios que nos pagan una comisión."
  },
  "sections": [
    {
      "title": "1. Responsable del tratamiento",
      "paragraphs": [
        "El responsable del tratamiento de este sitio es Dhanushka Gunawardana, Florencia, Italia. Para cuestiones de privacidad, escribe a contact@florencewithlocals.com.",
        "No estamos afiliados a las Gallerie degli Uffizi, al Ministerio de Cultura italiano ni al Ayuntamiento de Florencia."
      ]
    },
    {
      "title": "2. Qué datos tratamos, para qué, con qué base jurídica y durante cuánto tiempo",
      "paragraphs": [
        "El sitio no tiene cuentas de usuario ni formularios. Solo tratamos datos personales en los casos siguientes:"
      ],
      "list": [
        "Navegación (registros del servidor). Nuestro proveedor de alojamiento registra datos técnicos como la dirección IP, la fecha y la hora, la página solicitada y el tipo de navegador para servir las páginas y proteger el sitio frente a ataques. Base jurídica: nuestro interés legítimo en gestionar un sitio seguro (art. 6.1.f RGPD). Los registros se conservan solo durante el periodo de rotación de nuestro proveedor de alojamiento y después se eliminan.",
        "Tu decisión sobre el consentimiento. La plataforma de consentimiento de Google guarda tu decisión en una cookie para respetarla en visitas posteriores. Base jurídica: nuestra obligación de acreditar el consentimiento (arts. 6.1.c y 7.1 RGPD). Conservación: 13 meses.",
        "Analítica (Google Analytics 4), solo con tu consentimiento. Identificadores aleatorios, páginas vistas, tipo de dispositivo y navegador, ubicación aproximada y cómo llegaste al sitio. Base jurídica: consentimiento (art. 6.1.a RGPD y art. 122 del Código de privacidad italiano). Conservación: el periodo configurado en nuestra propiedad de Google Analytics, como máximo 14 meses.",
        "Grabaciones de sesión y mapas de calor (Microsoft Clarity), solo con tu consentimiento a la analítica. Cómo usas las páginas (clics, desplazamiento, movimientos del ratón, páginas vistas), tipo de dispositivo y navegador, ubicación aproximada y un identificador aleatorio, para detectar las páginas difíciles de usar. Los textos de la página y los que escribes se ocultan. Base jurídica: consentimiento (art. 6.1.a RGPD y art. 122 del Código de privacidad italiano). Microsoft Corporation actúa como responsable independiente y puede usar los datos también para sus propios fines, incluida la publicidad; el plazo de conservación lo fija Microsoft. Consulta la Declaración de privacidad de Microsoft: https://privacy.microsoft.com/privacystatement.",
        "Publicidad (Google AdSense). Con tu consentimiento, Google usa cookies para mostrar, medir y personalizar anuncios. Sin consentimiento, Google puede mostrar anuncios limitados no personalizados. Google decide cómo usa estos datos como responsable independiente. Base jurídica para las cookies: consentimiento (art. 122 del Código de privacidad italiano).",
        "Widgets de GetYourGuide, solo con tu consentimiento. GetYourGuide guarda identificadores en tu navegador para mostrar su lista de tours y atribuir las reservas a nuestra cuenta de socio. Base jurídica: consentimiento.",
        "Reservas de entradas. Los productos de entrada y la visita guiada en grupo reducido de este sitio los vende Florence With Locals S.r.l. (Via Taddea 35/R, 50123 Florencia (FI), Italia, NIF-IVA IT07564730484) a través de su propio proceso de compra en widgets.bokun.io. Florence With Locals S.r.l. es responsable de los datos que introduces allí y se aplica su política de privacidad mostrada en la compra. Este sitio solo enlaza al proceso de compra y no recibe tus datos de reserva ni de pago.",
        "Correos que nos envías. Usamos tu mensaje y tus datos de contacto para responderte. Base jurídica: medidas precontractuales que nos solicitas o nuestro interés legítimo en responder consultas. Conservación: el tiempo necesario para gestionar tu solicitud."
      ]
    },
    {
      "title": "3. Destinatarios",
      "paragraphs": [
        "Solo compartimos datos personales con los siguientes destinatarios, en la medida necesaria:"
      ],
      "list": [
        "Hostinger (Hostinger International Ltd.), nuestro proveedor de alojamiento web y distribución de contenidos, como encargado del tratamiento.",
        "Florence With Locals S.r.l., la agencia de viajes que vende los productos de entrada, para las reservas que hagas en su proceso de compra, como responsable independiente.",
        "Google Ireland Limited y Google LLC: Google Analytics como nuestro encargado del tratamiento; Google AdSense y la plataforma de consentimiento de Google, para los que Google actúa como responsable independiente.",
        "Microsoft Corporation (Redmond, Estados Unidos), para Microsoft Clarity, como responsable independiente.",
        "GetYourGuide Deutschland GmbH (Berlín, Alemania), para sus widgets y para los tours que reserves en su sitio web, como responsable independiente.",
        "Autoridades públicas, cuando lo exija la ley."
      ]
    },
    {
      "title": "4. Transferencias fuera del EEE",
      "paragraphs": [
        "Google puede tratar datos en Estados Unidos. Google LLC está certificada en el marco EU-US Data Privacy Framework, objeto de una decisión de adecuación de la Comisión Europea de julio de 2023, y las condiciones de tratamiento de datos de Google incluyen además las Cláusulas Contractuales Tipo de la Comisión Europea. Los demás proveedores mencionados tienen su sede en el EEE. Microsoft Corporation, que presta Microsoft Clarity, trata los datos en Estados Unidos y también está certificada en el marco del EU-US Data Privacy Framework."
      ]
    },
    {
      "title": "5. Tus derechos",
      "paragraphs": [
        "Tienes derecho a acceder a tus datos, a rectificarlos o suprimirlos, a limitar su tratamiento u oponerte a él y a la portabilidad. Cuando el tratamiento se basa en el consentimiento, puedes retirarlo en cualquier momento sin que afecte al tratamiento anterior; para las cookies, usa el enlace \"Configuración de privacidad y cookies\" al pie de cada página. Para ejercer tus derechos, escribe a contact@florencewithlocals.com.",
        "También tienes derecho a presentar una reclamación ante la autoridad italiana de protección de datos, el Garante per la protezione dei dati personali (Piazza Venezia 11, 00187 Roma, www.garanteprivacy.it), o ante la autoridad del país de la UE donde vivas o trabajes."
      ]
    },
    {
      "title": "6. ¿Estás obligado a facilitar tus datos?",
      "paragraphs": [
        "Puedes consultar el sitio sin facilitar datos personales y sin aceptar cookies opcionales. Para reservar una entrada facilitas tus datos a Florence With Locals S.r.l. en su proceso de compra; sin ellos no se puede completar la reserva."
      ]
    },
    {
      "title": "7. Decisiones automatizadas",
      "paragraphs": [
        "No tomamos decisiones basadas únicamente en tratamientos automatizados que produzcan efectos jurídicos o similares sobre ti. Si permites los anuncios personalizados, Google elige los anuncios según tus intereses; la política de privacidad de Google explica cómo."
      ]
    },
    {
      "title": "8. Menores",
      "paragraphs": [
        "El sitio no está dirigido a menores de 14 años y no recogemos sus datos de forma consciente."
      ]
    },
    {
      "title": "9. Seguridad",
      "paragraphs": [
        "El sitio se sirve solo mediante HTTPS y es un sitio estático sin base de datos ni inicio de sesión. Usamos cabeceras de seguridad y mantenemos el software actualizado. Ninguna transmisión por internet es completamente segura."
      ]
    },
    {
      "title": "10. Cambios en esta política",
      "paragraphs": [
        "Actualizamos esta política cuando cambian nuestros tratamientos e indicamos arriba la fecha de la última actualización."
      ]
    }
  ],
  "contact": {
    "title": "Contacto",
    "text": "Para preguntas sobre esta política o para ejercer tus derechos, escribe a Dhanushka Gunawardana a contact@florencewithlocals.com."
  }
};

const privacyTranslations: Record<string, PrivacyContent> = {
  en,
  it,
  de,
  fr,
  es,
};

export function getPrivacyContent(locale: string): PrivacyContent {
  return privacyTranslations[locale] || en;
}
