import React from 'react';
import Link from 'next/link'; // Importa el componente Link de Next.js
import './Navbar.css';

const Navbar = () => {
    return (
        <nav>
            <div className="nav-logo-container">
                <img src="/Frame 25.svg" alt="" />
            </div>
            <ul className="nav-menu-container">
                <li>
                    <Link href="/">Home</Link>
                </li>
                <li>
                    <Link href="/exceltoxml/">Desde Excel</Link>
                </li>
                <li>
                    <Link href="/xmlwebgenerator/">Desde Web</Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;
