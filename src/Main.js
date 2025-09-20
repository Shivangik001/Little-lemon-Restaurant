import React from "react";
import Specials from "./Specials";

function Main() {
    return (
        <main>
            {/*Hero Section*/}
            <section>
                <h1>Little Lemon</h1>
                <h2>Chicago</h2>
                <p>Reserve a table online and enjoy delicious meals.</p>
                <button>Reserve a table</button>
                <img src="images/restauranfood.jpg" alt="Restaurant Dish" style={{width: "300px"}}/>
            </section>

            {/* Special Section*/}
            <Specials/>

            {/* About Section*/}

            <section>
                <h2>About Little Lemon</h2>
                <p>We are a family owned Medditerranean restaurant, focused on traditional recipes with a modern twist.</p>
                <img src="/images/Mario and Adrian A.jpg" alt="Little Lemon Restaurant"/>
            </section>
        </main>
    )
}

export default Main;