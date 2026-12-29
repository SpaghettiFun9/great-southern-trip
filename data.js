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
    giant: { n: 'Santi Ikto giant', at: [-32.53758, 115.69047], kind: 'sight', q: 'Calypso Road Carpark, Halls Head WA 6210' },
    bun: { n: 'Bunbury dolphins', at: [-33.32076, 115.64967], kind: 'sight', q: 'Dolphin Discovery Centre, Bunbury WA 6230' },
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

  const satStart = [
    d('08:30', 110, 'drive', 'Drive to Williams', { to: 'wil', s: '168 km down Albany Highway', x: ['Leave with a full tank, and lunch at the top of the esky.', 'Swap seats or stretch at least every 2 hours.'] }),
    d('10:20', 15, 'home', 'Break in Williams', { to: 'wil', s: 'Toilets and fuel' }),
    d('10:35', 60, 'drive', 'Drive to Kojonup', { to: 'koj', s: '95 km' }),
    d('11:35', 15, 'home', 'Break in Kojonup', { to: 'koj', s: 'Stretch and swap the front seat' }),
    d('11:50', 70, 'drive', 'Drive to Mount Barker', { to: 'mtb', s: '104 km' }),
    d('13:00', 45, 'home', 'Packed lunch in Mount Barker', { to: 'mtb', s: 'Brought from Perth' }),
  ];

  const PLANS = {
    southwest: {
      n: 'Mandurah to Denmark by the coast', short: 'The long way down', drive: 'About 8 h 45 min driving, 630 km', has: ['Mandurah', 'Bunbury', 'Busselton', 'Margaret River'],
      route: ['V', 'S', 'T'], places: ['perth', 'giant', 'bun', 'bus', 'mr', 'surf', 'pem', 'wal', 'den'], help: ['hbus', 'hmr', 'hpem', 'hden'], dinner: '18:30', night: '20:15',
      items: [
        d('06:00', 65, 'drive', 'Drive to Mandurah', { to: 'giant', s: '76 km, to Calypso Road car park', x: ['Check fires and road closures before you leave. If there is a problem on this route, take Albany Highway instead.', 'Leave with a full tank, and lunch at the top of the esky.', 'Keep the esky shut and out of the sun.', 'Keep bathers and towels on top of the bags.'] }),
        d('07:05', 30, 'see', 'Meet a Giant of Mandurah', { to: 'giant', s: 'Santi Ikto, 7 m tall, above the beach', x: ['Free. The walk is 1.3 km return and takes about 20 minutes, with some short, steep hills.', 'There are toilets and water at the car park.', 'The Giants were only promised until the end of 2026, so check visitmandurah.com the day before.'] }),
        d('07:35', 85, 'drive', 'Drive to Bunbury', { to: 'bun', s: '99 km, to the Dolphin Discovery Centre', x: ['Swap drivers here.'] }),
        d('09:00', 40, 'see', 'Wild dolphins at Koombana Bay', { to: 'bun', s: 'Free on the beach, best 8:00 am to noon', x: ['Watch from the beach in front of the Dolphin Discovery Centre. There is no ticket for the beach.', 'They are wild, so they may not turn up.', 'Only go into the water when a volunteer says so, and don’t touch or chase them.', 'There are public toilets.'] }),
        d('09:40', 50, 'drive', 'Drive to Busselton', { to: 'bus', s: '56 km' }),
        d('10:30', 50, 'see', 'Busselton foreshore', { to: 'bus', s: 'Swim, or walk part of the jetty', x: ['The beach and foreshore are free.', 'Walking on the jetty costs $5 each. It is 1.8 km long and takes about 25 minutes each way, so there is time for the walk or a swim, not both.'] }),
        d('11:20', 55, 'drive', 'Drive to Surfers Point', { to: 'surf', s: '58 km through Margaret River' }),
        d('12:15', 45, 'see', 'Lunch at Surfers Point', { to: 'surf', s: 'Packed lunch with a view of the surf', x: ['Free, with a picnic area and toilets.', 'Watch the surf, don’t swim here. The waves are big and the shore is rocky.', 'To save about 20 minutes, eat in Margaret River town instead.'] }),
        d('13:00', 110, 'drive', 'Drive to Pemberton', { to: 'pem', s: '148 km. Fill up in Margaret River first.', x: ['Go south to Karridale, then Brockman Highway, Stewart Road and Vasse Highway.', 'Towns are far apart from here to Denmark, and signal comes and goes.'] }),
        d('14:50', 10, 'home', 'Break in Pemberton', { to: 'pem', s: 'Stretch and swap drivers' }),
        d('15:00', 95, 'drive', 'Drive to Walpole', { to: 'wal', s: '120 km on South Western Highway' }),
        d('16:35', 10, 'home', 'Break in Walpole', { to: 'wal', s: 'Swap drivers' }),
        d('16:45', 55, 'drive', 'Drive to Denmark', { to: 'den', s: '66 km on South Coast Highway' }),
        d('17:40', 10, 'drive', 'Drive to the house', { to: 'house' }),
        d('17:50', 35, 'home', 'Check in', { to: 'house', s: 'Open since 3:00 pm', x: ['Empty the esky into the fridge first, then beds.', 'Find the BBQ, hot tub controls, wifi and first aid kit.'] }),
      ],
    },
    southwestquick: {
      n: 'Busselton and Margaret River only', short: 'Fewer stops', drive: 'About 8 h 10 min driving, 620 km', has: ['Busselton', 'Margaret River'],
      route: ['R', 'S', 'T'], places: ['perth', 'bus', 'mr', 'surf', 'pem', 'wal', 'den'], help: ['hbus', 'hmr', 'hpem', 'hden'], dinner: '18:00',
      items: [
        d('06:30', 165, 'drive', 'Drive to Busselton', { to: 'bus', s: '223 km down Forrest Highway', x: ['Check fires and road closures before you leave. If there is a problem on this route, take Albany Highway instead.', 'Leave with a full tank, and lunch at the top of the esky.', 'Keep the esky shut and out of the sun.', 'Stop once on the way to stretch and swap drivers.', 'Keep bathers and towels on top of the bags.'] }),
        d('09:15', 60, 'see', 'Busselton foreshore', { to: 'bus', s: 'Swim, or walk on the jetty', x: ['The beach and foreshore are free.', 'Walking on the jetty costs $5 each. It is 1.8 km long and takes about 25 minutes each way, so there is time for the walk or a swim, not both.'] }),
        d('10:15', 55, 'drive', 'Drive to Surfers Point', { to: 'surf', s: '58 km through Margaret River' }),
        d('11:10', 60, 'see', 'Early lunch at Surfers Point', { to: 'surf', s: 'Packed lunch with a view of the surf', x: ['Free, with a picnic area and toilets.', 'Watch the surf, don’t swim here. The waves are big and the shore is rocky.', 'To save about 20 minutes, eat in Margaret River town instead.'] }),
        d('12:10', 110, 'drive', 'Drive to Pemberton', { to: 'pem', s: '148 km. Fill up in Margaret River first.', x: ['Go south to Karridale, then Brockman Highway, Stewart Road and Vasse Highway.', 'Towns are far apart from here to Denmark, and signal comes and goes.'] }),
        d('14:00', 15, 'home', 'Break in Pemberton', { to: 'pem', s: 'Stretch and swap drivers' }),
        d('14:15', 95, 'drive', 'Drive to Walpole', { to: 'wal', s: '120 km on South Western Highway' }),
        d('15:50', 15, 'home', 'Break in Walpole', { to: 'wal', s: 'Swap drivers' }),
        d('16:05', 55, 'drive', 'Drive to Denmark', { to: 'den', s: '66 km on South Coast Highway' }),
        d('17:00', 10, 'drive', 'Drive to the house', { to: 'house' }),
        d('17:10', 35, 'home', 'Check in', { to: 'house', s: 'Open since 3:00 pm', x: ['Empty the esky into the fridge first, then beds.', 'Find the BBQ, hot tub controls, wifi and first aid kit.'] }),
      ],
    },
    direct: {
      n: 'Perth to Denmark', short: 'Drive down, then swim', drive: 'About 5 h driving, 420 km', has: [],
      route: ['A', 'A2', 'B', 'Q'], places: ['perth', 'wil', 'koj', 'mtb', 'den', 'ocean'],
      items: [...satStart,
        d('13:45', 60, 'drive', 'Drive to Denmark', { to: 'den', s: '54 km on the Denmark–Mount Barker Road', x: ['Check that the road is open before you leave Mount Barker. If it is closed, switch to the plan through Albany.'] }),
        d('14:45', 15, 'drive', 'Drive to the house', { to: 'house' }),
        d('15:00', 60, 'home', 'Check in', { to: 'house', s: 'Opens at 3:00 pm', x: ['Empty the esky into the fridge first, then beds.', 'Find the BBQ, hot tub controls, wifi and first aid kit.'] }),
        d('16:00', 105, 'see', 'Swim at Ocean Beach', { to: 'ocean', s: '10 min drive from town', x: [FLAGS] }),
      ],
    },
    viaalb: {
      n: 'Perth to Denmark through Albany', short: 'About 30 min longer', drive: 'About 5 h 30 min driving, 470 km', has: [],
      route: ['A', 'A2', 'O', 'N', 'C', 'Q'], places: ['perth', 'wil', 'koj', 'mtb', 'alb', 'den', 'ocean'],
      items: [...satStart,
        d('13:45', 90, 'drive', 'Drive to Denmark through Albany', { to: 'den', s: '105 km on Albany Highway and South Coast Highway' }),
        d('15:15', 10, 'drive', 'Drive to the house', { to: 'house' }),
        d('15:25', 45, 'home', 'Check in', { to: 'house', s: 'Opens at 3:00 pm', x: ['Empty the esky into the fridge first, then beds.', 'Find the BBQ, hot tub controls, wifi and first aid kit.'] }),
        d('16:15', 90, 'see', 'Swim at Ocean Beach', { to: 'ocean', s: '10 min drive from town', x: [FLAGS] }),
      ],
    },
    madfish: {
      n: 'Madfish Bay and Greens Pool', short: 'Beaches on foot', drive: '50 min driving', has: ['Madfish Bay', 'Greens Pool'],
      route: ['P'], places: ['den', 'ele', 'greens', 'mad', 'wfall'],
      items: [
        d('07:00', 45, 'home', 'Breakfast, pack lunch', { s: 'Bathers, towels, 2 L of water each' }),
        d('07:45', 25, 'drive', 'Drive to Elephant Rocks', { to: 'ele', s: '18 km. Parking is limited in school holidays.' }),
        d('08:10', 35, 'see', 'Elephant Rocks and Elephant Cove', { to: 'ele', s: 'Quietest first thing', x: ['Go down through the gap in the rocks to the cove. Watch the swell before stepping onto low rock.'] }),
        d('08:45', 150, 'see', 'Walk to Madfish Bay and Waterfall Beach', { to: 'mad', s: '2.5 km each way', x: ['Allow 2 h 30 min with stops at both beaches.', 'Take water, hats and sunscreen. There is little shade.'] }),
        d('11:15', 165, 'see', 'Swim and lunch at Greens Pool', { to: 'greens', s: 'The eastern end near the steps is sheltered', x: ['The calmest swim of the trip.'] }),
        d('14:00', 30, 'drive', 'Drive back to the house', { to: 'house' }),
      ],
    },
    madfishdrive: {
      n: 'Madfish Bay by car', short: 'Same beaches, less walking', drive: '1 h driving', has: ['Madfish Bay', 'Greens Pool'],
      route: ['P'], places: ['den', 'ele', 'greens', 'mad', 'wfall'],
      items: [
        d('07:00', 45, 'home', 'Breakfast, pack lunch', { s: 'Bathers, towels, 2 L of water each' }),
        d('07:45', 25, 'drive', 'Drive to Elephant Rocks', { to: 'ele', s: '18 km. Parking is limited in school holidays.' }),
        d('08:10', 35, 'see', 'Elephant Rocks and Elephant Cove', { to: 'ele', s: 'Quietest first thing' }),
        d('08:45', 10, 'drive', 'Drive to Madfish Bay', { to: 'mad', s: 'Sealed road, car park and toilets' }),
        d('08:55', 110, 'see', 'Madfish Bay and Waterfall Beach', { to: 'mad', s: 'Short walk between the two' }),
        d('10:45', 15, 'drive', 'Drive to Greens Pool', { to: 'greens' }),
        d('11:00', 180, 'see', 'Swim and lunch at Greens Pool', { to: 'greens', s: 'The eastern end near the steps is sheltered' }),
        d('14:00', 30, 'drive', 'Drive back to the house', { to: 'house' }),
      ],
    },
    gap: {
      n: 'The Gap and Natural Bridge', short: 'Best on a grey day', drive: '2 h 15 min driving', has: ['The Gap'],
      route: ['C', 'N', 'M', 'L'], places: ['den', 'alb', 'gap', 'mid'],
      items: [
        d('08:30', 45, 'home', 'Breakfast, pack lunch', { s: 'Slow start, take rain jackets' }),
        d('09:30', 60, 'drive', 'Drive to The Gap', { to: 'gap', s: '67 km' }),
        d('10:30', 75, 'see', 'The Gap and Natural Bridge', { to: 'gap', s: 'Needs the park pass', x: [COAST, 'Leave it out in a storm or very strong wind.'] }),
        d('11:45', 30, 'drive', 'Drive to Middleton Beach', { to: 'mid' }),
        d('12:15', 60, 'home', 'Packed lunch at Middleton Beach', { to: 'mid', s: 'In the car if it is raining' }),
        d('13:15', 60, 'drive', 'Drive back to the house', { to: 'house' }),
      ],
    },
    sunrise: {
      n: 'Bluff Knoll sunrise', short: 'At the top by 4:40 am', drive: '4 h 15 min driving, half of it at night', has: ['Bluff Knoll'], go: true,
      route: ['C', 'D', 'E', 'F'], places: ['den', 'bk', 'bksum'],
      items: [
        d('00:00', 15, 'check', 'Last check before you go', { go: true, s: 'Emergency WA, and how the drivers slept', x: ['Both drivers need at least 5 hours of sleep. If not, go back to bed and climb in daylight at 5:30 am.'] }),
        d('00:15', 130, 'drive', 'Night drive to Bluff Knoll', { to: 'bk', s: '144 km. Take it slowly.', x: ['Kangaroos are out all night. Stay under 80 km/h, use high beam, and brake in a straight line. Don’t swerve.', 'Two people stay awake in the front. Swap drivers about halfway.', 'If the driver feels sleepy, pull over and nap. Missing the sunrise is fine.'] }),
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
      n: 'Bluff Knoll in daylight', short: 'The big climb', drive: '4 h 15 min driving', has: ['Bluff Knoll'], go: true,
      route: ['C', 'D', 'E', 'F'], places: ['den', 'bk', 'bksum'],
      items: [
        d('05:00', 30, 'home', 'Up and out', { s: 'Sunrise is about 5:00 am', x: ['Breakfast goes in the car.', 'Check the fire and park alerts once more before you leave.'] }),
        d('05:30', 120, 'drive', 'Drive to Bluff Knoll', { to: 'bk', s: '144 km, about 2 h', x: ['Kangaroos are most active around dawn. Take the first half hour gently.'] }),
        d('07:30', 15, 'home', 'Toilets, water, sunscreen', { to: 'bk', s: 'Be on the trail by 7:45 am' }),
        d('07:45', 240, 'see', 'Climb Bluff Knoll', { climb: true, to: 'bksum', s: '6.8 km return, 3 to 4 hours', x: TRAIL_BLUFF }),
        d('11:45', 35, 'home', 'Packed lunch at the car', { to: 'bk', x: TRAILFOOD }),
        d('12:20', 130, 'drive', 'Drive back to the house', { to: 'house', s: 'Swap drivers if anyone is tired', x: ['Stop at least once. Everyone will be sleepy after the climb.'] }),
        d('14:30', 150, 'home', 'Swim, hot tub, rest', { to: 'house' }),
      ],
    },
    albany: {
      n: 'Little Beach and The Gap', short: 'The Albany coast', drive: '3 h 30 min driving', has: ['Little Beach', 'The Gap'],
      route: ['C', 'D', 'J', 'K', 'L', 'M', 'N'], places: ['den', 'little', 'mid', 'gap', 'alb'],
      items: [
        d('06:45', 45, 'home', 'Breakfast, pack lunch', { s: 'Bathers, towels, 2 L of water each' }),
        d('07:30', 90, 'drive', 'Drive to Little Beach', { to: 'little', s: '88 km. The car park has 52 bays and fills up.' }),
        d('09:00', 165, 'see', 'Little Beach and the headlands', { to: 'little', s: 'Swim, then walk over to Waterfall Beach', x: [LITTLE] }),
        d('11:45', 45, 'drive', 'Drive to Middleton Beach', { to: 'mid', s: '35 km' }),
        d('12:30', 50, 'home', 'Packed lunch at Middleton Beach', { to: 'mid' }),
        d('13:20', 25, 'drive', 'Drive to The Gap', { to: 'gap', s: '24 km' }),
        d('13:45', 75, 'see', 'The Gap and Natural Bridge', { to: 'gap', s: 'Needs the park pass', x: [COAST] }),
        d('15:00', 75, 'drive', 'Fuel in Albany, then drive back', { to: 'house', s: '67 km. Fill up for the trip home.' }),
      ],
    },
    middleton: {
      n: 'Middleton Beach and The Gap', short: 'If Little Beach is full or rough', drive: '3 h 30 min driving', has: ['The Gap'],
      route: ['C', 'D', 'J', 'K', 'L', 'M', 'N'], places: ['den', 'little', 'mid', 'gap', 'alb'],
      items: [
        d('06:45', 45, 'home', 'Breakfast, pack lunch', { s: 'Bathers, towels, 2 L of water each' }),
        d('07:30', 90, 'drive', 'Drive towards Little Beach', { to: 'little', s: 'Already know it is no good? Go straight to Middleton Beach.' }),
        d('09:00', 45, 'drive', 'Turn back to Middleton Beach', { to: 'mid', s: '35 km' }),
        d('09:45', 165, 'see', 'Swim at Middleton Beach', { to: 'mid', s: 'Swim between the flags if they are up' }),
        d('12:30', 50, 'home', 'Packed lunch at Middleton Beach', { to: 'mid' }),
        d('13:20', 25, 'drive', 'Drive to The Gap', { to: 'gap', s: '24 km' }),
        d('13:45', 75, 'see', 'The Gap and Natural Bridge', { to: 'gap', s: 'Needs the park pass', x: [COAST] }),
        d('15:00', 75, 'drive', 'Fuel in Albany, then drive back', { to: 'house', s: '67 km. Fill up for the trip home.' }),
      ],
    },
    beach: {
      n: 'Beach day near Denmark', short: 'Hot or high fire danger', drive: '20 min driving', has: [],
      route: ['Q'], places: ['den', 'ocean'],
      items: [
        d('08:30', 45, 'home', 'Breakfast', { s: 'No rush today' }),
        d('09:15', 15, 'drive', 'Drive to Ocean Beach', { to: 'ocean', s: '9 km' }),
        d('09:30', 150, 'see', 'Swim at Ocean Beach', { to: 'ocean', x: [FLAGS, 'Stay out of the bush on extreme fire danger days, and check Emergency WA for William Bay before going to Greens Pool.'] }),
        d('12:00', 60, 'home', 'Lunch at the house', { to: 'house' }),
        d('13:00', 180, 'home', 'Hot tub, games, nap', { to: 'house' }),
      ],
    },
    skywalkday: {
      n: 'Granite Skywalk day trip', short: 'If only Bluff Knoll is closed', drive: '2 h 20 min driving', has: ['Granite Skywalk'],
      route: ['C', 'D', 'E', 'H'], places: ['den', 'castle'],
      items: [
        d('07:00', 45, 'home', 'Breakfast, pack lunch', { s: '2 L of water each, closed shoes' }),
        d('08:00', 75, 'drive', 'Drive to Castle Rock', { to: 'castle', s: '91 km' }),
        d('09:15', 120, 'see', 'Climb to the Granite Skywalk', { to: 'castle', s: '4.7 km return, steep', x: TRAIL_CASTLE }),
        d('11:15', 45, 'home', 'Packed lunch at the picnic area', { to: 'castle' }),
        d('12:00', 75, 'drive', 'Drive back to the house', { to: 'house' }),
        d('13:15', 180, 'home', 'Swim, hot tub, rest', { to: 'house' }),
      ],
    },
    skywalk: {
      n: 'Granite Skywalk, then Perth', short: 'Climb on the way home', drive: '5 h 35 min driving', has: ['Granite Skywalk'],
      route: ['C', 'D', 'E', 'H', 'I', 'A2', 'A'], places: ['den', 'castle', 'mtb', 'koj', 'wil', 'perth'],
      items: [
        d('07:15', 75, 'home', 'Breakfast, pack lunch, load the car', { s: 'Fridge, hot tub cover, bins, chargers' }),
        d('08:30', 10, 'home', 'Check out', { to: 'house', s: 'By 10:00 am at the latest', out: true }),
        d('08:40', 70, 'drive', 'Drive to Castle Rock', { to: 'castle', s: '91 km' }),
        d('09:50', 120, 'see', 'Climb to the Granite Skywalk', { to: 'castle', s: '4.7 km return, steep', x: TRAIL_CASTLE }),
        d('11:50', 40, 'home', 'Packed lunch at the picnic area', { to: 'castle' }),
        d('12:30', 90, 'drive', 'Drive to Kojonup', { to: 'koj', s: '131 km through Mount Barker' }),
        d('14:00', 15, 'home', 'Break in Kojonup', { to: 'koj', s: 'Swap drivers' }),
        d('14:15', 60, 'drive', 'Drive to Williams', { to: 'wil', s: '95 km' }),
        d('15:15', 15, 'home', 'Break in Williams', { to: 'wil', s: 'Fuel and toilets' }),
        d('15:30', 120, 'drive', 'Drive to Perth', { to: 'perth', s: '168 km' }),
        d('17:30', 30, 'home', 'Home', { to: 'perth', s: 'Unpack the esky first' }),
      ],
    },
    home: {
      n: 'Straight home to Perth', short: 'Swim first, no climb', drive: 'About 5 h driving, 420 km', has: [],
      route: ['Q', 'B', 'A2', 'A'], places: ['ocean', 'den', 'mtb', 'koj', 'wil', 'perth'],
      items: [
        d('07:00', 90, 'see', 'Early swim at Ocean Beach', { to: 'ocean', x: [FLAGS, 'There may be no patrol this early. Stay in the shallows, or skip it if it is rough.'] }),
        d('08:30', 60, 'home', 'Breakfast, pack lunch, load the car', { s: 'Fridge, hot tub cover, bins, chargers' }),
        d('09:30', 10, 'home', 'Check out', { to: 'house', s: 'By 10:00 am at the latest', out: true }),
        d('09:40', 120, 'drive', 'Drive to Kojonup', { to: 'koj', s: '158 km through Mount Barker' }),
        d('11:40', 15, 'home', 'Break in Kojonup', { to: 'koj', s: 'Swap drivers' }),
        d('11:55', 60, 'drive', 'Drive to Williams', { to: 'wil', s: '95 km' }),
        d('12:55', 40, 'home', 'Packed lunch in Williams', { to: 'wil', s: 'Fuel and toilets' }),
        d('13:35', 120, 'drive', 'Drive to Perth', { to: 'perth', s: '168 km' }),
        d('15:35', 30, 'home', 'Home', { to: 'perth', s: 'Unpack the esky first' }),
      ],
    },
  };

  const START = ['southwest', 'madfish', 'sunrise', 'albany', 'skywalk'];

  // Raise REV when START or the starting lists change after phones already have a copy.
  // Phones that still have the old starting plan or wording move to the new one. Anything people changed themselves is left alone.
  const REV = 4;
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
  };

  // Evenings are added by date, because the Bluff Knoll check follows whichever day the climb is on.
  const hhmm = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  const evening = (day, next, plan) => {
    if (day === 4) return [];
    const meal = { meal: day, list: 'meals' };
    if (next === 'sunrise') {
      // Fit an early dinner and a long sleep in after whatever the day held.
      const z = PLANS[plan].items[PLANS[plan].items.length - 1], end = +z.t.slice(0, 2) * 60 + +z.t.slice(3) + z.len, decide = Math.max(990, end + 100);
      return [
        d(hhmm(Math.max(870, end)), 25, 'home', 'Pack for the sunrise climb', { id: 'packclimb', s: 'Do it before dinner, then sleep', x: ['Head torch and spare batteries each.', 'Warm jacket, beanie, gloves and rain jacket.', 'At least 3 L of water each, breakfast and snacks.', 'First aid kit, and the park pass on the dashboard.', 'Download the trail map for offline use.'] }),
        d(hhmm(decide - 75), 75, 'home', 'Cook and eat dinner early', { id: 'dinner', ...meal }),
        d(hhmm(decide), 30, 'check', 'Decide on the sunrise climb', { id: 'gocheck', pin: true, go: true, s: 'Fire danger, warnings, park alerts, forecast' }),
        d(hhmm(decide + 30), 1390 - decide, 'home', 'Sleep', { id: 'bed', pin: true, s: 'Alarms for 11:40 pm', x: ['It is still light outside, so close the blinds and use eye masks and earplugs.', 'The drivers come first: they need at least 5 hours. If that isn’t happening, climb in daylight instead.'] }),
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
      d(PLANS[plan]?.dinner || '18:15', 90, 'home', 'Cook and eat dinner', { id: 'dinner', ...meal }),
      d(PLANS[plan]?.night || '19:45', 60, 'home', day === 3 ? 'Pack the car, tidy, last hot tub' : 'Hot tub', { id: 'night', s: day === 3 ? 'Makes the morning easy' : 'Check the rules with the host for closing time' }),
    ];
  };

  // Things that go wrong, and what to do about them.
  // fn takes the current five plans and returns new ones.
  const CLIMB = ['sunrise', 'bluff'];
  const BACKUPS = [
    { id: 'fewer', has: ['southwest'], q: 'That is too many stops', a: 'Skip Mandurah and Bunbury. Leave at 6:30 am and arrive about 5:10 pm.', fn: p => { p[0] = 'southwestquick'; } },
    { id: 'albanyhwy', has: ['southwest', 'southwestquick'], q: 'Fire warning, road closed or a late start', a: 'Take Albany Highway straight to Denmark instead. At least 3 h less driving, leaving at 8:30 am.', w: 'Decide before you leave Perth.', fn: p => { p[0] = 'direct'; } },
    { id: 'roadclosed', has: ['direct'], q: 'The Denmark–Mount Barker Road is closed', a: 'Go through Albany instead. About 30 min longer.', fn: p => { p[0] = 'viaalb'; } },
    { id: 'lesswalk', has: ['madfish'], q: 'We want less walking', a: 'Drive to Madfish Bay instead of walking there.', fn: (p, i) => { p[i] = 'madfishdrive'; } },
    { id: 'wet', day: 1, has: ['madfish', 'madfishdrive'], q: 'It is wet or windy', a: 'Do The Gap today and move the William Bay beaches to Tuesday.', fn: p => { p[1] = 'gap'; let i = p.findIndex((v, n) => n > 1 && (v === 'albany' || v === 'middleton')); if (i > 0) p[i] = 'madfish'; } },
    { id: 'daylight', has: ['sunrise'], q: 'We are too tired, or the top will be in cloud', a: 'Climb in daylight instead. Leave at 5:30 am, back by 2:30 pm.', fn: (p, i) => { p[i] = 'bluff'; } },
    { id: 'tosunrise', has: ['bluff'], q: 'We want to be on top for sunrise', a: 'Leave at 12:15 am. Everyone needs to be asleep by about 5:00 pm the day before.', fn: (p, i) => { p[i] = 'sunrise'; } },
    { id: 'swapbk', has: CLIMB, day: 2, q: 'Tomorrow looks better for the climb', a: 'Swap Monday and Tuesday.', w: 'Not for an extreme fire danger day. Pick the beach day then.', fn: p => { [p[2], p[3]] = [p[3], p[2]]; } },
    { id: 'toohot', has: CLIMB, day: 2, q: 'It is too hot, or fire danger is extreme', a: 'Beach day today, climb on Tuesday if it clears.', fn: p => { p[3] = p[2]; p[2] = 'beach'; } },
    { id: 'bkclosed', has: CLIMB, q: 'Only Bluff Knoll is closed', a: 'Climb the Granite Skywalk instead and drive straight home on Wednesday.', fn: (p, i) => { p[i] = p.includes('skywalkday') ? 'beach' : 'skywalkday'; p[4] = 'home'; } },
    { id: 'nobluff', has: CLIMB, day: 3, q: 'The climb is off for good', a: 'Do whichever coast day you haven’t had yet, or a quiet beach day.', fn: (p, i) => {
      const rest = p.filter((v, n) => n !== i), none = (...a) => !rest.some(v => a.includes(v));
      p[i] = none('albany', 'middleton', 'gap') ? 'albany' : none('madfish', 'madfishdrive') ? 'madfish' : 'beach';
    } },
    { id: 'littlefull', has: ['albany'], q: 'Little Beach is full or rough', a: 'Swim at Middleton Beach, then carry on to The Gap.', fn: (p, i) => { p[i] = 'middleton'; } },
    { id: 'latebluff', has: ['albany', 'middleton'], day: 3, q: 'We missed Bluff Knoll on Monday', a: 'Climb it today and leave out the Albany coast.', fn: p => { if (CLIMB.includes(p[2])) p[2] = 'beach'; p[3] = 'bluff'; } },
    { id: 'straighthome', has: ['skywalk'], q: 'Tired legs, rain or a closed trail', a: 'Early swim, check out by 10:00 am, drive straight home.', fn: p => { p[4] = 'home'; } },
  ];

  const GO = [
    ['park', 'The park and the trail are open', 'Park alerts'],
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
  ];
  const HOSPITALS = [
    ['Denmark', '08 9848 0600', '50 Scotsdale Road', 'hden'],
    ['Mount Barker', '08 9892 1222', '59 Langton Road', 'hmtb'],
    ['Albany', '08 9892 2222', '30 Warden Avenue, Spencer Park', 'halb'],
    ['Kojonup', '08 9831 2222', 'Spring Street', 'hkoj'],
    ['Busselton', '08 9753 6000', 'Mill Road', 'hbus'],
    ['Margaret River', '08 9757 0400', '17 Farrelly Street', 'hmr'],
    ['Pemberton', '08 9776 4000', 'Railway Crescent', 'hpem'],
  ];
  const LINKS = [
    ['Emergency WA', 'https://www.emergency.wa.gov.au/', 'Bushfire warnings, fire danger, total fire bans'],
    ['Park alerts', 'https://alerts.dbca.wa.gov.au/', 'Bluff Knoll, Porongurup, William Bay, Two Peoples Bay'],
    ['Road closures', 'https://travelmap.mainroads.wa.gov.au/Home/Map', 'Main Roads travel map'],
    ['Weather', 'https://www.bom.gov.au/wa/', 'BOM forecasts for WA'],
    ['Beach patrols', 'https://beachsafe.org.au/', 'Flags and conditions'],
  ];
  const SAFETY = [
    ['Driving', ['Stop at least every 2 hours and share the driving if the insurance allows it.', 'Kangaroos are out at dawn, dusk and night. Brake in a straight line, don’t swerve.', 'The night drive to Bluff Knoll is the riskiest one. Stay under 80 km/h, keep two people awake in the front, and swap halfway.', 'Fuel up in the bigger towns: Busselton, Margaret River, Denmark, Mount Barker, Albany, Kojonup, Williams.']],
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
          L('Ask the host about pans, BBQ, hot tub and tap water, and say you’ll arrive about 6:00 pm'),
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
    { day: 2, rows: [['Breakfast', 'Overnight oats and bananas'], ['Lunch', 'Salami and cheese rolls, trail mix, apples'], ['Dinner', 'Beef and bean tacos', 'Bring the mince frozen. Move it to the fridge on Sunday night.']] },
    { day: 3, rows: [['Breakfast', 'Cereal, yoghurt and fruit'], ['Lunch', 'Tuna and salad wraps'], ['Dinner', 'Egg fried rice with bacon and veg', 'Uses up whatever is left.']] },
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

  return { DATES, DAYS, DAYS_LONG, SUN, SUNSET_MIN, PLACES, PLANS, START, REV, UPGRADE, evening, BACKUPS, GO, NUMBERS, HOSPITALS, LINKS, SAFETY, LISTS, MEALS, PRIVATE };
})();
