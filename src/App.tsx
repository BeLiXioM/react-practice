import { useState } from "react";

type ProductCardProps = {
  name: string;
  price: number;
  inStock?: boolean;
};

function ProductCard(props: ProductCardProps) {
  const inStock = props.inStock ?? false;
  function handleBuy(): void {
  setCount(previousCount => previousCount + 1);
  }
  const [count, setCount] = useState(0);

  function handleDel(): void{
    if (count > 0){
    setCount(previousCount => previousCount - 1);
    }
    
  }
  const totalPrice = props.price * count;

  return (
    <article>
      <h2>{props.name}</h2>
      <p>Цена: {props.price} ₽</p>
      <p>{inStock ? "В наличии" : "Нет в наличии"}</p>
      <button disabled={!inStock} onClick={handleBuy}>Купить</button>
      <button disabled={count === 0} onClick={handleDel}>Удалить</button>
      <p>Выбрано: {count}</p>
      <p>Стоимость выбранного: {totalPrice} ₽</p>
    </article>
    
  );
}

export default function App() {
  return (
    <main>
      <h1>Товары</h1>
      <ProductCard name="Книга" price={900} inStock={true}/>
      <ProductCard name="Ручка" price={100} />
      <ProductCard name="Тетрадь" price={50} inStock={true} />
    </main>
  );
}