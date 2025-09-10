const Link = require('next/link');
const { useState,useEffect } = require('react');

const AdminNav =()=>{
    const [current,setcurrent]=useState('');

    useEffect(()=>{
        process.browser && setcurrent(window.location.pathname)
        //console.log(window.location.pathname);
    },[process.browser && window.location.pathname]);   

    return(
        <div className='nav flex-column nav-pills'>
            <Link href="/admin" style={{ textDecoration: 'none'}}>
                <span className={`nav-link ${current === '/admin' && "active"}`}>Admin Dashboard</span>
            </Link>
            <Link href="/admin/revenue" style={{ textDecoration: 'none' }}>
                <span className={`nav-link ${current === '/admin/revenue' && "active"}`}>Admin Revenue</span>
            </Link>
            <Link href="/admin/user" style={{ textDecoration: 'none' }}>
                <span className={`nav-link ${current === '/admin/user' && "active"}`}>All Users</span>
            </Link>
        </div>
    )
};

module.exports = AdminNav;