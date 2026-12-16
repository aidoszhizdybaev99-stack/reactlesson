import { tables } from './data/tables'
import CategoryButton from './CategoryButton'
import TableImage from './TableImage'
import ThemeToggle from './ThemeToggle'

const price = new Intl.NumberFormat('ru-RU')

export default function App() {
  return (
    <>
      <header className="header">
        <div>
          <h1>Магазин столов</h1>
          <p>{tables.length} моделей для дома и работы</p>
        </div>
        <ThemeToggle />
      </header>

      <main className="catalog">
        {tables.map((table) => (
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
