import Key from "../i18nKey";
import type { Translation } from "../translation";

export const ru: Translation = {
	[Key.home]: "Главная",
	[Key.about]: "О сайте",
	[Key.archive]: "Архив",
	[Key.search]: "Поиск",
	[Key.feedback]: "Обратная связь",
	[Key.other]: "Другое",

	// Заголовок панели перевода
	[Key.translateHeader]: "Выберите язык",

	// Заголовки панели навигации
	[Key.navLinks]: "Ссылки",
	[Key.navMy]: "Моё",
	[Key.navAbout]: "О сайте",
	[Key.sponsors]: "Спонсоры",
	[Key.navOthers]: "Прочее",

	[Key.tags]: "Теги",
	[Key.categories]: "Категории",
	[Key.recentPosts]: "Последние записи",

	// Содержание
	[Key.tocTitle]: "Содержание",

	// Объявление
	[Key.announcement]: "Объявление",
	[Key.announcementClose]: "Закрыть",

	[Key.dailyQuote]: "Цитата дня",

	[Key.comments]: "Комментарии",
	[Key.friends]: "Друзья",
	[Key.friendsSubtitle]: "Откройте для себя другие интересные сайты",
	[Key.friendsSearchPlaceholder]: "Поиск по имени или описанию друга...",
	[Key.friendsFilterAll]: "Все",
	[Key.friendsNoResults]: "Друзья не найдены",
	[Key.friendsVisit]: "Посетить",
	[Key.friendsCopyLink]: "Копировать ссылку",
	[Key.friendsTags]: "Теги",
	[Key.friendsNoticeTitle]: "Примечания",
	[Key.friendsNoticeReciprocal]:
		"пожалуйста, сначала добавьте этот сайт на свою страницу друзей, мы добавим ваш после подтверждения.",
	[Key.friendsNoticeMaintenance]:
		"ссылки друзей, которые долгое время недоступны или содержат незаконный контент, будут удалены.",
	[Key.friendsNoticeContent]:
		"к контент должен быть позитивным и не содержать незаконного контента, такого как порнография, реакционные материалы или насилие.",
	[Key.friendsNoticeHttps]:
		"поддержка HTTPS, оригинальный контент, доступность и регулярные обновления.",
	[Key.friendsApplyTemplate]: "Шаблон заявки на ссылку дружбы",
	[Key.friendsApplyHint]:
		"Пожалуйста, оставьте комментарий ниже, чтобы подать заявку на ссылку дружбы, используя следующий формат:",
	[Key.untitled]: "Без названия",
	[Key.uncategorized]: "Без категории",
	[Key.noTags]: "Нет тегов",
	[Key.showAllTags]: "Показать все теги",
	[Key.hideAllTags]: "Скрыть все теги",

	[Key.wordCount]: "слово",
	[Key.wordsCount]: "слов",
	[Key.minuteCount]: "минута",
	[Key.minutesCount]: "минут",
	[Key.postCount]: "запись",
	[Key.postsCount]: "записей",

	[Key.appearance]: "Оформление",
	[Key.themeSwitch]: "Переключить тему",
	[Key.themeColor]: "Цвет темы",
	[Key.sakuraEffect]: "Эффект сакуры",
	[Key.wavesEffect]: "Эффект волн",
	[Key.wavesPerformanceMode]: "Режим производительности",
	[Key.homeText]: "Отображение баннера",

	[Key.lightMode]: "Светлая",
	[Key.darkMode]: "Тёмная",
	[Key.systemMode]: "Системная",

	[Key.more]: "Подробнее",
	[Key.collapse]: "Свернуть",

	[Key.author]: "Автор",
	[Key.publishedAt]: "Опубликовано",
	[Key.license]: "Лицензия",
	[Key.anime]: "Аниме",
	[Key.diary]: "Дневник",

	// Страница аниме
	[Key.animeSubtitle]: "Записываю мой путь в мире аниме",
	[Key.animeStatusWatching]: "Смотрю",
	[Key.animeStatusCompleted]: "Просмотрено",
	[Key.animeStatusPlanned]: "Планирую смотреть",
	[Key.animeStatusOnHold]: "Отложено",
	[Key.animeStatusDropped]: "Брошено",
	[Key.animeFilterAll]: "Все",
	[Key.animeYear]: "Год",
	[Key.animeStudio]: "Студия",
	[Key.animeEmpty]: "Нет данных об аниме",
	[Key.animeEmptyBangumi]:
		"Пожалуйста, проверьте конфигурацию Bangumi или подключение к интернету",
	[Key.animeEmptyBilibili]:
		"Данные Bilibili отсутствуют. Запустите `pnpm run update-bilibili` для получения данных",
	[Key.animeSetBangumiUserId]:
		"Пожалуйста, укажите ваш идентификатор пользователя Bangumi в файле src/config/user/site.ts",
	[Key.animeSetBilibiliVmId]:
		"Пожалуйста, укажите ваш vmID Bilibili в файле src/config/user/site.ts",
	[Key.animeEmptyLocal]:
		"Пожалуйста, добавьте информацию об аниме в файл src/config/user/anime-data.ts",
	[Key.animeFilterEmpty]: "В этой категории нет аниме",

	// Страница дневника
	[Key.diarySubtitle]: "Делитесь жизнью, где угодно и когда угодно",
	[Key.diaryCount]: "записей в дневнике",
	[Key.diaryReply]: "Ответить",
	[Key.diaryMinutesAgo]: "минут назад",
	[Key.diaryHoursAgo]: "часов назад",
	[Key.diaryDaysAgo]: "дней назад",

	// Страница 404
	[Key.notFound]: "404",
	[Key.notFoundTitle]: "Страница не найдена",
	[Key.notFoundDescription]:
		"К сожалению, запрашиваемая страница не существует или была перемещена.",
	[Key.backToHome]: "На главную",

	// Музыкальный плеер
	[Key.musicPlayer]: "Музыкальный плеер",
	[Key.musicPlayerPause]: "Пауза",
	[Key.musicPlayerPlay]: "Воспроизвести",
	[Key.musicPlayerPrevious]: "Предыдущий",
	[Key.musicPlayerNext]: "Следующий",
	[Key.musicPlayerShuffle]: "Перемешать",
	[Key.musicPlayerRepeat]: "Повторять все",
	[Key.musicPlayerRepeatOne]: "Повторять один",
	[Key.musicPlayerVolume]: "Регулировка громкости",
	[Key.musicPlayerMute]: "Отключить звук",
	[Key.musicPlayerUnmute]: "Включить звук",
	[Key.musicPlayerProgress]: "Прогресс воспроизведения",
	[Key.musicPlayerCover]: "Обложка",
	[Key.musicPlayerPlaylist]: "Плейлист",
	[Key.musicPlayerLoading]: "Загрузка...",
	[Key.musicPlayerErrorPlaylist]: "Не удалось загрузить плейлист",
	[Key.musicPlayerErrorSong]:
		"Не удалось загрузить текущий трек, пробую следующий",
	[Key.musicPlayerErrorEmpty]: "В плейлисте нет доступных треков",
	[Key.musicPlayerErrorCoverCORS]:
		"Встраивание обложки заблокировано политикой CORS. Загрузка аудио не затронута.",
	[Key.musicPlayerLyricsShow]: "Показать текст",
	[Key.musicPlayerLyricsHide]: "Скрыть текст",
	[Key.musicPlayerNoLyrics]: "Текст песни недоступен",
	[Key.musicPlayerLocateCurrent]: "Перейти к текущей песне",
	[Key.musicPlayerDownload]: "Скачать",
	[Key.musicPlayerSettings]: "Настройки плеера",
	[Key.musicPlayerSettingsId]: "ID",
	[Key.musicPlayerSettingsServer]: "Музыкальный сервер",
	[Key.musicPlayerSettingsType]: "Тип",
	[Key.musicPlayerSettingsConfirm]: "Подтвердить",
	[Key.musicPlayerSettingsCancel]: "Отмена",
	[Key.musicPlayerSettingsMode]: "Режим",
	[Key.musicPlayerModeLocal]: "Локальный режим",
	[Key.musicPlayerModeOnline]: "Онлайн-режим",
	[Key.musicPlayerServerNetease]: "NetEase Cloud",
	[Key.musicPlayerServerTencent]: "QQ Music",
	[Key.musicPlayerServerKugou]: "Kugou Music",
	[Key.musicPlayerTypePlaylist]: "Плейлист",
	[Key.musicPlayerTypeSong]: "Трек",
	[Key.musicPlayerTypeAlbum]: "Альбом",
	[Key.musicPlayerTypeArtist]: "Исполнитель",
	[Key.unknownSong]: "Неизвестный трек",
	[Key.unknownArtist]: "Неизвестный исполнитель",

	// Страница альбомов
	[Key.albums]: "Альбомы",
	[Key.albumsSubtitle]: "Запечатлевайте прекрасные моменты жизни",
	[Key.albumsEmpty]: "Нет содержимого",
	[Key.albumsEmptyDesc]:
		"Альбомы ещё не созданы. Добавьте несколько красивых воспоминаний!",
	[Key.albumsBackToList]: "К списку альбомов",
	[Key.albumsPhotoCount]: "фото",
	[Key.albumsPhotosCount]: "фото",
	[Key.hiddenAlbum]: "Скрытый альбом",
	[Key.hideAlbumTip]:
		"Этот альбом настроен как скрытый и не будет отображаться в списке альбомов, но доступ к нему всё ещё можно получить по прямой ссылке",

	// Страница устройств
	[Key.devices]: "Мои устройства",
	[Key.devicesSubtitle]: "Устройства, которые я использую в повседневной жизни",
	[Key.devicesViewDetails]: "Подробнее",

	// Страница проектов
	[Key.projects]: "Проекты",
	[Key.projectsSubtitle]: "Моё портфолио разработки",
	[Key.projectsAll]: "Все",
	[Key.projectsWeb]: "Веб-приложения",
	[Key.projectsMobile]: "Мобильные приложения",
	[Key.projectsDesktop]: "Десктопные приложения",
	[Key.projectsOther]: "Другое",
	[Key.projectTechStack]: "Технологический стек",
	[Key.projectLiveDemo]: "Демо-версия",
	[Key.projectSourceCode]: "Исходный код",
	[Key.projectDescription]: "Описание проекта",
	[Key.projectStatus]: "Статус",
	[Key.projectStatusCompleted]: "Завершён",
	[Key.projectStatusInProgress]: "В процессе",
	[Key.projectStatusPlanned]: "Запланирован",
	[Key.projectsTotal]: "Всего проектов",
	[Key.projectsCompleted]: "Завершено",
	[Key.projectsInProgress]: "В процессе",
	[Key.projectsTechStack]: "Статистика по стекам",
	[Key.projectsFeatured]: "Избранные проекты",
	[Key.projectsFilterEmpty]: "В этой категории нет проектов",
	[Key.projectsPlanned]: "Запланировано",
	[Key.projectsDemo]: "Демо",
	[Key.projectsSource]: "Исходный код",
	[Key.projectsVisit]: "Перейти к проекту",
	[Key.projectsGitHub]: "GitHub",

	// RSS страница
	[Key.rss]: "RSS-лента",
	[Key.rssDescription]: "Подпишитесь на обновления",
	[Key.rssSubtitle]:
		"Подпишитесь на RSS, чтобы мгновенно получать новые статьи и обновления",
	[Key.rssLink]: "Ссылка RSS",
	[Key.rssCopyToReader]: "Скопируйте ссылку в ваш RSS-ридер",
	[Key.rssCopyLink]: "Копировать ссылку",
	[Key.rssLatestPosts]: "Последние записи",
	[Key.rssWhatIsRSS]: "Что такое RSS?",
	[Key.rssWhatIsRSSDescription]:
		"RSS (Really Simple Syndication) — это стандартный формат для публикации часто обновляемого контента. С помощью RSS вы можете:",
	[Key.rssBenefit1]:
		"Своевременно получать новый контент сайта без необходимости заходить на него",
	[Key.rssBenefit2]: "Управлять подписками на множество сайтов в одном месте",
	[Key.rssBenefit3]: "Не пропускать важные обновления и статьи",
	[Key.rssBenefit4]: "Наслаждаться чтением без рекламы",
	[Key.rssHowToUse]:
		"Рекомендуется использовать Feedly, Inoreader или другие RSS-ридеры для подписки на этот сайт.",

	// Atom страница
	[Key.atom]: "Atom-лента",
	[Key.atomDescription]: "Подпишитесь на обновления",
	[Key.atomSubtitle]:
		"Подпишитесь на Atom, чтобы мгновенно получать новые статьи и обновления",
	[Key.atomLink]: "Ссылка Atom",
	[Key.atomCopyToReader]: "Скопируйте ссылку в ваш Atom-ридер",
	[Key.atomCopyLink]: "Копировать ссылку",
	[Key.atomLatestPosts]: "Последние записи",
	[Key.atomWhatIsAtom]: "Что такое Atom?",
	[Key.atomWhatIsAtomDescription]:
		"Atom (Atom Syndication Format) — это основанный на XML стандарт для описания лент и их элементов. С помощью Atom вы можете:",
	[Key.atomBenefit1]:
		"Своевременно получать новый контент сайта без необходимости заходить на него",
	[Key.atomBenefit2]: "Управлять подписками на множество сайтов в одном месте",
	[Key.atomBenefit3]: "Не пропускать важные обновления и статьи",
	[Key.atomBenefit4]: "Наслаждаться чтением без рекламы",
	[Key.atomHowToUse]:
		"Рекомендуется использовать Feedly, Inoreader или другие Atom-ридеры для подписки на этот сайт.",

	// Режим обоев
	[Key.wallpaperMode]: "Режим обоев",
	[Key.wallpaperBanner]: "Режим баннера",
	[Key.wallpaperFullscreen]: "Полноэкранный режим",
	[Key.wallpaperFullscreenBanner]: "Баннер во весь экран",
	[Key.wallpaperNone]: "Скрыть обои",
	[Key.wallpaperPosition]: "Позиция обоев",
	[Key.wallpaperPositionTop]: "Сверху",
	[Key.wallpaperPositionCenter]: "По центру",
	[Key.wallpaperPositionBottom]: "Снизу",
	[Key.wallpaperOpacity]: "Прозрачность фона",
	[Key.wallpaperBlur]: "Размытие фона",
	[Key.cardOpacity]: "Непрозрачность карточек",

	// Режим прозрачности панели навигации
	[Key.navbarTransparentMode]: "Стиль панели навигации",
	[Key.navbarTransparentSemi]: "Матовое стекло",
	[Key.navbarTransparentFull]: "Прозрачный",
	[Key.navbarTransparentSemifull]: "Динамический",

	// Страница навыков
	[Key.skills]: "Навыки",
	[Key.skillsSubtitle]: "Мои технические навыки и экспертиза",
	[Key.skillsFrontend]: "Фронтенд-разработка",
	[Key.skillsBackend]: "Бэкенд-разработка",
	[Key.skillsDatabase]: "Базы данных",
	[Key.skillsTools]: "Инструменты разработки",
	[Key.skillsOther]: "Другие навыки",
	[Key.skillLevelBeginner]: "Начальный",
	[Key.skillLevelIntermediate]: "Средний",
	[Key.skillLevelAdvanced]: "Продвинутый",
	[Key.skillLevelExpert]: "Эксперт",
	[Key.skillExperience]: "Опыт",
	[Key.skillYears]: "лет",
	[Key.skillMonths]: "мес.",
	[Key.skillsTotal]: "Всего навыков",
	[Key.skillsAdvancedTitle]: "Профессиональные навыки",
	[Key.skillsFilterEmpty]: "В этой категории нет навыков",

	// Страница хронологии
	[Key.timeline]: "Хронология",
	[Key.timelineSubtitle]: "Мой путь роста и важные вехи",
	[Key.timelineEducation]: "Образование",
	[Key.timelineWork]: "Опыт работы",
	[Key.timelineProject]: "Опыт проектов",
	[Key.timelineAchievement]: "Достижения",
	[Key.timelinePresent]: "Настоящее время",
	[Key.timelineMonths]: "мес.",
	[Key.timelineYears]: "лет",
	[Key.timelineTotal]: "Всего",
	[Key.timelineCurrent]: "Текущий статус",
	[Key.timelineAchievements]: "Достижения",
	[Key.timelineFilterEmpty]: "В этой категории нет записей временной шкалы",

	// Страница обратной связи - Модуль связи с веб-мастером
	[Key.contactMe]: "Связаться с веб-мастером",
	[Key.contactEmail]: "Связаться с веб-мастером по электронной почте",
	[Key.viewEmail]: "Показать e-mail",
	[Key.emailIndex]: "E-mail {n}",
	[Key.openEmailLink]:
		"Открыть сайт почтового сервиса и скопировать адрес e-mail.",
	[Key.contactSocialFriends]:
		"Связаться с веб-мастером, добавив его в друзья в соцсетях",
	[Key.addFriends]: "Добавить в друзья",

	// Страница спонсорства
	[Key.sponsorsNotice1]:
		"Если материалы сайта оказались для вас полезны, пожалуйста, поддержите мою работу, используя один из способов ниже. Это поможет создавать более качественный контент. Все пожертвования будут направлены на поддержку сайта, оплату сервера и создание контента.",
	[Key.sponsorsNotice2]: "Спасибо за поддержку развития блога BrightMoon!",
	[Key.scanPayQRcode]: "Сканируйте для оплаты",
	[Key.sponsorsPartner]: "Партнёры-спонсоры",
	[Key.otherSupportOptions]: "Другие способы поддержки",
	[Key.shareBlog]: "Поделиться моим блогом с друзьями",
	[Key.leaveComment]: "Оставьте своё мнение в разделе комментариев под статьёй",
	[Key.subscribeToArticles]:
		"Подпишитесь на RSS и Atom, чтобы получать новые статьи",

	// Защита паролем
	[Key.passwordProtected]: "Защищено паролем",
	[Key.passwordProtectedTitle]: "Этот контент защищён паролем",
	[Key.passwordProtectedDescription]:
		"Пожалуйста, введите пароль для просмотра защищённого контента",
	[Key.passwordPlaceholder]: "Введите пароль",
	[Key.passwordUnlock]: "Разблокировать",
	[Key.passwordUnlocking]: "Разблокировка...",
	[Key.passwordIncorrect]: "Неверный пароль, попробуйте снова",
	[Key.passwordDecryptError]:
		"Ошибка расшифровки, проверьте правильность пароля",
	[Key.passwordRequired]: "Пожалуйста, введите пароль",
	[Key.passwordVerifying]: "Проверка...",
	[Key.passwordDecryptFailed]: "Ошибка расшифровки, проверьте пароль",
	[Key.passwordDecryptRetry]: "Ошибка расшифровки, попробуйте снова",
	[Key.passwordUnlockButton]: "Разблокировать",
	[Key.passwordHintLabel]: "Подсказка пароля",
	[Key.copyFailed]: "Ошибка копирования:",
	[Key.syntaxHighlightFailed]: "Ошибка подсветки синтаксиса:",
	[Key.autoSyntaxHighlightFailed]:
		"Автоматическая подсветка синтаксиса также не удалась:",
	[Key.decryptionError]: "Произошла ошибка при расшифровке:",

	// Карточка времени последнего изменения
	[Key.lastModifiedPrefix]: "Время с момента последнего редактирования: ",
	[Key.lastModifiedOutdated]: "Некоторая информация может быть устаревшей",
	[Key.year]: "г",
	[Key.month]: "мес",
	[Key.day]: "д",
	[Key.hour]: "ч",
	[Key.minute]: "мин",
	[Key.second]: "с",

	// Статистика сайта
	[Key.siteStats]: "Статистика сайта",
	[Key.siteStatsPostCount]: "Записей",
	[Key.siteStatsCategoryCount]: "Категорий",
	[Key.siteStatsTagCount]: "Тегов",
	[Key.siteStatsTotalWords]: "Всего слов",
	[Key.siteStatsRunningDays]: "Дней работы",
	[Key.siteStatsLastUpdate]: "Последняя активность",
	[Key.siteStatsDaysAgo]: "{days} дн. назад",
	[Key.siteStatsDays]: "{days} дн.",
	[Key.siteStatsCurrentDate]: "Дата",
	[Key.siteStatsDateFormat]: "{month}/{day}/{year}",
	[Key.siteStatsCurrentTime]: "Время",
	[Key.siteStatsTimePeriodMorning]: "Утро",
	[Key.siteStatsTimePeriodNoon]: "Полдень",
	[Key.siteStatsTimePeriodAfternoon]: "День",
	[Key.siteStatsTimePeriodEvening]: "Вечер",
	[Key.siteStatsTimePeriodNight]: "Ночь",
	[Key.siteStatsAm]: "AM",
	[Key.siteStatsPm]: "PM",
	[Key.siteStatsSeason]: "Сезон",
	[Key.siteStatsSeasonSpring]: "Весна",
	[Key.siteStatsSeasonSummer]: "Лето",
	[Key.siteStatsSeasonAutumn]: "Осень",
	[Key.siteStatsSeasonWinter]: "Зима",

	// Компонент календаря
	[Key.calendarPrevMonth]: "Предыдущий месяц",
	[Key.calendarNextMonth]: "Следующий месяц",
	[Key.calendarBackToToday]: "Вернуться к сегодня",
	[Key.calendarSunday]: "Вс",
	[Key.calendarMonday]: "Пн",
	[Key.calendarTuesday]: "Вт",
	[Key.calendarWednesday]: "Ср",
	[Key.calendarThursday]: "Чт",
	[Key.calendarFriday]: "Пт",
	[Key.calendarSaturday]: "Сб",
	[Key.calendarJanuary]: "Янв",
	[Key.calendarFebruary]: "Фев",
	[Key.calendarMarch]: "Мар",
	[Key.calendarApril]: "Апр",
	[Key.calendarMay]: "Май",
	[Key.calendarJune]: "Июн",
	[Key.calendarJuly]: "Июл",
	[Key.calendarAugust]: "Авг",
	[Key.calendarSeptember]: "Сен",
	[Key.calendarOctober]: "Окт",
	[Key.calendarNovember]: "Ноя",
	[Key.calendarDecember]: "Дек",

	// Функция поделиться
	[Key.shareArticle]: "Поделиться",
	[Key.generatingPoster]: "Создание постера...",
	[Key.copied]: "Скопировано",
	[Key.copyLink]: "Копировать ссылку",
	[Key.savePoster]: "Сохранить постер",
	[Key.scanToRead]: "Сканируйте для чтения",
	[Key.shareOnSocial]: "Поделиться",
	[Key.shareOnSocialDescription]:
		"Если эта статья помогла вам, пожалуйста, поделитесь ею с другими!",

	// Макет списка записей
	[Key.postListLayout]: "Макет списка записей",
	[Key.listMode]: "Список",
	[Key.gridMode]: "Сетка",

	// Предупреждение о внешней ссылке
	[Key.leaveSite]: "Покинуть сайт",
	[Key.goToExternalLink]: "Вы собираетесь перейти по внешней ссылке:",
	[Key.warningText]:
		"Пожалуйста, будьте осторожны с безопасностью вашего аккаунта и средств.",
	[Key.confirmText]: "Перейти",
	[Key.cancelText]: "Отмена",

	// Добавить друзей в социальных сетях
	[Key.copyAccount]: "Копировать аккаунт",
	[Key.openAppAdd]: "Открыть в приложении",

	// Компонент погоды
	[Key.weather]: "Погода",
	[Key.weatherNoApiKey]: "Добавьте ключ WeatherAPI в src/config/user.ts",
	[Key.weatherLocationDisabled]:
		"Служба определения местоположения для погоды отключена из-за отказа от соглашения о конфиденциальности",
	[Key.weatherWaitingConsent]:
		"Ожидание авторизации определения местоположения для погоды...",
	[Key.weatherDefaultLocationHint]:
		"Согласие отклонено, используется местоположение по умолчанию для погоды",
	[Key.weatherDefaultLocationConfirm]: "OK",
	[Key.weatherLoading]: "Загрузка погоды...",
	[Key.weatherLoadFailed]: "Ошибка загрузки",
	[Key.weatherRetry]: "Повторить",
	[Key.weatherSearchPlaceholder]: "Поиск города...",
	[Key.weatherHumidity]: "Влажность",
	[Key.weatherWind]: "Ветер",
	[Key.weatherFeelsLike]: "Ощущается",
	[Key.weatherUV]: "УФ-индекс",
	[Key.weatherVisibility]: "Видимость",
	[Key.weatherForecast]: "Прогноз погоды",
	[Key.weatherToday]: "Сегодня",
	[Key.weatherHigh]: "Макс",
	[Key.weatherLow]: "Мин",
	[Key.weatherCelsius]: "°C",
	[Key.weatherFahrenheit]: "°F",
	[Key.weatherKmh]: "км/ч",
	[Key.weatherMph]: "миль/ч",
	[Key.weatherChangeLocation]: "Сменить город",
	[Key.weatherDetectLocation]: "Определить местоположение",

	// Погодные условия
	[Key.weatherCondSunny]: "Ясно",
	[Key.weatherCondPartlyCloudy]: "Переменная облачность",
	[Key.weatherCondCloudy]: "Облачно",
	[Key.weatherCondFog]: "Туман",
	[Key.weatherCondDrizzle]: "Морось",
	[Key.weatherCondRain]: "Дождь",
	[Key.weatherCondHeavyRain]: "Сильный дождь",
	[Key.weatherCondSnow]: "Снег",
	[Key.weatherCondHeavySnow]: "Снегопад",
	[Key.weatherCondSleet]: "Дождь со снегом",
	[Key.weatherCondThunderstorm]: "Гроза",
	[Key.weatherCondHail]: "Град",
	[Key.weatherCondDust]: "Пыль",

	// Согласие на использование cookie
	[Key.cookieConsentTitle]: "Мы ценим вашу конфиденциальность",
	[Key.cookieConsentDescription]:
		"BrightMoon использует файлы cookie для хранения и доступа к идентификаторам устройств и другим данным для предоставления, поддержки и улучшения наших услуг и рекламы. Вы можете выбрать «Принять», чтобы согласиться с этим использованием, или нажать «Отклонить все», чтобы отказаться от несущественных файлов cookie.",
	[Key.cookieConsentIpInfo]: "Определение вашего местоположения...",
	[Key.cookieConsentIpTimeout]:
		"Определение местоположения истекло, попробуйте позже",
	[Key.cookieConsentAccept]: "Принять",
	[Key.cookieConsentReject]: "Отклонить все",
	[Key.cookieConsentLearnMore]: "Просмотреть заявление о конфиденциальности",
	[Key.cookieConsentPrivacyTitle]: "Заявление о конфиденциальности BrightMoon",
	[Key.cookieConsentPrivacyIntro]:
		"Мы ценим вашу конфиденциальность. На этой странице подробно описано, как мы используем файлы cookie и аналогичные технологии, а также какие данные мы собираем и для каких целей.",
	[Key.cookieConsentPrivacyEssential]:
		"Необходимые cookie: Эти cookie необходимы для правильной работы веб-сайта, включая сохранение ваших настроек конфиденциальности и поддержание состояния сеанса. Не могут быть отключены.",
	[Key.cookieConsentPrivacyAnalytics]:
		"Аналитические cookie: Мы используем эти cookie для понимания посещаемости сайта, таких как просмотры страниц и источники трафика, чтобы помочь нам улучшить работу сайта.",
	[Key.cookieConsentPrivacyAdvertising]:
		"Рекламные cookie: Эти cookie используются для предоставления более релевантной рекламы и измерения эффективности рекламных кампаний.",

	[Key.cookieConsentPrivacyThirdParty]:
		"Сторонние сервисы: Мы интегрируем некоторые сторонние сервисы (такие как определение местоположения погоды, система комментариев Twikoo и т.д.), которые могут собирать и использовать ваши данные.",
	[Key.cookieConsentPrivacyRejectNotice]:
		"Отказ от соглашения о конфиденциальности отключает некоторые функции.",
	[Key.cookieConsentPrivacyClose]: "Закрыть",

	// Система комментариев Twikoo
	[Key.twikooInitializing]: "Инициализация системы комментариев Twikoo...",
	[Key.twikooNotConfigured]: "Система комментариев Twikoo еще не настроена",
	[Key.twikooConfigHint]:
		"Пожалуйста, настройте систему комментариев Twikoo в src/config/user/comment.ts",
	[Key.twikooPrivacyRejected]:
		"Система комментариев Twikoo отключена из-за отказа от соглашения о конфиденциальности",

	// Проверка обновлений
	[Key.versionCheck]: "Проверить обновления",
	[Key.versionLatest]: "Актуальная версия",
	[Key.versionNewVersion]: "Доступна новая версия",
	[Key.versionChecking]: "Проверка...",
	[Key.versionCheckError]: "Ошибка проверки",
	[Key.versionPreRelease]: "Бета",
	[Key.versionCheckFailedTitle]: "Ошибка проверки обновлений",
	[Key.versionCheckFailedDesc]:
		"Не удалось проверить обновления, обычно из-за ограничения частоты запросов API удалённого репозитория или отсутствия настроенного адреса API удалённого репозитория. Пожалуйста, повторите попытку позже.",
	[Key.versionCheckSuccessTitle]: "Проверка успешна",
	[Key.versionCheckSuccessDesc]:
		"Новых версий не найдено. У вас последняя версия.",
	[Key.versionDownload]: "Скачать последнюю версию",
	[Key.versionUpdateWarning]:
		"Рекомендуется использовать инструмент обновления фреймворка блога BrightMoon. Пожалуйста, сделайте резервную копию данных перед обновлением.",

	// Навигация по хлебным крошкам
	[Key.suggestion]: "Возможно, вам стоит посетить",
	[Key.navBack]: "Вернуться на предыдущую страницу",
	[Key.navForward]: "Перейти на следующую страницу",
	[Key.breadcrumbExpand]: "Развернуть навигацию по хлебным крошкам",
	[Key.breadcrumbCollapse]: "Свернуть навигацию по хлебным крошкам",

	// Кнопка "Наверх"
	[Key.backToTop]: "Наверх",

	// Проверка движка браузера
	[Key.browserUnsupportedTitle]: "Движок браузера слишком старый",
	[Key.browserUnsupportedDesc]:
		"Версия движка вашего браузера слишком старая. Некоторые функции и стили страниц могут отображаться некорректно. Пожалуйста, перейдите на более новую версию браузера.",
	[Key.browserUnsupportedCurrent]: "Текущая версия движка браузера: ",
	[Key.browserUnsupportedRequired]: "Минимальная версия движка браузера: ",
	[Key.browserUnsupportedHint]: "Рекомендуемые браузеры:",
	[Key.browserUnsupportedChrome]: "Chrome",
	[Key.browserUnsupportedEdge]: "Edge",
	[Key.browserUnsupportedFirefox]: "Firefox",
	[Key.browserUnsupportedSafari]: "Safari",
};
