export type Table = {
  id: number
  name: string
  category: string
  description: string
  size: string
  material: string
  price: number
  inStock: boolean
  shape: 'dining' | 'desk' | 'coffee' | 'round' | 'console'
  color: string
}

export const tables: Table[] = [
  {
    id: 1,
    name: 'Осло',
    category: 'Обеденный',
    description: 'Просторный стол для семьи из шести человек.',
    size: '160 × 90 × 75 см',
    material: 'Массив дуба',
    price: 189900,
    inStock: true,
    shape: 'dining',
    color: '#b7834f',
  },
  {
    id: 2,
    name: 'Берген',
    category: 'Письменный',
    description: 'Рабочий стол с выдвижным ящиком.',
    size: '120 × 60 × 75 см',
    material: 'ЛДСП, металл',
    price: 64900,
    inStock: true,
    shape: 'desk',
    color: '#8a6a52',
  },
  {
    id: 3,
    name: 'Мальмё',
    category: 'Журнальный',
    description: 'Низкий столик с полкой для книг и пультов.',
    size: '100 × 55 × 45 см',
    material: 'Шпон ореха',
    price: 52500,
    inStock: true,
    shape: 'coffee',
    color: '#6f4a35',
  },
  {
    id: 4,
    name: 'Тампере',
    category: 'Круглый',
    description: 'Компактный стол для небольшой кухни.',
    size: 'Ø 90 × 75 см',
    material: 'Берёзовая фанера',
    price: 78000,
    inStock: false,
    shape: 'round',
    color: '#caa472',
  },
  {
    id: 5,
    name: 'Орхус',
    category: 'Консольный',
    description: 'Узкий стол для прихожей или гостиной.',
    size: '110 × 35 × 80 см',
    material: 'Массив ясеня',
    price: 71200,
    inStock: true,
    shape: 'console',
    color: '#a99278',
  },
]
