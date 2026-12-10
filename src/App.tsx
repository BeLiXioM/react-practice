import { useState } from "react";

type ProductCardProps = {
  name: string;
  price: number;
  inStock?: boolean;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
};

function ProductCard(props: ProductCardProps) {
  const inStock = props.inStock ?? false;
  const totalPrice = props.price * props.quantity;

  return (
    <article>
      <h2>{props.name}</h2>
      <p>Цена: {props.price} ₽</p>
      <p>{inStock ? "В наличии" : "Нет в наличии"}</p>
      <button disabled={!inStock} onClick={props.onAdd}>
        Купить
      </button>
      <button disabled={props.quantity === 0} onClick={props.onRemove}>
        Удалить
      </button>
      <p>Выбрано: {props.quantity}</p>
      <p>Стоимость выбранного: {totalPrice} ₽</p>
    </article>
    
  );
}

export default function App() {
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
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
  function handleAddToCart(productId: number): void {
  setCart(previousCart => {
    const hasProduct = previousCart.some(item => item.productId === productId);

    if (!hasProduct) {
      return [...previousCart, { productId, quantity: 1 }];
    } else {
      return previousCart.map(item =>
        item.productId === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }
  });
}
const handleRemoveFromCart = (productId: number): void => {
  setCart((previousCart) =>
    previousCart
      .map((item) =>
        item.productId === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0)
  );
};
const totalQuantity = cart.reduce( (total, item) => {
  return total + item.quantity
}, 0)
const totalCost = cart.reduce((total, item) => {
  const product = products.find(product => product.id === item.productId);
  if(product === undefined){
    return total;
  }
  else{
    return total + product.price * item.quantity;
  }
}, 0)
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
      <p>Всего выбрано: {totalQuantity}</p>
      <p>Стоимость корзины: {totalCost} ₽</p>
      {visibleProducts.length === 0 ? (
  <p>Товары не найдены</p>
    ) : (
    visibleProducts.map((product) => {
    const cartItem = cart.find((item) => item.productId === product.id);
    const quantity = cartItem?.quantity ?? 0;

    return (
      <ProductCard
        key={product.id}
        name={product.name}
        price={product.price}
        inStock={product.inStock}
        quantity={quantity}
        onAdd={() => handleAddToCart(product.id)}
        onRemove={() => handleRemoveFromCart(product.id)}
      />
    );
  })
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

type CartItem = {
  productId: number;
  quantity: number;
};