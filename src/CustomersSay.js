export default function CustomersSay() {
  const testimonials = [
    {
      id: 1,
      name: "Olivia",
      review:
        "The Greek Salad is absolutely amazing! Fresh and full of flavor.",
      rating: 5,
      image: "/images/customer1.jpg",
    },
    {
      id: 2,
      name: "James",
      review:
        "Little Lemon never disappoints. The bruschetta is my favorite starter.",
      rating: 4,
      image: "/images/customer2.jpg",
    },
    {
      id: 3,
      name: "Sophia",
      review:
        "The lemon dessert is a must-try! Perfect ending to a great meal.",
      rating: 5,
      image: "/images/customer3.jpeg",
    },
    {
      id: 4,
      name: "Ethan",
      review: "Excellent service and cozy atmosphere. Highly recommend!",
      rating: 5,
      image: "/images/customer4.jpeg",
    },
  ];

  return (
    <section className="testimonials">
      <h2>What Our Customers Say</h2>
      <div className="testimonials-list">
        {testimonials.map((t) => (
          <div key={t.id} className="testimonial-card">
            <img src={t.image} alt={t.name} className="testimonial-img" />
            <h3>{t.name}</h3>
            <p className="stars">{"⭐".repeat(t.rating)}</p>
            <p>{t.review}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
