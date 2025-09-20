import React from "react";


function Footer() {
    return (
        <footer>
            <p>&copy; {new Date().getFullYear} Little Lemon. All rights are reserved.</p>
            <ul style={{listStyle:"none"}}>
                <li><a href="/privacy">Privacy Policy</a></li>
                <li><a href="/contact">Contact us</a></li>
            </ul>
        </footer>
    )
}

export default Footer;