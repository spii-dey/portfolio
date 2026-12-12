const SPIDEY_STORAGE_KEY = 'spidey_portfolio_state_v15';

const steamPoster = (appId) =>
  `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${appId}/library_600x900.jpg`;

const steamHeader = (appId) =>
  `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${appId}/header.jpg`;

const RAW_COMPLETED_GAMES = [
  { title: 'GTA V Legacy', steamId: 271590, favorite: true, usage: 'most', hours: 420 },
  { title: 'GTA V Enhanced', steamId: 3240220, favorite: true, usage: 'most', hours: 185 },
  { title: 'Red Dead Redemption 2', steamId: 1174180, favorite: true, usage: 'most', hours: 310 },
  { title: 'Red Dead Redemption', steamId: 2668510, favorite: false, usage: 'normal', hours: 45 },
  { title: 'Cyberpunk 2077', steamId: 1091500, favorite: false, usage: 'most', hours: 165 },
  { title: 'Dying Light: The Beast', steamId: 3008130, favorite: false, usage: 'normal', hours: 38 },
  { title: 'Dying Light 2 Stay Human', steamId: 534380, favorite: false, usage: 'normal', hours: 72 },
  { title: 'The Last of Us Part I', steamId: 1888930, favorite: false, usage: 'normal', hours: 34 },
  { title: 'Days Gone', steamId: 1259420, favorite: false, usage: 'normal', hours: 62 },
  { title: 'Once Human', steamId: 2139460, favorite: false, usage: 'least', hours: 18 },
  { title: 'Far Cry 3', steamId: 220240, favorite: false, usage: 'normal', hours: 48 },
  { title: 'Far Cry 4', steamId: 298110, favorite: false, usage: 'normal', hours: 40 },
  { title: 'Far Cry 5', steamId: 552520, favorite: false, usage: 'normal', hours: 52 },
  { title: 'Forza Horizon 3', customPoster: 'https://upload.wikimedia.org/wikipedia/en/5/54/Forza_horizon_3_cover_art.jpg', wikiTitle: 'Forza_Horizon_3', favorite: false, usage: 'least', hours: 22 },
  { title: 'Forza Horizon 4', steamId: 1293830, favorite: false, usage: 'normal', hours: 88 },
  { title: 'Forza Horizon 5', steamId: 1551360, favorite: false, usage: 'most', hours: 210 },
  { title: 'Forza Horizon 6', customPoster: 'https://upload.wikimedia.org/wikipedia/en/d/dd/Forza_Horizon_6_key_art.jpeg', customFallback: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2483190/4b9a052f98890bffe6af6ae6b60eab8e382a49b5/header_alt_assets_7.jpg', favorite: false, usage: 'normal', hours: 55 },
  { title: 'Ghost of Tsushima', steamId: 2215430, favorite: true, usage: 'most', hours: 115 },
  { title: 'Detroit: Become Human', steamId: 1222140, favorite: false, usage: 'normal', hours: 28 },
  { title: 'Hollow Knight', steamId: 367520, favorite: false, usage: 'normal', hours: 46 },
  { title: 'Call of Duty: Modern Warfare', steamId: 2000950, favorite: true, usage: 'most', hours: 64 },
  { title: 'Call of Duty: Modern Warfare II', customPoster: 'https://upload.wikimedia.org/wikipedia/en/4/4a/Call_of_Duty_Modern_Warfare_II_Key_Art.jpg', customFallback: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3595230/ce4d5e53b36cb9d3c4309d1df72bf8663bbbc7ef/header.jpg', favorite: false, usage: 'normal', hours: 58 },
  { title: 'Call of Duty: Modern Warfare III', customPoster: 'https://upload.wikimedia.org/wikipedia/en/f/f6/MWIII_Cover_Art.png', customFallback: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3595270/7d0f21912a075c33bbb5ea558100e187ceb234ac/header.jpg', favorite: false, usage: 'least', hours: 24 },
  { title: 'Call of Duty: Black Ops 5', steamId: 1985810, favorite: false, usage: 'normal', hours: 42 },
  { title: 'Call of Duty: Black Ops 6', customPoster: 'https://upload.wikimedia.org/wikipedia/en/c/c9/Call_of_Duty_Black_Ops_6_Key_Art.png', customFallback: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4384550/836828b783fc1208664d6c3f9fe88e9abf060813/header.jpg', favorite: false, usage: 'normal', hours: 50 },
  { title: 'Battlefield 5', steamId: 1238810, favorite: false, usage: 'least', hours: 20 },
  { title: 'Battlefield 6', steamId: 2807960, favorite: true, usage: 'most', hours: 44 },
  { title: 'Battlefield Vanguard', steamId: 1985820, favorite: false, usage: 'least', hours: 15 },
  { title: 'Genshin Impact', customPoster: 'https://thumb.wikimedia.org/wikipedia/en/thumb/5/5d/Genshin_Impact_logo.svg/960px-Genshin_Impact_logo.svg.png', wikiTitle: 'Genshin_Impact', favorite: false, usage: 'normal', hours: 260 },
  { title: 'Tekken 7', steamId: 389730, favorite: false, usage: 'normal', hours: 39 },
  { title: 'Mortal Kombat', steamId: 976310, favorite: false, usage: 'normal', hours: 31 },
  { title: 'Need for Speed: Most Wanted', steamId: 1262560, favorite: false, usage: 'normal', hours: 65 },
  { title: 'Need for Speed Heat', steamId: 1222680, favorite: false, usage: 'normal', hours: 47 },
  { title: 'Euro Truck Simulator 2', steamId: 227300, favorite: false, usage: 'most', hours: 190 },
  { title: 'American Truck Simulator', steamId: 270880, favorite: false, usage: 'normal', hours: 74 },
  { title: 'Watch Dogs', customPoster: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/243470/header.jpg', steamId: 243470, favorite: false, usage: 'normal', hours: 36 },
  { title: 'Watch Dogs 2', steamId: 447040, favorite: false, usage: 'normal', hours: 54 },
  { title: 'Watch Dogs: Legion', steamId: 2239550, favorite: false, usage: 'least', hours: 19 },
  { title: 'GTA IV', steamId: 12210, favorite: false, usage: 'normal', hours: 68 },
  { title: 'GTA III', customPoster: 'https://upload.wikimedia.org/wikipedia/en/b/be/GTA3boxcover.jpg', wikiTitle: 'Grand_Theft_Auto_III', favorite: false, usage: 'least', hours: 16 },
  { title: 'GTA: San Andreas', customPoster: 'https://upload.wikimedia.org/wikipedia/en/c/c4/GTASABOX.jpg', wikiTitle: 'Grand_Theft_Auto:_San_Andreas', favorite: false, usage: 'most', hours: 150 },
  { title: 'GTA: Vice City', customPoster: 'https://upload.wikimedia.org/wikipedia/en/c/ce/Vice-city-cover.jpg', wikiTitle: 'Grand_Theft_Auto:_Vice_City', favorite: false, usage: 'normal', hours: 45 },
  { title: "Marvel's Spider-Man", steamId: 1817070, favorite: false, usage: 'most', hours: 130 },
  { title: "Marvel's Spider-Man 2", steamId: 2651280, favorite: false, usage: 'most', hours: 105 },
  { title: "Marvel's Spider-Man: Miles Morales", steamId: 1817190, favorite: false, usage: 'normal', hours: 48 },
  { title: 'Clair Obscur: Expedition 33', steamId: 1903340, favorite: false, usage: 'normal', hours: 42 },
  { title: 'EA Sports FC / FIFA', steamId: 2669320, favorite: false, usage: 'normal', hours: 240 },
  { title: 'Black Myth: Wukong', steamId: 2358720, favorite: true, usage: 'most', hours: 92 },
  { title: 'Hogwarts Legacy', steamId: 990080, favorite: false, usage: 'normal', hours: 56 },
  { title: 'Police Simulator: Patrol Officers', steamId: 997010, favorite: false, usage: 'least', hours: 14 },
  { title: 'Dark Souls III', steamId: 374320, favorite: false, usage: 'normal', hours: 78 },
  { title: 'Elden Ring', steamId: 1245620, favorite: false, usage: 'most', hours: 175 },
  { title: '007 First Light', customPoster: 'https://upload.wikimedia.org/wikipedia/en/2/2b/007_First_Light_%282026%29_cover.jpg', customFallback: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3768760/02b4d5a10e71ab41ed0258064800f9414852e90d/header_alt_assets_6.jpg', favorite: false, usage: 'normal', hours: 29 },
  { title: "Assassin's Creed Series", steamId: 3159330, favorite: false, usage: 'most', hours: 220 },
  { title: 'Sekiro: Shadows Die Twice', steamId: 814380, favorite: false, usage: 'normal', hours: 84 },
  { title: 'The Witcher 3: Wild Hunt', steamId: 292030, favorite: false, usage: 'most', hours: 195 },
  { title: 'God of War', steamId: 1593500, favorite: false, usage: 'normal', hours: 66 },
  { title: 'God of War Ragnarök', steamId: 2322010, favorite: false, usage: 'most', hours: 89 },
  { title: 'Resident Evil 4', steamId: 2050650, favorite: false, usage: 'normal', hours: 32 },
  { title: 'Assetto Corsa', steamId: 244210, favorite: false, usage: 'most', hours: 140 },
  { title: 'Assetto Corsa Competizione', steamId: 805550, favorite: false, usage: 'normal', hours: 60 },
  { title: 'Assetto Corsa EVO', steamId: 3058630, favorite: false, usage: 'normal', hours: 35 },
  { title: 'Valorant', customPoster: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Valorant_logo_-_pink_color_version.svg/960px-Valorant_logo_-_pink_color_version.svg.png', wikiTitle: 'Valorant', favorite: false, usage: 'normal', hours: 510 },
  { title: 'Counter-Strike 2', steamId: 730, favorite: false, usage: 'normal', hours: 380 },
  { title: 'Marvel Rivals', steamId: 2767030, favorite: false, usage: 'normal', hours: 125 },
  { title: 'Call of Duty: Modern Warfare 4 (2026)', customPoster: 'https://upload.wikimedia.org/wikipedia/en/1/1f/Call_of_Duty_Modern_Warfare_%282019%29_cover.jpg', wikiTitle: 'Call_of_Duty:_Modern_Warfare_(2019_video_game)', favorite: true, usage: 'most', hours: 27 },
  { title: 'Sons of the Forest', steamId: 1326470, favorite: false, usage: 'most', hours: 68 },
  { title: 'The Forest', steamId: 242760, favorite: false, usage: 'normal', hours: 46 },
  { title: 'Roblox', customPoster: 'https://upload.wikimedia.org/wikipedia/commons/3/38/Roblox_2022_Logo.png', wikiTitle: 'Roblox', favorite: false, usage: 'most', hours: 180 },
  { title: 'Moon Sweepers', steamId: 5335510, favorite: false, usage: 'normal', hours: 22 },
  { title: 'MECCHA CHAMELEON', steamId: 4704690, favorite: false, usage: 'normal', hours: 18 },
  { title: 'Mecha BREAK', steamId: 2452280, favorite: false, usage: 'normal', hours: 32 },
  { title: 'Lethal Company', steamId: 1966720, favorite: false, usage: 'normal', hours: 52 },
  { title: 'Phasmophobia', steamId: 739630, favorite: false, usage: 'normal', hours: 48 },
  { title: 'Content Warning', steamId: 2881650, favorite: false, usage: 'least', hours: 16 },
  { title: 'R.E.P.O.', steamId: 3241660, favorite: false, usage: 'normal', hours: 28 },
  { title: 'Chained Together', steamId: 2567870, favorite: false, usage: 'least', hours: 19 },
  { title: 'Helldivers 2', steamId: 553850, favorite: false, usage: 'normal', hours: 56 },
  { title: 'Dead by Daylight', steamId: 381210, favorite: false, usage: 'normal', hours: 64 },
  { title: 'Left 4 Dead 2', steamId: 550, favorite: false, usage: 'normal', hours: 72 },
  { title: 'Among Us', steamId: 945360, favorite: false, usage: 'least', hours: 25 },
  { title: 'Apex Legends', steamId: 1172470, favorite: false, usage: 'normal', hours: 90 },
  { title: 'It Takes Two', steamId: 1426210, favorite: false, usage: 'normal', hours: 24 },
  { title: 'A Way Out', steamId: 1222700, favorite: false, usage: 'least', hours: 14 },
  { title: 'The Last of Us Part II Remastered', steamId: 2531310, favorite: false, usage: 'most', hours: 44 },
  { title: 'Uncharted: Legacy of Thieves Collection', steamId: 1659420, favorite: false, usage: 'normal', hours: 36 },
  { title: 'Mafia: Definitive Edition', steamId: 1030840, favorite: false, usage: 'normal', hours: 28 },
  { title: 'Mafia II: Definitive Edition', steamId: 1030830, favorite: false, usage: 'normal', hours: 24 },
  { title: 'A Plague Tale: Innocence', steamId: 752590, favorite: false, usage: 'normal', hours: 22 },
  { title: 'A Plague Tale: Requiem', steamId: 1182900, favorite: false, usage: 'normal', hours: 29 },
  { title: 'Batman: Arkham Knight', steamId: 208650, favorite: false, usage: 'most', hours: 58 },
  { title: "Death Stranding Director's Cut", steamId: 1850570, favorite: false, usage: 'normal', hours: 62 },
  { title: 'Star Wars Jedi: Fallen Order', steamId: 1172380, favorite: false, usage: 'normal', hours: 34 },
  { title: 'Horizon Zero Dawn', steamId: 1151640, favorite: false, usage: 'normal', hours: 65 },
  { title: 'Tomb Raider', steamId: 203160, favorite: false, usage: 'normal', hours: 26 },
  { title: 'Rise of the Tomb Raider', steamId: 391220, favorite: false, usage: 'normal', hours: 31 },
  { title: 'Shadow of the Tomb Raider', steamId: 750920, favorite: false, usage: 'normal', hours: 33 },
  { title: 'Metro Exodus', steamId: 412020, favorite: false, usage: 'normal', hours: 37 },
  { title: 'Resident Evil Village', steamId: 1196590, favorite: false, usage: 'normal', hours: 26 },
  { title: 'Sleeping Dogs: Definitive Edition', steamId: 307690, favorite: false, usage: 'normal', hours: 42 }
];

const DEFAULT_PORTFOLIO_DATA = {
  auth: {
    username: 'spidey@10',
    passwordHash: 'c7ae3799ef740637da2e47b2c527ad37b277fb9e1c5e8ae9e4ce32d0dc127cbe'
  },
  hero: {
    badge: 'EARTH-616 // AGE 21 // COMPLETIONIST',
    title: 'SPIDEY',
    sadQuotes: [
      'Sometimes you have to be steady, and give up the thing you want the most — even your dreams.',
      "Everyone thinks I'm okay behind the mask, because nobody asks how heavy it is to wear.",
      'The hardest battles are the ones you fight silently in the dark, with nobody watching.',
      'You save everyone else, yet still end up standing alone in the rain.',
      "Some memories don't fade — they just sit quietly until midnight hits.",
      'I gave everything I had, and still watched the ones I cared about walk away.',
      'Smiling all day just to go back to a quiet room and stare at the ceiling at 3 AM.',
      "It hurts most when you become a stranger to someone who knew every piece of your soul.",
      'You carry everyone else when they break, and quietly bleed out when nobody is looking.',
      'The worst kind of loneliness is being surrounded by people and still feeling completely unseen.',
      "One day you realize nobody is coming to check if you're actually alright.",
      'You forgive people silently just so the night feels a little less heavy.',
      'Missing someone who is still alive, just not yours anymore, is a different kind of pain.',
      'No matter how fast you swing away from the past, the guilt always lands first.',
      'You get tired of explaining why you went quiet, so you just say you are fine.',
      'Some promises break so quietly that only one person hears the sound.',
      'Late nights hit hardest when the headphones stop playing and the silence answers back.',
      'Being strong for everyone else teaches you how to fall apart without making a sound.'
    ],
    quoteLine1: 'With great frames comes zero unfinished saves.',
    quoteLine2: '66 worlds conquered, swinging solo through the digital multiverse.',
    heroImage: '',
    subtitle: '21-year-old completionist, sim-racer, open-world explorer, and Spider-Verse enthusiast.',
    ctaText: 'Explore Games Vault'
  },
  about: {
    name: 'Spidey',
    age: 21,
    gender: 'Male',
    sexuality: 'Straight',
    relationshipStatus: 'Single',
    currentStatus: 'Dead',
    height: '180 cm',
    weight: '51 kg',
    location: 'Tamil Nadu',
    languages: 'Malayalam, Tamil, English, Hindi',
    hobbiesList: ['Watching Movies', 'Watching Series', 'Playing Games', 'Hearing Music'],
    status: 'CS Student // Tamil Nadu',
    rdrQuote: "When the time comes, you gotta run and don't look back.",
    rdrSource: 'Arthur Morgan — Red Dead Redemption 2',
    quotes: [
      { text: "When the time comes, you gotta run and don't look back.", source: 'Arthur Morgan — Red Dead Redemption 2' },
      { text: 'I gave you all I had. I did.', source: 'Arthur Morgan — Red Dead Redemption 2' },
      { text: "We're more ghosts than people.", source: 'Arthur Morgan — Red Dead Redemption 2' },
      { text: 'Everyone I have cared for has either died or left me.', source: 'Ellie — The Last of Us' },
      { text: 'No matter what, you keep finding something to fight for — even after everything is gone.', source: 'Joel — The Last of Us' },
      { text: 'Honor died on the beach, and nothing left feels the same.', source: 'Jin Sakai — Ghost of Tsushima' },
      { text: "No happy endings in Night City. Wrong city, wrong people.", source: 'Johnny Silverhand — Cyberpunk 2077' },
      { text: 'Some nights you stay up waiting for a message that already stopped coming months ago.', source: 'Late Night Thought // Earth-616' },
      { text: 'The saddest part is remembering how happy you used to be before everything changed.', source: 'Spidey // Unsent Draft' },
      { text: 'You wear the mask so long that even you forget what it felt like not to pretend.', source: 'Peter Parker // Midnight Patrol' },
      { text: 'You outgrow people you swore would stay till the credits rolled.', source: '2 AM Reflection' },
      { text: "The past is a gaping hole. You try to run from it, but the more you run, the deeper it grows.", source: 'Max Payne — Max Payne 2' },
      { text: 'Close your heart to their desperation. Close your heart to their suffering.', source: 'Kratos — God of War' },
      { text: 'A smile can hide a thousand tired nights nobody ever asks about.', source: 'Behind The Mask' },
      { text: "It's strange how someone can go from being your whole world to a name you skip in your head.", source: 'Silent Playlist' },
      { text: 'Even heroes sit on rooftops alone wishing somebody would rescue them for once.', source: 'Queens Rooftop // 3 AM' },
      { text: 'At the end of the day, you realize some wounds never heal — you just learn to walk with them.', source: 'After The Rain' },
      { text: 'You survive everything that tried to break you, and still end up feeling hollow inside.', source: 'Hollow Echo' }
    ],
    bio: "I'm Spidey, a 21-year-old Computer Science (CS) student from Tamil Nadu. Passionate about building clean web experiences, solving problems in code, and unwinding with immersive story-driven games, cinema, series, and music.",
    philosophy: "When the time comes, you gotta run and don't look back.",
    specs: [
      { label: 'Gender', value: 'Male' },
      { label: 'Sexuality', value: 'Straight' },
      { label: 'Status', value: 'Single' },
      { label: 'Age', value: '21' },
      { label: 'Height', value: '180 cm' },
      { label: 'Weight', value: '51 kg' },
      { label: 'From', value: 'Tamil Nadu' },
      { label: 'Languages', value: 'Malayalam, Tamil, English, Hindi' },
      { label: 'Education', value: 'CS Student' }
    ]
  },
  games: RAW_COMPLETED_GAMES.map((g, idx) => ({
    id: `game-${idx + 1}`,
    title: g.title,
    posterUrl: g.customPoster || (g.steamId ? steamPoster(g.steamId) : ''),
    fallbackHeaderUrl: g.customFallback || (g.steamId ? steamHeader(g.steamId) : ''),
    wikiTitle: g.wikiTitle || '',
    favorite: g.favorite,
    usage: g.usage,
    hours: g.hours
  })),
  hobbies: [
    {
      id: 'hobby-1',
      icon: '🎬',
      title: 'Watching Movies',
      description: 'Diving into superhero epics, sci-fi blockbusters, and atmospheric cinema.',
      tags: ['Marvel', 'Sci-Fi', 'Action']
    },
    {
      id: 'hobby-2',
      icon: '📺',
      title: 'Watching Series',
      description: 'Binging gripping web series, animated gems, and crime/thriller stories.',
      tags: ['Web Series', 'Anime', 'Thrillers']
    },
    {
      id: 'hobby-3',
      icon: '🎮',
      title: 'Playing Games',
      description: 'Conquering open-world stories, Soulslike challenges, sim-racing, and FPS matches.',
      tags: ['66 Completed', 'Open-World', 'Sim-Racing']
    },
    {
      id: 'hobby-4',
      icon: '🎧',
      title: 'Hearing Music',
      description: 'Vibing to Spider-Verse tracks, hip-hop, synthwave, and late-night study playlists.',
      tags: ['Spider-Verse', 'Playlists', 'Vibes']
    }
  ],
  movies: [
    {
      "id": "mov-1",
      "title": "Iron Man",
      "type": "movie",
      "year": 2008,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/0/02/Iron_Man_%282008_film%29_poster.jpg",
      "wikiTitle": "Iron_Man_(2008_film)"
    },
    {
      "id": "mov-2",
      "title": "The Incredible Hulk",
      "type": "movie",
      "year": 2008,
      "rating": 7.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/f/f0/The_Incredible_Hulk_%28film%29_poster.jpg",
      "wikiTitle": "The_Incredible_Hulk_(film)"
    },
    {
      "id": "mov-3",
      "title": "Iron Man 2",
      "type": "movie",
      "year": 2010,
      "rating": 7.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/e/ed/Iron_Man_2_poster.jpg",
      "wikiTitle": "Iron_Man_2"
    },
    {
      "id": "mov-4",
      "title": "Thor",
      "type": "movie",
      "year": 2011,
      "rating": 7.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/9/95/Thor_%28film%29_poster.jpg",
      "wikiTitle": "Thor_(film)"
    },
    {
      "id": "mov-5",
      "title": "Captain America: The First Avenger",
      "type": "movie",
      "year": 2011,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/3/37/Captain_America_The_First_Avenger_poster.jpg",
      "wikiTitle": "Captain_America:_The_First_Avenger"
    },
    {
      "id": "mov-6",
      "title": "The Avengers",
      "type": "movie",
      "year": 2012,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/8/8a/The_Avengers_%282012_film%29_poster.jpg",
      "wikiTitle": "The_Avengers_(2012_film)"
    },
    {
      "id": "mov-7",
      "title": "Iron Man 3",
      "type": "movie",
      "year": 2013,
      "rating": 7.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/1/19/Iron_Man_3_poster.jpg",
      "wikiTitle": "Iron_Man_3"
    },
    {
      "id": "mov-8",
      "title": "Thor: The Dark World",
      "type": "movie",
      "year": 2013,
      "rating": 7,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/7/7f/Thor_The_Dark_World_poster.jpg",
      "wikiTitle": "Thor:_The_Dark_World"
    },
    {
      "id": "mov-9",
      "title": "Captain America: The Winter Soldier",
      "type": "movie",
      "year": 2014,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/9/9e/Captain_America_The_Winter_Soldier_poster.jpg",
      "wikiTitle": "Captain_America:_The_Winter_Soldier"
    },
    {
      "id": "mov-10",
      "title": "Guardians of the Galaxy",
      "type": "movie",
      "year": 2014,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/3/33/Guardians_of_the_Galaxy_%28film%29_poster.jpg",
      "wikiTitle": "Guardians_of_the_Galaxy_(film)"
    },
    {
      "id": "mov-11",
      "title": "Avengers: Age of Ultron",
      "type": "movie",
      "year": 2015,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/f/ff/Avengers_Age_of_Ultron_poster.jpg",
      "wikiTitle": "Avengers:_Age_of_Ultron"
    },
    {
      "id": "mov-12",
      "title": "Ant-Man",
      "type": "movie",
      "year": 2015,
      "rating": 7.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/1/12/Ant-Man_%28film%29_poster.jpg",
      "wikiTitle": "Ant-Man_(film)"
    },
    {
      "id": "mov-13",
      "title": "Captain America: Civil War",
      "type": "movie",
      "year": 2016,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/5/53/Captain_America_Civil_War_poster.jpg",
      "wikiTitle": "Captain_America:_Civil_War"
    },
    {
      "id": "mov-14",
      "title": "Doctor Strange",
      "type": "movie",
      "year": 2016,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/a/a1/Doctor_Strange_%282016_film%29_poster.jpg",
      "wikiTitle": "Doctor_Strange_(2016_film)"
    },
    {
      "id": "mov-15",
      "title": "Guardians of the Galaxy Vol. 2",
      "type": "movie",
      "year": 2017,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/3/32/Guardians_of_the_Galaxy_Vol._2_poster.jpg",
      "wikiTitle": "Guardians_of_the_Galaxy_Vol._2"
    },
    {
      "id": "mov-16",
      "title": "Spider-Man: Homecoming",
      "type": "movie",
      "year": 2017,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/f/f9/Spider-Man_Homecoming_poster.jpg",
      "wikiTitle": "Spider-Man:_Homecoming"
    },
    {
      "id": "mov-17",
      "title": "Thor: Ragnarok",
      "type": "movie",
      "year": 2017,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/7/7d/Thor_Ragnarok_poster.jpg",
      "wikiTitle": "Thor:_Ragnarok"
    },
    {
      "id": "mov-18",
      "title": "Black Panther",
      "type": "movie",
      "year": 2018,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/d/d6/Black_Panther_%28film%29_poster.jpg",
      "wikiTitle": "Black_Panther_(film)"
    },
    {
      "id": "mov-19",
      "title": "Avengers: Infinity War",
      "type": "movie",
      "year": 2018,
      "rating": 9.5,
      "favorite": true,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/4/4d/Avengers_Infinity_War_poster.jpg",
      "wikiTitle": "Avengers:_Infinity_War"
    },
    {
      "id": "mov-20",
      "title": "Ant-Man and the Wasp",
      "type": "movie",
      "year": 2018,
      "rating": 7.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/2/2c/Ant-Man_and_the_Wasp_poster.jpg",
      "wikiTitle": "Ant-Man_and_the_Wasp"
    },
    {
      "id": "mov-21",
      "title": "Captain Marvel",
      "type": "movie",
      "year": 2019,
      "rating": 7,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/4/4e/Captain_Marvel_%28film%29_poster.jpg",
      "wikiTitle": "Captain_Marvel_(film)"
    },
    {
      "id": "mov-22",
      "title": "Avengers: Endgame",
      "type": "movie",
      "year": 2019,
      "rating": 9.5,
      "favorite": true,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/0/0d/Avengers_Endgame_poster.jpg",
      "wikiTitle": "Avengers:_Endgame"
    },
    {
      "id": "mov-23",
      "title": "Spider-Man: Far From Home",
      "type": "movie",
      "year": 2019,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/b/bd/Spider-Man_Far_From_Home_poster.jpg",
      "wikiTitle": "Spider-Man:_Far_From_Home"
    },
    {
      "id": "mov-24",
      "title": "Black Widow",
      "type": "movie",
      "year": 2021,
      "rating": 7.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/e/e9/Black_Widow_%282021_film%29_poster.jpg",
      "wikiTitle": "Black_Widow_(2021_film)"
    },
    {
      "id": "mov-25",
      "title": "Shang-Chi and the Legend of the Ten Rings",
      "type": "movie",
      "year": 2021,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/7/74/Shang-Chi_and_the_Legend_of_the_Ten_Rings_poster.jpeg",
      "wikiTitle": "Shang-Chi_and_the_Legend_of_the_Ten_Rings"
    },
    {
      "id": "mov-26",
      "title": "Eternals",
      "type": "movie",
      "year": 2021,
      "rating": 7,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/9/9b/Eternals_%28film%29_poster.jpeg",
      "wikiTitle": "Eternals_(film)"
    },
    {
      "id": "mov-27",
      "title": "Spider-Man: No Way Home",
      "type": "movie",
      "year": 2021,
      "rating": 9.5,
      "favorite": true,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/0/00/Spider-Man_No_Way_Home_poster.jpg",
      "wikiTitle": "Spider-Man:_No_Way_Home"
    },
    {
      "id": "mov-28",
      "title": "Doctor Strange in the Multiverse of Madness",
      "type": "movie",
      "year": 2022,
      "rating": 7.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/1/17/Doctor_Strange_in_the_Multiverse_of_Madness_poster.jpg",
      "wikiTitle": "Doctor_Strange_in_the_Multiverse_of_Madness"
    },
    {
      "id": "mov-29",
      "title": "Thor: Love and Thunder",
      "type": "movie",
      "year": 2022,
      "rating": 7,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/8/88/Thor_Love_and_Thunder_poster.jpeg",
      "wikiTitle": "Thor:_Love_and_Thunder"
    },
    {
      "id": "mov-30",
      "title": "Black Panther: Wakanda Forever",
      "type": "movie",
      "year": 2022,
      "rating": 7.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/3/3b/Black_Panther_Wakanda_Forever_poster.jpg",
      "wikiTitle": "Black_Panther:_Wakanda_Forever"
    },
    {
      "id": "mov-31",
      "title": "Ant-Man and the Wasp: Quantumania",
      "type": "movie",
      "year": 2023,
      "rating": 6.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/3/30/Ant-Man_and_the_Wasp_Quantumania_poster.jpg",
      "wikiTitle": "Ant-Man_and_the_Wasp:_Quantumania"
    },
    {
      "id": "mov-32",
      "title": "Guardians of the Galaxy Vol. 3",
      "type": "movie",
      "year": 2023,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/7/74/Guardians_of_the_Galaxy_Vol._3_poster.jpg",
      "wikiTitle": "Guardians_of_the_Galaxy_Vol._3"
    },
    {
      "id": "mov-33",
      "title": "The Marvels",
      "type": "movie",
      "year": 2023,
      "rating": 6.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/7/7a/The_Marvels_poster.jpg",
      "wikiTitle": "The_Marvels"
    },
    {
      "id": "mov-34",
      "title": "Deadpool & Wolverine",
      "type": "movie",
      "year": 2024,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/4/4c/Deadpool_%26_Wolverine_poster.jpg",
      "wikiTitle": "Deadpool_%26_Wolverine"
    },
    {
      "id": "mov-35",
      "title": "Captain America: Brave New World",
      "type": "movie",
      "year": 2025,
      "rating": 7.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/a/a4/Captain_America_Brave_New_World_poster.jpg",
      "wikiTitle": "Captain_America:_Brave_New_World"
    },
    {
      "id": "mov-36",
      "title": "Thunderbolts*",
      "type": "movie",
      "year": 2025,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/9/90/Thunderbolts%2A_poster.jpg",
      "wikiTitle": "Thunderbolts*"
    },
    {
      "id": "mov-37",
      "title": "The Fantastic Four: First Steps",
      "type": "movie",
      "year": 2025,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/1/13/The_Fantastic_Four_First_Steps_poster.jpg",
      "wikiTitle": "The_Fantastic_Four:_First_Steps"
    },
    {
      "id": "mov-38",
      "title": "Spider-Man: Brand New Day",
      "type": "movie",
      "year": 2026,
      "rating": 9,
      "favorite": true,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/9/9a/Spider-Man_Brand_New_Day_poster.jpg",
      "wikiTitle": "Spider-Man:_Brand_New_Day_(film)"
    },
    {
      "id": "mov-39",
      "title": "Avengers: Doomsday",
      "type": "movie",
      "year": 2026,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/e/ee/Avengers_Doomsday_poster.jpg",
      "wikiTitle": "Avengers:_Doomsday"
    },
    {
      "id": "mov-40",
      "title": "Spider-Man (2002)",
      "type": "movie",
      "year": 2002,
      "rating": 9,
      "favorite": true,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/6/6c/Spider-Man_%282002_film%29_poster.jpg",
      "wikiTitle": "Spider-Man_(2002_film)"
    },
    {
      "id": "mov-41",
      "title": "Spider-Man 2",
      "type": "movie",
      "year": 2004,
      "rating": 9.5,
      "favorite": true,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/4/4e/Spider-Man_2_USA_poster.jpg",
      "wikiTitle": "Spider-Man_2"
    },
    {
      "id": "mov-42",
      "title": "Spider-Man 3",
      "type": "movie",
      "year": 2007,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/7/7a/Spider-Man_3%2C_International_Poster.jpg",
      "wikiTitle": "Spider-Man_3"
    },
    {
      "id": "mov-43",
      "title": "The Amazing Spider-Man",
      "type": "movie",
      "year": 2012,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/e/e0/The_Amazing_Spider-Man_%28film%29_poster.jpg",
      "wikiTitle": "The_Amazing_Spider-Man_(film)"
    },
    {
      "id": "mov-44",
      "title": "The Amazing Spider-Man 2",
      "type": "movie",
      "year": 2014,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/2/24/The_Amazing_Spider-Man_2_poster.jpg",
      "wikiTitle": "The_Amazing_Spider-Man_2"
    },
    {
      "id": "mov-45",
      "title": "Spider-Man: Into the Spider-Verse",
      "type": "movie",
      "year": 2018,
      "rating": 10,
      "favorite": true,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/f/fa/Spider-Man_Into_the_Spider-Verse_poster.png",
      "wikiTitle": "Spider-Man:_Into_the_Spider-Verse"
    },
    {
      "id": "mov-46",
      "title": "Spider-Man: Across the Spider-Verse",
      "type": "movie",
      "year": 2023,
      "rating": 10,
      "favorite": true,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/b/b4/Spider-Man-_Across_the_Spider-Verse_poster.jpg",
      "wikiTitle": "Spider-Man:_Across_the_Spider-Verse"
    },
    {
      "id": "mov-47",
      "title": "Venom",
      "type": "movie",
      "year": 2018,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/1/10/Venom_%282018_film%29_poster.png",
      "wikiTitle": "Venom_(2018_film)"
    },
    {
      "id": "mov-48",
      "title": "Venom: Let There Be Carnage",
      "type": "movie",
      "year": 2021,
      "rating": 7,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/a/a7/Venom_Let_There_Be_Carnage_poster.jpg",
      "wikiTitle": "Venom:_Let_There_Be_Carnage"
    },
    {
      "id": "mov-49",
      "title": "Morbius",
      "type": "movie",
      "year": 2022,
      "rating": 6,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/2/2f/Morbius_%28film%29_poster.jpg",
      "wikiTitle": "Morbius_(film)"
    },
    {
      "id": "mov-50",
      "title": "Madame Web",
      "type": "movie",
      "year": 2024,
      "rating": 5.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/f/f0/Madame_Web_%28film%29_poster.jpg",
      "wikiTitle": "Madame_Web_(film)"
    },
    {
      "id": "mov-51",
      "title": "Venom: The Last Dance",
      "type": "movie",
      "year": 2024,
      "rating": 7.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/a/a3/Venom_The_Last_Dance_Poster.jpg",
      "wikiTitle": "Venom:_The_Last_Dance"
    },
    {
      "id": "mov-52",
      "title": "Kraven the Hunter",
      "type": "movie",
      "year": 2024,
      "rating": 6.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/e/ec/Kraven_the_Hunter_%28film%29_poster.jpg",
      "wikiTitle": "Kraven_the_Hunter_(film)"
    },
    {
      "id": "mov-53",
      "title": "X-Men",
      "type": "movie",
      "year": 2000,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/8/81/X-MenfilmPoster.jpg",
      "wikiTitle": "X-Men_(film)"
    },
    {
      "id": "mov-54",
      "title": "X2",
      "type": "movie",
      "year": 2003,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/3/3e/X2_poster.jpg",
      "wikiTitle": "X2_(film)"
    },
    {
      "id": "mov-55",
      "title": "X-Men: The Last Stand",
      "type": "movie",
      "year": 2006,
      "rating": 7,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/1/13/X-Men_The_Last_Stand_2006_theatrical_poster.jpg",
      "wikiTitle": "X-Men:_The_Last_Stand"
    },
    {
      "id": "mov-56",
      "title": "X-Men Origins: Wolverine",
      "type": "movie",
      "year": 2009,
      "rating": 7,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/0/08/X-Men_Origins_Wolverine_theatrical_poster.jpg",
      "wikiTitle": "X-Men_Origins:_Wolverine"
    },
    {
      "id": "mov-57",
      "title": "X-Men: First Class",
      "type": "movie",
      "year": 2011,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/5/55/X-MenFirstClassMoviePoster.jpg",
      "wikiTitle": "X-Men:_First_Class"
    },
    {
      "id": "mov-58",
      "title": "The Wolverine",
      "type": "movie",
      "year": 2013,
      "rating": 7.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/7/74/The_Wolverine_posterUS.jpg",
      "wikiTitle": "The_Wolverine_(film)"
    },
    {
      "id": "mov-59",
      "title": "X-Men: Days of Future Past",
      "type": "movie",
      "year": 2014,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/0/0c/X-Men_Days_of_Future_Past_poster.jpg",
      "wikiTitle": "X-Men:_Days_of_Future_Past"
    },
    {
      "id": "mov-60",
      "title": "Deadpool",
      "type": "movie",
      "year": 2016,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/2/23/Deadpool_%282016_poster%29.png",
      "wikiTitle": "Deadpool_(film)"
    },
    {
      "id": "mov-61",
      "title": "X-Men: Apocalypse",
      "type": "movie",
      "year": 2016,
      "rating": 7,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/0/04/X-Men_-_Apocalypse.jpg",
      "wikiTitle": "X-Men:_Apocalypse"
    },
    {
      "id": "mov-62",
      "title": "Logan",
      "type": "movie",
      "year": 2017,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/3/37/Logan_2017_poster.jpg",
      "wikiTitle": "Logan_(film)"
    },
    {
      "id": "mov-63",
      "title": "Deadpool 2",
      "type": "movie",
      "year": 2018,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/c/cf/Deadpool_2_poster.jpg",
      "wikiTitle": "Deadpool_2"
    },
    {
      "id": "mov-64",
      "title": "Dark Phoenix",
      "type": "movie",
      "year": 2019,
      "rating": 6,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/9/9e/Dark_Phoenix_%28film%29.png",
      "wikiTitle": "Dark_Phoenix_(film)"
    },
    {
      "id": "mov-65",
      "title": "The New Mutants",
      "type": "movie",
      "year": 2020,
      "rating": 6,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/1/1a/TheNewMutantsPoster.jpeg",
      "wikiTitle": "The_New_Mutants_(film)"
    },
    {
      "id": "mov-66",
      "title": "Howard the Duck",
      "type": "movie",
      "year": 1986,
      "rating": 5.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/7/7f/Howard_the_Duck_%281986%29.jpg",
      "wikiTitle": "Howard_the_Duck_(film)"
    },
    {
      "id": "mov-67",
      "title": "Blade",
      "type": "movie",
      "year": 1998,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/1/19/Blade_movie.jpg",
      "wikiTitle": "Blade_(1998_film)"
    },
    {
      "id": "mov-68",
      "title": "Blade II",
      "type": "movie",
      "year": 2002,
      "rating": 7.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/6/6d/Blade_II_movie.jpg",
      "wikiTitle": "Blade_II"
    },
    {
      "id": "mov-69",
      "title": "Blade: Trinity",
      "type": "movie",
      "year": 2004,
      "rating": 6.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/8/86/Blade_Trinity_poster.JPG",
      "wikiTitle": "Blade:_Trinity"
    },
    {
      "id": "mov-70",
      "title": "Daredevil (2003)",
      "type": "movie",
      "year": 2003,
      "rating": 6.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/0/04/Daredevil_poster.JPG",
      "wikiTitle": "Daredevil_(film)"
    },
    {
      "id": "mov-71",
      "title": "Hulk (2003)",
      "type": "movie",
      "year": 2003,
      "rating": 6.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/5/59/Hulk_movie.jpg",
      "wikiTitle": "Hulk_(film)"
    },
    {
      "id": "mov-72",
      "title": "The Punisher (2004)",
      "type": "movie",
      "year": 2004,
      "rating": 7.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/d/d9/Punisher_ver2.jpg",
      "wikiTitle": "The_Punisher_(2004_film)"
    },
    {
      "id": "mov-73",
      "title": "Elektra",
      "type": "movie",
      "year": 2005,
      "rating": 5.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/2/21/Elektra_teaser.jpg",
      "wikiTitle": "Elektra_(2005_film)"
    },
    {
      "id": "mov-74",
      "title": "Fantastic Four (2005)",
      "type": "movie",
      "year": 2005,
      "rating": 7,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/4/4a/Fantastic_Four_poster.jpg",
      "wikiTitle": "Fantastic_Four_(2005_film)"
    },
    {
      "id": "mov-75",
      "title": "Fantastic Four: Rise of the Silver Surfer",
      "type": "movie",
      "year": 2007,
      "rating": 6.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/e/e6/Fantastic_Four_2_Poster.jpg",
      "wikiTitle": "Fantastic_Four:_Rise_of_the_Silver_Surfer"
    },
    {
      "id": "mov-76",
      "title": "Ghost Rider",
      "type": "movie",
      "year": 2007,
      "rating": 7,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/7/71/GhostRiderBigPoster.jpg",
      "wikiTitle": "Ghost_Rider_(2007_film)"
    },
    {
      "id": "mov-77",
      "title": "Punisher: War Zone",
      "type": "movie",
      "year": 2008,
      "rating": 7,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/c/cf/Punisherwarzoneteaser.jpg",
      "wikiTitle": "Punisher:_War_Zone"
    },
    {
      "id": "mov-78",
      "title": "Ghost Rider: Spirit of Vengeance",
      "type": "movie",
      "year": 2011,
      "rating": 6,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/2/2f/Ghost_Rider_2_Poster.jpg",
      "wikiTitle": "Ghost_Rider:_Spirit_of_Vengeance"
    },
    {
      "id": "mov-79",
      "title": "Fantastic Four (2015)",
      "type": "movie",
      "year": 2015,
      "rating": 5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/f/f4/Fantastic_Four_2015_poster.jpg",
      "wikiTitle": "Fantastic_Four_(2015_film)"
    },
    {
      "id": "mov-80",
      "title": "Superman (2025)",
      "type": "movie",
      "year": 2025,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/3/32/Superman_%282025_film%29_poster.jpg",
      "wikiTitle": "Superman_(2025_film)"
    },
    {
      "id": "mov-81",
      "title": "Supergirl (2026)",
      "type": "movie",
      "year": 2026,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/5/58/Supergirl_%282026_film%29_poster.jpg",
      "wikiTitle": "Supergirl_(2026_film)"
    },
    {
      "id": "mov-82",
      "title": "Clayface (2026)",
      "type": "movie",
      "year": 2026,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/4/4f/Clayface_%28film%29_poster.jpg",
      "wikiTitle": "Clayface_(film)"
    },
    {
      "id": "mov-83",
      "title": "Man of Steel",
      "type": "movie",
      "year": 2013,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/5/50/Man_of_Steel_%28film%29_poster.jpg",
      "wikiTitle": "Man_of_Steel_(film)"
    },
    {
      "id": "mov-84",
      "title": "Batman v Superman: Dawn of Justice",
      "type": "movie",
      "year": 2016,
      "rating": 7.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/3/31/Batman_v_Superman_Dawn_of_Justice_poster.jpg",
      "wikiTitle": "Batman_v_Superman:_Dawn_of_Justice"
    },
    {
      "id": "mov-85",
      "title": "Suicide Squad",
      "type": "movie",
      "year": 2016,
      "rating": 6.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/5/5c/Suicide_Squad_%282016_film%29_poster.png",
      "wikiTitle": "Suicide_Squad_(2016_film)"
    },
    {
      "id": "mov-86",
      "title": "Wonder Woman",
      "type": "movie",
      "year": 2017,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/b/b0/Wonder_Woman_%282017_film%29_poster.jpg",
      "wikiTitle": "Wonder_Woman_(2017_film)"
    },
    {
      "id": "mov-87",
      "title": "Justice League",
      "type": "movie",
      "year": 2017,
      "rating": 6.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/6/6b/Justice_League_%28film%29_poster.jpg",
      "wikiTitle": "Justice_League_(film)"
    },
    {
      "id": "mov-88",
      "title": "Zack Snyder's Justice League",
      "type": "movie",
      "year": 2021,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/6/60/Zack_Snyder%27s_Justice_League.png",
      "wikiTitle": "Zack_Snyder's_Justice_League"
    },
    {
      "id": "mov-89",
      "title": "Aquaman",
      "type": "movie",
      "year": 2018,
      "rating": 7.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/e/ed/Aquaman_%28film%29_poster.jpg",
      "wikiTitle": "Aquaman_(film)"
    },
    {
      "id": "mov-90",
      "title": "Shazam!",
      "type": "movie",
      "year": 2019,
      "rating": 7.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/c/c2/Shazam%21_%28film%29_poster.jpg",
      "wikiTitle": "Shazam!_(film)"
    },
    {
      "id": "mov-91",
      "title": "Birds of Prey",
      "type": "movie",
      "year": 2020,
      "rating": 7,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/1/1c/Birds_of_Prey_%282020_film%29_poster.jpg",
      "wikiTitle": "Birds_of_Prey_(2020_film)"
    },
    {
      "id": "mov-92",
      "title": "Wonder Woman 1984",
      "type": "movie",
      "year": 2020,
      "rating": 6,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/4/4f/Wonder_Woman_1984_poster.png",
      "wikiTitle": "Wonder_Woman_1984"
    },
    {
      "id": "mov-93",
      "title": "The Suicide Squad",
      "type": "movie",
      "year": 2021,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/0/06/The_Suicide_Squad_%28film%29_poster.jpg",
      "wikiTitle": "The_Suicide_Squad_(film)"
    },
    {
      "id": "mov-94",
      "title": "Black Adam",
      "type": "movie",
      "year": 2022,
      "rating": 7,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/a/a9/Black_Adam_%28film%29_poster.jpg",
      "wikiTitle": "Black_Adam_(film)"
    },
    {
      "id": "mov-95",
      "title": "Shazam! Fury of the Gods",
      "type": "movie",
      "year": 2023,
      "rating": 6.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/f/fb/Shazam%21_Fury_of_the_Gods_%282023%29_Main_Poster.png",
      "wikiTitle": "Shazam!_Fury_of_the_Gods"
    },
    {
      "id": "mov-96",
      "title": "The Flash",
      "type": "movie",
      "year": 2023,
      "rating": 7,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/e/ed/The_Flash_%28film%29_poster.jpg",
      "wikiTitle": "The_Flash_(film)"
    },
    {
      "id": "mov-97",
      "title": "Blue Beetle",
      "type": "movie",
      "year": 2023,
      "rating": 7,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/6/68/Blue_Beetle_%28film%29_poster.jpg",
      "wikiTitle": "Blue_Beetle_(film)"
    },
    {
      "id": "mov-98",
      "title": "Aquaman and the Lost Kingdom",
      "type": "movie",
      "year": 2023,
      "rating": 6.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/4/4a/Aquaman_and_the_Lost_Kingdom_poster.jpg",
      "wikiTitle": "Aquaman_and_the_Lost_Kingdom"
    },
    {
      "id": "mov-99",
      "title": "Batman Begins",
      "type": "movie",
      "year": 2005,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/a/af/Batman_Begins_Poster.jpg",
      "wikiTitle": "Batman_Begins"
    },
    {
      "id": "mov-100",
      "title": "The Dark Knight",
      "type": "movie",
      "year": 2008,
      "rating": 10,
      "favorite": true,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/1/1c/The_Dark_Knight_%282008_film%29.jpg",
      "wikiTitle": "The_Dark_Knight"
    },
    {
      "id": "mov-101",
      "title": "The Dark Knight Rises",
      "type": "movie",
      "year": 2012,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/8/83/Dark_knight_rises_poster.jpg",
      "wikiTitle": "The_Dark_Knight_Rises"
    },
    {
      "id": "mov-102",
      "title": "The Batman",
      "type": "movie",
      "year": 2022,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/f/ff/The_Batman_%28film%29_poster.jpg",
      "wikiTitle": "The_Batman_(film)"
    },
    {
      "id": "mov-103",
      "title": "Joker",
      "type": "movie",
      "year": 2019,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/e/e1/Joker_%282019_film%29_poster.jpg",
      "wikiTitle": "Joker_(2019_film)"
    },
    {
      "id": "mov-104",
      "title": "Interstellar",
      "type": "movie",
      "year": 2014,
      "rating": 10,
      "favorite": true,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg",
      "wikiTitle": "Interstellar_(film)"
    },
    {
      "id": "mov-105",
      "title": "Inception",
      "type": "movie",
      "year": 2010,
      "rating": 9.5,
      "favorite": true,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg",
      "wikiTitle": "Inception"
    },
    {
      "id": "mov-106",
      "title": "Tenet",
      "type": "movie",
      "year": 2020,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/1/14/Tenet_movie_poster.jpg",
      "wikiTitle": "Tenet_(film)"
    },
    {
      "id": "mov-107",
      "title": "Gladiator",
      "type": "movie",
      "year": 2000,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/f/fb/Gladiator_%282000_film_poster%29.png",
      "wikiTitle": "Gladiator_(2000_film)"
    },
    {
      "id": "mov-108",
      "title": "Titanic",
      "type": "movie",
      "year": 1997,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/1/18/Titanic_%281997_film%29_poster.png",
      "wikiTitle": "Titanic_(1997_film)"
    },
    {
      "id": "mov-109",
      "title": "Avatar",
      "type": "movie",
      "year": 2009,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/d/d6/Avatar_%282009_film%29_poster.jpg",
      "wikiTitle": "Avatar_(2009_film)"
    },
    {
      "id": "mov-110",
      "title": "Avatar: The Way of Water",
      "type": "movie",
      "year": 2022,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/5/54/Avatar_The_Way_of_Water_poster.jpg",
      "wikiTitle": "Avatar:_The_Way_of_Water"
    },
    {
      "id": "mov-111",
      "title": "Avatar: Fire and Ash",
      "type": "movie",
      "year": 2025,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/9/95/Avatar_Fire_and_Ash_poster.jpeg",
      "wikiTitle": "Avatar:_Fire_and_Ash"
    },
    {
      "id": "mov-112",
      "title": "The Lord of the Rings: The Fellowship of the Ring",
      "type": "movie",
      "year": 2001,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/f/fb/Lord_Rings_Fellowship_Ring.jpg",
      "wikiTitle": "The_Lord_of_the_Rings:_The_Fellowship_of_the_Ring"
    },
    {
      "id": "mov-113",
      "title": "The Lord of the Rings: The Two Towers",
      "type": "movie",
      "year": 2002,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/a/a1/Lord_Rings_Two_Towers.jpg",
      "wikiTitle": "The_Lord_of_the_Rings:_The_Two_Towers"
    },
    {
      "id": "mov-114",
      "title": "The Lord of the Rings: The Return of the King",
      "type": "movie",
      "year": 2003,
      "rating": 10,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/4/48/Lord_Rings_Return_King.jpg",
      "wikiTitle": "The_Lord_of_the_Rings:_The_Return_of_the_King"
    },
    {
      "id": "mov-115",
      "title": "Harry Potter and the Sorcerer's Stone",
      "type": "movie",
      "year": 2001,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/7/7a/Harry_Potter_and_the_Philosopher%27s_Stone_banner.jpg",
      "wikiTitle": "Harry_Potter_and_the_Philosopher's_Stone_(film)"
    },
    {
      "id": "mov-116",
      "title": "Harry Potter and the Prisoner of Azkaban",
      "type": "movie",
      "year": 2004,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/1/18/Harry_Potter_and_the_Prisoner_of_Azkaban_film_poster.jpg",
      "wikiTitle": "Harry_Potter_and_the_Prisoner_of_Azkaban_(film)"
    },
    {
      "id": "mov-117",
      "title": "Harry Potter and the Deathly Hallows – Part 2",
      "type": "movie",
      "year": 2011,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/d/df/Harry_Potter_and_the_Deathly_Hallows_%E2%80%93_Part_2.jpg",
      "wikiTitle": "Harry_Potter_and_the_Deathly_Hallows_–_Part_2"
    },
    {
      "id": "mov-118",
      "title": "Jurassic Park",
      "type": "movie",
      "year": 1993,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/e/e7/Jurassic_Park_poster.jpg",
      "wikiTitle": "Jurassic_Park_(film)"
    },
    {
      "id": "mov-119",
      "title": "Back to the Future",
      "type": "movie",
      "year": 1985,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/d/d2/Back_to_the_Future.jpg",
      "wikiTitle": "Back_to_the_Future"
    },
    {
      "id": "mov-120",
      "title": "Terminator 2: Judgment Day",
      "type": "movie",
      "year": 1991,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/5/5e/Terminator_2-Judgment_Day.png",
      "wikiTitle": "Terminator_2:_Judgment_Day"
    },
    {
      "id": "mov-121",
      "title": "Oppenheimer",
      "type": "movie",
      "year": 2023,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/4/4a/Oppenheimer_%28film%29.jpg",
      "wikiTitle": "Oppenheimer_(film)"
    },
    {
      "id": "mov-122",
      "title": "Blade Runner",
      "type": "movie",
      "year": 1982,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/9/9f/Blade_Runner_%281982_poster%29.png",
      "wikiTitle": "Blade_Runner"
    },
    {
      "id": "mov-123",
      "title": "Blade Runner 2049",
      "type": "movie",
      "year": 2017,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/9/9b/Blade_Runner_2049_poster.png",
      "wikiTitle": "Blade_Runner_2049"
    },
    {
      "id": "mov-124",
      "title": "Dune",
      "type": "movie",
      "year": 2021,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/8/8e/Dune_%282021_film%29.jpg",
      "wikiTitle": "Dune_(2021_film)"
    },
    {
      "id": "mov-125",
      "title": "Dune: Part Two",
      "type": "movie",
      "year": 2024,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/5/52/Dune_Part_Two_poster.jpeg",
      "wikiTitle": "Dune:_Part_Two"
    },
    {
      "id": "mov-126",
      "title": "Mad Max: Fury Road",
      "type": "movie",
      "year": 2015,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/6/6e/Mad_Max_Fury_Road.jpg",
      "wikiTitle": "Mad_Max:_Fury_Road"
    },
    {
      "id": "mov-127",
      "title": "Furiosa: A Mad Max Saga",
      "type": "movie",
      "year": 2024,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/3/34/Furiosa_A_Mad_Max_Saga.jpg",
      "wikiTitle": "Furiosa:_A_Mad_Max_Saga"
    },
    {
      "id": "mov-128",
      "title": "John Wick",
      "type": "movie",
      "year": 2014,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/9/98/John_Wick_TeaserPoster.jpg",
      "wikiTitle": "John_Wick_(film)"
    },
    {
      "id": "mov-129",
      "title": "John Wick: Chapter 4",
      "type": "movie",
      "year": 2023,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/d/d0/John_Wick_-_Chapter_4_promotional_poster.jpg",
      "wikiTitle": "John_Wick:_Chapter_4"
    },
    {
      "id": "mov-130",
      "title": "Mission: Impossible – Fallout",
      "type": "movie",
      "year": 2018,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/f/ff/MI_%E2%80%93_Fallout.jpg",
      "wikiTitle": "Mission:_Impossible_–_Fallout"
    },
    {
      "id": "mov-131",
      "title": "Top Gun: Maverick",
      "type": "movie",
      "year": 2022,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/1/13/Top_Gun_Maverick_Poster.jpg",
      "wikiTitle": "Top_Gun:_Maverick"
    },
    {
      "id": "mov-132",
      "title": "Toy Story",
      "type": "movie",
      "year": 1995,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/1/13/Toy_Story.jpg",
      "wikiTitle": "Toy_Story"
    },
    {
      "id": "mov-133",
      "title": "The Incredibles",
      "type": "movie",
      "year": 2004,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/2/27/The_Incredibles_%282004_animated_feature_film%29.jpg",
      "wikiTitle": "The_Incredibles"
    },
    {
      "id": "mov-134",
      "title": "The Lion King",
      "type": "movie",
      "year": 1994,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/3/3d/The_Lion_King_poster.jpg",
      "wikiTitle": "The_Lion_King"
    },
    {
      "id": "mov-135",
      "title": "Spirited Away",
      "type": "movie",
      "year": 2001,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/d/db/Spirited_Away_Japanese_poster.png",
      "wikiTitle": "Spirited_Away"
    },
    {
      "id": "mov-136",
      "title": "Your Name",
      "type": "movie",
      "year": 2016,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/0/0b/Your_Name_poster.png",
      "wikiTitle": "Your_Name"
    },
    {
      "id": "mov-137",
      "title": "Kung Fu Panda",
      "type": "movie",
      "year": 2008,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/7/76/Kungfupanda.jpg",
      "wikiTitle": "Kung_Fu_Panda_(film)"
    },
    {
      "id": "mov-138",
      "title": "How to Train Your Dragon",
      "type": "movie",
      "year": 2010,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/9/99/How_to_Train_Your_Dragon_Poster.jpg",
      "wikiTitle": "How_to_Train_Your_Dragon_(film)"
    },
    {
      "id": "mov-139",
      "title": "WALL-E",
      "type": "movie",
      "year": 2008,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/4/4c/WALL-E_poster.jpg",
      "wikiTitle": "WALL-E"
    },
    {
      "id": "mov-140",
      "title": "Finding Nemo",
      "type": "movie",
      "year": 2003,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/2/29/Finding_Nemo.jpg",
      "wikiTitle": "Finding_Nemo"
    },
    {
      "id": "mov-141",
      "title": "Game of Thrones",
      "type": "series",
      "year": 2011,
      "rating": 10,
      "favorite": true,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/498/1245274.jpg",
      "wikiTitle": "Game_of_Thrones"
    },
    {
      "id": "mov-142",
      "title": "Dark",
      "type": "series",
      "year": 2017,
      "rating": 10,
      "favorite": true,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/504/1262352.jpg",
      "wikiTitle": "Dark_(TV_series)"
    },
    {
      "id": "mov-143",
      "title": "Money Heist (La Casa de Papel)",
      "type": "series",
      "year": 2017,
      "rating": 10,
      "favorite": true,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/430/1076004.jpg",
      "wikiTitle": "Money_Heist"
    },
    {
      "id": "mov-144",
      "title": "Better Call Saul",
      "type": "series",
      "year": 2015,
      "rating": 10,
      "favorite": true,
      "posterUrl": "https://thumb.wikimedia.org/wikipedia/en/thumb/8/8a/Better_Call_Saul_logo.svg/500px-Better_Call_Saul_logo.svg.png",
      "wikiTitle": "Better_Call_Saul"
    },
    {
      "id": "mov-145",
      "title": "Breaking Bad",
      "type": "series",
      "year": 2008,
      "rating": 10,
      "favorite": false,
      "posterUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Breaking_Bad_logo.svg/500px-Breaking_Bad_logo.svg.png",
      "wikiTitle": "Breaking_Bad"
    },
    {
      "id": "mov-146",
      "title": "The Sopranos",
      "type": "series",
      "year": 1999,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/4/11341.jpg",
      "wikiTitle": "The_Sopranos"
    },
    {
      "id": "mov-147",
      "title": "The Wire",
      "type": "series",
      "year": 2002,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/The_Wire_logo.svg/1280px-The_Wire_logo.svg.png",
      "wikiTitle": "The_Wire"
    },
    {
      "id": "mov-148",
      "title": "Peaky Blinders",
      "type": "series",
      "year": 2013,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/e/e8/Peaky_Blinders_titlecard.jpg",
      "wikiTitle": "Peaky_Blinders_(TV_series)"
    },
    {
      "id": "mov-149",
      "title": "Succession",
      "type": "series",
      "year": 2018,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/commons/7/73/SuccessionTV.png",
      "wikiTitle": "Succession_(TV_series)"
    },
    {
      "id": "mov-150",
      "title": "Narcos",
      "type": "series",
      "year": 2015,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/0/0a/Narcos_title_card.jpg",
      "wikiTitle": "Narcos"
    },
    {
      "id": "mov-151",
      "title": "Ozark",
      "type": "series",
      "year": 2017,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/398/996611.jpg",
      "wikiTitle": "Ozark_(TV_series)"
    },
    {
      "id": "mov-152",
      "title": "Fargo",
      "type": "series",
      "year": 2014,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Fargo_%28TV_logo%29.svg/1280px-Fargo_%28TV_logo%29.svg.png",
      "wikiTitle": "Fargo_(TV_series)"
    },
    {
      "id": "mov-153",
      "title": "True Detective",
      "type": "series",
      "year": 2014,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/5/5a/True_Detective_2014_Intertitle.jpg",
      "wikiTitle": "True_Detective"
    },
    {
      "id": "mov-154",
      "title": "Mindhunter",
      "type": "series",
      "year": 2017,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/501/1253490.jpg",
      "wikiTitle": "Mindhunter_(TV_series)"
    },
    {
      "id": "mov-155",
      "title": "Dexter",
      "type": "series",
      "year": 2006,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/498/1246067.jpg",
      "wikiTitle": "Dexter_(TV_series)"
    },
    {
      "id": "mov-156",
      "title": "Prison Break",
      "type": "series",
      "year": 2005,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/104/261034.jpg",
      "wikiTitle": "Prison_Break"
    },
    {
      "id": "mov-157",
      "title": "Sons of Anarchy",
      "type": "series",
      "year": 2008,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/7/7b/SOATitlecard.jpg",
      "wikiTitle": "Sons_of_Anarchy"
    },
    {
      "id": "mov-158",
      "title": "Boardwalk Empire",
      "type": "series",
      "year": 2010,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/2/2d/Boardwalk_Empire_2010_Intertitle.png",
      "wikiTitle": "Boardwalk_Empire"
    },
    {
      "id": "mov-159",
      "title": "Mr. Robot",
      "type": "series",
      "year": 2015,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/211/528026.jpg",
      "wikiTitle": "Mr._Robot"
    },
    {
      "id": "mov-160",
      "title": "Mad Men",
      "type": "series",
      "year": 2007,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/3/33/Mad-men-title-card.jpg",
      "wikiTitle": "Mad_Men"
    },
    {
      "id": "mov-161",
      "title": "House of Cards",
      "type": "series",
      "year": 2013,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/3/3f/House_of_Cards_title_card.png",
      "wikiTitle": "House_of_Cards_(American_TV_series)"
    },
    {
      "id": "mov-162",
      "title": "The Crown",
      "type": "series",
      "year": 2016,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/632/1580063.jpg",
      "wikiTitle": "The_Crown_(TV_series)"
    },
    {
      "id": "mov-163",
      "title": "Yellowstone",
      "type": "series",
      "year": 2018,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/545/1362616.jpg",
      "wikiTitle": "Yellowstone_(American_TV_series)"
    },
    {
      "id": "mov-164",
      "title": "Shōgun",
      "type": "series",
      "year": 2024,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/b/b6/Sh%C5%8Dgun_%282024_miniseries%29_poster.jpg",
      "wikiTitle": "Sh%C5%8Dgun_(2024_TV_series)"
    },
    {
      "id": "mov-165",
      "title": "The Bear",
      "type": "series",
      "year": 2022,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/629/1574642.jpg",
      "wikiTitle": "The_Bear_(TV_series)"
    },
    {
      "id": "mov-166",
      "title": "Euphoria",
      "type": "series",
      "year": 2019,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/621/1552657.jpg",
      "wikiTitle": "Euphoria_(American_TV_series)"
    },
    {
      "id": "mov-167",
      "title": "Squid Game",
      "type": "series",
      "year": 2021,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Squid_Game_2021_vector_logo_english.svg/3840px-Squid_Game_2021_vector_logo_english.svg.png",
      "wikiTitle": "Squid_Game"
    },
    {
      "id": "mov-168",
      "title": "Adolescence",
      "type": "series",
      "year": 2025,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/5/5d/Adolescence_%28TV_series%29.jpg",
      "wikiTitle": "Adolescence_(TV_series)"
    },
    {
      "id": "mov-169",
      "title": "The Queen's Gambit",
      "type": "series",
      "year": 2020,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/1/12/The_Queen%27s_Gambit_%28miniseries%29.png",
      "wikiTitle": "The_Queen's_Gambit_(miniseries)"
    },
    {
      "id": "mov-170",
      "title": "Chernobyl",
      "type": "series",
      "year": 2019,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/a/a7/Chernobyl_2019_Miniseries.jpg",
      "wikiTitle": "Chernobyl_(miniseries)"
    },
    {
      "id": "mov-171",
      "title": "Band of Brothers",
      "type": "series",
      "year": 2001,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/80/201679.jpg",
      "wikiTitle": "Band_of_Brothers_(miniseries)"
    },
    {
      "id": "mov-172",
      "title": "House of the Dragon",
      "type": "series",
      "year": 2022,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4b/House_of_the_dragon_logo.png",
      "wikiTitle": "House_of_the_Dragon"
    },
    {
      "id": "mov-173",
      "title": "Stranger Things",
      "type": "series",
      "year": 2016,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/commons/3/38/Stranger_Things_logo.png",
      "wikiTitle": "Stranger_Things"
    },
    {
      "id": "mov-174",
      "title": "Black Mirror",
      "type": "series",
      "year": 2011,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/564/1411764.jpg",
      "wikiTitle": "Black_Mirror"
    },
    {
      "id": "mov-175",
      "title": "The Last of Us",
      "type": "series",
      "year": 2023,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/563/1409008.jpg",
      "wikiTitle": "The_Last_of_Us_(TV_series)"
    },
    {
      "id": "mov-176",
      "title": "The Witcher",
      "type": "series",
      "year": 2019,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/0/05/The_Witcher_Logo.png",
      "wikiTitle": "The_Witcher_(TV_series)"
    },
    {
      "id": "mov-177",
      "title": "The Boys",
      "type": "series",
      "year": 2019,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/The_Boys_TV_series_logo.svg/3840px-The_Boys_TV_series_logo.svg.png",
      "wikiTitle": "The_Boys_(TV_series)"
    },
    {
      "id": "mov-178",
      "title": "Gen V",
      "type": "series",
      "year": 2023,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/7/76/Gen_V_Title_Card.png",
      "wikiTitle": "Gen_V"
    },
    {
      "id": "mov-179",
      "title": "Daredevil",
      "type": "series",
      "year": 2015,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/8/8a/Daredevil_%28TV_series%29_logo.jpg",
      "wikiTitle": "Daredevil_(TV_series)"
    },
    {
      "id": "mov-180",
      "title": "Loki",
      "type": "series",
      "year": 2021,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/4/4e/Loki_%28TV_series%29_logo.png",
      "wikiTitle": "Loki_(TV_series)"
    },
    {
      "id": "mov-181",
      "title": "WandaVision",
      "type": "series",
      "year": 2021,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/2/20/WandaVision_logo.png",
      "wikiTitle": "WandaVision"
    },
    {
      "id": "mov-182",
      "title": "Moon Knight",
      "type": "series",
      "year": 2022,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/a/a8/Moon_Knight_%28miniseries%29_logo.jpg",
      "wikiTitle": "Moon_Knight_(TV_series)"
    },
    {
      "id": "mov-183",
      "title": "The Mandalorian",
      "type": "series",
      "year": 2019,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/501/1253498.jpg",
      "wikiTitle": "The_Mandalorian"
    },
    {
      "id": "mov-184",
      "title": "Andor",
      "type": "series",
      "year": 2022,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/564/1411766.jpg",
      "wikiTitle": "Andor_(TV_series)"
    },
    {
      "id": "mov-185",
      "title": "Arcane",
      "type": "series",
      "year": 2021,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/536/1340287.jpg",
      "wikiTitle": "Arcane_(TV_series)"
    },
    {
      "id": "mov-186",
      "title": "Cyberpunk: Edgerunners",
      "type": "series",
      "year": 2022,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/a/a1/Cyberpunk_Edgerunners_poster.jpg",
      "wikiTitle": "Cyberpunk:_Edgerunners"
    },
    {
      "id": "mov-187",
      "title": "Fallout",
      "type": "series",
      "year": 2024,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Fallout_television_series_logo.svg/500px-Fallout_television_series_logo.svg.png",
      "wikiTitle": "Fallout_(American_TV_series)"
    },
    {
      "id": "mov-188",
      "title": "Severance",
      "type": "series",
      "year": 2022,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/548/1371406.jpg",
      "wikiTitle": "Severance_(TV_series)"
    },
    {
      "id": "mov-189",
      "title": "Silo",
      "type": "series",
      "year": 2023,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/631/1577677.jpg",
      "wikiTitle": "Silo_(TV_series)"
    },
    {
      "id": "mov-190",
      "title": "Westworld",
      "type": "series",
      "year": 2016,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/445/1113927.jpg",
      "wikiTitle": "Westworld_(TV_series)"
    },
    {
      "id": "mov-191",
      "title": "Lost",
      "type": "series",
      "year": 2004,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Lost_main_title.svg/500px-Lost_main_title.svg.png",
      "wikiTitle": "Lost_(TV_series)"
    },
    {
      "id": "mov-192",
      "title": "The Walking Dead",
      "type": "series",
      "year": 2010,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/424/1061900.jpg",
      "wikiTitle": "The_Walking_Dead_(TV_series)"
    },
    {
      "id": "mov-193",
      "title": "Supernatural",
      "type": "series",
      "year": 2005,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/445/1114097.jpg",
      "wikiTitle": "Supernatural_(American_TV_series)"
    },
    {
      "id": "mov-194",
      "title": "The Vampire Diaries",
      "type": "series",
      "year": 2009,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://thumb.wikimedia.org/wikipedia/en/thumb/5/5b/The_Vampire_Diaries_Logo.svg/500px-The_Vampire_Diaries_Logo.svg.png",
      "wikiTitle": "The_Vampire_Diaries"
    },
    {
      "id": "mov-195",
      "title": "Lucifer",
      "type": "series",
      "year": 2016,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Lucifer_tv_logo.svg/960px-Lucifer_tv_logo.svg.png",
      "wikiTitle": "Lucifer_(TV_series)"
    },
    {
      "id": "mov-196",
      "title": "Doctor Who",
      "type": "series",
      "year": 2005,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/d/d1/Doctor_Who_title_card.png",
      "wikiTitle": "Doctor_Who"
    },
    {
      "id": "mov-197",
      "title": "The Lord of the Rings: The Rings of Power",
      "type": "series",
      "year": 2022,
      "rating": 7.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/1/1d/LOTR_The_Rings_of_Power_logo.jpg",
      "wikiTitle": "The_Lord_of_the_Rings:_The_Rings_of_Power"
    },
    {
      "id": "mov-198",
      "title": "From",
      "type": "series",
      "year": 2022,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/f/fa/From_title_card.jpg",
      "wikiTitle": "From_(TV_series)"
    },
    {
      "id": "mov-199",
      "title": "Blade Runner 2099",
      "type": "series",
      "year": 2026,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/653/1634189.jpg",
      "wikiTitle": "Blade_Runner_2099"
    },
    {
      "id": "mov-200",
      "title": "A Knight of the Seven Kingdoms",
      "type": "series",
      "year": 2026,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/608/1521912.jpg",
      "wikiTitle": "A_Knight_of_the_Seven_Kingdoms_(TV_series)"
    },
    {
      "id": "mov-201",
      "title": "The Day of the Jackal",
      "type": "series",
      "year": 2024,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/541/1352923.jpg",
      "wikiTitle": "The_Day_of_the_Jackal_(TV_series)"
    },
    {
      "id": "mov-202",
      "title": "All of Us Are Dead",
      "type": "series",
      "year": 2022,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/394/985544.jpg",
      "wikiTitle": "All_of_Us_Are_Dead"
    },
    {
      "id": "mov-203",
      "title": "Peacemaker",
      "type": "series",
      "year": 2022,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/586/1466413.jpg",
      "wikiTitle": "Peacemaker_(TV_series)"
    },
    {
      "id": "mov-204",
      "title": "Banshee",
      "type": "series",
      "year": 2013,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Banshee_%28Home_Box_Office%2C_Inc%29_blood_red_logo.svg/960px-Banshee_%28Home_Box_Office%2C_Inc%29_blood_red_logo.svg.png",
      "wikiTitle": "Banshee_(TV_series)"
    },
    {
      "id": "mov-205",
      "title": "The Flash",
      "type": "series",
      "year": 2014,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/448/1121792.jpg",
      "wikiTitle": "The_Flash_(2014_TV_series)"
    },
    {
      "id": "mov-206",
      "title": "The Punisher",
      "type": "series",
      "year": 2017,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/f/fc/Punisher_%28TV_series%29_logo.jpg",
      "wikiTitle": "The_Punisher_(TV_series)"
    },
    {
      "id": "mov-207",
      "title": "Vikings",
      "type": "series",
      "year": 2013,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/9/99/Vikings_Title.png",
      "wikiTitle": "Vikings_(TV_series)"
    },
    {
      "id": "mov-208",
      "title": "Vikings: Valhalla",
      "type": "series",
      "year": 2022,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/b/bb/Vikings_Valhalla_logo.jpg",
      "wikiTitle": "Vikings:_Valhalla"
    },
    {
      "id": "mov-209",
      "title": "Shooter",
      "type": "series",
      "year": 2016,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/232/581546.jpg",
      "wikiTitle": "Shooter_(TV_series)"
    },
    {
      "id": "mov-210",
      "title": "Scorpion",
      "type": "series",
      "year": 2014,
      "rating": 7.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/0/03/Scorpion_intertitle.png",
      "wikiTitle": "Scorpion_(TV_series)"
    },
    {
      "id": "mov-211",
      "title": "Bodyguard",
      "type": "series",
      "year": 2018,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/1/1c/Bodyguard_tv_series_2018_titlecard.JPG",
      "wikiTitle": "Bodyguard_(British_TV_series)"
    },
    {
      "id": "mov-212",
      "title": "The Terminal List",
      "type": "series",
      "year": 2022,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/646/1617453.jpg",
      "wikiTitle": "The_Terminal_List"
    },
    {
      "id": "mov-213",
      "title": "The Terminal List: Dark Wolf",
      "type": "series",
      "year": 2025,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/590/1475632.jpg",
      "wikiTitle": "The_Terminal_List:_Dark_Wolf"
    },
    {
      "id": "mov-214",
      "title": "SEAL Team",
      "type": "series",
      "year": 2017,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/530/1326912.jpg",
      "wikiTitle": "SEAL_Team_(TV_series)"
    },
    {
      "id": "mov-215",
      "title": "Tom Clancy's Jack Ryan",
      "type": "series",
      "year": 2018,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/1/12/Jack_Ryan.png",
      "wikiTitle": "Jack_Ryan_(TV_series)"
    },
    {
      "id": "mov-216",
      "title": "The Night Agent",
      "type": "series",
      "year": 2023,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/614/1536331.jpg",
      "wikiTitle": "The_Night_Agent"
    },
    {
      "id": "mov-217",
      "title": "Reacher",
      "type": "series",
      "year": 2022,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/commons/2/25/Reacher_series_title_card.png",
      "wikiTitle": "Reacher_(TV_series)"
    },
    {
      "id": "mov-218",
      "title": "What If...?",
      "type": "series",
      "year": 2021,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/543/1358372.jpg",
      "wikiTitle": "What_If...?_(TV_series)"
    },
    {
      "id": "mov-219",
      "title": "Berlin",
      "type": "series",
      "year": 2023,
      "rating": 8,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/497/1243972.jpg",
      "wikiTitle": "Berlin_(Spanish_TV_series)"
    },
    {
      "id": "mov-220",
      "title": "Lessons in Chemistry",
      "type": "series",
      "year": 2023,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/480/1202302.jpg",
      "wikiTitle": "Lessons_in_Chemistry_(miniseries)"
    },
    {
      "id": "mov-221",
      "title": "Formula 1: Drive to Survive",
      "type": "series",
      "year": 2019,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/615/1539219.jpg",
      "wikiTitle": "Formula_1:_Drive_to_Survive"
    },
    {
      "id": "mov-222",
      "title": "Arrow",
      "type": "series",
      "year": 2012,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/1/1b/Arrow_Intertitle.png",
      "wikiTitle": "Arrow_(TV_series)"
    },
    {
      "id": "mov-223",
      "title": "Superman & Lois",
      "type": "series",
      "year": 2021,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/545/1362617.jpg",
      "wikiTitle": "Superman_%26_Lois"
    },
    {
      "id": "mov-224",
      "title": "Senna",
      "type": "series",
      "year": 2024,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/545/1364921.jpg",
      "wikiTitle": "Senna_(miniseries)"
    },
    {
      "id": "mov-225",
      "title": "Spider-Noir",
      "type": "series",
      "year": 2026,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/626/1566111.jpg",
      "wikiTitle": "Spider-Noir"
    },
    {
      "id": "mov-226",
      "title": "Iron Fist",
      "type": "series",
      "year": 2017,
      "rating": 7,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/e/eb/Iron_Fist_%28TV_series%29_logo.png",
      "wikiTitle": "Iron_Fist_(TV_series)"
    },
    {
      "id": "mov-227",
      "title": "Daredevil: Born Again",
      "type": "series",
      "year": 2025,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/en/d/d9/Daredevil_Born_Again_logo.jpeg",
      "wikiTitle": "Daredevil:_Born_Again"
    },
    {
      "id": "mov-228",
      "title": "Sherlock",
      "type": "series",
      "year": 2010,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/171/428042.jpg",
      "wikiTitle": "Sherlock_(TV_series)"
    },
    {
      "id": "mov-229",
      "title": "Hannibal",
      "type": "series",
      "year": 2013,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/498/1246088.jpg",
      "wikiTitle": "Hannibal_(TV_series)"
    },
    {
      "id": "mov-230",
      "title": "The Penguin",
      "type": "series",
      "year": 2024,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d4/The_Penguin_%28TV_series%29_logo.png",
      "wikiTitle": "The_Penguin_(TV_series)"
    },
    {
      "id": "mov-231",
      "title": "Invincible",
      "type": "series",
      "year": 2021,
      "rating": 9.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/618/1545777.jpg",
      "wikiTitle": "Invincible_(TV_series)"
    },
    {
      "id": "mov-232",
      "title": "3 Body Problem",
      "type": "series",
      "year": 2024,
      "rating": 8.5,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/652/1631884.jpg",
      "wikiTitle": "3_Body_Problem_(TV_series)"
    },
    {
      "id": "mov-233",
      "title": "The Mentalist",
      "type": "series",
      "year": 2008,
      "rating": 9,
      "favorite": false,
      "posterUrl": "https://static.tvmaze.com/uploads/images/original_untouched/0/1239.jpg",
      "wikiTitle": "The_Mentalist"
    }
  ],
  favoriteHeroes: [
    { id: 'hero-1', name: 'Spider-Man', titleCard: 'Friendly Neighborhood Web-Slinger', wikiTitle: 'Peter_Parker_(Marvel_Cinematic_Universe)', posterUrl: 'https://upload.wikimedia.org/wikipedia/en/0/0f/Tom_Holland_as_Spider-Man.jpg', emblem: '🕷️' },
    { id: 'hero-2', name: 'Captain America', titleCard: 'The First Avenger', wikiTitle: 'Captain_America:_The_Winter_Soldier', posterUrl: 'https://upload.wikimedia.org/wikipedia/en/9/9e/Captain_America_The_Winter_Soldier_poster.jpg', emblem: '🛡️' },
    { id: 'hero-3', name: 'Superman', titleCard: 'Man of Steel', wikiTitle: 'Man_of_Steel_(film)', posterUrl: 'https://upload.wikimedia.org/wikipedia/en/5/50/Man_of_Steel_%28film%29_poster.jpg', emblem: '☄️' },
    { id: 'hero-4', name: 'Flash', titleCard: 'The Scarlet Speedster', wikiTitle: 'The_Flash_(2014_TV_series)', posterUrl: 'https://static.tvmaze.com/uploads/images/original_untouched/448/1121792.jpg', emblem: '⚡' },
    { id: 'hero-5', name: 'Deadpool', titleCard: 'Merc With a Mouth', wikiTitle: 'Deadpool_%26_Wolverine', posterUrl: 'https://upload.wikimedia.org/wikipedia/en/4/4c/Deadpool_%26_Wolverine_poster.jpg', emblem: '⚔️' },
    { id: 'hero-6', name: 'Loki', titleCard: 'God of Stories', wikiTitle: 'Loki_(Marvel_Cinematic_Universe)', posterUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/55/Tom_Hiddleston_as_Loki.jpg', emblem: '👑' }
  ],
  favoriteVillains: [
    { id: 'vil-1', name: 'Thanos', titleCard: 'The Mad Titan', wikiTitle: 'Thanos_(Marvel_Cinematic_Universe)', posterUrl: 'https://upload.wikimedia.org/wikipedia/en/7/7b/Josh_Brolin_as_Thanos.jpeg', emblem: '💎' },
    { id: 'vil-2', name: 'Homelander', titleCard: 'Leader of The Seven', wikiTitle: 'Antony_Starr', posterUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/52/Antony_Starr_by_Gage_Skidmore.jpg', emblem: '🔥' },
    { id: 'vil-3', name: 'Omni-Man', titleCard: 'Viltrumite Conqueror', wikiTitle: 'Invincible_(TV_series)', posterUrl: 'https://static.tvmaze.com/uploads/images/original_untouched/618/1545777.jpg', emblem: '🩸' }
  ],
  favoriteArtists: ["Imagine Dragons","A. R. Rahman","Anirudh","Sai Abhyankkar","Sia","Eminem"],
  songs: [
    {
      "id": "song-1",
      "title": "Let Her Go",
      "artist": "Passenger",
      "vibe": "Acoustic Feels",
      "artUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/9b/7e/28/9b7e2896-e049-1663-6791-e0111690ffc1/067003051361.png/600x600bb.jpg",
      "wikiTitle": "Let_Her_Go_(Passenger_song)",
      "url": "https://open.spotify.com/search/Let%20Her%20Go%20Passenger"
    },
    {
      "id": "song-2",
      "title": "Let Me Down Slowly",
      "artist": "Alec Benjamin",
      "vibe": "Late Night",
      "artUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/18/12/90/181290f5-737e-ac92-201f-d2f65c973f60/075679859518.jpg/600x600bb.jpg",
      "wikiTitle": "Let_Me_Down_Slowly",
      "url": "https://open.spotify.com/search/Let%20Me%20Down%20Slowly%20Alec%20Benjamin"
    },
    {
      "id": "song-3",
      "title": "Arcade",
      "artist": "Duncan Laurence",
      "vibe": "Cinematic Pop",
      "artUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/fc/bc/17/fcbc17bb-22cf-5407-6e73-071f54f9c73e/20UMGIM29870.rgb.jpg/600x600bb.jpg",
      "wikiTitle": "Arcade_(song)",
      "url": "https://open.spotify.com/search/Arcade%20Duncan%20Laurence"
    },
    {
      "id": "song-4",
      "title": "Moral of the Story",
      "artist": "Ashe",
      "vibe": "Indie Pop",
      "artUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/5e/de/66/5ede6659-0d9c-91dd-d0bb-b6f586fd3945/858275061178.png/600x600bb.jpg",
      "wikiTitle": "Moral_of_the_Story_(song)",
      "url": "https://open.spotify.com/search/Moral%20of%20the%20Story%20Ashe"
    },
    {
      "id": "song-5",
      "title": "Love Me Not",
      "artist": "Ravyn Lenae",
      "vibe": "R&B Groove",
      "artUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/07/8c/6c/078c6c94-d38d-0451-d57b-23e957b569f8/075679660893.jpg/600x600bb.jpg",
      "wikiTitle": "Love_Me_Not_(Ravyn_Lenae_song)",
      "url": "https://open.spotify.com/search/Love%20Me%20Not%20Ravyn%20Lenae"
    },
    {
      "id": "song-6",
      "title": "Snowman",
      "artist": "Sia",
      "vibe": "Winter Chill",
      "artUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/85/c3/21/85c32113-1c4c-571c-7602-88f568d8081c/075679861016.jpg/600x600bb.jpg",
      "wikiTitle": "Snowman_(Sia_song)",
      "url": "https://open.spotify.com/search/Snowman%20Sia"
    },
    {
      "id": "song-7",
      "title": "Mockingbird",
      "artist": "Eminem",
      "vibe": "Hip-Hop Classic",
      "artUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/49/2c/16/492c1618-544d-2587-094c-009b059ba96f/00602567850359.rgb.jpg/600x600bb.jpg",
      "wikiTitle": "Mockingbird_(Eminem_song)",
      "url": "https://open.spotify.com/search/Mockingbird%20Eminem"
    },
    {
      "id": "song-8",
      "title": "Deewaana Deewaana",
      "artist": "A. R. Rahman (Tere Ishk Mein • Dhanush)",
      "vibe": "Tere Ishk Mein",
      "artUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d8/a7/e9/d8a7e981-9481-8641-6595-a198f033de7e/8903431151155_cover.jpg/600x600bb.jpg",
      "wikiTitle": "Tere_Ishk_Mein",
      "url": "https://open.spotify.com/search/Deewaana%20Deewaana%20Tere%20Ishk%20Mein"
    },
    {
      "id": "song-9",
      "title": "Saiyaara",
      "artist": "Tanishk Bagchi, Faheem Abdullah & Arslan Nizami",
      "vibe": "Soulful Melody",
      "artUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c6/6a/a3/c66aa366-4522-14b8-c629-7cfee5422fc0/Saiyaara_Album_Cover.jpg/600x600bb.jpg",
      "wikiTitle": "",
      "url": "https://open.spotify.com/search/Saiyaara%20Faheem%20Abdullah"
    },
    {
      "id": "song-10",
      "title": "Nallaru Po (Nalaru Po)",
      "artist": "Sai Abhyankkar, Tippu & Mohit Chauhan",
      "vibe": "Dude (2025)",
      "artUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/be/08/0d/be080d70-2720-2258-c711-f0b68efeb828/cover.jpg/600x600bb.jpg",
      "wikiTitle": "",
      "url": "https://open.spotify.com/search/Nallaru%20Po%20Sai%20Abhyankkar"
    },
    {
      "id": "song-11",
      "title": "Pavazha Malli (Pavizha Malli)",
      "artist": "Sai Abhyankkar & Shruti Haasan",
      "vibe": "Think Indie",
      "artUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/41/c3/e8/41c3e832-58d1-9b4f-5465-c4294a519e4f/cover.jpg/600x600bb.jpg",
      "wikiTitle": "",
      "url": "https://open.spotify.com/search/Pavazha%20Malli%20Sai%20Abhyankkar"
    },
    {
      "id": "song-12",
      "title": "Jo Tum Mere Ho",
      "artist": "Anuv Jain",
      "vibe": "Acoustic Indie",
      "artUrl": "https://is1-ssl.mzstatic.com/image/thumb/Video221/v4/5a/89/42/5a8942ba-943f-21da-3563-bab157568928/24UM1IM11033.crop.jpg/600x600bb.jpg",
      "wikiTitle": "Anuv_Jain",
      "url": "https://open.spotify.com/search/Jo%20Tum%20Mere%20Ho%20Anuv%20Jain"
    }
  ],
  socials: [
    { id: 'soc-1', platform: 'Instagram', username: '@spii_dy_21', url: 'https://www.instagram.com/spii_dy_21/', icon: '📸' },
    { id: 'soc-2', platform: 'Discord', username: 'spii.dey', url: 'https://discord.com/users/1523005612131090492', icon: '💬' },
    { id: 'soc-3', platform: 'Snapchat', username: 'spii_deyyyy', url: 'https://www.snapchat.com/add/spii_deyyyy?share_id=Z6LXCHsD9DA&locale=en-GB', icon: '👻' },
    { id: 'soc-4', platform: 'GitHub', username: 'spii-dey', url: 'https://github.com/spii-dey', icon: '🐙' }
  ]
};