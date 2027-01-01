// Trip content. Edit times, places, lists and phone numbers here.
// This file is public: keep the Airbnb link, address, surnames and door codes out of it.
window.TRIP = (() => {
  const DATES = ['2027-01-02', '2027-01-03', '2027-01-04', '2027-01-05', '2027-01-06'];
  const DAYS = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed'];
  const DAYS_LONG = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday'];

  // Sunrise and sunset in Denmark, Perth time.
  const SUN = [['5:01\u00a0am', '7:28\u00a0pm'], ['5:01\u00a0am', '7:28\u00a0pm'], ['5:02\u00a0am', '7:28\u00a0pm'], ['5:03\u00a0am', '7:28\u00a0pm'], ['5:04\u00a0am', '7:28\u00a0pm']];
  const SUNSET_MIN = 19 * 60 + 28;

  // kind: town, sight, stop, help
  const PLACES = {
    bus: { n: 'Busselton', at: [-33.64489, 115.34617], kind: 'town', q: 'Busselton Jetty WA 6280' },
    mr: { n: 'Margaret River', at: [-33.954, 115.073], kind: 'town' },
    bun: { n: 'Bunbury dolphins', at: [-33.32076, 115.64967], kind: 'sight', q: 'Dolphin Discovery Centre, Bunbury WA 6230' },
    mrpark: { n: 'Rotary Park, Margaret River', at: [-33.94459, 115.07434], kind: 'sight', q: 'Rotary Park, Bussell Highway, Margaret River WA 6285' },
    surf: { n: 'Surfers Point', at: [-33.97676, 114.98592], kind: 'sight' },
    pem: { n: 'Pemberton', at: [-34.444, 116.035], kind: 'town' },
    wal: { n: 'Walpole', at: [-34.977, 116.733], kind: 'town' },
    perth: { n: 'Perth', at: [-31.956, 115.861], kind: 'town' },
    wil: { n: 'Williams', at: [-33.029, 116.879], kind: 'town' },
    koj: { n: 'Kojonup', at: [-33.834, 117.159], kind: 'town' },
    mtb: { n: 'Mount Barker', at: [-34.628, 117.664], kind: 'town' },
    den: { n: 'Denmark', at: [-34.960, 117.354], kind: 'town' },
    alb: { n: 'Albany', at: [-35.025, 117.884], kind: 'town' },
    house: { n: 'The house', kind: 'stop' },
    ocean: { n: 'Ocean Beach', at: [-35.02605, 117.32746], kind: 'sight' },
    ele: { n: 'Elephant Rocks', at: [-35.02263, 117.23822], kind: 'sight' },
    greens: { n: 'Greens Pool', at: [-35.02291, 117.23605], kind: 'sight' },
    mad: { n: 'Madfish Bay', at: [-35.02496, 117.25706], kind: 'sight' },
    wfall: { n: 'Waterfall Beach', at: [-35.02269, 117.26151], kind: 'sight' },
    bk: { n: 'Bluff Knoll car park', at: [-34.36766, 118.24202], kind: 'sight' },
    bksum: { n: 'Bluff Knoll summit', at: [-34.37461, 118.2561], kind: 'sight' },
    little: { n: 'Little Beach', at: [-34.97283, 118.19466], kind: 'sight' },
    mid: { n: 'Middleton Beach', at: [-35.02568, 117.91552], kind: 'sight' },
    gap: { n: 'The Gap', at: [-35.1177, 117.89357], kind: 'sight' },
    castle: { n: 'Castle Rock', at: [-34.68585, 117.93176], kind: 'sight' },
    hden: { n: 'Denmark hospital', at: [-34.95596, 117.3576], kind: 'help' },
    hmtb: { n: 'Mount Barker hospital', at: [-34.62578, 117.65442], kind: 'help' },
    halb: { n: 'Albany hospital', at: [-35.0037, 117.90484], kind: 'help' },
    hbun: { n: 'Bunbury hospital', at: [-33.36638, 115.64892], kind: 'help' },
    hbus: { n: 'Busselton hospital', at: [-33.65459, 115.32046], kind: 'help' },
    hmr: { n: 'Margaret River hospital', at: [-33.95208, 115.07107], kind: 'help' },
    hpem: { n: 'Pemberton hospital', at: [-34.444, 116.035], kind: 'help', q: 'Pemberton Hospital WA 6260' },
    hkoj: { n: 'Kojonup hospital', at: [-33.82928, 117.15311], kind: 'help' },
  };

  // k: drive, see, home (food, shops, house), check
  // pin: true means the time doesn't move when the day is shifted
  const d = (t, len, k, n, x = {}) => ({ t, len, k, n, ...x });

  const TRAIL_BLUFF = [
    'Grade 4. Steep, with many steps.',
    'At least 3 L of water each, lunch, hat, sunscreen, warm layer, rain jacket and first aid kit.',
    'Turn around if cloud comes over the top or anyone is struggling.',
    'Phone coverage is unreliable on the mountain.',
  ];
  const TRAIL_CASTLE = [
    'No ticket or booking. The park pass covers entry. Without it, entry to Porongurup is $18 per car.',
    'Allow 2 hours.',
    'The last part to the top lookout is a rock scramble and a 6 m ladder. The lower lookout skips both.',
    'Leave big bags in the car. You need both hands for the ladder.',
  ];
  const COAST = 'Stay behind the barriers and off rocks near the water. Waves here can reach high above the sea without warning.';
  const LITTLE = 'Little Beach has strong currents, large waves and slippery rocks. Stay out of the water if it looks rough.';
  const FLAGS = 'Swim between the flags at Ocean Beach. If there are none, use Greens Pool instead.';
  const TRAILFOOD = ['Water first, then food. Take all rubbish back with you.'];

  // Saturday starts with the pickups. They take 45 minutes to an hour, so every route leaves Perth at 9:00 am.
  const pickup = d('08:00', 60, 'drive', 'Pick everyone up', { s: 'Be packed and out the front from 8:00 am', x: ['The pickups take 45 minutes to an hour. Leave Perth by 9:00 am.', 'Lunch goes at the top of the esky, bathers and towels on top of the bags.', 'Very hot day: 42°C is forecast in Perth and 40°C in Busselton. Bring 3 L of water each and extra ice.', 'Start with a full tank.'] });
  const CHECKS = 'Check fires and road closures before you leave. If there is a problem on this route, take Albany Highway instead.';
  const ESKY = 'Keep the esky shut and out of the sun.';
  const JETTY = 'Walking on the jetty costs $5 each. The full walk is 50 minutes return, so there is only time for the first part.';
  const toDenmark = (a, b, c, e) => [
    d(a, 10, 'home', 'Break in Pemberton', { to: 'pem', s: 'Stretch and swap drivers' }),
    d(b, 90, 'drive', 'Drive to Walpole', { to: 'wal', s: '120 km on South Western Highway' }),
    d(c, 10, 'home', 'Break in Walpole', { to: 'wal', s: 'Swap drivers' }),
    d(e, 60, 'drive', 'Drive to the house', { to: 'house', s: 'About 70 km on South Coast Highway', x: ['Kangaroos come out before sunset, which is 7:28 pm. Slow down and keep watching the edges of the road.'] }),
  ];
  const checkin = (t, len = 35) => d(t, len, 'home', 'Check in', { to: 'house', s: 'Open since 3:00 pm', x: ['Empty the esky into the fridge first, then beds.', 'Find the BBQ, hot tub controls, wifi and first aid kit.'] });
  const toBusselton = [
    pickup,
    d('09:00', 120, 'drive', 'Drive to Bunbury', { to: 'bun', s: '168 km, to the Dolphin Discovery Centre', x: [CHECKS, ESKY, 'It is a holiday weekend, so expect traffic on Forrest Highway.'] }),
    d('11:00', 30, 'see', 'Wild dolphins at Koombana Bay', { to: 'bun', s: 'Free on the beach, best before noon', x: ['Watch from the beach in front of the Dolphin Discovery Centre. There is no ticket for the beach.', 'They are wild, so they may not turn up. Leave on time either way.', 'Only go into the water when a volunteer says so, and don’t touch or chase them.', 'There are public toilets.'] }),
    d('11:30', 50, 'drive', 'Drive to Busselton', { to: 'bus', s: '59 km. Swap drivers first.' }),
    d('12:20', 50, 'see', 'Lunch and a swim in Busselton', { to: 'bus', s: 'Packed lunch on the foreshore', x: ['The beach and foreshore are free. Find shade first.', JETTY] }),
  ];

  const satStart = [
    pickup,
    d('09:00', 125, 'drive', 'Drive to Williams', { to: 'wil', s: '169 km down Albany Highway', x: ['There are roadworks at Bedfordale.', 'Swap seats or stretch at least every 2 hours.'] }),
    d('11:05', 15, 'home', 'Break in Williams', { to: 'wil', s: 'Toilets and fuel' }),
    d('11:20', 60, 'drive', 'Drive to Kojonup', { to: 'koj', s: '95 km' }),
    d('12:20', 15, 'home', 'Break in Kojonup', { to: 'koj', s: 'Stretch and swap the front seat' }),
    d('12:35', 70, 'drive', 'Drive to Mount Barker', { to: 'mtb', s: '103 km' }),
    d('13:45', 45, 'home', 'Packed lunch in Mount Barker', { to: 'mtb', s: 'Brought from Perth' }),
  ];

  // Up at 7:00 or a little after, then at least an hour to cook, pack lunch and get ready. Nobody drives before 8:15.
  const up = (n = 'Get up, cook breakfast, make lunch', s = 'Bathers, towels, 2 L of water each', len = 75) => d('07:00', len, 'home', n, { s });
  // Tuesday 11:00 am to 1:00 pm is kept free at the house. hold: a late morning doesn't push the afternoon back.
  const STAY = d('11:00', 120, 'home', 'Stay at the house', { pin: true, hold: true, to: 'house', s: 'Kept free until 1:00 pm', x: ['Make and eat lunch here.', 'Pack the car for the afternoon before 1:00 pm.'] });
  const tueMorning = [
    up('Get up and cook breakfast', 'Lunch is at the house today'),
    d('08:15', 10, 'drive', 'Drive to Ocean Beach', { to: 'ocean', s: 'A short drive' }),
    d('08:25', 140, 'see', 'Ocean Beach', { to: 'ocean', s: 'Swim, or walk up to the lookout', x: [FLAGS, 'Lifeguards may not start until 9:00 am or later.'] }),
    d('10:45', 15, 'drive', 'Drive back to the house', { to: 'house', s: 'Be home by 11:00 am' }),
    STAY,
  ];
  const toLittle = t => d(t, 80, 'drive', 'Drive to Little Beach', { to: 'little', s: 'About 90 km. The car park has 52 bays and fills up.', x: ['If it is full, wait a few minutes for a space, or switch to Middleton Beach.'] });
  const LAST = ['Kangaroos come out before sunset, which is 7:28 pm.'];

  const PLANS = {
    southwest: {
      n: 'Perth to Denmark by the coast', short: 'Dolphins, Busselton, Margaret River', drive: 'About 7 h 50 min driving, 600 km', has: ['Bunbury', 'Busselton', 'Margaret River'],
      route: ['V', 'W', 'T2', 'T3'], places: ['perth', 'bun', 'bus', 'mrpark', 'pem', 'wal', 'den'], help: ['hbun', 'hbus', 'hmr', 'hpem', 'hden'], dinner: '19:25', night: '20:55',
      slow: ['skipmr', 'Skipping Margaret River saves about an hour. It is under Change today’s plan.'],
      items: [...toBusselton,
        d('13:10', 50, 'drive', 'Drive to Margaret River', { to: 'mrpark', s: '50 km. Past 1:30 pm? Skip it and drive straight on.', x: ['If you leave Busselton after 1:30 pm, skip Margaret River so you arrive before dusk. Tap Change today’s plan, then We are running late.', 'There are roadworks just before Margaret River.'] }),
        d('14:00', 20, 'see', 'Margaret River at Rotary Park', { to: 'mrpark', s: 'Shade, toilets and a short river walk', x: ['A footbridge crosses the river to the Old Settlement.', 'Fill up in town before you go on. Towns are far apart from here to Denmark.'] }),
        d('14:20', 100, 'drive', 'Drive to Pemberton', { to: 'pem', s: '134 km. Swap drivers first.', x: ['Take Bussell Highway south, then Brockman Highway, Stewart Road and Vasse Highway.', 'There are roadworks on Brockman Highway.', 'Signal comes and goes from here to Denmark.'] }),
        ...toDenmark('16:00', '16:10', '17:40', '17:50'),
        checkin('18:50'),
      ],
    },
    southwestquick: {
      n: 'Busselton and Surfers Point', short: 'Surf views instead of dolphins', drive: 'About 7 h 55 min driving, 620 km', has: ['Busselton', 'Margaret River'],
      route: ['R', 'S', 'T1', 'T2', 'T3'], places: ['perth', 'bus', 'surf', 'mr', 'pem', 'wal', 'den'], help: ['hbun', 'hbus', 'hmr', 'hpem', 'hden'], dinner: '19:10', night: '20:40',
      items: [
        pickup,
        d('09:00', 155, 'drive', 'Drive to Busselton', { to: 'bus', s: '224 km down Forrest Highway', x: [CHECKS, ESKY, 'Stop once on the way to stretch and swap drivers.'] }),
        d('11:35', 50, 'see', 'Lunch and a swim in Busselton', { to: 'bus', s: 'Packed lunch on the foreshore', x: ['The beach and foreshore are free. Find shade first.', JETTY] }),
        d('12:25', 60, 'drive', 'Drive to Surfers Point', { to: 'surf', s: '60 km. There are roadworks near Margaret River.' }),
        d('13:25', 30, 'see', 'Surfers Point', { to: 'surf', s: 'Watch the surf and the surfers', x: ['Free, with a picnic area and toilets.', 'Don’t swim here. The waves are big and the shore is rocky.'] }),
        d('13:55', 110, 'drive', 'Drive to Pemberton', { to: 'pem', s: '143 km. Fill up in Margaret River first.', x: ['Take Bussell Highway south, then Brockman Highway, Stewart Road and Vasse Highway.', 'There are roadworks on Brockman Highway.', 'Towns are far apart from here to Denmark, and signal comes and goes.'] }),
        ...toDenmark('15:45', '15:55', '17:25', '17:35'),
        checkin('18:35'),
      ],
    },
    southwestlate: {
      n: 'Bunbury and Busselton only', short: 'Straight on from Busselton', drive: 'About 7 h 5 min driving, 560 km', has: ['Bunbury', 'Busselton'],
      route: ['V', 'X', 'T3'], places: ['perth', 'bun', 'bus', 'pem', 'wal', 'den'], help: ['hbun', 'hbus', 'hpem', 'hden'], dinner: '18:20', night: '19:50',
      items: [...toBusselton,
        d('13:10', 105, 'drive', 'Drive to Pemberton', { to: 'pem', s: '145 km. Fill up in Busselton first.', x: ['Take Sues Road, Stewart Road and Vasse Highway.', 'Towns are far apart from here to Denmark, and signal comes and goes.'] }),
        ...toDenmark('14:55', '15:05', '16:35', '16:45'),
        checkin('17:45'),
      ],
    },
    direct: {
      n: 'Perth to Denmark', short: 'Drive down, then swim', drive: 'About 5 h 20 min driving, 425 km', has: [],
      route: ['A', 'A2', 'B', 'Q'], places: ['perth', 'wil', 'koj', 'mtb', 'den', 'ocean'],
      items: [...satStart,
        d('14:30', 55, 'drive', 'Drive to Denmark', { to: 'den', s: '56 km on the Denmark–Mount Barker Road', x: ['Check that the road is open before you leave Mount Barker. If it is closed, switch to the plan through Albany.'] }),
        d('15:25', 15, 'drive', 'Drive to the house', { to: 'house' }),
        checkin('15:40', 50),
        d('16:30', 90, 'see', 'Swim at Ocean Beach', { to: 'ocean', s: 'A short drive', x: [FLAGS] }),
      ],
    },
    viaalb: {
      n: 'Perth to Denmark through Albany', short: 'About 30 min longer', drive: 'About 5 h 50 min driving, 475 km', has: [],
      route: ['A', 'A2', 'O', 'N', 'C', 'Q'], places: ['perth', 'wil', 'koj', 'mtb', 'alb', 'den', 'ocean'],
      items: [...satStart,
        d('14:30', 90, 'drive', 'Drive to Denmark through Albany', { to: 'den', s: '105 km on Albany Highway and South Coast Highway' }),
        d('16:00', 10, 'drive', 'Drive to the house', { to: 'house' }),
        checkin('16:10', 45),
        d('16:55', 75, 'see', 'Swim at Ocean Beach', { to: 'ocean', s: 'A short drive', x: [FLAGS] }),
      ],
    },
    madfishdrive: {
      n: 'Greens Pool and Madfish Bay', short: 'By car, with little walking', drive: 'About 1 h 15 min driving', has: ['Madfish Bay', 'Greens Pool'],
      route: ['P'], places: ['den', 'greens', 'ele', 'mad', 'wfall'],
      items: [
        up(),
        d('08:15', 30, 'drive', 'Drive to Greens Pool', { to: 'greens', s: 'About 20 km. The car park fills up on hot days.', x: ['Sunday’s forecast is 33°C with strong wind, and extreme fire danger in Albany and the Stirling Range. Check Emergency WA before you leave.'] }),
        d('08:45', 165, 'see', 'Greens Pool and Elephant Rocks', { to: 'greens', s: 'Swim, then walk over to Elephant Rocks', x: ['The eastern end, near the steps, is the sheltered part. It is the calmest swim of the trip.', 'Elephant Rocks is a few minutes’ walk from Greens Pool. Go down through the gap in the rocks to the cove, and watch the swell before stepping onto low rock.'] }),
        d('11:30', 10, 'drive', 'Drive to Madfish Bay', { to: 'mad', s: 'Sealed road, car park and toilets' }),
        d('11:40', 130, 'see', 'Lunch at Madfish Bay, then Waterfall Beach', { to: 'mad', s: 'Short walk between the two', x: ['Take hats, water and sunscreen. There is little shade.'] }),
        d('13:50', 40, 'drive', 'Drive back to the house', { to: 'house' }),
      ],
      tue: {
        drive: 'About 2 h driving', dinner: '18:15',
        items: [
          up('Get up and cook breakfast', 'Lunch is at the house today'),
          d('08:15', 30, 'drive', 'Drive to Greens Pool', { to: 'greens', s: 'About 20 km. The car park fills up on hot days.' }),
          d('08:45', 105, 'see', 'Greens Pool and Elephant Rocks', { to: 'greens', s: 'Swim, then walk over to Elephant Rocks', x: ['The eastern end, near the steps, is the sheltered part.'] }),
          d('10:30', 30, 'drive', 'Drive back to the house', { to: 'house', s: 'Be home by 11:00 am' }),
          STAY,
          d('13:00', 30, 'drive', 'Drive to Madfish Bay', { to: 'mad', s: 'Sealed road, car park and toilets' }),
          d('13:30', 120, 'see', 'Madfish Bay and Waterfall Beach', { to: 'mad', s: 'Short walk between the two' }),
          d('15:30', 30, 'drive', 'Drive back to the house', { to: 'house' }),
        ],
      },
    },
    madfish: {
      n: 'Walk to Madfish Bay, then Greens Pool', short: '5 km return on foot', drive: 'About 1 h driving', has: ['Madfish Bay', 'Greens Pool'],
      route: ['P'], places: ['den', 'ele', 'greens', 'mad', 'wfall'],
      items: [
        up(),
        d('08:15', 30, 'drive', 'Drive to Elephant Rocks', { to: 'ele', s: 'About 20 km. The car park fills up on hot days.' }),
        d('08:45', 30, 'see', 'Elephant Rocks and Elephant Cove', { to: 'ele', s: 'Quietest first thing', x: ['Go down through the gap in the rocks to the cove. Watch the swell before stepping onto low rock.'] }),
        d('09:15', 150, 'see', 'Walk to Madfish Bay and Waterfall Beach', { to: 'mad', s: '2.5 km each way', x: ['Allow 2 h 30 min with stops at both beaches.', 'Take water, hats and sunscreen. There is little shade.'] }),
        d('11:45', 135, 'see', 'Swim and lunch at Greens Pool', { to: 'greens', s: 'The eastern end near the steps is sheltered', x: ['The calmest swim of the trip. Leave the car at Elephant Rocks and walk over.'] }),
        d('14:00', 30, 'drive', 'Drive back to the house', { to: 'house' }),
      ],
      tue: {
        drive: 'About 2 h driving', dinner: '18:15',
        items: [
          up('Get up and cook breakfast', 'Lunch is at the house today'),
          d('08:15', 30, 'drive', 'Drive to Greens Pool', { to: 'greens', s: 'About 20 km. The car park fills up on hot days.' }),
          d('08:45', 105, 'see', 'Greens Pool and Elephant Rocks', { to: 'greens', s: 'Swim, then walk over to Elephant Rocks', x: ['The eastern end, near the steps, is the sheltered part.'] }),
          d('10:30', 30, 'drive', 'Drive back to the house', { to: 'house', s: 'Be home by 11:00 am' }),
          STAY,
          d('13:00', 30, 'drive', 'Drive to Elephant Rocks', { to: 'ele' }),
          d('13:30', 150, 'see', 'Walk to Madfish Bay and Waterfall Beach', { to: 'mad', s: '2.5 km each way', x: ['Take water, hats and sunscreen. There is little shade.'] }),
          d('16:00', 30, 'drive', 'Drive back to the house', { to: 'house' }),
        ],
      },
    },
    gap: {
      n: 'The Gap and Natural Bridge', short: 'Best on a grey day', drive: 'About 2 h 30 min driving', has: ['The Gap'],
      route: ['C', 'N', 'M', 'L'], places: ['den', 'alb', 'gap', 'mid'],
      items: [
        up(undefined, 'Take rain jackets'),
        d('08:15', 60, 'drive', 'Drive to The Gap', { to: 'gap', s: 'About 70 km' }),
        d('09:15', 75, 'see', 'The Gap and Natural Bridge', { to: 'gap', s: 'Needs the park pass', x: [COAST, 'Leave it out in a storm or very strong wind.'] }),
        d('10:30', 30, 'drive', 'Drive to Middleton Beach', { to: 'mid', s: '24 km' }),
        d('11:00', 75, 'home', 'Early lunch at Middleton Beach', { to: 'mid', s: 'In the car if it is raining' }),
        d('12:15', 60, 'drive', 'Drive back to the house', { to: 'house' }),
      ],
    },
    sunrise: {
      n: 'Bluff Knoll sunrise', short: 'At the top by 4:40 am', drive: 'About 4 h 20 min driving, half of it at night', has: ['Bluff Knoll'], go: true,
      route: ['C', 'D', 'E', 'F'], places: ['den', 'bk', 'bksum'],
      items: [
        d('00:00', 15, 'check', 'Last check before you go', { go: true, s: 'Emergency WA, and how the drivers slept', x: ['Both drivers need at least 5 hours of sleep. If not, go back to bed.'] }),
        d('00:15', 130, 'drive', 'Night drive to Bluff Knoll', { to: 'bk', s: 'About 140 km. Take it slowly.', x: ['Kangaroos are out all night. Stay under 80 km/h, use high beam, and brake in a straight line. Don’t swerve.', 'Two people stay awake in the front. Swap drivers about halfway.', 'If the driver feels sleepy, pull over and nap. Missing the sunrise is fine.'] }),
        d('02:25', 15, 'home', 'Toilets, torches, warm layers', { to: 'bk', s: 'Be on the trail by 2:40 am' }),
        d('02:40', 120, 'see', 'Climb to the top by torchlight', { climb: true, to: 'bksum', s: '3.4 km up, 2 hours', x: ['A head torch and spare batteries each. There is almost no moon.', 'Stay together, at the pace of the slowest person, and stay on the path. There are drops beside it.', 'Turn around if cloud or rain comes in, or if anyone is struggling.', 'Phone coverage is unreliable on the mountain.'] }),
        d('04:40', 45, 'see', 'Sunrise on the summit', { to: 'bksum', s: 'First sun about 4:55 to 5:00 am', x: ['Put your jacket, beanie and gloves on as soon as you stop. It is much colder and windier than at the car.', 'Stay well back from the cliff edges, above all before it is light.'] }),
        d('05:25', 105, 'see', 'Walk back down', { to: 'bk', s: 'Lots of steps, so take your time' }),
        d('07:10', 60, 'home', 'Breakfast and a nap at the car', { to: 'bk', s: 'Drivers nap first', x: TRAILFOOD }),
        d('08:10', 130, 'drive', 'Drive back to the house', { to: 'house', s: 'Swap drivers halfway', x: ['This is when everyone will be most tired. Don’t set off until the driver has had a nap, and stop at least once.'] }),
        d('10:20', 400, 'home', 'Sleep, lunch, swim, hot tub', { to: 'house', s: 'Nothing else planned today' }),
      ],
    },
    bluff: {
      n: 'Bluff Knoll in daylight', short: 'The big climb', drive: 'About 4 h 10 min driving', has: ['Bluff Knoll'], go: true,
      route: ['C', 'D', 'E', 'F'], places: ['den', 'bk', 'bksum'],
      items: [
        d('05:00', 30, 'home', 'Up and out', { s: 'Sunrise is about 5:00 am', x: ['Breakfast goes in the car.', 'Check the fire and park alerts once more before you leave.'] }),
        d('05:30', 120, 'drive', 'Drive to Bluff Knoll', { to: 'bk', s: 'About 140 km, just under 2 h', x: ['Kangaroos are most active around dawn. Take the first half hour gently.'] }),
        d('07:30', 15, 'home', 'Toilets, water, sunscreen', { to: 'bk', s: 'Be on the trail by 7:45 am' }),
        d('07:45', 240, 'see', 'Climb Bluff Knoll', { climb: true, to: 'bksum', s: '6.8 km return, 3 to 4 hours', x: TRAIL_BLUFF }),
        d('11:45', 35, 'home', 'Packed lunch at the car', { to: 'bk', x: TRAILFOOD }),
        d('12:20', 130, 'drive', 'Drive back to the house', { to: 'house', s: 'Swap drivers if anyone is tired', x: ['Stop at least once. Everyone will be sleepy after the climb.'] }),
        d('14:30', 150, 'home', 'Swim, hot tub, rest', { to: 'house' }),
      ],
    },
    // On a Monday this ends by 2:30 pm, so there is time to sleep before a Tuesday climb.
    albany: {
      n: 'Little Beach and The Gap', short: 'The Albany coast', drive: 'About 3 h 15 min driving', has: ['Little Beach', 'The Gap'],
      route: ['C', 'D', 'J', 'K', 'L', 'M', 'N'], places: ['den', 'little', 'gap', 'alb'],
      items: [
        up(),
        toLittle('08:15'),
        d('09:35', 115, 'see', 'Little Beach and the headlands', { to: 'little', s: 'Swim, then walk over to Waterfall Beach', x: [LITTLE] }),
        d('11:30', 55, 'drive', 'Drive to The Gap', { to: 'gap', s: '54 km' }),
        d('12:25', 65, 'see', 'The Gap, Natural Bridge and lunch', { to: 'gap', s: 'Needs the park pass', x: [COAST] }),
        d('13:30', 60, 'drive', 'Drive back to the house', { to: 'house', s: 'About 70 km' }),
      ],
      tue: {
        n: 'Ocean Beach, Little Beach and The Gap', drive: 'About 3 h 45 min driving', route: ['Q', 'C', 'D', 'J', 'K', 'L', 'M', 'N'], places: ['ocean', 'den', 'little', 'gap', 'alb'], dinner: '19:00', night: '20:30',
        slow: ['skipgap', 'Skipping The Gap gets you home about 1 h 15 min sooner. It is under Change today’s plan.'],
        items: [...tueMorning,
          toLittle('13:00'),
          d('14:20', 100, 'see', 'Little Beach and the headlands', { to: 'little', s: 'Swim, then walk over to Waterfall Beach', x: [LITTLE] }),
          d('16:00', 60, 'drive', 'Fuel in Albany, then The Gap', { to: 'gap', s: '54 km. Fill up for the trip home.' }),
          d('17:00', 45, 'see', 'The Gap and Natural Bridge', { to: 'gap', s: 'Needs the park pass', x: [COAST] }),
          d('17:45', 60, 'drive', 'Drive back to the house', { to: 'house', s: 'About 70 km', x: LAST }),
        ],
      },
    },
    littlebeach: {
      n: 'Ocean Beach and Little Beach', short: 'A shorter afternoon', drive: 'About 3 h driving', has: ['Little Beach'],
      route: ['Q', 'C', 'D', 'J'], places: ['ocean', 'den', 'little', 'alb'], dinner: '18:15',
      items: [...tueMorning,
        toLittle('13:00'),
        d('14:20', 110, 'see', 'Little Beach and the headlands', { to: 'little', s: 'Swim, then walk over to Waterfall Beach', x: [LITTLE] }),
        d('16:10', 80, 'drive', 'Drive back to the house', { to: 'house', s: 'About 90 km. Fill up in Albany or Denmark.' }),
      ],
    },
    middleton: {
      n: 'Middleton Beach and The Gap', short: 'If Little Beach is full or rough', drive: 'About 3 h 30 min driving', has: ['The Gap'],
      route: ['C', 'D', 'J', 'K', 'L', 'M', 'N'], places: ['den', 'little', 'mid', 'gap', 'alb'],
      items: [
        up(),
        d('08:15', 80, 'drive', 'Drive towards Little Beach', { to: 'little', s: 'Already know it is no good? Go straight to Middleton Beach.' }),
        d('09:35', 40, 'drive', 'Turn back to Middleton Beach', { to: 'mid', s: '35 km' }),
        d('10:15', 95, 'see', 'Swim at Middleton Beach', { to: 'mid', s: 'Swim between the flags if they are up' }),
        d('11:50', 30, 'drive', 'Drive to The Gap', { to: 'gap', s: '24 km' }),
        d('12:20', 65, 'see', 'The Gap, Natural Bridge and lunch', { to: 'gap', s: 'Needs the park pass', x: [COAST] }),
        d('13:25', 60, 'drive', 'Drive back to the house', { to: 'house', s: 'About 70 km' }),
      ],
      tue: {
        drive: 'About 4 h driving', route: ['Q', 'C', 'D', 'J', 'K', 'L', 'M', 'N'], places: ['ocean', 'den', 'little', 'mid', 'gap', 'alb'], dinner: '19:00', night: '20:30',
        items: [...tueMorning,
          toLittle('13:00'),
          d('14:20', 40, 'drive', 'Turn back to Middleton Beach', { to: 'mid', s: '35 km. Already know Little Beach is no good? Come straight here.' }),
          d('15:00', 80, 'see', 'Swim at Middleton Beach', { to: 'mid', s: 'Swim between the flags if they are up' }),
          d('16:20', 35, 'drive', 'Fuel in Albany, then The Gap', { to: 'gap', s: '24 km. Fill up for the trip home.' }),
          d('16:55', 45, 'see', 'The Gap and Natural Bridge', { to: 'gap', s: 'Needs the park pass', x: [COAST] }),
          d('17:40', 60, 'drive', 'Drive back to the house', { to: 'house', s: 'About 70 km', x: LAST }),
        ],
      },
    },
    beach: {
      n: 'Beach day near Denmark', short: 'Hot or high fire danger', drive: 'About 20 min driving', has: [],
      route: ['Q'], places: ['den', 'ocean'],
      items: [
        up('Get up and cook breakfast', 'Lunch is at the house today'),
        d('08:15', 10, 'drive', 'Drive to Ocean Beach', { to: 'ocean', s: 'A short drive' }),
        d('08:25', 155, 'see', 'Swim at Ocean Beach', { to: 'ocean', x: [FLAGS, 'Stay out of the bush on extreme fire danger days, and check Emergency WA for William Bay before going to Greens Pool.'] }),
        d('11:00', 10, 'drive', 'Drive back to the house', { to: 'house' }),
        d('11:10', 60, 'home', 'Lunch at the house', { to: 'house' }),
        d('12:10', 140, 'home', 'Hot tub, games, nap', { to: 'house' }),
      ],
      tue: {
        items: [...tueMorning,
          d('13:00', 180, 'home', 'Hot tub, games, nap', { to: 'house' }),
        ],
      },
    },
    skywalkday: {
      n: 'Granite Skywalk day trip', short: 'If only Bluff Knoll is closed', drive: 'About 2 h 20 min driving', has: ['Granite Skywalk'],
      route: ['C', 'D', 'E', 'H'], places: ['den', 'castle'],
      items: [
        up(undefined, '2 L of water each, closed shoes'),
        d('08:15', 70, 'drive', 'Drive to Castle Rock', { to: 'castle', s: '90 km' }),
        d('09:25', 120, 'see', 'Climb to the Granite Skywalk', { to: 'castle', s: '4.7 km return, steep', x: TRAIL_CASTLE }),
        d('11:25', 40, 'home', 'Packed lunch at the picnic area', { to: 'castle' }),
        d('12:05', 70, 'drive', 'Drive back to the house', { to: 'house' }),
        d('13:15', 180, 'home', 'Swim, hot tub, rest', { to: 'house' }),
      ],
    },
    skywalk: {
      n: 'Granite Skywalk, then Perth', short: 'Climb on the way home', drive: 'About 5 h 45 min driving, 485 km', has: ['Granite Skywalk'],
      route: ['C', 'D', 'E', 'H', 'I', 'A2', 'A'], places: ['den', 'castle', 'mtb', 'koj', 'wil', 'perth'],
      items: [
        up('Get up, cook breakfast, make lunch, load the car', 'Fridge, hot tub cover, bins, chargers', 90),
        d('08:30', 10, 'home', 'Check out', { to: 'house', s: 'By 10:00 am at the latest', out: true }),
        d('08:40', 70, 'drive', 'Drive to Castle Rock', { to: 'castle', s: '90 km' }),
        d('09:50', 120, 'see', 'Climb to the Granite Skywalk', { to: 'castle', s: '4.7 km return, steep', x: TRAIL_CASTLE }),
        d('11:50', 40, 'home', 'Packed lunch at the picnic area', { to: 'castle' }),
        d('12:30', 90, 'drive', 'Drive to Kojonup', { to: 'koj', s: '131 km through Mount Barker' }),
        d('14:00', 15, 'home', 'Break in Kojonup', { to: 'koj', s: 'Swap drivers' }),
        d('14:15', 60, 'drive', 'Drive to Williams', { to: 'wil', s: '95 km' }),
        d('15:15', 15, 'home', 'Break in Williams', { to: 'wil', s: 'Fuel and toilets' }),
        d('15:30', 125, 'drive', 'Drive to Perth', { to: 'perth', s: '169 km. There are roadworks at Bedfordale.' }),
        d('17:35', 60, 'home', 'Drop everyone home', { to: 'perth', s: 'Empty the esky first' }),
      ],
    },
    home: {
      n: 'Straight home to Perth', short: 'Swim first, no climb', drive: 'About 5 h 20 min driving, 430 km', has: [],
      route: ['Q', 'B', 'A2', 'A'], places: ['ocean', 'den', 'mtb', 'koj', 'wil', 'perth'],
      items: [
        up('Get up, cook breakfast, make lunch, load the car', 'Fridge, hot tub cover, bins, chargers', 90),
        d('08:30', 10, 'home', 'Check out', { to: 'house', s: 'By 10:00 am at the latest', out: true }),
        d('08:40', 10, 'drive', 'Drive to Ocean Beach', { to: 'ocean', s: 'A short drive' }),
        d('08:50', 60, 'see', 'Last swim at Ocean Beach', { to: 'ocean', s: 'Skip it if it is rough or raining', x: [FLAGS, 'Lifeguards may not start until 9:00 am or later.'] }),
        d('09:50', 125, 'drive', 'Drive to Kojonup', { to: 'koj', s: 'About 160 km through Mount Barker' }),
        d('11:55', 15, 'home', 'Break in Kojonup', { to: 'koj', s: 'Swap drivers' }),
        d('12:10', 60, 'drive', 'Drive to Williams', { to: 'wil', s: '95 km' }),
        d('13:10', 40, 'home', 'Packed lunch in Williams', { to: 'wil', s: 'Fuel and toilets' }),
        d('13:50', 125, 'drive', 'Drive to Perth', { to: 'perth', s: '169 km. There are roadworks at Bedfordale.' }),
        d('15:55', 60, 'home', 'Drop everyone home', { to: 'perth', s: 'Empty the esky first' }),
      ],
    },
  };

  // Some plans run differently on Tuesday, to keep 11:00 to 1:00 at the house.
  const planOn = (day, id) => day === 3 && PLANS[id].tue ? { ...PLANS[id], ...PLANS[id].tue } : PLANS[id];

  const START = ['southwest', 'madfishdrive', 'sunrise', 'albany', 'skywalk'];

  // Raise REV when START or the starting lists change after phones already have a copy.
  // Phones that still have the old starting plan or wording move to the new one. Anything people changed themselves is left alone.
  const REV = 6;
  const UPGRADE = {
    2: {
      plans: [[0, 'direct', 'southwest']],
      items: {
        'before0-1': 'Download offline maps: Denmark, Mount Barker, Porongurup, Stirling Range, Albany',
        'before0-3': 'Ask the host about pans, BBQ, hot tub and tap water',
      },
      say: 'Saturday now goes through Busselton and Margaret River',
    },
    3: {
      clear: [0],
      items: {
        'before0-3': 'Ask the host about pans, BBQ, hot tub and tap water, and say you’ll arrive about 6:00 pm',
        'before1-3': 'Test that five people’s bags and groceries fit',
        'before2-1': 'Check IGA hours for 2 January',
        'before2-3': 'Freeze ice bricks and water bottles',
        'packing1-1': 'Cool bag or esky',
      },
      keep: ['packing1-1'],
      add: ['before0-8'],
      note: 'The grocery stop is off Saturday’s plan',
    },
    4: {
      plans: [[2, 'bluff', 'sunrise']],
      clear: [0, 2],
      items: {
        'before0-3': 'Ask the host about pans, BBQ, hot tub and tap water, and say you’ll arrive about 5:15 pm',
        'packing0-9': 'Warm layer',
        'packing0-18': 'Head torch',
      },
      add: ['before0-9', 'packing0-19'],
      say: 'More stops on Saturday, and a sunrise climb on Monday',
      note: 'More stops on Saturday',
    },
    5: {
      plans: [[1, 'madfish', 'madfishdrive'], [3, 'bluff', 'sunrise'], [3, 'skywalkday', 'beach']],
      clear: [0, 1, 2, 3, 4],
      items: { 'before0-3': 'Ask the host about pans, BBQ, hot tub and tap water, and say you’ll arrive about 6:00 pm' },
      add: ['before2-5'],
      say: 'New times: pickups at 8:00 am on Saturday, and home from 11:00 to 1:00 on Tuesday',
      note: 'New times: pickups at 8:00 am on Saturday, and home from 11:00 to 1:00 on Tuesday',
    },
    6: {
      items: { 'before0-3': 'Ask the host about pans, BBQ, hot tub and tap water, and say you’ll arrive about 6:45 pm' },
      keep: ['before0-3'],
      note: 'Check-in on Saturday is now about 6:50 pm',
    },
  };

  // Evenings are added by date, because the Bluff Knoll check follows whichever day the climb is on.
  const hhmm = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  const evening = (day, next, plan) => {
    if (day === 4) return [];
    const P = planOn(day, plan);
    const meal = { meal: day, list: 'meals' };
    if (next === 'sunrise') {
      // Fit an early dinner and a long sleep in after whatever the day held.
      const all = planOn(day, plan).items, z = all[all.length - 1], end = +z.t.slice(0, 2) * 60 + +z.t.slice(3) + z.len, decide = Math.max(990, end + 100);
      return [
        d(hhmm(Math.max(870, end)), 25, 'home', 'Pack for the sunrise climb', { id: 'packclimb', s: 'Do it before dinner, then sleep', x: ['Head torch and spare batteries each.', 'Warm jacket, beanie, gloves and rain jacket.', 'At least 3 L of water each, breakfast and snacks.', 'First aid kit, and the park pass on the dashboard.', 'Download the trail map for offline use.'] }),
        d(hhmm(decide - 75), 75, 'home', 'Cook and eat dinner early', { id: 'dinner', ...meal }),
        d(hhmm(decide), 30, 'check', 'Decide on the sunrise climb', { id: 'gocheck', pin: true, go: true, s: 'Fire danger, warnings, park alerts, forecast' }),
        d(hhmm(decide + 30), 1390 - decide, 'home', 'Sleep', { id: 'bed', pin: true, s: 'Alarms for 11:40 pm', x: ['It is still light outside, so close the blinds and use eye masks and earplugs.', 'The drivers come first: they need at least 5 hours. If that isn’t happening, don’t do the night drive.'] }),
        d('23:40', 20, 'home', 'Wake up, coffee, get dressed', { id: 'wake', pin: true, s: 'Leave at 12:15 am' }),
      ];
    }
    if (next === 'bluff') return [
      d(day === 0 ? '18:15' : '16:45', 75, 'home', 'Cook and eat dinner early', { id: 'dinner', ...meal }),
      d(day === 0 ? '19:30' : '18:00', 30, 'check', 'Decide on Bluff Knoll', { id: 'gocheck', pin: true, go: true, s: 'Park alerts, fire danger, warnings, forecast' }),
      d(day === 0 ? '20:00' : '18:30', 30, 'home', 'Pack for the climb', { id: 'packclimb', s: 'Breakfast and lunch, 3 L of water each', x: TRAIL_BLUFF.slice(1, 2) }),
      d('20:30', 30, 'home', 'Bed', { id: 'bed', pin: true, s: 'Alarms for 4:50 am' }),
    ];
    return [
      d(P.dinner || '18:15', 90, 'home', 'Cook and eat dinner', { id: 'dinner', ...meal }),
      d(P.night || '19:45', 60, 'home', day === 3 ? 'Pack the car, tidy, last hot tub' : 'Hot tub', { id: 'night', s: day === 3 ? 'Makes the morning easy' : 'Check the rules with the host for closing time' }),
    ];
  };

  // Things that go wrong, and what to do about them.
  // fn takes the current five plans and changes them.
  // by: minutes after midnight on that day when it is too late to switch. until: too late an hour after this item was due to start, or once it is ticked.
  const CLIMB = ['sunrise', 'bluff'];
  const COASTDAY = ['albany', 'middleton', 'littlebeach'];
  const BACKUPS = [
    { id: 'skipmr', has: ['southwest'], until: 'Drive to Margaret River', q: 'We are running late', a: 'Skip Margaret River and drive straight on from Busselton. Saves about an hour.', fn: p => { p[0] = 'southwestlate'; } },
    { id: 'fewer', has: ['southwest'], until: 'Wild dolphins at Koombana Bay', q: 'We would rather see the surf than dolphins', a: 'Skip Bunbury and stop at Surfers Point, on the coast at Margaret River. Arrive about 6:35 pm.', fn: p => { p[0] = 'southwestquick'; } },
    { id: 'albanyhwy', has: ['southwest', 'southwestquick', 'southwestlate'], by: 600, q: 'Fire warning, road closed or a late start', a: 'Take Albany Highway straight to Denmark instead. Arrive about 3:40 pm, with time for a swim.', w: 'Decide before you leave Perth. Extreme fire danger is forecast in the hills east of Perth on Saturday, so check Emergency WA first.', fn: p => { p[0] = 'direct'; } },
    { id: 'roadclosed', has: ['direct'], q: 'The Denmark–Mount Barker Road is closed', a: 'Go through Albany instead. About 30 min longer.', fn: p => { p[0] = 'viaalb'; } },
    { id: 'morewalk', has: ['madfishdrive'], by: 540, q: 'We want to walk to Madfish Bay', a: 'Park at Elephant Rocks and walk 2.5 km each way along the coast.', w: 'Not in strong heat or when fire danger is extreme. There is little shade.', fn: (p, i) => { p[i] = 'madfish'; } },
    { id: 'lesswalk', has: ['madfish'], q: 'We want less walking', a: 'Drive to Madfish Bay instead of walking there.', fn: (p, i) => { p[i] = 'madfishdrive'; } },
    { id: 'wet', day: 1, has: ['madfish', 'madfishdrive'], by: 600, q: 'It is wet or windy', a: 'Do The Gap today and move the William Bay beaches to Tuesday.', w: 'Not when fire danger is extreme in Albany.', fn: p => { p[1] = 'gap'; const i = p.findIndex((v, n) => n > 1 && COASTDAY.includes(v)); if (i > 0) p[i] = 'madfishdrive'; } },
    { id: 'daylight', has: ['sunrise'], day: 2, by: 390, q: 'We are too tired, or the top will be in cloud', a: 'Climb in daylight instead. Leave at 5:30 am, back by 2:30 pm.', fn: p => { p[2] = 'bluff'; } },
    { id: 'tosunrise', has: ['bluff'], day: 2, by: 15, q: 'We want to be on top for sunrise', a: 'Leave at 12:15 am. Everyone needs to be asleep by about 5:00 pm the day before.', fn: p => { p[2] = 'sunrise'; } },
    { id: 'swapbk', has: CLIMB, day: 2, q: 'Tuesday looks better for the climb', a: 'Do the coast today and the sunrise climb on Tuesday. You are home by 10:20 am, so 11:00 to 1:00 stays free.', w: 'Not for an extreme fire danger day. Pick the beach day then.', fn: p => { p[2] = p[3] === 'littlebeach' ? 'albany' : p[3]; p[3] = 'sunrise'; } },
    { id: 'toohot', has: CLIMB, day: 2, q: 'It is too hot, or fire danger is extreme', a: 'Beach day today, sunrise climb on Tuesday if it clears.', fn: p => { p[3] = 'sunrise'; p[2] = 'beach'; } },
    { id: 'bkclosed', has: CLIMB, day: 2, q: 'Only Bluff Knoll is closed', a: 'Climb the Granite Skywalk instead and drive straight home on Wednesday.', fn: p => { p[2] = 'skywalkday'; p[4] = 'home'; } },
    { id: 'nobluff', has: CLIMB, day: 3, q: 'The climb is off for good', a: 'Do whichever coast day you haven’t had yet, or a quiet beach day.', fn: p => {
      const none = (...a) => !p.some((v, n) => n !== 3 && a.includes(v));
      p[3] = none(...COASTDAY, 'gap') ? 'albany' : none('madfish', 'madfishdrive') ? 'madfishdrive' : 'beach';
    } },
    { id: 'skipgap', has: ['albany'], day: 3, until: 'The Gap and Natural Bridge', q: 'We are running late, or want a shorter afternoon', a: 'Skip The Gap and drive straight home from Little Beach. Home about 5:30 pm.', fn: p => { p[3] = 'littlebeach'; } },
    { id: 'littlefull', has: ['albany', 'littlebeach'], q: 'Little Beach is full or rough', a: 'Swim at Middleton Beach, then carry on to The Gap.', fn: (p, i) => { p[i] = 'middleton'; } },
    { id: 'latebluff', has: COASTDAY, day: 3, by: 15, q: 'We missed Bluff Knoll on Monday', a: 'Do the sunrise climb on Tuesday and leave out the Albany coast. Home by 10:20 am.', w: 'Choose this by Monday afternoon. Bedtime is 5:00 pm.', fn: p => { if (CLIMB.includes(p[2])) p[2] = 'beach'; p[3] = 'sunrise'; } },
    { id: 'straighthome', has: ['skywalk'], by: 600, q: 'Tired legs, rain or a closed trail', a: 'Check out at 8:30 am, have a last swim at Ocean Beach and drive straight home.', fn: p => { p[4] = 'home'; } },
  ];

  const GO = [
    ['park', 'The park and the trail are open', 'Park alerts. If that page is down, ring Stirling Range Retreat, opposite the turn-off: 08 9827 9229.'],
    ['fire', 'Fire danger for Stirling North is Moderate or High', 'Not Extreme or Catastrophic'],
    ['warn', 'No bushfire warning near the park or the drive', 'Emergency WA'],
    ['temp', 'Below about 32°C with light wind', 'Our own limit'],
    ['storm', 'No storms, and little cloud forecast at the top', 'BOM forecast. Cloud hides the sunrise.'],
  ];

  const NUMBERS = [
    ['Triple Zero', '000', 'Police, fire, ambulance'],
    ['Police, not urgent', '131 444', ''],
    ['State Emergency Service', '132 500', 'Storm and flood help'],
    ['Fire information', '13 33 37', 'DFES recorded warnings'],
    ['Total fire bans', '1800 709 355', ''],
    ['Main Roads', '138 138', 'Closures and road hazards'],
    ['Roadside help, RAC', '13 11 11', 'You can join on the spot'],
    ['healthdirect nurse', '1800 022 222', 'Any hour'],
    ['Poisons', '13 11 26', 'Bites, stings, medicine'],
    ['Stirling Range Retreat', '08 9827 9229', 'Opposite the Bluff Knoll turn-off. Ask if the trail is open'],
    ['Parks and Wildlife, Albany', '08 9842 4500', 'Park closures. Office hours only'],
  ];
  const HOSPITALS = [
    ['Denmark', '08 9848 0600', '50 Scotsdale Road', 'hden'],
    ['Mount Barker', '08 9892 1222', '59 Langton Road', 'hmtb'],
    ['Albany', '08 9892 2222', '30 Warden Avenue, Spencer Park', 'halb'],
    ['Kojonup', '08 9831 2222', 'Spring Street', 'hkoj'],
    ['Bunbury', '08 9722 1000', 'Bussell Highway and Robertson Drive', 'hbun'],
    ['Busselton', '08 9753 6000', 'Mill Road', 'hbus'],
    ['Margaret River', '08 9757 0400', '17 Farrelly Street', 'hmr'],
    ['Pemberton', '08 9776 4000', 'Railway Crescent', 'hpem'],
  ];
  const LINKS = [
    ['Emergency WA', 'https://www.emergency.wa.gov.au/', 'Bushfire warnings, fire danger, total fire bans'],
    ['Park alerts', 'https://alerts.dbca.wa.gov.au/', 'Bluff Knoll, Porongurup, William Bay, Two Peoples Bay'],
    ['Road closures', 'https://travelmap.mainroads.wa.gov.au/Home/Map', 'Main Roads travel map'],
    ['Weather', 'https://www.bom.gov.au/places/wa/denmark/forecast/', 'BOM forecast for Denmark, day by day'],
    ['Beach patrols', 'https://beachsafe.org.au/', 'Flags and conditions'],
  ];
  const SAFETY = [
    ['Driving', ['Stop at least every 2 hours and share the driving if the insurance allows it.', 'Kangaroos are out at dawn, dusk and night. Brake in a straight line, don’t swerve.', 'The night drive to Bluff Knoll is the riskiest one. Stay under 80 km/h, keep two people awake in the front, and swap halfway.', 'Fuel up in the bigger towns: Bunbury, Busselton, Margaret River, Denmark, Mount Barker, Albany, Kojonup, Williams.']],
    ['Swimming', [FLAGS, LITTLE, 'Caught in a rip: float, raise an arm, and let it carry you until you can swim across it.']],
    ['Rocks and cliffs', [COAST]],
    ['Fire', ['Check for a total fire ban before lighting anything, including a BBQ.', 'Stay out of the bush on extreme fire danger days.', 'If a warning names where you are, leave early on the road that heads away from the fire.']],
  ];

  const L = (n, q = '') => [n, q];
  const LISTS = {
    before: {
      n: 'To do before you go', sections: [
        ['This week', [
          L('Open this app from your home screen until it says Ready offline'),
          L('Download offline maps: Busselton, Margaret River, Pemberton, Walpole, Denmark, Mount Barker, Porongurup, Stirling Range, Albany'),
          L('Buy and print the 5-day park pass for 2 to 6 January', 'Skip if the car has a WA pass'),
          L('Ask the host about pans, BBQ, hot tub and tap water, and say you’ll arrive about 6:50 pm'),
          L('Check allergies and what people don’t eat'),
          L('Check who else is insured to drive the car'),
          L('Save the house address and host’s number in Info'),
          L('Install the Emergency Plus app'),
          L('Buy all the groceries', 'Use the Shopping list'),
          L('Tell someone at home when you’ll climb Bluff Knoll and when to expect a message'),
        ]],
        ['The car', [
          L('Tyres, including the spare'),
          L('Oil, coolant, washer fluid'),
          L('Roadside assistance is current'),
          L('Test that five people’s bags, the groceries and the esky fit'),
          L('Full tank'),
        ]],
        ['From 1 January', [
          L('Check fire warnings, road closures and park alerts'),
          L('Pack the esky, with raw meat sealed at the bottom'),
          L('Make Saturday’s lunch'),
          L('Freeze ice bricks, water bottles, the chicken and the mince'),
          L('Charge phones and power banks'),
          L('Extra ice and 3 L of water each for Saturday', '42°C forecast in Perth'),
        ]],
      ],
    },
    packing: {
      n: 'Packing', sections: [
        ['Your bag', [
          L('Licence or ID, bank card'), L('Phone and charger'), L('Medicines'), L('Bathers', '2'), L('Towel for the beach'), L('Hat'), L('Sunglasses'),
          L('Closed shoes with grip'), L('Sandals or thongs'), L('Warm jacket, beanie and gloves'), L('Rain jacket'), L('Clothes for 5 days'), L('Hiking socks', '2 pairs'), L('Sleepwear'), L('Toiletries'),
          L('Day pack for the climb'), L('Water bottles', '3 L in total'), L('Lunch container'), L('Head torch and spare batteries'), L('Eye mask and earplugs', 'For the 5:00 pm bedtime'),
        ]],
        ['Shared gear', [
          L('First aid kit'), L('Esky'), L('Ice bricks'), L('Sunscreen, SPF 50+'), L('Insect repellent'), L('Car charger and phone mount'), L('Power bank'),
          L('Printed park pass'), L('Beach mat or shade'), L('Snorkel and mask'), L('Sharp knife'), L('Cards or a game'), L('Speaker'), L('Rubbish bags'),
        ]],
      ],
    },
    food: {
      n: 'Shopping', sections: [
        ['Fruit and veg', [L('Bananas', '10'), L('Apples', '10'), L('Lemons', '2'), L('Lettuce', '2'), L('Tomatoes', '8'), L('Cucumbers', '2'), L('Avocados', '4'), L('Carrots', '1 kg'), L('Corn cobs', '5'), L('Broccoli', '2'), L('Capsicums', '2'), L('Brown onions', '4'), L('Garlic', '1'), L('Spring onions', '1 bunch'), L('Coleslaw kit', '1')]],
        ['Meat and fridge', [L('Sausages', '12'), L('Chicken thighs', '800 g'), L('Beef mince', '750 g'), L('Bacon', '250 g'), L('Ham', '300 g'), L('Salami', '200 g'), L('Eggs', '24'), L('Cheese block', '500 g'), L('Milk', '3 L'), L('Yoghurt', '1 kg'), L('Butter', '250 g'), L('Hummus', '1')]],
        ['Bread', [L('Sliced bread', '2 loaves'), L('Wraps', '2 packs of 8'), L('Bread rolls', '12')]],
        ['Cupboard', [L('Pasta', '2 × 500 g'), L('Pesto', '2 jars'), L('Taco kits', '2'), L('Tinned beans', '2'), L('Tinned tuna', '4'), L('Rice', '1 kg'), L('Soy sauce', '1 small'), L('Olive oil', '1 small'), L('Tomato sauce', '1'), L('Salt and pepper', '1 each'), L('Rolled oats', '750 g'), L('Cereal', '1 box'), L('Trail mix', '1 kg'), L('Muesli bars', '2 boxes'), L('Tea and coffee', '')]],
        ['Freezer and the rest', [L('Frozen mixed veg', '500 g'), L('Bag of ice', '1'), L('Drinking water', '10 L'), L('Paper towel', '1'), L('Foil and zip bags', '1 each'), L('Dish sponge', '1')]],
      ],
    },
  };

  const MEALS = [
    { day: 0, rows: [['Lunch', 'Packed in Perth'], ['Dinner', 'Sausages, corn and coleslaw', 'BBQ or a frying pan. Quick after a long drive.']] },
    { day: 1, rows: [['Breakfast', 'Eggs and avocado on toast'], ['Lunch', 'Ham, cheese and salad wraps'], ['Dinner', 'Chicken pesto pasta with broccoli', 'Bring the chicken frozen and thaw it in the fridge from Saturday. Cook it early, before the climb.']] },
    { day: 2, rows: [['Breakfast', 'Overnight oats and bananas', 'Make it on Sunday. Eat it at the car after the climb.'], ['Lunch', 'Salami and cheese rolls, trail mix, apples'], ['Dinner', 'Beef and bean tacos', 'Bring the mince frozen. Move it to the fridge on Sunday night.']] },
    { day: 3, rows: [['Breakfast', 'Cereal, yoghurt and fruit'], ['Lunch', 'Tuna and salad wraps', 'At the house, between 11:00 and 1:00.'], ['Dinner', 'Egg fried rice with bacon and veg', 'Uses up whatever is left.']] },
    { day: 4, rows: [['Breakfast', 'Toast and the last of the eggs'], ['Lunch', 'Rolls with what is left']] },
  ];

  const PRIVATE = [
    ['address', 'House address', 'text'],
    ['host', 'Host’s phone', 'tel'],
    ['code', 'Door code or key', 'text'],
    ['wifi', 'Wifi name and password', 'text'],
    ['ice', 'Emergency contact', 'text'],
    ['notes', 'Other notes', 'area'],
  ];

  return { DATES, DAYS, DAYS_LONG, SUN, SUNSET_MIN, PLACES, PLANS, planOn, START, REV, UPGRADE, evening, BACKUPS, GO, NUMBERS, HOSPITALS, LINKS, SAFETY, LISTS, MEALS, PRIVATE };
})();
