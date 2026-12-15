type CookiesContent = {
  meta: {
    title: string;
    description: string;
  };
  breadcrumb: string;
  h1: string;
  lastUpdated: string;
  sections: {
    title: string;
    paragraphs: string[];
    list?: string[];
    table?: {
      headers: string[];
      rows: string[][];
    };
  }[];
  contact: {
    title: string;
    text: string;
  };
};

const en: CookiesContent = {
  "meta": {
    "title": "Cookie Policy | Visit Uffizi",
    "description": "Which cookies and similar technologies visituffizi.com uses, who sets them, how long they last and how to change or withdraw your consent."
  },
  "breadcrumb": "Cookie Policy",
  "h1": "Cookie Policy",
  "lastUpdated": "Last updated: 15 December 2026",
  "sections": [
    {
      "title": "1. Who is responsible",
      "paragraphs": [
        "This cookie policy covers visituffizi.com, which is run by Dhanushka Gunawardana, Florence, Italy, the data controller. Contact: contact@florencewithlocals.com.",
        "Please read it together with our Privacy Policy, which explains how we handle personal data in general."
      ]
    },
    {
      "title": "2. What cookies and similar technologies are",
      "paragraphs": [
        "Cookies are small text files that a website stores in your browser. Similar technologies include local storage and session storage in your browser and small requests (\"pixels\") sent to a provider's server. In this policy, \"cookies\" covers all of them.",
        "Technical cookies are needed to run the site or to remember your consent choice and do not require consent. All other cookies (analytics, advertising and partner widgets) are used only if you agree."
      ]
    },
    {
      "title": "3. How you choose, change or withdraw consent",
      "paragraphs": [
        "When you first visit from the EEA, the UK or Switzerland, a consent message from Google appears. Google's consent platform is certified by Google and works with the IAB Transparency and Consent Framework (TCF).",
        "You can accept, refuse, or choose by purpose and by partner in the message's options. Refusing is as easy as accepting. Until you choose, and if you refuse or close the message, we do not load Google Analytics, Microsoft Clarity, advertising cookies or the GetYourGuide widgets.",
        "You can change or withdraw your choice at any time with the \"Privacy & cookie settings\" link at the bottom of every page. When you withdraw consent to analytics, the Google Analytics and Microsoft Clarity cookies on this site are deleted. Withdrawing consent does not affect processing that took place before.",
        "If you visit from outside the EEA, the UK and Switzerland, Google does not show the consent message. In that case we do not load Google Analytics, Microsoft Clarity or the GetYourGuide widgets."
      ]
    },
    {
      "title": "4. Technical cookies (no consent needed)",
      "paragraphs": [
        "These are set by Google's consent platform and ad script so that your choice is remembered and the consent message works."
      ],
      "table": {
        "headers": [
          "Name",
          "Provider",
          "Purpose",
          "Duration"
        ],
        "rows": [
          [
            "FCCDCF (cookie)",
            "Google (consent platform)",
            "Stores your consent choices (TCF consent string)",
            "13 months"
          ],
          [
            "FCNEC (cookie)",
            "Google (consent platform)",
            "Used by Google's consent platform; Google classifies its purpose as analytics of the consent message",
            "1 year"
          ],
          [
            "google_auto_fc_cmp_setting, google_adsense_settings (local storage)",
            "Google",
            "Settings used by Google's consent and ad scripts",
            "Until you clear your browser data"
          ]
        ]
      }
    },
    {
      "title": "5. Advertising cookies: Google AdSense (only with consent)",
      "paragraphs": [
        "The site shows ads from Google AdSense. Google Ireland Limited and Google LLC use these cookies as independent controllers to show, measure and, if you allow it, personalise ads, and to prevent fraud. If you do not consent, Google may still show non-personalised \"limited ads\", which according to Google do not use cookies for advertising.",
        "How Google uses data on partner sites: https://policies.google.com/technologies/partner-sites"
      ],
      "table": {
        "headers": [
          "Name",
          "Provider",
          "Purpose",
          "Duration"
        ],
        "rows": [
          [
            "__gads",
            "Google AdSense",
            "Ad delivery and measurement, frequency capping",
            "13 months"
          ],
          [
            "__gpi",
            "Google AdSense",
            "Ad delivery and measurement",
            "13 months"
          ],
          [
            "__eoi",
            "Google AdSense",
            "Security: preventing ad fraud and abuse",
            "6 months"
          ],
          [
            "Cookies on Google domains (e.g. \"id\" and \"test_cookie\" on doubleclick.net)",
            "Google",
            "Advertising, measurement and fraud prevention",
            "\"id\": 13 months in the EEA/UK; \"test_cookie\": 15 minutes"
          ]
        ]
      }
    },
    {
      "title": "6. Analytics cookies: Google Analytics 4 and Microsoft Clarity (only with consent)",
      "paragraphs": [
        "We use Google Analytics 4 to see which pages are read and how visitors find the site, in aggregated statistics. Google acts as our data processor for this service. Google Analytics is loaded only after you consent to analytics. According to Google, Google Analytics 4 does not log or store IP addresses.",
        "We also use Microsoft Clarity, also only after you consent to analytics. Clarity records how pages are used (clicks, scrolling, mouse movements and pages viewed) as session recordings and heatmaps, so that we can find pages that are hard to use. Text on the page and text you type are masked. Microsoft Corporation acts as an independent controller for Clarity data and may also use it for its own purposes, including advertising, as described in the Microsoft Privacy Statement (https://privacy.microsoft.com/privacystatement). Clarity is told that advertising storage is refused. When you withdraw consent, Clarity is told and its cookies on this site are deleted."
      ],
      "table": {
        "headers": [
          "Name",
          "Provider",
          "Purpose",
          "Duration"
        ],
        "rows": [
          [
            "_ga",
            "Google Analytics",
            "Distinguishes visitors (random identifier)",
            "2 years"
          ],
          [
            "_ga_8KNL5BGBB4",
            "Google Analytics",
            "Keeps the session state for this site's Analytics property",
            "2 years"
          ],
          [
            "_clck",
            "Microsoft Clarity (first-party)",
            "Keeps the Clarity user ID and preferences for this site",
            "Set by Microsoft"
          ],
          [
            "_clsk",
            "Microsoft Clarity (first-party)",
            "Links the pages viewed in one visit into one recording",
            "Set by Microsoft"
          ],
          [
            "CLID",
            "Microsoft (third-party)",
            "Records the first time Clarity saw this browser on any site using Clarity",
            "Set by Microsoft"
          ],
          [
            "MUID",
            "Microsoft (third-party)",
            "Identifies browsers across Microsoft sites; used by Microsoft for advertising, site analytics and operations",
            "Set by Microsoft"
          ],
          [
            "ANONCHK, MR, SM",
            "Microsoft (third-party)",
            "Technical cookies Microsoft uses to manage and synchronise MUID",
            "Set by Microsoft"
          ]
        ]
      }
    },
    {
      "title": "7. GetYourGuide widgets (only with consent)",
      "paragraphs": [
        "Some pages can show a list of tours from GetYourGuide (GetYourGuide Deutschland GmbH, Berlin, Germany), our booking partner for tours. The list and GetYourGuide's script are loaded only if you consent. Until then you see a normal link instead.",
        "When loaded, GetYourGuide stores identifiers in your browser, such as gyg_visitor_id (session storage, deleted when you close the tab) and partner_id (local storage, kept until you clear your browser data), and may set its own cookies. These attribute bookings to our partner account so that we earn a commission. GetYourGuide's own privacy and cookie policy applies.",
        "If you click a GetYourGuide link, GetYourGuide records our partner ID on its own website to attribute the booking."
      ]
    },
    {
      "title": "8. Ticket checkout (Bokun)",
      "paragraphs": [
        "When you book one of the ticket products or the small-group guided tour, you continue to the checkout of Florence With Locals S.r.l. (Via Taddea 35/R, 50123 Florence (FI), Italy, VAT IT07564730484) on widgets.bokun.io, run on the Bokun booking system. Cookies used on those pages are covered by that company's policies, not by this one."
      ]
    },
    {
      "title": "9. Browser settings",
      "paragraphs": [
        "You can also delete or block cookies in your browser settings. Blocking technical cookies means that your consent choice cannot be remembered and the consent message will appear again."
      ]
    },
    {
      "title": "10. Changes to this policy",
      "paragraphs": [
        "We update this policy when the cookies on the site change. If we add a new partner that needs consent, the consent message will ask you again."
      ]
    }
  ],
  "contact": {
    "title": "Questions about cookies?",
    "text": "Write to Dhanushka Gunawardana at contact@florencewithlocals.com."
  }
};

