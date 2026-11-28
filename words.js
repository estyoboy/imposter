// Пакети с думи: [дума, близка дума (за импостъра), [свързани думи за автоматична проверка]]
// Word packs: [word, close word (imposter's hint), [associations for the auto-check]]
module.exports = {
  bg: {
    food: { name: 'Храна', items: [
      ['пица', 'лазаня', ['тесто', 'сирене', 'доматен сос', 'фурна', 'италия', 'доставка', 'парче', 'кашкавал', 'пеперони']],
      ['баница', 'мекица', ['тесто', 'кори', 'сирене', 'яйца', 'фурна', 'закуска', 'боза', 'кисело мляко', 'нова година']],
      ['шоколад', 'бонбон', ['какао', 'сладко', 'млечен', 'черен', 'лешници', 'плочка', 'кафяво', 'десерт']],
      ['кафе', 'чай', ['кофеин', 'сутрин', 'чаша', 'еспресо', 'мляко', 'захар', 'зърна', 'горещо', 'кафемашина']],
      ['сладолед', 'торта', ['студено', 'фунийка', 'топка', 'ванилия', 'лято', 'ягода', 'сметана', 'кофичка']],
      ['банан', 'манго', ['жълт', 'плод', 'маймуна', 'кора', 'тропически', 'сладък', 'витамини']],
      ['мусака', 'гювеч', ['картофи', 'кайма', 'фурна', 'яйца', 'тава', 'кисело мляко', 'баба', 'обяд']],
      ['кебапче', 'кюфте', ['скара', 'кайма', 'лук', 'бира', 'лютеница', 'подправки', 'барбекю', 'механа']],
      ['шопска салата', 'овчарска салата', ['домати', 'краставици', 'сирене', 'лук', 'чушки', 'ракия', 'зеленчуци', 'магданоз']],
      ['хляб', 'питка', ['брашно', 'мая', 'фурна', 'пекарна', 'филия', 'кора', 'тесто', 'трохи']]
    ]},
    animals: { name: 'Животни', items: [
      ['котка', 'рис', ['мяу', 'мишка', 'мустаци', 'нокти', 'мъркане', 'козина', 'опашка', 'лапа']],
      ['куче', 'вълк', ['лае', 'кокал', 'каишка', 'нашийник', 'разходка', 'верен', 'опашка', 'колиба']],
      ['кон', 'магаре', ['грива', 'седло', 'копита', 'галоп', 'ездач', 'конюшня', 'подкова', 'сено']],
      ['пингвин', 'тюлен', ['лед', 'антарктида', 'студ', 'черно-бял', 'риба', 'плуване', 'сняг']],
      ['слон', 'носорог', ['хобот', 'бивни', 'африка', 'сив', 'голям', 'уши', 'стадо']],
      ['пчела', 'оса', ['мед', 'кошер', 'жило', 'цвете', 'жужи', 'восък', 'кралица', 'прашец']],
      ['акула', 'делфин', ['зъби', 'море', 'перка', 'хищник', 'океан', 'плуване', 'риба', 'опасна']],
      ['маймуна', 'горила', ['банан', 'дърво', 'джунгла', 'опашка', 'катерене', 'зоопарк', 'лиана']],
      ['змия', 'гущер', ['отрова', 'люспи', 'съска', 'пълзи', 'кобра', 'език', 'пустиня', 'кожа']],
      ['сова', 'орел', ['нощ', 'мъдра', 'пера', 'крила', 'гнездо', 'гора', 'клюн', 'очи']]
    ]},
    places: { name: 'Места', items: [
      ['плаж', 'басейн', ['пясък', 'море', 'слънце', 'чадър', 'хавлия', 'вълни', 'шезлонг', 'лято']],
      ['болница', 'аптека', ['лекар', 'сестра', 'легло', 'линейка', 'операция', 'болен', 'спешно', 'лечение']],
      ['училище', 'университет', ['учител', 'ученик', 'клас', 'звънец', 'дъска', 'тетрадка', 'домашно', 'ваканция']],
      ['летище', 'гара', ['самолет', 'полет', 'багаж', 'паспорт', 'пилот', 'писта', 'терминал', 'куфар']],
      ['кино', 'театър', ['филм', 'екран', 'пуканки', 'билет', 'зала', 'актьор', 'премиера', 'тъмно']],
      ['фитнес', 'стадион', ['тежести', 'упражнения', 'треньор', 'мускули', 'пот', 'протеин', 'лента', 'клек']],
      ['планина', 'хълм', ['връх', 'сняг', 'хижа', 'ски', 'туризъм', 'гора', 'катерене', 'мусала']],
      ['банка', 'офис', ['пари', 'сметка', 'кредит', 'кеш', 'гише', 'карта', 'лихва', 'сейф']],
      ['зоопарк', 'ферма', ['животни', 'клетка', 'лъв', 'билет', 'пазач', 'маймуни', 'слон', 'разходка']],
      ['дискотека', 'бар', ['музика', 'танци', 'диджей', 'коктейл', 'нощ', 'светлини', 'купон', 'охрана']]
    ]},
    things: { name: 'Предмети', items: [
      ['телефон', 'таблет', ['екран', 'обаждане', 'апликация', 'батерия', 'зарядно', 'съобщение', 'камера', 'смартфон']],
      ['колело', 'тротинетка', ['гуми', 'рамка', 'педали', 'верига', 'дете', 'кормило', 'спици', 'звънец']],
      ['чадър', 'дъждобран', ['дъжд', 'вятър', 'мокър', 'капки', 'облак', 'есен', 'дръжка']],
      ['часовник', 'будилник', ['време', 'стрелки', 'минути', 'китка', 'тиктака', 'час', 'циферблат', 'батерия']],
      ['очила', 'лупа', ['стъкла', 'рамка', 'виждане', 'очи', 'оптика', 'слънце', 'диоптър', 'нос']],
      ['ключ', 'катинар', ['врата', 'ключалка', 'отключвам', 'дом', 'джоб', 'ключодържател', 'кола', 'ключар']],
      ['възглавница', 'одеяло', ['сън', 'легло', 'мека', 'пух', 'калъфка', 'нощ', 'глава', 'спалня']],
      ['китара', 'цигулка', ['струни', 'музика', 'акорди', 'рок', 'концерт', 'перце', 'свири', 'тон']],
      ['огледало', 'прозорец', ['отражение', 'стъкло', 'лице', 'баня', 'грим', 'образ', 'чупливо']],
      ['свещ', 'фенер', ['восък', 'фитил', 'пламък', 'огън', 'светлина', 'торта', 'рожден ден', 'ток']]
    ]},
    jobs: { name: 'Професии', items: [
      ['лекар', 'зъболекар', ['болница', 'пациент', 'стетоскоп', 'рецепта', 'преглед', 'престилка', 'лечение', 'диагноза']],
      ['полицай', 'охранител', ['униформа', 'закон', 'белезници', 'патрул', 'сирена', 'глоба', 'крадец', 'значка']],
      ['готвач', 'сладкар', ['кухня', 'тиган', 'рецепта', 'ресторант', 'нож', 'шапка', 'ястие', 'вкус']],
      ['учител', 'треньор', ['училище', 'клас', 'урок', 'ученици', 'оценки', 'дъска', 'изпит', 'бележник']],
      ['пилот', 'стюардеса', ['самолет', 'кабина', 'полет', 'летище', 'небе', 'капитан', 'крила', 'кацане']],
      ['фризьор', 'бръснар', ['коса', 'ножица', 'салон', 'подстригване', 'сешоар', 'боя', 'прическа', 'гребен']],
      ['фермер', 'овчар', ['ферма', 'трактор', 'поле', 'крави', 'реколта', 'нива', 'село', 'зърно']],
      ['програмист', 'хакер', ['компютър', 'код', 'софтуер', 'лаптоп', 'бъг', 'интернет', 'приложение', 'клавиатура']],
      ['актьор', 'певец', ['филм', 'сцена', 'роля', 'театър', 'оскар', 'кино', 'сценарий', 'режисьор']],
      ['шофьор', 'куриер', ['кола', 'волан', 'път', 'книжка', 'бензин', 'магистрала', 'камион', 'автобус']]
    ]},
    sport: { name: 'Спорт', items: [
      ['футбол', 'ръгби', ['топка', 'гол', 'вратар', 'стадион', 'дузпа', 'отбор', 'съдия', 'фен']],
      ['баскетбол', 'волейбол', ['кош', 'топка', 'нба', 'дрибъл', 'висок', 'игрище', 'тройка', 'забивка']],
      ['тенис', 'бадминтон', ['ракета', 'корт', 'сервис', 'мрежа', 'уимбълдън', 'топка', 'сет', 'григор']],
      ['плуване', 'гмуркане', ['басейн', 'вода', 'бански', 'кроул', 'очила', 'шапка', 'олимпиада', 'дълбоко']],
      ['бокс', 'карате', ['ринг', 'ръкавици', 'нокаут', 'удар', 'рунд', 'боксьор', 'мач', 'гонг']],
      ['ски', 'сноуборд', ['сняг', 'писта', 'лифт', 'банско', 'зима', 'планина', 'щеки', 'спускане']],
      ['шах', 'шашки', ['дъска', 'цар', 'мат', 'пешка', 'офицер', 'ход', 'фигури', 'топалов']],
      ['колоездене', 'бягане', ['велосипед', 'педали', 'тур дьо франс', 'каска', 'планина', 'пелотон', 'скорост']],
      ['голф', 'хокей', ['стик', 'дупка', 'топче', 'игрище', 'трева', 'клуб', 'удар']],
      ['маратон', 'спринт', ['бягане', 'кецове', 'финал', 'пот', 'издръжливост', 'километри', 'медал']]
    ]},
    home: { name: 'Дом', items: [
      ['хладилник', 'фризер', ['студено', 'кухня', 'храна', 'лед', 'мляко', 'врата', 'магнит', 'ток']],
      ['легло', 'диван', ['сън', 'спалня', 'матрак', 'чаршаф', 'възглавница', 'одеяло', 'нощ', 'почивка']],
      ['душ', 'вана', ['вода', 'баня', 'сапун', 'шампоан', 'пяна', 'хавлия', 'мокър', 'плочки']],
      ['телевизор', 'компютър', ['екран', 'дистанционно', 'канал', 'филм', 'новини', 'сериал', 'хол', 'реклама']],
      ['пералня', 'съдомиялна', ['дрехи', 'прах', 'пране', 'центрофуга', 'барабан', 'вода', 'омекотител', 'чорапи']],
      ['прахосмукачка', 'метла', ['прах', 'чистене', 'килим', 'шум', 'под', 'смукане', 'кабел', 'робот']],
      ['камина', 'печка', ['огън', 'дърва', 'топло', 'зима', 'пепел', 'комин', 'пламък', 'хол']],
      ['тераса', 'балкон', ['цветя', 'гледка', 'стол', 'кафе', 'перила', 'слънце', 'простор', 'цигара']],
      ['асансьор', 'стълби', ['етаж', 'бутон', 'блок', 'кабина', 'врати', 'нагоре', 'заседнал', 'огледало']],
      ['съсед', 'хазяин', ['блок', 'врата', 'шум', 'стена', 'ремонт', 'кафе', 'вход', 'клюки']]
    ]},
    nature: { name: 'Природа', items: [
      ['море', 'езеро', ['вълни', 'сол', 'плаж', 'кораб', 'риба', 'синьо', 'чайка', 'пясък']],
      ['гора', 'парк', ['дървета', 'листа', 'гъби', 'мечка', 'пътека', 'сянка', 'птици', 'дърва']],
      ['вулкан', 'гейзер', ['лава', 'изригване', 'огън', 'кратер', 'пепел', 'дим', 'горещо', 'магма']],
      ['дъжд', 'сняг', ['капки', 'облак', 'чадър', 'мокър', 'локва', 'гръм', 'есен', 'дъга']],
      ['слънце', 'луна', ['жега', 'лято', 'светлина', 'изгрев', 'залез', 'плаж', 'тен', 'звезда']],
      ['река', 'поток', ['вода', 'мост', 'бряг', 'риба', 'течение', 'камъни', 'дунав', 'лодка']],
      ['пустиня', 'савана', ['пясък', 'жега', 'камила', 'кактус', 'оазис', 'сахара', 'дюни', 'жажда']],
      ['водопад', 'фонтан', ['вода', 'скала', 'пръски', 'шум', 'височина', 'дъга', 'пещера', 'поход']],
      ['роза', 'лале', ['цвят', 'бодли', 'червена', 'букет', 'аромат', 'казанлък', 'градина', 'любов']],
      ['пещера', 'тунел', ['тъмно', 'прилепи', 'сталактит', 'скала', 'ехо', 'фенер', 'влажно', 'вход']]
    ]},
    party: { name: 'Празници и купон', items: [
      ['коледа', 'нова година', ['елха', 'подаръци', 'дядо коледа', 'сняг', 'играчки', 'бъдни вечер', 'семейство', 'декември']],
      ['рожден ден', 'имен ден', ['торта', 'свещи', 'подарък', 'гости', 'балони', 'песен', 'години', 'покана']],
      ['сватба', 'годеж', ['булка', 'младоженец', 'пръстен', 'рокля', 'кумове', 'ресторант', 'хоро', 'торта']],
      ['великден', 'гергьовден', ['яйца', 'козунак', 'боядисване', 'църква', 'пролет', 'чукане', 'агнешко', 'христос']],
      ['караоке', 'концерт', ['микрофон', 'пеене', 'песен', 'екран', 'бар', 'фалшиво', 'текст', 'приятели']],
      ['ракия', 'вино', ['шопска', 'чаша', 'наздраве', 'гроздова', 'сливова', 'мезе', 'баба', 'домашна']],
      ['бира', 'сайдер', ['пяна', 'халба', 'студена', 'наздраве', 'мач', 'бутилка', 'кенче', 'кръчма']],
      ['хоро', 'ръченица', ['танц', 'гайда', 'кръг', 'сватба', 'народно', 'ръце', 'тъпан', 'стъпки']],
      ['маскарад', 'хелоуин', ['маска', 'костюм', 'кукери', 'парти', 'грим', 'тиква', 'страшно', 'бонбони']],
      ['фойерверки', 'бенгалски огън', ['небе', 'нова година', 'гърмеж', 'светлини', 'цветове', 'полунощ', 'ракети', 'празник']]
    ]}
  },
  en: {
    food: { name: 'Food', items: [
      ['pizza', 'lasagna', ['dough', 'cheese', 'tomato', 'oven', 'italy', 'delivery', 'slice', 'pepperoni']],
      ['burger', 'hot dog', ['bun', 'beef', 'fries', 'ketchup', 'grill', 'fast food', 'cheese', 'mcdonalds']],
      ['chocolate', 'candy', ['cocoa', 'sweet', 'milk', 'dark', 'bar', 'brown', 'dessert', 'hazelnut']],
      ['coffee', 'tea', ['caffeine', 'morning', 'cup', 'espresso', 'milk', 'sugar', 'beans', 'hot']],
      ['ice cream', 'cake', ['cold', 'cone', 'scoop', 'vanilla', 'summer', 'strawberry', 'cream', 'sundae']],
      ['banana', 'mango', ['yellow', 'fruit', 'monkey', 'peel', 'tropical', 'sweet', 'smoothie']],
      ['sushi', 'ramen', ['rice', 'fish', 'japan', 'chopsticks', 'salmon', 'soy', 'roll', 'wasabi']],
      ['pancake', 'waffle', ['syrup', 'breakfast', 'flour', 'eggs', 'pan', 'butter', 'stack', 'honey']],
      ['salad', 'soup', ['lettuce', 'tomato', 'cucumber', 'healthy', 'dressing', 'vegetables', 'bowl', 'diet']],
      ['bread', 'bagel', ['flour', 'yeast', 'oven', 'bakery', 'slice', 'crust', 'toast', 'crumbs']]
    ]},
    animals: { name: 'Animals', items: [
      ['cat', 'lynx', ['meow', 'mouse', 'whiskers', 'claws', 'purr', 'fur', 'tail', 'paw']],
      ['dog', 'wolf', ['bark', 'bone', 'leash', 'collar', 'walk', 'loyal', 'tail', 'puppy']],
      ['horse', 'donkey', ['mane', 'saddle', 'hooves', 'gallop', 'rider', 'stable', 'horseshoe', 'hay']],
      ['penguin', 'seal', ['ice', 'antarctica', 'cold', 'black', 'fish', 'swim', 'snow', 'waddle']],
      ['elephant', 'rhino', ['trunk', 'tusks', 'africa', 'grey', 'big', 'ears', 'herd', 'ivory']],
      ['bee', 'wasp', ['honey', 'hive', 'sting', 'flower', 'buzz', 'wax', 'queen', 'pollen']],
      ['shark', 'dolphin', ['teeth', 'sea', 'fin', 'predator', 'ocean', 'swim', 'fish', 'jaws']],
      ['monkey', 'gorilla', ['banana', 'tree', 'jungle', 'tail', 'climb', 'zoo', 'vine', 'chimp']],
      ['snake', 'lizard', ['venom', 'scales', 'hiss', 'slither', 'cobra', 'tongue', 'desert', 'skin']],
      ['owl', 'eagle', ['night', 'wise', 'feathers', 'wings', 'nest', 'forest', 'beak', 'hoot']]
    ]},
    places: { name: 'Places', items: [
      ['beach', 'pool', ['sand', 'sea', 'sun', 'umbrella', 'towel', 'waves', 'summer', 'swim']],
      ['hospital', 'pharmacy', ['doctor', 'nurse', 'bed', 'ambulance', 'surgery', 'sick', 'emergency', 'medicine']],
      ['school', 'university', ['teacher', 'student', 'class', 'bell', 'board', 'homework', 'exam', 'holiday']],
      ['airport', 'train station', ['plane', 'flight', 'luggage', 'passport', 'pilot', 'runway', 'terminal', 'gate']],
      ['cinema', 'theatre', ['movie', 'screen', 'popcorn', 'ticket', 'hall', 'actor', 'premiere', 'dark']],
      ['gym', 'stadium', ['weights', 'workout', 'trainer', 'muscles', 'sweat', 'protein', 'treadmill', 'squat']],
      ['mountain', 'hill', ['peak', 'snow', 'hut', 'ski', 'hiking', 'forest', 'climb', 'everest']],
      ['bank', 'office', ['money', 'account', 'loan', 'cash', 'card', 'interest', 'safe', 'atm']],
      ['zoo', 'farm', ['animals', 'cage', 'lion', 'ticket', 'keeper', 'monkeys', 'elephant', 'visit']],
      ['nightclub', 'bar', ['music', 'dance', 'dj', 'cocktail', 'night', 'lights', 'party', 'bouncer']]
    ]},
    things: { name: 'Things', items: [
      ['phone', 'tablet', ['screen', 'call', 'app', 'battery', 'charger', 'message', 'camera', 'smartphone']],
      ['bicycle', 'scooter', ['tyres', 'frame', 'pedals', 'chain', 'kid', 'handlebar', 'spokes', 'bell']],
      ['umbrella', 'raincoat', ['rain', 'wind', 'wet', 'drops', 'cloud', 'autumn', 'handle']],
      ['watch', 'alarm clock', ['time', 'hands', 'minutes', 'wrist', 'tick', 'hour', 'battery', 'strap']],
      ['glasses', 'magnifier', ['lenses', 'frame', 'sight', 'eyes', 'optician', 'sun', 'nose', 'read']],
      ['key', 'padlock', ['door', 'lock', 'unlock', 'home', 'pocket', 'keychain', 'car', 'locksmith']],
      ['pillow', 'blanket', ['sleep', 'bed', 'soft', 'feathers', 'night', 'head', 'bedroom', 'dream']],
      ['guitar', 'violin', ['strings', 'music', 'chords', 'rock', 'concert', 'pick', 'play', 'tune']],
      ['mirror', 'window', ['reflection', 'glass', 'face', 'bathroom', 'makeup', 'selfie', 'fragile']],
      ['candle', 'lantern', ['wax', 'wick', 'flame', 'fire', 'light', 'cake', 'birthday', 'blackout']]
    ]},
    jobs: { name: 'Jobs', items: [
      ['doctor', 'dentist', ['hospital', 'patient', 'stethoscope', 'prescription', 'checkup', 'coat', 'medicine', 'diagnosis']],
      ['police officer', 'security guard', ['uniform', 'law', 'handcuffs', 'patrol', 'siren', 'fine', 'thief', 'badge']],
      ['chef', 'baker', ['kitchen', 'pan', 'recipe', 'restaurant', 'knife', 'hat', 'dish', 'taste']],
      ['teacher', 'coach', ['school', 'class', 'lesson', 'students', 'grades', 'board', 'exam', 'homework']],
      ['pilot', 'flight attendant', ['plane', 'cockpit', 'flight', 'airport', 'sky', 'captain', 'wings', 'landing']],
      ['hairdresser', 'barber', ['hair', 'scissors', 'salon', 'haircut', 'dryer', 'dye', 'style', 'comb']],
      ['farmer', 'shepherd', ['farm', 'tractor', 'field', 'cows', 'harvest', 'village', 'crops', 'barn']],
      ['programmer', 'hacker', ['computer', 'code', 'software', 'laptop', 'bug', 'internet', 'app', 'keyboard']],
      ['actor', 'singer', ['movie', 'stage', 'role', 'theatre', 'oscar', 'cinema', 'script', 'director']],
      ['driver', 'courier', ['car', 'wheel', 'road', 'license', 'fuel', 'highway', 'truck', 'bus']]
    ]},
    sport: { name: 'Sport', items: [
      ['football', 'rugby', ['ball', 'goal', 'goalkeeper', 'stadium', 'penalty', 'team', 'referee', 'fan']],
      ['basketball', 'volleyball', ['hoop', 'ball', 'nba', 'dribble', 'tall', 'court', 'dunk', 'jordan']],
      ['tennis', 'badminton', ['racket', 'court', 'serve', 'net', 'wimbledon', 'ball', 'set', 'federer']],
      ['swimming', 'diving', ['pool', 'water', 'swimsuit', 'goggles', 'cap', 'olympics', 'deep', 'lane']],
      ['boxing', 'karate', ['ring', 'gloves', 'knockout', 'punch', 'round', 'boxer', 'match', 'bell']],
      ['skiing', 'snowboarding', ['snow', 'slope', 'lift', 'winter', 'mountain', 'poles', 'downhill', 'alps']],
      ['chess', 'checkers', ['board', 'king', 'checkmate', 'pawn', 'bishop', 'move', 'pieces', 'queen']],
      ['cycling', 'running', ['bike', 'pedals', 'tour de france', 'helmet', 'mountain', 'race', 'speed']],
      ['golf', 'hockey', ['club', 'hole', 'ball', 'course', 'grass', 'swing', 'caddie']],
      ['marathon', 'sprint', ['running', 'sneakers', 'finish', 'sweat', 'endurance', 'kilometres', 'medal']]
    ]},
    home: { name: 'Home', items: [
      ['fridge', 'freezer', ['cold', 'kitchen', 'food', 'ice', 'milk', 'door', 'magnet', 'leftovers']],
      ['bed', 'sofa', ['sleep', 'bedroom', 'mattress', 'sheets', 'pillow', 'blanket', 'night', 'nap']],
      ['shower', 'bathtub', ['water', 'bathroom', 'soap', 'shampoo', 'foam', 'towel', 'wet', 'tiles']],
      ['television', 'computer', ['screen', 'remote', 'channel', 'movie', 'news', 'series', 'couch', 'ads']],
      ['washing machine', 'dishwasher', ['clothes', 'detergent', 'laundry', 'spin', 'drum', 'water', 'socks', 'rinse']],
      ['vacuum cleaner', 'broom', ['dust', 'cleaning', 'carpet', 'noise', 'floor', 'suction', 'cable', 'robot']],
      ['fireplace', 'stove', ['fire', 'wood', 'warm', 'winter', 'ash', 'chimney', 'flame', 'cosy']],
      ['balcony', 'terrace', ['flowers', 'view', 'chair', 'coffee', 'railing', 'sun', 'plants', 'fresh air']],
      ['elevator', 'stairs', ['floor', 'button', 'building', 'cabin', 'doors', 'up', 'stuck', 'mirror']],
      ['neighbour', 'landlord', ['building', 'door', 'noise', 'wall', 'renovation', 'gossip', 'street', 'fence']]
    ]},
    nature: { name: 'Nature', items: [
      ['sea', 'lake', ['waves', 'salt', 'beach', 'ship', 'fish', 'blue', 'seagull', 'sand']],
      ['forest', 'park', ['trees', 'leaves', 'mushrooms', 'bear', 'path', 'shade', 'birds', 'wood']],
      ['volcano', 'geyser', ['lava', 'eruption', 'fire', 'crater', 'ash', 'smoke', 'hot', 'magma']],
      ['rain', 'snow', ['drops', 'cloud', 'umbrella', 'wet', 'puddle', 'thunder', 'autumn', 'rainbow']],
      ['sun', 'moon', ['heat', 'summer', 'light', 'sunrise', 'sunset', 'beach', 'tan', 'star']],
      ['river', 'stream', ['water', 'bridge', 'bank', 'fish', 'current', 'stones', 'boat', 'flow']],
      ['desert', 'savanna', ['sand', 'heat', 'camel', 'cactus', 'oasis', 'sahara', 'dunes', 'thirst']],
      ['waterfall', 'fountain', ['water', 'rock', 'splash', 'noise', 'height', 'rainbow', 'cliff', 'hike']],
      ['rose', 'tulip', ['flower', 'thorns', 'red', 'bouquet', 'scent', 'garden', 'love', 'petals']],
      ['cave', 'tunnel', ['dark', 'bats', 'stalactite', 'rock', 'echo', 'torch', 'damp', 'entrance']]
    ]},
    party: { name: 'Holidays & party', items: [
      ['christmas', 'new year', ['tree', 'presents', 'santa', 'snow', 'ornaments', 'family', 'december', 'carols']],
      ['birthday', 'anniversary', ['cake', 'candles', 'present', 'guests', 'balloons', 'song', 'age', 'invitation']],
      ['wedding', 'engagement', ['bride', 'groom', 'ring', 'dress', 'church', 'reception', 'dance', 'cake']],
      ['easter', 'thanksgiving', ['eggs', 'bunny', 'chocolate', 'spring', 'church', 'painting', 'family', 'lamb']],
      ['karaoke', 'concert', ['microphone', 'singing', 'song', 'screen', 'bar', 'off-key', 'lyrics', 'friends']],
      ['wine', 'whiskey', ['glass', 'cheers', 'grapes', 'red', 'cellar', 'bottle', 'cork', 'dinner']],
      ['beer', 'cider', ['foam', 'pint', 'cold', 'cheers', 'match', 'bottle', 'can', 'pub']],
      ['dance', 'zumba', ['music', 'moves', 'partner', 'club', 'rhythm', 'steps', 'salsa', 'floor']],
      ['halloween', 'carnival', ['mask', 'costume', 'pumpkin', 'party', 'makeup', 'scary', 'candy', 'witch']],
      ['fireworks', 'sparklers', ['sky', 'new year', 'bang', 'lights', 'colours', 'midnight', 'rockets', 'celebration']]
    ]}
  }
};
