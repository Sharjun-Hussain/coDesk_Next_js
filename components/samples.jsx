/* Sample products shown in the moving pictures. They add up to Rs 4,490. */
export const ITEMS = [
  { id: "burger", name: "Chicken Burger", price: 950 },
  { id: "rice", name: "Samba Rice 1kg", price: 290 },
  { id: "choc", name: "Milk Chocolate", price: 680 },
  { id: "pizza", name: "Margherita Pizza", price: 2450 },
  { id: "chips", name: "Potato Chips", price: 120 },
];
export const TOTAL = ITEMS.reduce((sum, item) => sum + item.price, 0);

export const money = (n) => Math.round(n).toLocaleString("en-US");

export function ItemRow({ item }) {
  return (
    <div className="ls-row ls-item">
      <Photo id={item.id} />
      <span>{item.name}</span>
      <b>{money(item.price)}</b>
    </div>
  );
}

export function Photo({ id }) {
  return (
    <img
      className="ls-photo"
      src={`/app/items/${id}.webp`}
      alt=""
      width={104}
      height={104}
      loading="lazy"
      decoding="async"
    />
  );
}