const it: CookiesContent = {
  "meta": {
    "title": "Cookie Policy | Visit Uffizi",
    "description": "Quali cookie e tecnologie simili usa visituffizi.com, chi li imposta, quanto durano e come modificare o revocare il consenso."
  },
  "breadcrumb": "Cookie Policy",
  "h1": "Cookie Policy",
  "lastUpdated": "Ultimo aggiornamento: 15 dicembre 2026",
  "sections": [
    {
      "title": "1. Titolare del trattamento",
      "paragraphs": [
        "Questa cookie policy riguarda visituffizi.com, gestito da Dhanushka Gunawardana, Firenze, titolare del trattamento. Contatto: contact@florencewithlocals.com.",
        "Va letta insieme all'Informativa sulla privacy, che spiega come trattiamo i dati personali in generale."
      ]
    },
    {
      "title": "2. Cosa sono i cookie e le tecnologie simili",
      "paragraphs": [
        "I cookie sono piccoli file di testo che un sito salva nel browser. Tecnologie simili sono il local storage e il session storage del browser e le piccole richieste (\"pixel\") inviate al server di un fornitore. In questa policy, \"cookie\" indica tutte queste tecnologie.",
        "I cookie tecnici servono al funzionamento del sito o a ricordare la tua scelta sul consenso e non richiedono consenso. Tutti gli altri (statistici, pubblicitari e widget dei partner) sono usati solo se acconsenti."
      ]
    },
    {
      "title": "3. Come scegliere, modificare o revocare il consenso",
      "paragraphs": [
        "Alla prima visita dallo Spazio economico europeo, dal Regno Unito o dalla Svizzera compare un messaggio di consenso di Google. La piattaforma di consenso di Google è certificata da Google e utilizza l'IAB Transparency and Consent Framework (TCF).",
        "Puoi accettare, rifiutare oppure scegliere per finalità e per fornitore nelle opzioni del messaggio. Rifiutare è facile quanto accettare. Finché non scegli, e se rifiuti o chiudi il messaggio, non carichiamo Google Analytics, Microsoft Clarity, cookie pubblicitari né i widget di GetYourGuide.",
        "Puoi modificare o revocare la scelta in qualsiasi momento con il link \"Impostazioni privacy e cookie\" in fondo a ogni pagina. Se revochi il consenso alle statistiche, i cookie di Google Analytics e Microsoft Clarity su questo sito vengono cancellati. La revoca non pregiudica il trattamento svolto in precedenza.",
        "Se visiti il sito da fuori SEE, Regno Unito e Svizzera, Google non mostra il messaggio di consenso. In quel caso non carichiamo Google Analytics, Microsoft Clarity né i widget di GetYourGuide."
      ]
    },
    {
      "title": "4. Cookie tecnici (senza consenso)",
      "paragraphs": [
        "Sono impostati dalla piattaforma di consenso e dallo script pubblicitario di Google per ricordare la tua scelta e far funzionare il messaggio di consenso."
      ],
      "table": {
        "headers": [
          "Nome",
          "Fornitore",
          "Finalità",
          "Durata"
        ],
        "rows": [
          [
            "FCCDCF (cookie)",
            "Google (piattaforma di consenso)",
            "Memorizza le tue scelte di consenso (stringa di consenso TCF)",
            "13 mesi"
          ],
          [
            "FCNEC (cookie)",
            "Google (piattaforma di consenso)",
            "Usato dalla piattaforma di consenso di Google; Google lo classifica come statistica sul messaggio di consenso",
            "1 anno"
          ],
          [
            "google_auto_fc_cmp_setting, google_adsense_settings (local storage)",
            "Google",
            "Impostazioni degli script di consenso e pubblicità di Google",
            "Fino alla cancellazione dei dati del browser"
          ]
        ]
      }
    },
    {
      "title": "5. Cookie pubblicitari: Google AdSense (solo con consenso)",
      "paragraphs": [
        "Il sito mostra annunci di Google AdSense. Google Ireland Limited e Google LLC usano questi cookie come titolari autonomi per mostrare e misurare gli annunci, personalizzarli se lo consenti e prevenire le frodi. Se non acconsenti, Google può comunque mostrare \"annunci limitati\" non personalizzati che, secondo Google, non usano cookie a fini pubblicitari.",
        "Come Google usa i dati sui siti partner: https://policies.google.com/technologies/partner-sites"
      ],
      "table": {
        "headers": [
          "Nome",
          "Fornitore",
          "Finalità",
          "Durata"
        ],
        "rows": [
          [
            "__gads",
            "Google AdSense",
            "Erogazione e misurazione degli annunci, limite di frequenza",
            "13 mesi"
          ],
          [
            "__gpi",
            "Google AdSense",
            "Erogazione e misurazione degli annunci",
            "13 mesi"
          ],
          [
            "__eoi",
            "Google AdSense",
            "Sicurezza: prevenzione di frodi e abusi pubblicitari",
            "6 mesi"
          ],
          [
            "Cookie su domini Google (ad es. \"id\" e \"test_cookie\" su doubleclick.net)",
            "Google",
            "Pubblicità, misurazione e prevenzione delle frodi",
            "\"id\": 13 mesi in SEE/Regno Unito; \"test_cookie\": 15 minuti"
          ]
        ]
      }
    },
    {
      "title": "6. Cookie statistici: Google Analytics 4 e Microsoft Clarity (solo con consenso)",
      "paragraphs": [
        "Usiamo Google Analytics 4 per capire, in forma statistica aggregata, quali pagine vengono lette e come i visitatori arrivano al sito. Per questo servizio Google agisce come nostro responsabile del trattamento. Google Analytics viene caricato solo dopo il tuo consenso alle statistiche. Secondo Google, Google Analytics 4 non registra né conserva gli indirizzi IP.",
        "Usiamo anche Microsoft Clarity, anch'esso solo dopo il tuo consenso alle statistiche. Clarity registra come vengono usate le pagine (clic, scorrimento, movimenti del mouse e pagine viste) sotto forma di registrazioni di sessione e mappe di calore, per capire quali pagine sono difficili da usare. I testi della pagina e quelli che digiti vengono mascherati. Microsoft Corporation agisce come titolare autonomo per i dati di Clarity e può usarli anche per scopi propri, inclusa la pubblicità, come descritto nell'Informativa sulla privacy di Microsoft (https://privacy.microsoft.com/privacystatement). A Clarity viene comunicato che la memorizzazione per la pubblicità è rifiutata. Se revochi il consenso, Clarity viene informato e i suoi cookie su questo sito vengono cancellati."
      ],
      "table": {
        "headers": [
          "Nome",
          "Fornitore",
          "Finalità",
          "Durata"
        ],
        "rows": [
          [
            "_ga",
            "Google Analytics",
            "Distingue i visitatori (identificativo casuale)",
            "2 anni"
          ],
          [
            "_ga_8KNL5BGBB4",
            "Google Analytics",
            "Mantiene lo stato della sessione per la proprietà Analytics di questo sito",
            "2 anni"
          ],
          [
            "_clck",
            "Microsoft Clarity (prima parte)",
            "Conserva l'ID utente Clarity e le preferenze per questo sito",
            "Stabilita da Microsoft"
          ],
          [
            "_clsk",
            "Microsoft Clarity (prima parte)",
            "Collega le pagine viste in una visita in un'unica registrazione",
            "Stabilita da Microsoft"
          ],
          [
            "CLID",
            "Microsoft (terza parte)",
            "Registra la prima volta che Clarity ha visto questo browser su un sito che usa Clarity",
            "Stabilita da Microsoft"
          ],
          [
            "MUID",
            "Microsoft (terza parte)",
            "Identifica i browser sui siti Microsoft; usato da Microsoft per pubblicità, statistiche e funzionamento",
            "Stabilita da Microsoft"
          ],
          [
            "ANONCHK, MR, SM",
            "Microsoft (terza parte)",
            "Cookie tecnici usati da Microsoft per gestire e sincronizzare MUID",
            "Stabilita da Microsoft"
          ]
        ]
      }
    },
    {
      "title": "7. Widget di GetYourGuide (solo con consenso)",
      "paragraphs": [
        "Alcune pagine possono mostrare un elenco di tour di GetYourGuide (GetYourGuide Deutschland GmbH, Berlino, Germania), nostro partner di prenotazione per i tour. L'elenco e lo script di GetYourGuide vengono caricati solo se acconsenti; fino ad allora vedi un normale link.",
        "Una volta caricato, GetYourGuide salva nel browser identificativi come gyg_visitor_id (session storage, cancellato alla chiusura della scheda) e partner_id (local storage, conservato fino alla cancellazione dei dati del browser) e può impostare propri cookie. Servono ad attribuire le prenotazioni al nostro account partner, così riceviamo una commissione. Si applica l'informativa privacy e cookie di GetYourGuide.",
        "Se fai clic su un link di GetYourGuide, GetYourGuide registra il nostro ID partner sul proprio sito per attribuire la prenotazione."
      ]
    },
    {
      "title": "8. Pagamento dei biglietti (Bokun)",
      "paragraphs": [
        "Quando prenoti uno dei prodotti biglietto o la visita guidata in piccolo gruppo, prosegui sul checkout di Florence With Locals S.r.l. (Via Taddea 35/R, 50123 Firenze (FI), P.IVA IT07564730484) su widgets.bokun.io, basato sul sistema di prenotazione Bokun. I cookie usati su quelle pagine sono disciplinati dalle policy di quella società, non da questa."
      ]
    },
    {
      "title": "9. Impostazioni del browser",
      "paragraphs": [
        "Puoi anche cancellare o bloccare i cookie dalle impostazioni del browser. Se blocchi i cookie tecnici, la tua scelta sul consenso non può essere ricordata e il messaggio di consenso comparirà di nuovo."
      ]
    },
    {
      "title": "10. Modifiche a questa policy",
      "paragraphs": [
        "Aggiorniamo questa policy quando cambiano i cookie usati dal sito. Se aggiungiamo un nuovo partner che richiede consenso, il messaggio di consenso te lo chiederà di nuovo."
      ]
    }
  ],
  "contact": {
    "title": "Domande sui cookie?",
    "text": "Scrivi a Dhanushka Gunawardana all'indirizzo contact@florencewithlocals.com."
  }
};

