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
    ]}
  }
};
