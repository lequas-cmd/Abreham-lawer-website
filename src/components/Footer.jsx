import React from "react";
import '../styles/Footer.css'

function Footer() {
  return (
    <footer>
      <p>&copy; {new Date().getFullYear()} Abreham Law Firm. All rights reserved.</p>
    </footer>
  );
}

export default Footer;