const de: CookiesContent = {
  "meta": {
    "title": "Cookie-Richtlinie | Visit Uffizi",
    "description": "Welche Cookies und ähnlichen Technologien visituffizi.com verwendet, wer sie setzt, wie lange sie gespeichert werden und wie Sie Ihre Einwilligung ändern oder widerrufen."
  },
  "breadcrumb": "Cookie-Richtlinie",
  "h1": "Cookie-Richtlinie",
  "lastUpdated": "Zuletzt aktualisiert: 15. Dezember 2026",
  "sections": [
    {
      "title": "1. Verantwortlicher",
      "paragraphs": [
        "Diese Cookie-Richtlinie gilt für visituffizi.com, betrieben von Dhanushka Gunawardana, Florenz, Italien, dem Verantwortlichen. Kontakt: contact@florencewithlocals.com.",
        "Bitte lesen Sie sie zusammen mit unserer Datenschutzerklärung, die unseren Umgang mit personenbezogenen Daten allgemein erklärt."
      ]
    },
    {
      "title": "2. Was Cookies und ähnliche Technologien sind",
      "paragraphs": [
        "Cookies sind kleine Textdateien, die eine Website in Ihrem Browser speichert. Ähnliche Technologien sind Local Storage und Session Storage im Browser sowie kleine Anfragen (\"Pixel\") an den Server eines Anbieters. In dieser Richtlinie umfasst \"Cookies\" all diese Technologien.",
        "Technisch notwendige Cookies werden für den Betrieb der Website oder zum Speichern Ihrer Einwilligungsentscheidung benötigt und erfordern keine Einwilligung. Alle anderen (Statistik, Werbung und Partner-Widgets) werden nur mit Ihrer Einwilligung verwendet."
      ]
    },
    {
      "title": "3. So treffen, ändern oder widerrufen Sie Ihre Entscheidung",
      "paragraphs": [
        "Beim ersten Besuch aus dem EWR, dem Vereinigten Königreich oder der Schweiz erscheint eine Einwilligungsmeldung von Google. Googles Einwilligungsplattform ist von Google zertifiziert und nutzt das IAB Transparency and Consent Framework (TCF).",
        "Sie können zustimmen, ablehnen oder in den Optionen der Meldung nach Zweck und Anbieter auswählen. Ablehnen ist so einfach wie Zustimmen. Solange Sie nicht entschieden haben, und wenn Sie ablehnen oder die Meldung schließen, laden wir weder Google Analytics noch Microsoft Clarity noch Werbe-Cookies noch die GetYourGuide-Widgets.",
        "Sie können Ihre Entscheidung jederzeit über den Link \"Datenschutz- und Cookie-Einstellungen\" unten auf jeder Seite ändern oder widerrufen. Wenn Sie die Einwilligung zur Statistik widerrufen, werden die Cookies von Google Analytics und Microsoft Clarity dieser Website gelöscht. Der Widerruf berührt nicht die Rechtmäßigkeit der bis dahin erfolgten Verarbeitung.",
        "Bei Besuchen von außerhalb des EWR, des Vereinigten Königreichs und der Schweiz zeigt Google keine Einwilligungsmeldung an. In diesem Fall laden wir weder Google Analytics noch Microsoft Clarity noch die GetYourGuide-Widgets."
      ]
    },
    {
      "title": "4. Technisch notwendige Cookies (ohne Einwilligung)",
      "paragraphs": [
        "Sie werden von Googles Einwilligungsplattform und Werbeskript gesetzt, damit Ihre Entscheidung gespeichert wird und die Einwilligungsmeldung funktioniert."
      ],
      "table": {
        "headers": [
          "Name",
          "Anbieter",
          "Zweck",
          "Speicherdauer"
        ],
        "rows": [
          [
            "FCCDCF (Cookie)",
            "Google (Einwilligungsplattform)",
            "Speichert Ihre Einwilligungsentscheidungen (TCF-Einwilligungsstring)",
            "13 Monate"
          ],
          [
            "FCNEC (Cookie)",
            "Google (Einwilligungsplattform)",
            "Von Googles Einwilligungsplattform verwendet; Google ordnet den Zweck der Analyse der Einwilligungsmeldung zu",
            "1 Jahr"
          ],
          [
            "google_auto_fc_cmp_setting, google_adsense_settings (Local Storage)",
            "Google",
            "Einstellungen der Einwilligungs- und Werbeskripte von Google",
            "Bis Sie Ihre Browserdaten löschen"
          ]
        ]
      }
    },
    {
      "title": "5. Werbe-Cookies: Google AdSense (nur mit Einwilligung)",
      "paragraphs": [
        "Die Website zeigt Anzeigen von Google AdSense. Google Ireland Limited und Google LLC verwenden diese Cookies als eigenständige Verantwortliche, um Anzeigen auszuliefern und zu messen, sie – wenn Sie es erlauben – zu personalisieren und Betrug zu verhindern. Ohne Ihre Einwilligung kann Google weiterhin nicht personalisierte \"eingeschränkte Anzeigen\" ausliefern, die laut Google keine Cookies zu Werbezwecken verwenden.",
        "Wie Google Daten auf Partnerwebsites nutzt: https://policies.google.com/technologies/partner-sites"
      ],
      "table": {
        "headers": [
          "Name",
          "Anbieter",
          "Zweck",
          "Speicherdauer"
        ],
        "rows": [
          [
            "__gads",
            "Google AdSense",
            "Auslieferung und Messung von Anzeigen, Frequenzbegrenzung",
            "13 Monate"
          ],
          [
            "__gpi",
            "Google AdSense",
            "Auslieferung und Messung von Anzeigen",
            "13 Monate"
          ],
          [
            "__eoi",
            "Google AdSense",
            "Sicherheit: Verhinderung von Anzeigenbetrug und Missbrauch",
            "6 Monate"
          ],
          [
            "Cookies auf Google-Domains (z. B. \"id\" und \"test_cookie\" auf doubleclick.net)",
            "Google",
            "Werbung, Messung und Betrugsprävention",
            "\"id\": 13 Monate im EWR/UK; \"test_cookie\": 15 Minuten"
          ]
        ]
      }
    },
    {
      "title": "6. Statistik-Cookies: Google Analytics 4 und Microsoft Clarity (nur mit Einwilligung)",
      "paragraphs": [
        "Wir nutzen Google Analytics 4, um in zusammengefassten Statistiken zu sehen, welche Seiten gelesen werden und wie Besucher die Website finden. Google ist für diesen Dienst unser Auftragsverarbeiter. Google Analytics wird erst nach Ihrer Einwilligung zur Statistik geladen. Laut Google protokolliert und speichert Google Analytics 4 keine IP-Adressen.",
        "Wir nutzen außerdem Microsoft Clarity, ebenfalls erst nach Ihrer Einwilligung zur Statistik. Clarity zeichnet auf, wie die Seiten genutzt werden (Klicks, Scrollen, Mausbewegungen und aufgerufene Seiten), als Sitzungsaufzeichnungen und Heatmaps, damit wir schwer bedienbare Seiten erkennen. Texte auf der Seite und von Ihnen eingegebene Texte werden maskiert. Microsoft Corporation ist für die Clarity-Daten eigenständiger Verantwortlicher und kann sie auch für eigene Zwecke nutzen, einschließlich Werbung, wie in der Microsoft-Datenschutzerklärung beschrieben (https://privacy.microsoft.com/privacystatement). Clarity wird mitgeteilt, dass die Speicherung für Werbung abgelehnt ist. Wenn Sie die Einwilligung widerrufen, wird Clarity informiert und seine Cookies auf dieser Website werden gelöscht."
      ],
      "table": {
        "headers": [
          "Name",
          "Anbieter",
          "Zweck",
          "Speicherdauer"
        ],
        "rows": [
          [
            "_ga",
            "Google Analytics",
            "Unterscheidet Besucher (zufällige Kennung)",
            "2 Jahre"
          ],
          [
            "_ga_8KNL5BGBB4",
            "Google Analytics",
            "Speichert den Sitzungsstatus für die Analytics-Property dieser Website",
            "2 Jahre"
          ],
          [
            "_clck",
            "Microsoft Clarity (Erstanbieter)",
            "Speichert die Clarity-Nutzer-ID und Einstellungen für diese Website",
            "Von Microsoft festgelegt"
          ],
          [
            "_clsk",
            "Microsoft Clarity (Erstanbieter)",
            "Verbindet die bei einem Besuch aufgerufenen Seiten zu einer Aufzeichnung",
            "Von Microsoft festgelegt"
          ],
          [
            "CLID",
            "Microsoft (Drittanbieter)",
            "Speichert, wann Clarity diesen Browser erstmals auf einer Clarity-Website gesehen hat",
            "Von Microsoft festgelegt"
          ],
          [
            "MUID",
            "Microsoft (Drittanbieter)",
            "Erkennt Browser auf Microsoft-Websites; von Microsoft für Werbung, Statistik und Betrieb genutzt",
            "Von Microsoft festgelegt"
          ],
          [
            "ANONCHK, MR, SM",
            "Microsoft (Drittanbieter)",
            "Technische Cookies, mit denen Microsoft MUID verwaltet und synchronisiert",
            "Von Microsoft festgelegt"
          ]
        ]
      }
    },
    {
      "title": "7. GetYourGuide-Widgets (nur mit Einwilligung)",
      "paragraphs": [
        "Einige Seiten können eine Tourliste von GetYourGuide (GetYourGuide Deutschland GmbH, Berlin, Deutschland), unserem Buchungspartner für Touren, anzeigen. Die Liste und das Skript von GetYourGuide werden nur mit Ihrer Einwilligung geladen; bis dahin sehen Sie einen normalen Link.",
        "Nach dem Laden speichert GetYourGuide Kennungen in Ihrem Browser, etwa gyg_visitor_id (Session Storage, beim Schließen des Tabs gelöscht) und partner_id (Local Storage, bis Sie Ihre Browserdaten löschen), und kann eigene Cookies setzen. Sie ordnen Buchungen unserem Partnerkonto zu, damit wir eine Provision erhalten. Es gilt die Datenschutz- und Cookie-Richtlinie von GetYourGuide.",
        "Wenn Sie auf einen GetYourGuide-Link klicken, erfasst GetYourGuide auf seiner eigenen Website unsere Partner-ID, um die Buchung zuzuordnen."
      ]
    },
    {
      "title": "8. Ticketkauf (Bokun)",
      "paragraphs": [
        "Wenn Sie eines der Ticketprodukte oder die Kleingruppen-Führung buchen, gelangen Sie zum Checkout von Florence With Locals S.r.l. (Via Taddea 35/R, 50123 Florenz (FI), Italien, USt-IdNr. IT07564730484) auf widgets.bokun.io, der auf dem Buchungssystem Bokun läuft. Für die dort verwendeten Cookies gelten die Richtlinien dieses Unternehmens, nicht diese."
      ]
    },
    {
      "title": "9. Browsereinstellungen",
      "paragraphs": [
        "Sie können Cookies auch in Ihren Browsereinstellungen löschen oder blockieren. Wenn Sie technisch notwendige Cookies blockieren, kann Ihre Entscheidung nicht gespeichert werden und die Einwilligungsmeldung erscheint erneut."
      ]
    },
    {
      "title": "10. Änderungen dieser Richtlinie",
      "paragraphs": [
        "Wir aktualisieren diese Richtlinie, wenn sich die Cookies auf der Website ändern. Kommt ein neuer Partner hinzu, der eine Einwilligung erfordert, fragt die Einwilligungsmeldung Sie erneut."
      ]
    }
  ],
  "contact": {
    "title": "Fragen zu Cookies?",
    "text": "Schreiben Sie an Dhanushka Gunawardana unter contact@florencewithlocals.com."
  }
};

