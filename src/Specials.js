import React from "react";

const specials =[
    {
        id: 1,
        name: "Greek Salad",
        price: "$12.99",
        description: "Crispy lettuce, peppers, olives and feta cheese.",
        image: "images/greek salad.jpg",
    },
    {
        id: 2,
        name: "Bruschetta",
        price: "$8.99",
        description: "Grilled bread with garlic, tomatoes, and olive oil.",
        image: "images/bruchetta.svg",
    },
    {
        id: 3,
        name: "Lemon Dessert",
        price: "$5.99",
        description: "Authentic recipe with fresh lemon and cream.",
        image: "images/lemon dessert.jpg",
    },
];


function Specials() {
    return (
        <section className="specials">
                        <h2>Specials</h2>
                <div className="specials-list">
                 {specials.map((item)=>(
                    <div key={item.id} className="special-card">
                        <img src={item.image} alt={item.name} className="special-img"/>
                        <h3>{item.name}</h3>
                        <p>{item.description}</p>
                        <p className="price">{item.price}</p>
                        <button>Order Now</button>
                        </div>
                 ))}                      
                </div>
            </section>
    )
}
export default Specials;
