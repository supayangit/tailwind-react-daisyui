import React from 'react';

const Link = ({route}) => {
    return (
        <li className='px-4 py-2 mr-10 hover:bg-gray-300 rounded-md'>
            <a href={route.path}>{route.name}</a>
        </li>
    );
};

export default Link;