import React from "react";
function Nav() {
    return (
        <nav>
            <ul style={{display: "flex", gap: "20px", listStyle: "none"
            }}>
                <li><a href="/">Home</a></li>
                <li><a href="/menu">Menu</a></li>
                <li><a href="/reserve">Reserve a Table</a></li>
                <li><a href="/about">About Us</a></li>
            </ul>
        </nav>
    )
}

export default Nav;