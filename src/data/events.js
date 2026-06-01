export const categories = ['Все', 'Музыка', 'Театр', 'Еда', 'Обучение', 'Город']

export const events = [
  {
    id: 'jazz-night',
    title: 'Jazz Night на крыше',
    category: 'Музыка',
    date: '12 июня',
    time: '20:00',
    place: 'Sky Hall',
    address: 'ул. Панорамная, 18',
    price: 1400,
    rating: 4.9,
    seats: 24,
    image:
      'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=900&q=80',
    description:
      'Вечер живого джаза, вид на центр города и камерная посадка для тех, кто любит музыку без суеты.',
    tags: ['вечер', 'живая музыка', 'крыша'],
  },
  {
    id: 'food-market',
    title: 'Local Food Market',
    category: 'Еда',
    date: '15 июня',
    time: '12:00',
    place: 'Квартал Север',
    address: 'пл. Рынка, 3',
    price: 0,
    rating: 4.7,
    seats: 120,
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80',
    description:
      'Фестиваль локальных проектов: кофе, десерты, фермерские продукты, музыка и мастер-классы.',
    tags: ['семейное', 'маркет', 'бесплатно'],
  },
  {
    id: 'ux-workshop',
    title: 'UX-практикум для новичков',
    category: 'Обучение',
    date: '18 июня',
    time: '18:30',
    place: 'Design Lab',
    address: 'пр. Команды, 7',
    price: 900,
    rating: 4.8,
    seats: 16,
    image:
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80',
    description:
      'Практическая встреча: разбор пользовательских сценариев, быстрые прототипы и тестирование гипотез.',
    tags: ['workshop', 'дизайн', 'портфолио'],
  },
  {
    id: 'drama-premiere',
    title: 'Премьера спектакля "Пульс"',
    category: 'Театр',
    date: '20 июня',
    time: '19:00',
    place: 'Малая сцена',
    address: 'ул. Артельная, 11',
    price: 1700,
    rating: 4.6,
    seats: 9,
    image:
      'https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=900&q=80',
    description:
      'Современная камерная постановка о выборе, памяти и городе, который меняется быстрее людей.',
    tags: ['премьера', 'вечер', 'театр'],
  },
  {
    id: 'city-walk',
    title: 'Архитектурная прогулка',
    category: 'Город',
    date: '22 июня',
    time: '10:30',
    place: 'Старт у Музея',
    address: 'наб. Центральная, 1',
    price: 500,
    rating: 4.9,
    seats: 32,
    image:
      'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=80',
    description:
      'Маршрут по дворам, старым фасадам и новым общественным пространствам с гидом-урбанистом.',
    tags: ['экскурсия', 'утро', 'история'],
  },
  {
    id: 'electro-open-air',
    title: 'Electro Open Air',
    category: 'Музыка',
    date: '27 июня',
    time: '21:00',
    place: 'Парк Вектор',
    address: 'ул. Зеленая, 40',
    price: 2100,
    rating: 4.5,
    seats: 48,
    image:
      'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=80',
    description:
      'Ночная площадка под открытым небом, световые инсталляции и три локальных электронных проекта.',
    tags: ['open air', 'ночь', 'танцы'],
  },
]

export const featuredEventIds = ['jazz-night', 'ux-workshop', 'city-walk']
