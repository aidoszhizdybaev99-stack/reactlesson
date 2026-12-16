type Props = {
  category: string
  onClick?: (category: string) => void
}

export default function CategoryButton({ category, onClick }: Props) {
  return (
    <button
      type="button"
      className="category"
      onClick={() => onClick?.(category)}
    >
      {category}
    </button>
  )
}