const fr: CookiesContent = {
  "meta": {
    "title": "Politique relative aux cookies | Visit Uffizi",
    "description": "Quels cookies et technologies similaires visituffizi.com utilise, qui les dépose, leur durée et comment modifier ou retirer votre consentement."
  },
  "breadcrumb": "Politique relative aux cookies",
  "h1": "Politique relative aux cookies",
  "lastUpdated": "Dernière mise à jour : 15 décembre 2026",
  "sections": [
    {
      "title": "1. Responsable du traitement",
      "paragraphs": [
        "Cette politique s'applique à visituffizi.com, exploité par Dhanushka Gunawardana, Florence, Italie, responsable du traitement. Contact : contact@florencewithlocals.com.",
        "Elle se lit avec notre Politique de confidentialité, qui explique comment nous traitons les données personnelles en général."
      ]
    },
    {
      "title": "2. Ce que sont les cookies et technologies similaires",
      "paragraphs": [
        "Les cookies sont de petits fichiers texte qu'un site enregistre dans votre navigateur. Les technologies similaires comprennent le stockage local et le stockage de session du navigateur ainsi que de petites requêtes (« pixels ») envoyées au serveur d'un fournisseur. Dans cette politique, « cookies » désigne l'ensemble de ces technologies.",
        "Les cookies techniques sont nécessaires au fonctionnement du site ou à la mémorisation de votre choix de consentement et ne requièrent pas de consentement. Tous les autres (mesure d'audience, publicité et widgets de partenaires) ne sont utilisés qu'avec votre accord."
      ]
    },
    {
      "title": "3. Comment choisir, modifier ou retirer votre consentement",
      "paragraphs": [
        "Lors de votre première visite depuis l'EEE, le Royaume-Uni ou la Suisse, un message de consentement de Google s'affiche. La plateforme de consentement de Google est certifiée par Google et utilise l'IAB Transparency and Consent Framework (TCF).",
        "Vous pouvez accepter, refuser ou choisir par finalité et par partenaire dans les options du message. Refuser est aussi simple qu'accepter. Tant que vous n'avez pas choisi, et si vous refusez ou fermez le message, nous ne chargeons ni Google Analytics, ni Microsoft Clarity, ni cookies publicitaires, ni les widgets GetYourGuide.",
        "Vous pouvez modifier ou retirer votre choix à tout moment avec le lien « Paramètres de confidentialité et cookies » en bas de chaque page. Si vous retirez votre consentement à la mesure d'audience, les cookies Google Analytics et Microsoft Clarity de ce site sont supprimés. Le retrait ne remet pas en cause le traitement effectué auparavant.",
        "Si vous visitez le site depuis l'extérieur de l'EEE, du Royaume-Uni et de la Suisse, Google n'affiche pas de message de consentement. Dans ce cas, nous ne chargeons ni Google Analytics, ni Microsoft Clarity, ni les widgets GetYourGuide."
      ]
    },
    {
      "title": "4. Cookies techniques (sans consentement)",
      "paragraphs": [
        "Ils sont déposés par la plateforme de consentement et le script publicitaire de Google afin de mémoriser votre choix et de faire fonctionner le message de consentement."
      ],
      "table": {
        "headers": [
          "Nom",
          "Fournisseur",
          "Finalité",
          "Durée"
        ],
        "rows": [
          [
            "FCCDCF (cookie)",
            "Google (plateforme de consentement)",
            "Enregistre vos choix de consentement (chaîne de consentement TCF)",
            "13 mois"
          ],
          [
            "FCNEC (cookie)",
            "Google (plateforme de consentement)",
            "Utilisé par la plateforme de consentement de Google ; Google classe sa finalité comme mesure d'audience du message de consentement",
            "1 an"
          ],
          [
            "google_auto_fc_cmp_setting, google_adsense_settings (stockage local)",
            "Google",
            "Paramètres des scripts de consentement et de publicité de Google",
            "Jusqu'à l'effacement des données du navigateur"
          ]
        ]
      }
    },
    {
      "title": "5. Cookies publicitaires : Google AdSense (uniquement avec consentement)",
      "paragraphs": [
        "Le site affiche des annonces Google AdSense. Google Ireland Limited et Google LLC utilisent ces cookies en tant que responsables indépendants pour diffuser et mesurer les annonces, les personnaliser si vous l'acceptez et prévenir la fraude. Sans votre consentement, Google peut encore afficher des « annonces limitées » non personnalisées qui, selon Google, n'utilisent pas de cookies à des fins publicitaires.",
        "Comment Google utilise les données sur les sites partenaires : https://policies.google.com/technologies/partner-sites"
      ],
      "table": {
        "headers": [
          "Nom",
          "Fournisseur",
          "Finalité",
          "Durée"
        ],
        "rows": [
          [
            "__gads",
            "Google AdSense",
            "Diffusion et mesure des annonces, limitation de la fréquence",
            "13 mois"
          ],
          [
            "__gpi",
            "Google AdSense",
            "Diffusion et mesure des annonces",
            "13 mois"
          ],
          [
            "__eoi",
            "Google AdSense",
            "Sécurité : prévention de la fraude et des abus publicitaires",
            "6 mois"
          ],
          [
            "Cookies sur des domaines Google (p. ex. « id » et « test_cookie » sur doubleclick.net)",
            "Google",
            "Publicité, mesure et prévention de la fraude",
            "« id » : 13 mois dans l'EEE/au Royaume-Uni ; « test_cookie » : 15 minutes"
          ]
        ]
      }
    },
    {
      "title": "6. Cookies de mesure d'audience : Google Analytics 4 et Microsoft Clarity (uniquement avec consentement)",
      "paragraphs": [
        "Nous utilisons Google Analytics 4 pour savoir, sous forme de statistiques agrégées, quelles pages sont lues et comment les visiteurs trouvent le site. Pour ce service, Google agit en tant que sous-traitant. Google Analytics n'est chargé qu'après votre consentement à la mesure d'audience. Selon Google, Google Analytics 4 n'enregistre ni ne stocke les adresses IP.",
        "Nous utilisons aussi Microsoft Clarity, également uniquement après votre consentement à la mesure d'audience. Clarity enregistre l'utilisation des pages (clics, défilement, mouvements de souris et pages consultées) sous forme d'enregistrements de session et de cartes de chaleur, afin de repérer les pages difficiles à utiliser. Les textes de la page et ceux que vous saisissez sont masqués. Microsoft Corporation agit en tant que responsable indépendant pour les données Clarity et peut aussi les utiliser à ses propres fins, y compris la publicité, comme décrit dans la Déclaration de confidentialité de Microsoft (https://privacy.microsoft.com/privacystatement). Clarity est informé que le stockage à des fins publicitaires est refusé. Si vous retirez votre consentement, Clarity en est informé et ses cookies sur ce site sont supprimés."
      ],
      "table": {
        "headers": [
          "Nom",
          "Fournisseur",
          "Finalité",
          "Durée"
        ],
        "rows": [
          [
            "_ga",
            "Google Analytics",
            "Distingue les visiteurs (identifiant aléatoire)",
            "2 ans"
          ],
          [
            "_ga_8KNL5BGBB4",
            "Google Analytics",
            "Conserve l'état de la session pour la propriété Analytics de ce site",
            "2 ans"
          ],
          [
            "_clck",
            "Microsoft Clarity (internes)",
            "Conserve l'identifiant utilisateur Clarity et les préférences pour ce site",
            "Fixée par Microsoft"
          ],
          [
            "_clsk",
            "Microsoft Clarity (internes)",
            "Relie les pages vues pendant une visite en un seul enregistrement",
            "Fixée par Microsoft"
          ],
          [
            "CLID",
            "Microsoft (tiers)",
            "Enregistre la première fois que Clarity a vu ce navigateur sur un site utilisant Clarity",
            "Fixée par Microsoft"
          ],
          [
            "MUID",
            "Microsoft (tiers)",
            "Identifie les navigateurs sur les sites Microsoft ; utilisé par Microsoft pour la publicité, la mesure d'audience et le fonctionnement",
            "Fixée par Microsoft"
          ],
          [
            "ANONCHK, MR, SM",
            "Microsoft (tiers)",
            "Cookies techniques utilisés par Microsoft pour gérer et synchroniser MUID",
            "Fixée par Microsoft"
          ]
        ]
      }
    },
    {
      "title": "7. Widgets GetYourGuide (uniquement avec consentement)",
      "paragraphs": [
        "Certaines pages peuvent afficher une liste de visites de GetYourGuide (GetYourGuide Deutschland GmbH, Berlin, Allemagne), notre partenaire de réservation pour les visites. La liste et le script de GetYourGuide ne sont chargés qu'avec votre consentement ; d'ici là, vous voyez un simple lien.",
        "Une fois chargé, GetYourGuide enregistre des identifiants dans votre navigateur, comme gyg_visitor_id (stockage de session, effacé à la fermeture de l'onglet) et partner_id (stockage local, conservé jusqu'à l'effacement des données du navigateur), et peut déposer ses propres cookies. Ils servent à attribuer les réservations à notre compte partenaire afin que nous percevions une commission. La politique de confidentialité et de cookies de GetYourGuide s'applique.",
        "Si vous cliquez sur un lien GetYourGuide, GetYourGuide enregistre notre identifiant partenaire sur son propre site pour attribuer la réservation."
      ]
    },
    {
      "title": "8. Achat des billets (Bokun)",
      "paragraphs": [
        "Lorsque vous réservez l'un des billets ou la visite guidée en petit groupe, vous poursuivez sur la page de commande de Florence With Locals S.r.l. (Via Taddea 35/R, 50123 Florence (FI), Italie, n° TVA IT07564730484) sur widgets.bokun.io, qui utilise le système de réservation Bokun. Les cookies utilisés sur ces pages relèvent des politiques de cette société, pas de celle-ci."
      ]
    },
    {
      "title": "9. Paramètres du navigateur",
      "paragraphs": [
        "Vous pouvez aussi supprimer ou bloquer les cookies dans les paramètres de votre navigateur. Si vous bloquez les cookies techniques, votre choix ne pourra pas être mémorisé et le message de consentement s'affichera de nouveau."
      ]
    },
    {
      "title": "10. Modifications de cette politique",
      "paragraphs": [
        "Nous mettons cette politique à jour lorsque les cookies du site changent. Si nous ajoutons un nouveau partenaire nécessitant un consentement, le message de consentement vous le redemandera."
      ]
    }
  ],
  "contact": {
    "title": "Des questions sur les cookies ?",
    "text": "Écrivez à Dhanushka Gunawardana à contact@florencewithlocals.com."
  }
};

