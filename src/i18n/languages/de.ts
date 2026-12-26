import Key from "../i18nKey";
import type { Translation } from "../translation";

export const de: Translation = {
	[Key.home]: "Startseite",
	[Key.about]: "Über",
	[Key.archive]: "Archiv",
	[Key.search]: "Suche",
	[Key.feedback]: "Feedback",
	[Key.other]: "Sonstiges",

	// Übersetzungspanel-Titel
	[Key.translateHeader]: "Sprache auswählen",

	// Titel der Navigationsleiste
	[Key.navLinks]: "Links",
	[Key.navMy]: "Mein",
	[Key.navAbout]: "Über",
	[Key.sponsors]: "Sponsoren",
	[Key.navOthers]: "Andere",

	[Key.tags]: "Schlagwörter",
	[Key.categories]: "Kategorien",
	[Key.recentPosts]: "Letzte Beiträge",

	// Inhaltsverzeichnis
	[Key.tocTitle]: "Inhaltsverzeichnis",

	// Ankündigung
	[Key.announcement]: "Ankündigung",
	[Key.announcementClose]: "Schließen",

	[Key.dailyQuote]: "Tageszitat",

	[Key.comments]: "Kommentare",
	[Key.friends]: "Freunde",
	[Key.friendsSubtitle]: "Entdecke weitere tolle Websites",
	[Key.friendsSearchPlaceholder]: "Name oder Beschreibung suchen...",
	[Key.friendsFilterAll]: "Alle",
	[Key.friendsNoResults]: "Keine passenden Freunde gefunden",
	[Key.friendsVisit]: "Besuchen",
	[Key.friendsCopyLink]: "Link kopieren",
	[Key.friendsTags]: "Schlagwörter",
	[Key.friendsNoticeTitle]: "Hinweise",
	[Key.friendsNoticeReciprocal]:
		"Bitte fügen Sie diese Website zuerst zu Ihrer Freundeseite hinzu, wir fügen Ihre nach Bestätigung hinzu.",
	[Key.friendsNoticeMaintenance]:
		"Friendlinks, die längere Zeit nicht erreichbar sind oder illegale Inhalte enthalten, werden entfernt.",
	[Key.friendsNoticeContent]:
		"Der Inhalt muss positiv sein und darf keine illegalen Inhalte wie Pornografie, Reaktionäres oder Gewalt enthalten.",
	[Key.friendsNoticeHttps]:
		"HTTPS-Unterstützung, eigener Inhalt, erreichbar und regelmäßig aktualisiert.",
	[Key.friendsApplyTemplate]: "Freundschaftslink-Anwendungsvorlage",
	[Key.friendsApplyHint]:
		"Bitte hinterlassen Sie einen Kommentar unten, um einen Freundschaftslink zu beantragen, und verwenden Sie das folgende Format:",
	[Key.untitled]: "Ohne Titel",
	[Key.uncategorized]: "Nicht kategorisiert",
	[Key.noTags]: "Keine Schlagwörter",
	[Key.showAllTags]: "Alle Schlagwörter anzeigen",
	[Key.hideAllTags]: "Alle Schlagwörter ausblenden",

	[Key.wordCount]: "Wort",
	[Key.wordsCount]: "Wörter",
	[Key.minuteCount]: "Minute",
	[Key.minutesCount]: "Minuten",
	[Key.postCount]: "Beitrag",
	[Key.postsCount]: "Beiträge",

	[Key.appearance]: "Darstellung",
	[Key.themeSwitch]: "Thema wechseln",
	[Key.themeColor]: "Theme-Farbe",
	[Key.sakuraEffect]: "Kirschblüten-Effekt",
	[Key.wavesEffect]: "Welleneffekt",
	[Key.wavesPerformanceMode]: "Leistungsmodus",
	[Key.homeText]: "Banner-Anzeige",

	[Key.lightMode]: "Hell",
	[Key.darkMode]: "Dunkel",
	[Key.systemMode]: "System",

	[Key.more]: "Mehr",
	[Key.collapse]: "Einklappen",

	[Key.author]: "Autor",
	[Key.publishedAt]: "Veröffentlicht am",
	[Key.license]: "Lizenz",
	[Key.anime]: "Anime",
	[Key.diary]: "Tagebuch",

	// Anime-Seite
	[Key.animeSubtitle]: "Dokumentiere meine Anime-Reise",
	[Key.animeStatusWatching]: "Schaut",
	[Key.animeStatusCompleted]: "Gesehen",
	[Key.animeStatusPlanned]: "Geplant zu schauen",
	[Key.animeStatusOnHold]: "Pausiert",
	[Key.animeStatusDropped]: "Abgebrochen",
	[Key.animeFilterAll]: "Alle",
	[Key.animeYear]: "Jahr",
	[Key.animeStudio]: "Studio",
	[Key.animeEmpty]: "Keine Anime-Daten verfügbar",
	[Key.animeEmptyBangumi]:
		"Bitte überprüfe die Bangumi-Konfiguration oder die Netzwerkverbindung",
	[Key.animeEmptyBilibili]:
		"Bilibili-Daten sind leer. Bitte führe `pnpm run update-bilibili` aus, um Daten zu erhalten",
	[Key.animeSetBangumiUserId]:
		"Bitte setze deine Bangumi-Benutzer-ID in der Datei src/config/user.ts",
	[Key.animeSetBilibiliVmId]:
		"Bitte setze deine Bilibili-vmID in der Datei src/config/user.ts",
	[Key.animeEmptyLocal]:
		"Bitte füge Anime-Informationen in der Datei src/config/user/anime-data.ts hinzu",
	[Key.animeFilterEmpty]: "Keine Anime in dieser Kategorie gefunden",

	// Tagebuch-Seite
	[Key.diarySubtitle]: "Teile das Leben, jederzeit und überall",
	[Key.diaryCount]: "Tagebucheinträge",
	[Key.diaryReply]: "Antworten",
	[Key.diaryMinutesAgo]: "Minuten her",
	[Key.diaryHoursAgo]: "Stunden her",
	[Key.diaryDaysAgo]: "Tagen her",

	// 404-Seite
	[Key.notFound]: "404",
	[Key.notFoundTitle]: "Seite nicht gefunden",
	[Key.notFoundDescription]:
		"Entschuldigung, die von Ihnen besuchte Seite existiert nicht oder wurde verschoben.",
	[Key.backToHome]: "Zurück zur Startseite",

	// Musikplayer
	[Key.musicPlayer]: "Musikplayer",
	[Key.musicPlayerPause]: "Pause",
	[Key.musicPlayerPlay]: "Abspielen",
	[Key.musicPlayerPrevious]: "Vorheriger",
	[Key.musicPlayerNext]: "Nächster",
	[Key.musicPlayerShuffle]: "Zufallswiedergabe",
	[Key.musicPlayerRepeat]: "Alle wiederholen",
	[Key.musicPlayerRepeatOne]: "Einen wiederholen",
	[Key.musicPlayerVolume]: "Lautstärkeregelung",
	[Key.musicPlayerMute]: "Stummschalten",
	[Key.musicPlayerUnmute]: "Stummschaltung aufheben",
	[Key.musicPlayerProgress]: "Wiedergabefortschritt",
	[Key.musicPlayerCover]: "Cover",
	[Key.musicPlayerPlaylist]: "Wiedergabeliste",
	[Key.musicPlayerLoading]: "Laden...",
	[Key.musicPlayerErrorPlaylist]: "Wiedergabeliste konnte nicht geladen werden",
	[Key.musicPlayerErrorSong]:
		"Aktueller Song konnte nicht geladen werden, nächster wird versucht",
	[Key.musicPlayerErrorEmpty]: "Keine verfügbaren Songs in der Wiedergabeliste",
	[Key.musicPlayerErrorCoverCORS]:
		"Cover-Einbettung durch CORS-Richtlinie blockiert. Audio-Download ist nicht betroffen.",
	[Key.musicPlayerLyricsShow]: "Liedtext anzeigen",
	[Key.musicPlayerLyricsHide]: "Liedtext ausblenden",
	[Key.musicPlayerNoLyrics]: "Kein Liedtext verfügbar",
	[Key.musicPlayerLocateCurrent]: "Zum aktuellen Titel",
	[Key.musicPlayerDownload]: "Herunterladen",
	[Key.musicPlayerSettings]: "Player-Einstellungen",
	[Key.musicPlayerSettingsId]: "ID",
	[Key.musicPlayerSettingsServer]: "Musikserver",
	[Key.musicPlayerSettingsType]: "Typ",
	[Key.musicPlayerSettingsConfirm]: "Bestätigen",
	[Key.musicPlayerSettingsCancel]: "Abbrechen",
	[Key.musicPlayerSettingsMode]: "Modus",
	[Key.musicPlayerModeLocal]: "Lokaler Modus",
	[Key.musicPlayerModeOnline]: "Online-Modus",
	[Key.musicPlayerServerNetease]: "NetEase Cloud",
	[Key.musicPlayerServerTencent]: "QQ Music",
	[Key.musicPlayerServerKugou]: "Kugou Music",
	[Key.musicPlayerTypePlaylist]: "Wiedergabeliste",
	[Key.musicPlayerTypeSong]: "Titel",
	[Key.musicPlayerTypeAlbum]: "Album",
	[Key.musicPlayerTypeArtist]: "Künstler",
	[Key.unknownSong]: "Unbekannter Song",
	[Key.unknownArtist]: "Unbekannter Künstler",

	// Alben-Seite
	[Key.albums]: "Alben",
	[Key.albumsSubtitle]: "Halte die schönen Momente des Lebens fest",
	[Key.albumsEmpty]: "Kein Inhalt",
	[Key.albumsEmptyDesc]:
		"Es wurden noch keine Alben erstellt. Füge ein paar schöne Erinnerungen hinzu!",
	[Key.albumsBackToList]: "Zurück zu den Alben",
	[Key.albumsPhotoCount]: "Foto",
	[Key.albumsPhotosCount]: "Fotos",
	[Key.hiddenAlbum]: "Verstecktes Album",
	[Key.hideAlbumTip]:
		"Dieses Album ist als versteckt eingestellt und wird nicht in der Albenliste angezeigt, kann aber weiterhin über einen direkten Link aufgerufen werden",

	// Geräte-Seite
	[Key.devices]: "Meine Geräte",
	[Key.devicesSubtitle]: "Hier sind die Geräte, die ich im Alltag verwende",
	[Key.devicesViewDetails]: "Details anzeigen",

	// Projekte-Seite
	[Key.projects]: "Projekte",
	[Key.projectsSubtitle]: "Mein Entwicklungsprojekt-Portfolio",
	[Key.projectsAll]: "Alle",
	[Key.projectsWeb]: "Webanwendungen",
	[Key.projectsMobile]: "Mobile Anwendungen",
	[Key.projectsDesktop]: "Desktop-Anwendungen",
	[Key.projectsOther]: "Andere",
	[Key.projectTechStack]: "Technologie-Stack",
	[Key.projectLiveDemo]: "Live-Demo",
	[Key.projectSourceCode]: "Quellcode",
	[Key.projectDescription]: "Projektbeschreibung",
	[Key.projectStatus]: "Status",
	[Key.projectStatusCompleted]: "Abgeschlossen",
	[Key.projectStatusInProgress]: "In Bearbeitung",
	[Key.projectStatusPlanned]: "Geplant",
	[Key.projectsTotal]: "Projekte insgesamt",
	[Key.projectsCompleted]: "Abgeschlossen",
	[Key.projectsInProgress]: "In Bearbeitung",
	[Key.projectsTechStack]: "Technologie-Stack-Statistiken",
	[Key.projectsFeatured]: "Ausgewählte Projekte",
	[Key.projectsFilterEmpty]: "Keine Projekte in dieser Kategorie",
	[Key.projectsPlanned]: "Geplant",
	[Key.projectsDemo]: "Live-Demo",
	[Key.projectsSource]: "Quellcode",
	[Key.projectsVisit]: "Projekt besuchen",
	[Key.projectsGitHub]: "GitHub",

	// RSS-Seite
	[Key.rss]: "RSS-Feed",
	[Key.rssDescription]: "Abonnieren Sie, um die neuesten Updates zu erhalten",
	[Key.rssSubtitle]:
		"Abonnieren Sie per RSS, um die neuesten Artikel und Updates sofort zu erhalten",
	[Key.rssLink]: "RSS-Link",
	[Key.rssCopyToReader]: "Link in Ihren RSS-Reader kopieren",
	[Key.rssCopyLink]: "Link kopieren",
	[Key.rssLatestPosts]: "Neueste Beiträge",
	[Key.rssWhatIsRSS]: "Was ist RSS?",
	[Key.rssWhatIsRSSDescription]:
		"RSS (Really Simple Syndication) ist ein Standardformat für die Veröffentlichung häufig aktualisierter Inhalte. Mit RSS können Sie:",
	[Key.rssBenefit1]:
		"Aktuelle Website-Inhalte rechtzeitig erhalten, ohne manuell vorbeizuschauen",
	[Key.rssBenefit2]: "Abonnements mehrerer Websites an einem Ort verwalten",
	[Key.rssBenefit3]: "Wichtige Updates und Artikel nicht verpassen",
	[Key.rssBenefit4]: "Ein werbefreies, sauberes Leseerlebnis genießen",
	[Key.rssHowToUse]:
		"Es wird empfohlen, Feedly, Inoreader oder andere RSS-Reader zu verwenden, um diese Seite zu abonnieren.",

	// Atom-Seite
	[Key.atom]: "Atom-Feed",
	[Key.atomDescription]: "Abonnieren Sie, um die neuesten Updates zu erhalten",
	[Key.atomSubtitle]:
		"Abonnieren Sie per Atom, um die neuesten Artikel und Updates sofort zu erhalten",
	[Key.atomLink]: "Atom-Link",
	[Key.atomCopyToReader]: "Link in Ihren Atom-Reader kopieren",
	[Key.atomCopyLink]: "Link kopieren",
	[Key.atomLatestPosts]: "Neueste Beiträge",
	[Key.atomWhatIsAtom]: "Was ist Atom?",
	[Key.atomWhatIsAtomDescription]:
		"Atom (Atom Syndication Format) ist ein XML-basierter Standard zur Beschreibung von Feeds und deren Einträgen. Mit Atom können Sie:",
	[Key.atomBenefit1]:
		"Aktuelle Website-Inhalte rechtzeitig erhalten, ohne manuell vorbeizuschauen",
	[Key.atomBenefit2]: "Abonnements mehrerer Websites an einem Ort verwalten",
	[Key.atomBenefit3]: "Wichtige Updates und Artikel nicht verpassen",
	[Key.atomBenefit4]: "Ein werbefreies, sauberes Leseerlebnis genießen",
	[Key.atomHowToUse]:
		"Es wird empfohlen, Feedly, Inoreader oder andere Atom-Reader zu verwenden, um diese Seite zu abonnieren.",

	// Hintergrundbild-Modus
	[Key.wallpaperMode]: "Hintergrundbild-Modus",
	[Key.wallpaperBanner]: "Banner-Modus",
	[Key.wallpaperFullscreen]: "Vollbild-Modus",
	[Key.wallpaperFullscreenBanner]: "Vollbild-Banner",
	[Key.wallpaperNone]: "Hintergrundbild ausblenden",
	[Key.wallpaperPosition]: "Hintergrundbild-Position",
	[Key.wallpaperPositionTop]: "Oben",
	[Key.wallpaperPositionCenter]: "Mitte",
	[Key.wallpaperPositionBottom]: "Unten",
	[Key.wallpaperOpacity]: "Hintergrundtransparenz",
	[Key.wallpaperBlur]: "Hintergrundunschärfe",
	[Key.cardOpacity]: "Karten-Deckkraft",

	// Navigationsleisten-Stil
	[Key.navbarTransparentMode]: "Navigationsleisten-Stil",
	[Key.navbarTransparentSemi]: "Mattglas",
	[Key.navbarTransparentFull]: "Transparent",
	[Key.navbarTransparentSemifull]: "Dynamisch",

	// Fähigkeiten-Seite
	[Key.skills]: "Fähigkeiten",
	[Key.skillsSubtitle]: "Meine technischen Fähigkeiten und Expertise",
	[Key.skillsFrontend]: "Frontend-Entwicklung",
	[Key.skillsBackend]: "Backend-Entwicklung",
	[Key.skillsDatabase]: "Datenbank",
	[Key.skillsTools]: "Entwicklungswerkzeuge",
	[Key.skillsOther]: "Weitere Fähigkeiten",
	[Key.skillLevelBeginner]: "Anfänger",
	[Key.skillLevelIntermediate]: "Fortgeschritten",
	[Key.skillLevelAdvanced]: "Erweitert",
	[Key.skillLevelExpert]: "Experte",
	[Key.skillExperience]: "Erfahrung",
	[Key.skillYears]: "Jahre",
	[Key.skillMonths]: "Monate",
	[Key.skillsTotal]: "Fähigkeiten insgesamt",
	[Key.skillsAdvancedTitle]: "Professionelle Fähigkeiten",
	[Key.skillsFilterEmpty]: "Keine Fähigkeiten in dieser Kategorie",

	// Zeitleiste-Seite
	[Key.timeline]: "Zeitleiste",
	[Key.timelineSubtitle]: "Meine Wachstumsreise und wichtige Meilensteine",
	[Key.timelineEducation]: "Ausbildung",
	[Key.timelineWork]: "Berufserfahrung",
	[Key.timelineProject]: "Projekterfahrung",
	[Key.timelineAchievement]: "Errungenschaften",
	[Key.timelinePresent]: "Heute",
	[Key.timelineMonths]: "Monate",
	[Key.timelineYears]: "Jahre",
	[Key.timelineTotal]: "Insgesamt",
	[Key.timelineCurrent]: "Aktueller Status",
	[Key.timelineAchievements]: "Errungenschaften",
	[Key.timelineFilterEmpty]: "Keine Timeline-Einträge in dieser Kategorie",

	// Feedback-Seite - Modul „Kontakt zum Webmaster“
	[Key.contactMe]: "Kontakt zum Webmaster",
	[Key.contactEmail]: "Kontaktieren Sie den Webmaster per E-Mail",
	[Key.viewEmail]: "E-Mail anzeigen",
	[Key.emailIndex]: "E-Mail {n}",
	[Key.openEmailLink]: "E-Mail-Website öffnen und E-Mail-Adresse kopieren.",
	[Key.contactSocialFriends]:
		"Kontaktieren Sie den Webmaster, indem Sie ihn als Freund in sozialen Netzwerken hinzufügen",
	[Key.addFriends]: "Freund hinzufügen",

	// Sponsoring-Seite
	[Key.sponsorsNotice1]:
		"Wenn Sie die Inhalte der Website hilfreich finden, unterstützen Sie bitte meine Arbeit auf folgende Weise, um dabei zu helfen, bessere Inhalte zu erstellen. Alle Sponsoringbeiträge werden für die Website-Wartung, Serverkosten und die Erstellung von Inhalten verwendet.",
	[Key.sponsorsNotice2]:
		"Vielen Dank für Ihre Unterstützung der BrightMoon Blog-Projektinhaltsentwicklung!",
	[Key.scanPayQRcode]: "Zum Bezahlen scannen",
	[Key.sponsorsPartner]: "Sponsoring-Partner",
	[Key.otherSupportOptions]: "Weitere Unterstützungsmöglichkeiten",
	[Key.shareBlog]: "Teilen Sie meinen Blog mit mehr Freunden",
	[Key.leaveComment]:
		"Hinterlassen Sie Ihre Gedanken im Kommentarbereich unter dem Artikel",
	[Key.subscribeToArticles]:
		"Abonnieren Sie RSS und Atom, um die neuesten Artikel zu erhalten",

	// Passwortschutz
	[Key.passwordProtected]: "Passwortgeschützt",
	[Key.passwordProtectedTitle]: "Dieser Inhalt ist passwortgeschützt",
	[Key.passwordProtectedDescription]:
		"Bitte geben Sie das Passwort ein, um den geschützten Inhalt anzuzeigen",
	[Key.passwordPlaceholder]: "Passwort eingeben",
	[Key.passwordUnlock]: "Entsperren",
	[Key.passwordUnlocking]: "Entsperre...",
	[Key.passwordIncorrect]: "Falsches Passwort, bitte versuchen Sie es erneut",
	[Key.passwordDecryptError]:
		"Entschlüsselung fehlgeschlagen, bitte überprüfen Sie, ob das Passwort korrekt ist",
	[Key.passwordRequired]: "Bitte geben Sie das Passwort ein",
	[Key.passwordVerifying]: "Überprüfe...",
	[Key.passwordDecryptFailed]:
		"Entschlüsselung fehlgeschlagen, bitte überprüfen Sie das Passwort",
	[Key.passwordDecryptRetry]:
		"Entschlüsselung fehlgeschlagen, bitte versuchen Sie es erneut",
	[Key.passwordUnlockButton]: "Entsperren",
	[Key.passwordHintLabel]: "Passworthinweis",
	[Key.copyFailed]: "Kopieren fehlgeschlagen:",
	[Key.syntaxHighlightFailed]: "Syntaxhervorhebung fehlgeschlagen:",
	[Key.autoSyntaxHighlightFailed]:
		"Automatische Syntaxhervorhebung ebenfalls fehlgeschlagen:",
	[Key.decryptionError]:
		"Ein Fehler ist während der Entschlüsselung aufgetreten:",

	// Karte „Zeitpunkt der letzten Bearbeitung“
	[Key.lastModifiedPrefix]: "Zeit seit der letzten Bearbeitung: ",
	[Key.lastModifiedOutdated]:
		"Einige Informationen sind möglicherweise veraltet",
	[Key.year]: "J",
	[Key.month]: "M",
	[Key.day]: "T",
	[Key.hour]: "Std",
	[Key.minute]: "Min",
	[Key.second]: "Sek",

	// Seitenstatistiken
	[Key.siteStats]: "Seitenstatistiken",
	[Key.siteStatsPostCount]: "Beiträge",
	[Key.siteStatsCategoryCount]: "Kategorien",
	[Key.siteStatsTagCount]: "Schlagwörter",
	[Key.siteStatsTotalWords]: "Wörter insgesamt",
	[Key.siteStatsRunningDays]: "Betriebstage",
	[Key.siteStatsLastUpdate]: "Letzte Aktivität",
	[Key.siteStatsDaysAgo]: "vor {days} Tagen",
	[Key.siteStatsDays]: "{days} Tage",
	[Key.siteStatsCurrentDate]: "Datum",
	[Key.siteStatsDateFormat]: "{month}/{day}/{year}",
	[Key.siteStatsCurrentTime]: "Zeit",
	[Key.siteStatsTimePeriodMorning]: "Morgen",
	[Key.siteStatsTimePeriodNoon]: "Mittag",
	[Key.siteStatsTimePeriodAfternoon]: "Nachmittag",
	[Key.siteStatsTimePeriodEvening]: "Abend",
	[Key.siteStatsTimePeriodNight]: "Nacht",
	[Key.siteStatsAm]: "AM",
	[Key.siteStatsPm]: "PM",
	[Key.siteStatsSeason]: "Jahreszeit",
	[Key.siteStatsSeasonSpring]: "Frühling",
	[Key.siteStatsSeasonSummer]: "Sommer",
	[Key.siteStatsSeasonAutumn]: "Herbst",
	[Key.siteStatsSeasonWinter]: "Winter",

	// Kalender-Komponente
	[Key.calendarPrevMonth]: "Vorheriger Monat",
	[Key.calendarNextMonth]: "Nächster Monat",
	[Key.calendarBackToToday]: "Zurück zu heute",
	[Key.calendarSunday]: "So",
	[Key.calendarMonday]: "Mo",
	[Key.calendarTuesday]: "Di",
	[Key.calendarWednesday]: "Mi",
	[Key.calendarThursday]: "Do",
	[Key.calendarFriday]: "Fr",
	[Key.calendarSaturday]: "Sa",
	[Key.calendarJanuary]: "Jan",
	[Key.calendarFebruary]: "Feb",
	[Key.calendarMarch]: "Mär",
	[Key.calendarApril]: "Apr",
	[Key.calendarMay]: "Mai",
	[Key.calendarJune]: "Jun",
	[Key.calendarJuly]: "Jul",
	[Key.calendarAugust]: "Aug",
	[Key.calendarSeptember]: "Sep",
	[Key.calendarOctober]: "Okt",
	[Key.calendarNovember]: "Nov",
	[Key.calendarDecember]: "Dez",

	// Teilen-Funktionalität
	[Key.shareArticle]: "Teilen",
	[Key.generatingPoster]: "Poster wird generiert...",
	[Key.copied]: "Kopiert",
	[Key.copyLink]: "Link kopieren",
	[Key.savePoster]: "Poster speichern",
	[Key.scanToRead]: "Zum Lesen scannen",
	[Key.shareOnSocial]: "Teilen",
	[Key.shareOnSocialDescription]:
		"Wenn dieser Artikel Ihnen geholfen hat, teilen Sie ihn bitte mit anderen!",

	// Beitragslisten-Layout
	[Key.postListLayout]: "Beitragslisten-Layout",
	[Key.listMode]: "Liste",
	[Key.gridMode]: "Raster",

	// Externe Link-Warnung
	[Key.leaveSite]: "Seite verlassen",
	[Key.goToExternalLink]: "Sie sind dabei, einen externen Link zu besuchen:",
	[Key.warningText]:
		"Bitte achten Sie auf die Sicherheit Ihres Kontos und Ihrer Vermögenswerte.",
	[Key.confirmText]: "Weiter besuchen",
	[Key.cancelText]: "Abbrechen",

	// Freunde auf sozialen Medien hinzufügen
	[Key.copyAccount]: "Konto kopieren",
	[Key.openAppAdd]: "In App öffnen",

	// Wetter-Komponente
	[Key.weather]: "Wetter",
	[Key.weatherNoApiKey]:
		"Bitte fügen Sie den WeatherAPI-Schlüssel in src/config/user.ts hinzu",
	[Key.weatherLocationDisabled]:
		"Der Wetterortungsdienst wurde aufgrund der Ablehnung der Datenschutzvereinbarung deaktiviert",
	[Key.weatherWaitingConsent]: "Warte auf Autorisierung der Wetterortung...",
	[Key.weatherDefaultLocationHint]:
		"Datenschutz abgelehnt, verwende Standardstandort für das Wetter",
	[Key.weatherDefaultLocationConfirm]: "OK",
	[Key.weatherLoading]: "Wetter wird geladen...",
	[Key.weatherLoadFailed]: "Laden fehlgeschlagen",
	[Key.weatherRetry]: "Erneut versuchen",
	[Key.weatherSearchPlaceholder]: "Stadt suchen...",
	[Key.weatherHumidity]: "Luftfeuchtigkeit",
	[Key.weatherWind]: "Wind",
	[Key.weatherFeelsLike]: "Gefühlt",
	[Key.weatherUV]: "UV-Index",
	[Key.weatherVisibility]: "Sichtweite",
	[Key.weatherForecast]: "Wettervorhersage",
	[Key.weatherToday]: "Heute",
	[Key.weatherHigh]: "Hoch",
	[Key.weatherLow]: "Niedrig",
	[Key.weatherCelsius]: "°C",
	[Key.weatherFahrenheit]: "°F",
	[Key.weatherKmh]: "km/h",
	[Key.weatherMph]: "mph",
	[Key.weatherChangeLocation]: "Standort ändern",
	[Key.weatherDetectLocation]: "Standort erkennen",

	// Wetterbedingungen
	[Key.weatherCondSunny]: "Sonnig",
	[Key.weatherCondPartlyCloudy]: "Teilweise bewölkt",
	[Key.weatherCondCloudy]: "Bewölkt",
	[Key.weatherCondFog]: "Nebel",
	[Key.weatherCondDrizzle]: "Nieselregen",
	[Key.weatherCondRain]: "Regen",
	[Key.weatherCondHeavyRain]: "Starkregen",
	[Key.weatherCondSnow]: "Schnee",
	[Key.weatherCondHeavySnow]: "Starker Schneefall",
	[Key.weatherCondSleet]: "Schneeregen",
	[Key.weatherCondThunderstorm]: "Gewitter",
	[Key.weatherCondHail]: "Hagel",
	[Key.weatherCondDust]: "Staub",

	// Cookie-Einwilligung
	[Key.cookieConsentTitle]: "Wir respektieren Ihre Privatsphäre",
	[Key.cookieConsentDescription]:
		"BrightMoon verwendet Cookies, um Gerätekennungen und andere Daten zu speichern und darauf zuzugreifen, um unsere Dienste und Werbung bereitzustellen, aufrechtzuerhalten und zu verbessern. Sie können «Akzeptieren» wählen, um diese Verwendungen zuzustimmen, oder auf «Alle ablehnen» klicken, um nicht wesentliche Cookies abzulehnen.",
	[Key.cookieConsentIpInfo]: "Ihr Standort wird ermittelt...",
	[Key.cookieConsentIpTimeout]:
		"Standortermittlung zeitüberschritten, bitte versuchen Sie es später erneut",
	[Key.cookieConsentAccept]: "Akzeptieren",
	[Key.cookieConsentReject]: "Alle ablehnen",
	[Key.cookieConsentLearnMore]: "Datenschutzerklärung anzeigen",
	[Key.cookieConsentPrivacyTitle]: "BrightMoon Datenschutzerklärung",
	[Key.cookieConsentPrivacyIntro]:
		"Wir respektieren Ihre Privatsphäre. Diese Seite erklärt detailliert, wie wir Cookies und ähnliche Technologien verwenden und welche Daten wir sammeln und zu welchem Zweck.",
	[Key.cookieConsentPrivacyEssential]:
		"Notwendige Cookies: Diese Cookies sind für das ordnungsgemäße Funktionieren der Website erforderlich, einschließlich dem Speichern Ihrer Datenschutzeinstellungen und der Aufrechterhaltung von Sitzungszuständen. Können nicht deaktiviert werden.",
	[Key.cookieConsentPrivacyAnalytics]:
		"Analyse-Cookies: Wir verwenden diese Cookies, um das Nutzungsverhalten der Website zu verstehen, wie Seitenaufrufe und Zugriffsquellen, um uns bei der Verbesserung der Website-Erfahrung zu helfen.",
	[Key.cookieConsentPrivacyAdvertising]:
		"Werbe-Cookies: Diese Cookies werden verwendet, um Ihnen relevantere Werbeinhalte zu liefern und die Effektivität von Werbekampagnen zu messen.",

	[Key.cookieConsentPrivacyThirdParty]:
		"Drittanbieter-Dienste: Wir integrieren einige Drittanbieter-Dienste (wie Wetterortung, Twikoo Kommentarsystem usw.), die Ihre Daten sammeln und verwenden können.",
	[Key.cookieConsentPrivacyRejectNotice]:
		"Die Ablehnung der Datenschutzvereinbarung deaktiviert einige Funktionen.",
	[Key.cookieConsentPrivacyClose]: "Schließen",

	// Twikoo-Kommentarsystem
	[Key.twikooInitializing]: "Twikoo-Kommentarsystem wird initialisiert...",
	[Key.twikooNotConfigured]:
		"Twikoo-Kommentarsystem ist noch nicht konfiguriert",
	[Key.twikooConfigHint]:
		"Bitte konfigurieren Sie das Twikoo-Kommentarsystem in src/config/user/comment.ts",
	[Key.twikooPrivacyRejected]:
		"Das Twikoo-Kommentarsystem wurde deaktiviert, da die Datenschutzvereinbarung abgelehnt wurde",

	// Versionsprüfung
	[Key.versionCheck]: "Auf Updates prüfen",
	[Key.versionLatest]: "Aktuell",
	[Key.versionNewVersion]: "Neue Version verfügbar",
	[Key.versionChecking]: "Prüfe...",
	[Key.versionCheckError]: "Prüfung fehlgeschlagen",
	[Key.versionPreRelease]: "Beta",
	[Key.versionCheckFailedTitle]: "Update-Prüfung fehlgeschlagen",
	[Key.versionCheckFailedDesc]:
		"Update-Prüfung nicht möglich, normalerweise aufgrund der API-Ratenbegrenzung des Remote-Repositorys oder weil keine API-Adresse des Remote-Repositorys konfiguriert ist. Bitte versuchen Sie es später erneut.",
	[Key.versionCheckSuccessTitle]: "Überprüfung erfolgreich",
	[Key.versionCheckSuccessDesc]:
		"Keine neue Version gefunden. Sie sind auf dem neuesten Stand.",
	[Key.versionDownload]: "Neueste Version herunterladen",
	[Key.versionUpdateWarning]:
		"Es wird empfohlen, das BrightMoon-Blog-Framework-Upgrade-Tool zu verwenden. Bitte sichern Sie Ihre Daten vor dem Upgrade.",

	// Brotkrumen-Navigation
	[Key.suggestion]: "Vielleicht möchten Sie besuchen",
	[Key.navBack]: "Zurück zur vorherigen Seite",
	[Key.navForward]: "Zur nächsten Seite",
	[Key.breadcrumbExpand]: "Brotkrümennavigation aufklappen",
	[Key.breadcrumbCollapse]: "Brotkrümennavigation zuklappen",

	// "Nach oben" Button
	[Key.backToTop]: "Nach oben",

	// Browser-Engine-Prüfung
	[Key.browserUnsupportedTitle]: "Browser-Engine zu alt",
	[Key.browserUnsupportedDesc]:
		"Die Version der Browser-Engine ist zu alt. Einige Funktionen und Seitenstile werden möglicherweise nicht korrekt angezeigt. Bitte verwenden Sie einen neueren Browser.",
	[Key.browserUnsupportedCurrent]: "Aktuelle Browser-Engine-Version: ",
	[Key.browserUnsupportedRequired]: "Minimale Browser-Engine-Version: ",
	[Key.browserUnsupportedHint]: "Empfohlene Browser:",
	[Key.browserUnsupportedChrome]: "Chrome",
	[Key.browserUnsupportedEdge]: "Edge",
	[Key.browserUnsupportedFirefox]: "Firefox",
	[Key.browserUnsupportedSafari]: "Safari",
};
