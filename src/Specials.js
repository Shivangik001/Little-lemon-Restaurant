const specialsData = [
  {
    id: 1,
    title: "Greek Salad",
    price: "$12.99",
    description: "Crispy lettuce, peppers, olives and feta cheese.",
    image: "/images/greek-salad.jpg",
  },
  {
    id: 2,
    title: "Bruschetta",
    price: "$5.99",
    description: "Grilled bread with garlic, tomatoes, olive oil.",
    image: "/images/bruschetta.jpg",
  },
  {
    id: 3,
    title: "Lemon Dessert",
    price: "$4.99",
    description: "Authentic lemon dessert straight from grandma’s recipe.",
    image: "/images/lemon-dessert.jpg",
  },
];

export default function Specials() {
  return (
    <section id="specials" className="specials">
      <h2>This Week’s Specials!</h2>
      <div className="specials-list">
        {specialsData.map((item) => (
          <div key={item.id} className="special-card">
            <img src={item.image} alt={item.title} className="special-img" />
            <h3>{item.title}</h3>
            <p className="price">{item.price}</p>
            <p>{item.description}</p>
            <button>Order a delivery</button>
          </div>
        ))}
      </div>
    </section>
  );
}
