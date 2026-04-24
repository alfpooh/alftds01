export type MealCategory = 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'latenight';

export interface MenuItem {
  id: string;
  name: string;
  emoji: string;
  shortDesc: string;
  description: string;
  category: MealCategory;
  calories: string;
  prepTime: string;
  difficulty: string;
  price: string;
  tags: string[];
  tagType: 'recommend' | 'popular' | 'healthy' | 'quick';
  tip: string;
  ingredients: string[];
}

export const mealCategories: { key: MealCategory; label: string; emoji: string; timeRange: string }[] = [
  { key: 'breakfast', label: '아침', emoji: '🌅', timeRange: '6:00 ~ 10:00' },
  { key: 'lunch', label: '점심', emoji: '☀️', timeRange: '11:00 ~ 14:00' },
  { key: 'dinner', label: '저녁', emoji: '🌆', timeRange: '17:00 ~ 20:00' },
  { key: 'snack', label: '간식', emoji: '🍰', timeRange: '14:00 ~ 17:00' },
  { key: 'latenight', label: '야식', emoji: '🌙', timeRange: '21:00 ~ 02:00' },
];

export const menuItems: MenuItem[] = [
  // 아침
  {
    id: 'b1',
    name: '계란토스트',
    emoji: '🍳',
    shortDesc: '바삭한 토스트와 부드러운 계란',
    description: '겉은 바삭하고 속은 촉촉한 계란토스트는 아침 식사의 클래식입니다. 단백질과 탄수화물을 한 번에 섭취할 수 있어 든든한 아침을 시작할 수 있어요.',
    category: 'breakfast',
    calories: '350kcal',
    prepTime: '10분',
    difficulty: '쉬움',
    price: '₩3,000',
    tags: ['간편', '든든'],
    tagType: 'recommend',
    tip: '식빵에 버터를 넉넉히 바르고, 계란은 반숙으로 익히면 더 맛있어요. 치즈를 올리면 고소함이 배가됩니다!',
    ingredients: ['식빵 2장', '달걀 2개', '버터', '소금', '후추', '슬라이스 치즈'],
  },
  {
    id: 'b2',
    name: '그래놀라 요거트',
    emoji: '🥣',
    shortDesc: '건강한 그래놀라와 신선한 요거트',
    description: '크런치한 그래놀라에 부드러운 플레인 요거트를 더한 건강 아침. 신선한 과일과 꿀을 올리면 맛과 영양 모두 잡을 수 있어요.',
    category: 'breakfast',
    calories: '280kcal',
    prepTime: '5분',
    difficulty: '매우 쉬움',
    price: '₩4,500',
    tags: ['건강', '다이어트'],
    tagType: 'healthy',
    tip: '그릭 요거트를 사용하면 단백질 함량이 더 높아져요. 블루베리나 딸기를 곁들이면 항산화 성분까지 챙길 수 있답니다.',
    ingredients: ['그래놀라', '플레인 요거트', '꿀', '블루베리', '딸기', '바나나'],
  },
  {
    id: 'b3',
    name: '죽 (전복죽)',
    emoji: '🍚',
    shortDesc: '따뜻하고 부드러운 전복죽',
    description: '신선한 전복과 참기름이 어우러진 고소한 전복죽. 속이 편안하고 영양가가 높아 아침 식사로 최고입니다.',
    category: 'breakfast',
    calories: '320kcal',
    prepTime: '40분',
    difficulty: '보통',
    price: '₩9,000',
    tags: ['보양', '따뜻함'],
    tagType: 'recommend',
    tip: '전복 내장까지 함께 넣으면 더욱 진한 맛을 즐길 수 있어요. 참기름을 살짝 두르면 풍미가 업!',
    ingredients: ['쌀', '전복', '참기름', '소금', '참깨', '당근'],
  },
  {
    id: 'b4',
    name: '아보카도 토스트',
    emoji: '🥑',
    shortDesc: '트렌디한 건강 아침 식사',
    description: '잘 익은 아보카도를 으깨어 통밀빵 위에 올린 건강한 아침. 좋은 지방과 식이섬유가 풍부해요.',
    category: 'breakfast',
    calories: '310kcal',
    prepTime: '8분',
    difficulty: '쉬움',
    price: '₩5,500',
    tags: ['트렌디', '건강'],
    tagType: 'healthy',
    tip: '레몬즙을 살짝 뿌리면 아보카도의 갈변을 막고 상큼한 맛을 더할 수 있어요. 포치드 에그를 올리면 완벽!',
    ingredients: ['통밀빵', '아보카도', '레몬', '소금', '후추', '올리브오일'],
  },

  // 점심
  {
    id: 'l1',
    name: '비빔밥',
    emoji: '🍲',
    shortDesc: '오색 채소와 고추장의 조화',
    description: '다양한 나물과 고추장이 어우러진 한국의 대표 건강식. 영양 밸런스가 뛰어나고 한 그릇으로 든든한 한 끼를 해결할 수 있어요.',
    category: 'lunch',
    calories: '550kcal',
    prepTime: '30분',
    difficulty: '보통',
    price: '₩8,000',
    tags: ['한식', '건강'],
    tagType: 'recommend',
    tip: '돌솥에 담아 누룽지를 만들면 식감이 더해지고, 참기름을 넉넉히 두르면 고소함이 배가됩니다.',
    ingredients: ['밥', '시금치', '콩나물', '당근', '애호박', '고추장', '참기름', '달걀'],
  },
  {
    id: 'l2',
    name: '김치찌개',
    emoji: '🥘',
    shortDesc: '칼칼한 김치찌개 한 뚝배기',
    description: '잘 익은 김장 김치와 두부, 돼지고기가 어우러진 한국인의 소울푸드. 추운 날씨에 특히 생각나는 메뉴예요.',
    category: 'lunch',
    calories: '480kcal',
    prepTime: '25분',
    difficulty: '쉬움',
    price: '₩7,000',
    tags: ['한식', '인기'],
    tagType: 'popular',
    tip: '잘 익은 묵은지를 사용하면 깊은 맛이 나요. 참치를 넣으면 시원한 맛도 즐길 수 있어요.',
    ingredients: ['묵은 김치', '돼지고기', '두부', '대파', '양파', '고춧가루'],
  },
  {
    id: 'l3',
    name: '짜장면',
    emoji: '🍜',
    shortDesc: '달콤 짭조름한 춘장의 매력',
    description: '춘장 소스에 각종 채소와 고기를 볶아 면에 비벼먹는 중화요리. 남녀노소 누구나 좋아하는 국민 메뉴예요.',
    category: 'lunch',
    calories: '620kcal',
    prepTime: '20분',
    difficulty: '보통',
    price: '₩7,000',
    tags: ['중식', '인기'],
    tagType: 'popular',
    tip: '춘장을 먼저 기름에 볶아 탄내를 잡아주면 프로급 맛이 나요. 오이를 곁들이면 느끼함이 줄어들어요.',
    ingredients: ['중면', '춘장', '양파', '감자', '호박', '돼지고기', '오이'],
  },
  {
    id: 'l4',
    name: '샐러드 보울',
    emoji: '🥗',
    shortDesc: '신선한 채소로 가득한 건강 한 끼',
    description: '다양한 신선 채소와 단백질, 견과류를 곁들인 건강한 한 끼. 다이어트와 영양을 동시에 챙길 수 있어요.',
    category: 'lunch',
    calories: '380kcal',
    prepTime: '15분',
    difficulty: '쉬움',
    price: '₩9,500',
    tags: ['다이어트', '건강'],
    tagType: 'healthy',
    tip: '드레싱은 먹기 직전에 뿌려야 신선함을 유지할 수 있어요. 닭가슴살이나 연어를 올리면 든든해져요.',
    ingredients: ['로메인', '방울토마토', '아보카도', '삶은달걀', '견과류', '발사믹 드레싱'],
  },

  // 저녁
  {
    id: 'd1',
    name: '삼겹살',
    emoji: '🥩',
    shortDesc: '구워 먹는 한국식 삼겹살',
    description: '두툼한 삼겹살을 불판에 구워 상추에 싸 먹는 한국인의 저녁 대표 메뉴. 소주와의 궁합이 환상적이에요.',
    category: 'dinner',
    calories: '750kcal',
    prepTime: '20분',
    difficulty: '쉬움',
    price: '₩15,000',
    tags: ['인기', '모임'],
    tagType: 'popular',
    tip: '고기는 실온에 30분 정도 꺼놔야 고르게 익어요. 마늘과 고추를 함께 구워 먹으면 풍미가 올라가요.',
    ingredients: ['삼겹살', '상추', '깻잎', '마늘', '된장', '고추', '쌈장'],
  },
  {
    id: 'd2',
    name: '파스타',
    emoji: '🍝',
    shortDesc: '크리미한 까르보나라 파스타',
    description: '진한 크림소스와 베이컨, 파마산 치즈가 어우러진 이탈리안 클래식. 부드럽고 담백한 맛이 일품이에요.',
    category: 'dinner',
    calories: '580kcal',
    prepTime: '25분',
    difficulty: '보통',
    price: '₩13,000',
    tags: ['양식', '데이트'],
    tagType: 'recommend',
    tip: '파스타 면은 알덴테(약간 딱딱)로 삶아야 진정한 맛을 느낄 수 있어요. 면수를 소스에 넣으면 농도 조절이 쉬워요.',
    ingredients: ['스파게티 면', '베이컨', '달걀', '파마산 치즈', '마늘', '올리브오일', '후추'],
  },
  {
    id: 'd3',
    name: '초밥 세트',
    emoji: '🍣',
    shortDesc: '신선한 모듬 초밥 세트',
    description: '연어, 참치, 새우 등 다양한 신선한 회를 밥 위에 올린 일본식 초밥. 특별한 저녁 식사에 어울리는 메뉴예요.',
    category: 'dinner',
    calories: '450kcal',
    prepTime: '즉시(외식)',
    difficulty: '전문가',
    price: '₩25,000',
    tags: ['일식', '특별'],
    tagType: 'recommend',
    tip: '간장에 와사비를 풀지 말고, 초밥 위에 살짝 올려먹으면 더 풍미를 느낄 수 있어요.',
    ingredients: ['초밥용 밥', '연어', '참치', '새우', '계란', '간장', '와사비', '생강'],
  },
  {
    id: 'd4',
    name: '칼국수',
    emoji: '🍜',
    shortDesc: '시원한 바지락 칼국수',
    description: '손으로 직접 밀어 만든 면발에 바지락의 시원한 국물이 더해진 한국 전통 면요리. 따뜻하고 구수한 맛이 매력적이에요.',
    category: 'dinner',
    calories: '420kcal',
    prepTime: '35분',
    difficulty: '보통',
    price: '₩8,000',
    tags: ['한식', '따뜻'],
    tagType: 'recommend',
    tip: '바지락을 해감할 때 소금물에 30분 이상 담가두면 모래가 없어져요. 호박을 넣으면 단맛이 더해져요.',
    ingredients: ['밀가루', '달걀', '바지락', '호박', '감자', '양파', '대파'],
  },

  // 간식
  {
    id: 's1',
    name: '붕어빵',
    emoji: '🐟',
    shortDesc: '따끈따끈 팥 가득 붕어빵',
    description: '바삭한 겉면 속에 달콤한 팥앙금이 가득한 겨울 대표 간식. 추운 날씨에 호호 불며 먹는 재미가 있어요.',
    category: 'snack',
    calories: '180kcal',
    prepTime: '즉시(구매)',
    difficulty: '-',
    price: '₩1,000',
    tags: ['겨울간식', '저렴'],
    tagType: 'popular',
    tip: '팥붕어빵과 슈크림 붕어빵, 둘 다 먹어보세요! 따뜻할 때 바로 먹어야 가장 맛있어요.',
    ingredients: ['밀가루 반죽', '팥앙금', '또는 슈크림'],
  },
  {
    id: 's2',
    name: '과일 스무디',
    emoji: '🧃',
    shortDesc: '상큼달콤 과일 스무디',
    description: '신선한 제철 과일을 갈아 만든 건강한 음료. 비타민과 식이섬유가 풍부해 오후의 활력을 충전해줘요.',
    category: 'snack',
    calories: '150kcal',
    prepTime: '5분',
    difficulty: '매우 쉬움',
    price: '₩5,000',
    tags: ['건강', '상큼'],
    tagType: 'healthy',
    tip: '바나나를 얼려서 넣으면 우유 없이도 걸쭉한 식감을 즐길 수 있어요. 꿀 대신 대추를 사용하면 천연 단맛이 나요.',
    ingredients: ['바나나', '딸기', '우유', '꿀', '얼음'],
  },
  {
    id: 's3',
    name: '떡볶이',
    emoji: '🫕',
    shortDesc: '매콤달콤 국민 간식',
    description: '쫀득한 떡에 매콤달콤한 고추장 소스가 어우러진 한국의 대표 간식. 어묵과 삶은 달걀을 곁들이면 더욱 맛있어요.',
    category: 'snack',
    calories: '450kcal',
    prepTime: '20분',
    difficulty: '쉬움',
    price: '₩4,000',
    tags: ['매콤', '인기'],
    tagType: 'popular',
    tip: '물 대신 멸치 육수를 사용하면 감칠맛이 올라가요. 치즈를 올리면 매운맛이 중화되면서 고소해져요.',
    ingredients: ['떡', '어묵', '고추장', '고춧가루', '설탕', '대파', '삶은 달걀'],
  },
  {
    id: 's4',
    name: '마카롱',
    emoji: '🧁',
    shortDesc: '컬러풀한 프렌치 마카롱',
    description: '아몬드 가루로 만든 바삭하면서 쫀득한 프랑스 디저트. 다양한 맛의 필링으로 선택의 즐거움이 있어요.',
    category: 'snack',
    calories: '120kcal',
    prepTime: '즉시(구매)',
    difficulty: '-',
    price: '₩2,500',
    tags: ['디저트', '선물'],
    tagType: 'quick',
    tip: '냉장고에서 꺼낸 후 10분 정도 상온에 놔둔 후 먹으면 촉촉한 식감을 제대로 즐길 수 있어요.',
    ingredients: ['아몬드 가루', '설탕', '달걀 흰자', '크림 필링'],
  },

  // 야식
  {
    id: 'n1',
    name: '치킨',
    emoji: '🍗',
    shortDesc: '바삭한 한국식 프라이드치킨',
    description: '겉은 바삭하고 속은 촉촉한 한국식 차킨! 양념·후라이드·간장 등 다양한 맛으로 즐길 수 있는 야식의 왕이에요.',
    category: 'latenight',
    calories: '850kcal',
    prepTime: '즉시(배달)',
    difficulty: '-',
    price: '₩18,000',
    tags: ['인기1위', '배달'],
    tagType: 'popular',
    tip: '치킨에 맥주(치맥)는 진리! 무는 치킨의 느끼함을 잡아주는 필수 사이드예요.',
    ingredients: ['닭고기', '튀김가루', '식용유', '양념소스', '무', '콜라/맥주'],
  },
  {
    id: 'n2',
    name: '라면',
    emoji: '🍜',
    shortDesc: '한국인의 야식 필수템',
    description: '간편하게 끓여먹는 인스턴트 라면부터 계란, 파를 올린 정성 라면까지. 밤에 먹으면 더 맛있는 마법의 음식이에요.',
    category: 'latenight',
    calories: '500kcal',
    prepTime: '5분',
    difficulty: '매우 쉬움',
    price: '₩1,500',
    tags: ['간편', '야식'],
    tagType: 'quick',
    tip: '면을 넣고 1분 30초만 끓이면 꼬들꼬들한 면발을 즐길 수 있어요. 치즈나 만두를 사리로 넣어보세요!',
    ingredients: ['라면 1봉', '달걀', '대파', '물 550ml'],
  },
  {
    id: 'n3',
    name: '족발/보쌈',
    emoji: '🐷',
    shortDesc: '집에서 즐기는 보양 야식',
    description: '부드럽게 삶아낸 돼지 앞다리살이나 뒷다리살을 쌈 채소에 싸먹는 보양 야식. 식감과 맛 모두 만족스러워요.',
    category: 'latenight',
    calories: '680kcal',
    prepTime: '즉시(배달)',
    difficulty: '-',
    price: '₩28,000',
    tags: ['보양', '모임'],
    tagType: 'recommend',
    tip: '새우젓과 쌈장, 마늘을 곁들여 드세요. 막국수나 냉면과 함께하면 환상의 조합이에요.',
    ingredients: ['족발/보쌈', '상추', '깻잎', '쌈장', '새우젓', '마늘', '고추'],
  },
  {
    id: 'n4',
    name: '피자',
    emoji: '🍕',
    shortDesc: '치즈 폭탄 피자 한 판',
    description: '도우 위에 토마토소스와 듬뿍 올린 치즈, 다양한 토핑이 어우러진 글로벌 야식 메뉴. 직접 만들어도, 배달시켜도 맛있어요.',
    category: 'latenight',
    calories: '900kcal',
    prepTime: '즉시(배달)',
    difficulty: '-',
    price: '₩20,000',
    tags: ['양식', '배달'],
    tagType: 'popular',
    tip: '먹다 남은 피자는 에어프라이어에 3분만 돌리면 갓 나온 것처럼 바삭해져요!',
    ingredients: ['도우', '토마토소스', '모짜렐라 치즈', '페퍼로니', '올리브', '바질'],
  },
];

export function getCurrentMealCategory(): MealCategory {
  const hour = new Date().getHours();
  if (hour >= 6 && hour < 10) return 'breakfast';
  if (hour >= 11 && hour < 14) return 'lunch';
  if (hour >= 14 && hour < 17) return 'snack';
  if (hour >= 17 && hour < 21) return 'dinner';
  return 'latenight'; // 21~5
}

export function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return '좋은 아침이에요! ☀️';
  if (hour >= 12 && hour < 17) return '맛있는 점심 드셨나요? 🌤️';
  if (hour >= 17 && hour < 21) return '오늘 하루도 고생했어요! 🌆';
  return '야식 타임이에요! 🌙';
}

export function getMealLabel(category: MealCategory): string {
  const found = mealCategories.find(c => c.key === category);
  return found ? found.label : '';
}

export function getMealEmoji(category: MealCategory): string {
  const found = mealCategories.find(c => c.key === category);
  return found ? found.emoji : '';
}
