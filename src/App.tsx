import { useMemo, useState } from 'react'
import { tables, type Table } from './data/tables'
import CategoryButton from './CategoryButton'
import TableImage from './TableImage'
import ThemeToggle from './ThemeToggle'

const price = new Intl.NumberFormat('ru-RU')

type Sort = 'default' | 'price-desc' | 'price-asc' | 'new' | 'old'

const sorters: Record<Sort, (a: Table, b: Table) => number> = {
  default: () => 0,
  'price-desc': (a, b) => b.price - a.price,
  'price-asc': (a, b) => a.price - b.price,
  new: (a, b) => b.id - a.id,
  old: (a, b) => a.id - b.id,
}

export default function App() {
  const [sort, setSort] = useState<Sort>('default')
  const sorted = useMemo(() => [...tables].sort(sorters[sort]), [sort])

  return (
    <>
      <header className="header">
        <div>
          <h1>Магазин столов</h1>
          <p>{tables.length} моделей для дома и работы</p>
        </div>
        <ThemeToggle />
      </header>

      <div className="toolbar">
        <label>
          Сортировка:{' '}
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            <option value="default">По умолчанию</option>
            <option value="price-desc">Сначала дорогие</option>
            <option value="price-asc">Сначала дешёвые</option>
            <option value="new">Сначала новые</option>
            <option value="old">Сначала старые</option>
          </select>
        </label>
      </div>

      <main className="catalog">
        {sorted.map((table) => (
          <article className="card" key={table.id}>
            <div className="card-image">
              <TableImage table={table} />
            </div>
            <div className="card-body">
              <CategoryButton category={table.category} />
              <h2>{table.name}</h2>
              <p>{table.description}</p>
              <dl>
                <dt>Размер</dt>
                <dd>{table.size}</dd>
                <dt>Материал</dt>
                <dd>{table.material}</dd>
              </dl>
              <div className="card-footer">
                <strong>{price.format(table.price)} ₸</strong>
                <span className={table.inStock ? 'stock' : 'stock out'}>
                  {table.inStock ? 'В наличии' : 'Под заказ'}
                </span>
              </div>
            </div>
          </article>
        ))}
      </main>
    </>
  )
}
