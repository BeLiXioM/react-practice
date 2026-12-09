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
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [search, setSearch] = useState("");
   const products: Product[] = [
    {id: 1, name: "Книга", price: 900, inStock: true },
    {id: 2, name: "Ручка", price: 100, inStock: false },
    {id: 3, name: "Тетрадь", price: 50, inStock: true },
    {id: 4, name: "Ластик", price: 150, inStock: true }
  ];
  const availableProducts = products.filter(product => product.inStock);
  const normalizedSearch = search.trim().toLowerCase();
  const productsByStock = onlyInStock ? availableProducts : products;
  const visibleProducts = productsByStock.filter(product =>
   product.name.toLowerCase().includes(normalizedSearch)
);
  function handleToggleStock(): void{
    setOnlyInStock(previousStock => !previousStock);
  }
  return (
    <main>
      <h1>Товары</h1>
      <label>
        Поиск товаров
      <input type="search" value={search} onChange={event => setSearch(event.currentTarget.value)}/> 
      </label>
      <p> Поисковой запрос: {search}</p>
      <button onClick={handleToggleStock}>{onlyInStock ? "Показать все" : "Только в наличии"} </button>
      
      <p>Показано товаров: {visibleProducts.length}</p>
      {visibleProducts.length === 0 ? (
  <p>Товары не найдены</p>
    ) : (
    visibleProducts.map(product => (
    <ProductCard
      key={product.id}
      name={product.name}
      price={product.price}
      inStock={product.inStock}
    />
  ))
)}
    </main>
  );
}

type Product = {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
}