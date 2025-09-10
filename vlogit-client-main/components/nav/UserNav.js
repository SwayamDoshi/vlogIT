const Link = require('next/link');
const { useState,useEffect } = require('react');

const UserNav =()=>{

    const [current,setcurrent]=useState('');

    useEffect(()=>{
        process.browser && setcurrent(window.location.pathname)
        //console.log(window.location.pathname);
    },[process.browser && window.location.pathname]);   

    return(
        <div className='nav flex-column nav-pills'>
            <Link href="/user" style={{ textDecoration: 'none' }}>
                <span  className={`nav-link ${current === '/user' && "active"}`}>Dashboard</span>
            </Link>
        </div>
    )
};

module.exports = UserNav;