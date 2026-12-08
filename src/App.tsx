type ProductCardProps = {
  name: string;
  price: number;
  inStock?: boolean;
};

function ProductCard(props: ProductCardProps) {
  const inStock = props.inStock ?? false;
  return (
    <article>
      <h2>{props.name}</h2>
      <p>Цена: {props.price} ₽</p>
      <p>{inStock ? "В наличии" : "Нет в наличии"}</p>
      <button disabled={!inStock}>Купить</button>
    </article>
  );
}

export default function App() {
  return (
    <main>
      <h1>Товары</h1>
      <ProductCard name="Книга" price={900} />
      <ProductCard name="Ручка" price={100} />
      <ProductCard name="Тетрадь" price={50} inStock={true} />
    </main>
  );
}