const es: CookiesContent = {
  "meta": {
    "title": "Política de Cookies | Visit Uffizi",
    "description": "Qué cookies y tecnologías similares usa visituffizi.com, quién las instala, cuánto duran y cómo cambiar o retirar tu consentimiento."
  },
  "breadcrumb": "Política de Cookies",
  "h1": "Política de Cookies",
  "lastUpdated": "Última actualización: 15 de diciembre de 2026",
  "sections": [
    {
      "title": "1. Responsable",
      "paragraphs": [
        "Esta política de cookies se aplica a visituffizi.com, gestionado por Dhanushka Gunawardana, Florencia, Italia, responsable del tratamiento. Contacto: contact@florencewithlocals.com.",
        "Léela junto con nuestra Política de Privacidad, que explica cómo tratamos los datos personales en general."
      ]
    },
    {
      "title": "2. Qué son las cookies y tecnologías similares",
      "paragraphs": [
        "Las cookies son pequeños archivos de texto que un sitio web guarda en tu navegador. Tecnologías similares son el almacenamiento local y de sesión del navegador y pequeñas solicitudes (\"píxeles\") enviadas al servidor de un proveedor. En esta política, \"cookies\" incluye todas ellas.",
        "Las cookies técnicas son necesarias para que el sitio funcione o para recordar tu decisión sobre el consentimiento y no requieren consentimiento. Todas las demás (analíticas, publicitarias y widgets de socios) solo se usan si aceptas."
      ]
    },
    {
      "title": "3. Cómo elegir, cambiar o retirar el consentimiento",
      "paragraphs": [
        "En tu primera visita desde el EEE, el Reino Unido o Suiza aparece un mensaje de consentimiento de Google. La plataforma de consentimiento de Google está certificada por Google y utiliza el IAB Transparency and Consent Framework (TCF).",
        "Puedes aceptar, rechazar o elegir por finalidad y por proveedor en las opciones del mensaje. Rechazar es tan fácil como aceptar. Hasta que elijas, y si rechazas o cierras el mensaje, no cargamos Google Analytics, Microsoft Clarity, cookies publicitarias ni los widgets de GetYourGuide.",
        "Puedes cambiar o retirar tu decisión en cualquier momento con el enlace \"Configuración de privacidad y cookies\" al pie de cada página. Si retiras el consentimiento a la analítica, se eliminan las cookies de Google Analytics y Microsoft Clarity de este sitio. La retirada no afecta al tratamiento realizado antes.",
        "Si visitas el sitio desde fuera del EEE, el Reino Unido y Suiza, Google no muestra el mensaje de consentimiento. En ese caso no cargamos Google Analytics, Microsoft Clarity ni los widgets de GetYourGuide."
      ]
    },
    {
      "title": "4. Cookies técnicas (sin consentimiento)",
      "paragraphs": [
        "Las instalan la plataforma de consentimiento y el script publicitario de Google para recordar tu decisión y hacer funcionar el mensaje de consentimiento."
      ],
      "table": {
        "headers": [
          "Nombre",
          "Proveedor",
          "Finalidad",
          "Duración"
        ],
        "rows": [
          [
            "FCCDCF (cookie)",
            "Google (plataforma de consentimiento)",
            "Guarda tus decisiones de consentimiento (cadena de consentimiento TCF)",
            "13 meses"
          ],
          [
            "FCNEC (cookie)",
            "Google (plataforma de consentimiento)",
            "La usa la plataforma de consentimiento de Google; Google clasifica su finalidad como analítica del mensaje de consentimiento",
            "1 año"
          ],
          [
            "google_auto_fc_cmp_setting, google_adsense_settings (almacenamiento local)",
            "Google",
            "Ajustes de los scripts de consentimiento y publicidad de Google",
            "Hasta que borres los datos del navegador"
          ]
        ]
      }
    },
    {
      "title": "5. Cookies publicitarias: Google AdSense (solo con consentimiento)",
      "paragraphs": [
        "El sitio muestra anuncios de Google AdSense. Google Ireland Limited y Google LLC usan estas cookies como responsables independientes para mostrar y medir anuncios, personalizarlos si lo permites y prevenir el fraude. Si no consientes, Google puede seguir mostrando \"anuncios limitados\" no personalizados que, según Google, no usan cookies con fines publicitarios.",
        "Cómo usa Google los datos en sitios asociados: https://policies.google.com/technologies/partner-sites"
      ],
      "table": {
        "headers": [
          "Nombre",
          "Proveedor",
          "Finalidad",
          "Duración"
        ],
        "rows": [
          [
            "__gads",
            "Google AdSense",
            "Publicación y medición de anuncios, límite de frecuencia",
            "13 meses"
          ],
          [
            "__gpi",
            "Google AdSense",
            "Publicación y medición de anuncios",
            "13 meses"
          ],
          [
            "__eoi",
            "Google AdSense",
            "Seguridad: prevención de fraude y abuso publicitario",
            "6 meses"
          ],
          [
            "Cookies en dominios de Google (p. ej. \"id\" y \"test_cookie\" en doubleclick.net)",
            "Google",
            "Publicidad, medición y prevención del fraude",
            "\"id\": 13 meses en el EEE/Reino Unido; \"test_cookie\": 15 minutos"
          ]
        ]
      }
    },
    {
      "title": "6. Cookies analíticas: Google Analytics 4 y Microsoft Clarity (solo con consentimiento)",
      "paragraphs": [
        "Usamos Google Analytics 4 para ver, en estadísticas agregadas, qué páginas se leen y cómo llegan los visitantes al sitio. Google actúa como nuestro encargado del tratamiento para este servicio. Google Analytics solo se carga después de tu consentimiento a la analítica. Según Google, Google Analytics 4 no registra ni almacena direcciones IP.",
        "También usamos Microsoft Clarity, igualmente solo después de tu consentimiento a la analítica. Clarity registra cómo se usan las páginas (clics, desplazamiento, movimientos del ratón y páginas vistas) como grabaciones de sesión y mapas de calor, para detectar las páginas difíciles de usar. Los textos de la página y los que escribes se ocultan. Microsoft Corporation actúa como responsable independiente de los datos de Clarity y puede usarlos también para sus propios fines, incluida la publicidad, según la Declaración de privacidad de Microsoft (https://privacy.microsoft.com/privacystatement). A Clarity se le comunica que el almacenamiento con fines publicitarios está rechazado. Si retiras el consentimiento, Clarity es informado y sus cookies en este sitio se eliminan."
      ],
      "table": {
        "headers": [
          "Nombre",
          "Proveedor",
          "Finalidad",
          "Duración"
        ],
        "rows": [
          [
            "_ga",
            "Google Analytics",
            "Distingue a los visitantes (identificador aleatorio)",
            "2 años"
          ],
          [
            "_ga_8KNL5BGBB4",
            "Google Analytics",
            "Mantiene el estado de la sesión para la propiedad de Analytics de este sitio",
            "2 años"
          ],
          [
            "_clck",
            "Microsoft Clarity (propias)",
            "Guarda el ID de usuario de Clarity y las preferencias para este sitio",
            "Fijada por Microsoft"
          ],
          [
            "_clsk",
            "Microsoft Clarity (propias)",
            "Une las páginas vistas en una visita en una sola grabación",
            "Fijada por Microsoft"
          ],
          [
            "CLID",
            "Microsoft (de terceros)",
            "Registra la primera vez que Clarity vio este navegador en un sitio que usa Clarity",
            "Fijada por Microsoft"
          ],
          [
            "MUID",
            "Microsoft (de terceros)",
            "Identifica navegadores en los sitios de Microsoft; Microsoft lo usa para publicidad, analítica y funcionamiento",
            "Fijada por Microsoft"
          ],
          [
            "ANONCHK, MR, SM",
            "Microsoft (de terceros)",
            "Cookies técnicas que Microsoft usa para gestionar y sincronizar MUID",
            "Fijada por Microsoft"
          ]
        ]
      }
    },
    {
      "title": "7. Widgets de GetYourGuide (solo con consentimiento)",
      "paragraphs": [
        "Algunas páginas pueden mostrar una lista de tours de GetYourGuide (GetYourGuide Deutschland GmbH, Berlín, Alemania), nuestro socio de reservas para tours. La lista y el script de GetYourGuide solo se cargan si das tu consentimiento; hasta entonces ves un enlace normal.",
        "Una vez cargado, GetYourGuide guarda identificadores en tu navegador, como gyg_visitor_id (almacenamiento de sesión, se borra al cerrar la pestaña) y partner_id (almacenamiento local, se conserva hasta que borres los datos del navegador), y puede instalar sus propias cookies. Sirven para atribuir las reservas a nuestra cuenta de socio y que recibamos una comisión. Se aplica la política de privacidad y cookies de GetYourGuide.",
        "Si haces clic en un enlace de GetYourGuide, GetYourGuide registra nuestro ID de socio en su propio sitio para atribuir la reserva."
      ]
    },
    {
      "title": "8. Compra de entradas (Bokun)",
      "paragraphs": [
        "Cuando reservas uno de los productos de entrada o la visita guiada en grupo reducido, continúas en el proceso de compra de Florence With Locals S.r.l. (Via Taddea 35/R, 50123 Florencia (FI), Italia, NIF-IVA IT07564730484) en widgets.bokun.io, basado en el sistema de reservas Bokun. Las cookies usadas en esas páginas se rigen por las políticas de esa empresa, no por esta."
      ]
    },
    {
      "title": "9. Configuración del navegador",
      "paragraphs": [
        "También puedes borrar o bloquear cookies en la configuración de tu navegador. Si bloqueas las cookies técnicas, no se podrá recordar tu decisión y el mensaje de consentimiento volverá a aparecer."
      ]
    },
    {
      "title": "10. Cambios en esta política",
      "paragraphs": [
        "Actualizamos esta política cuando cambian las cookies del sitio. Si añadimos un nuevo socio que requiere consentimiento, el mensaje de consentimiento te lo volverá a preguntar."
      ]
    }
  ],
  "contact": {
    "title": "¿Preguntas sobre cookies?",
    "text": "Escribe a Dhanushka Gunawardana a contact@florencewithlocals.com."
  }
};

const cookiesTranslations: Record<string, CookiesContent> = {
  en,
  it,
  de,
  fr,
  es,
};

export function getCookiesContent(locale: string): CookiesContent {
  return cookiesTranslations[locale] || en;
}
