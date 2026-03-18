import React, { useState } from 'react';
import Link from './Link'
import { Menu, X } from 'lucide-react';

const navData = [
    {
        id: 1,
        name: "Home",
        path: "/"
    },
    {
        id: 2,
        name: "About",
        path: "/about"
    },
    {
        id: 3,
        name: "Services",
        path: "/services"
    },
    {
        id: 4,
        name: "Blog",
        path: "/blog"
    },
    {
        id: 5,
        name: "Contact",
        path: "/contact"
    }
];

const NavBar = () => {

    const [open, setOpen] = useState(false);
    const links = navData.map(route => <Link key={route.id} route={route}></Link>)

    return (
        <nav className='flex justify-between mx-4 mt-4'>
            <span className='flex gap-4' onClick={() => setOpen(!open)}>
                {open ?
                    <X className='md:hidden'></X> :
                    <Menu className='md:hidden'></Menu>}

                <ul className={`md:hidden absolute duration-300 z-10
                    ${open ? 'top-12' : '-top-64'}
                    `}>
                    {links}
                </ul>

                <h3>My Navbar</h3>

            </span>
            <ul className='md:flex hidden'>
                {
                    links
                }
            </ul>

            {/* <ul className='flex mx-auto'>
                <li className='mr-10'><a href="/">Home</a></li>
                <li className='mr-10'><a href="/about">About</a></li>
                <li className='mr-10'><a href="/blog">Blog</a></li>
            </ul> */}

            <button>Sign In</button>
        </nav>
    );
};

export default NavBar;