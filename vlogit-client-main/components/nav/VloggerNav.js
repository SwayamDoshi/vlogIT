const Link = require('next/link');
const { useState,useEffect } = require('react');

const VloggerNav =()=>{
    const [current,setcurrent]=useState('');

    useEffect(()=>{
        process.browser && setcurrent(window.location.pathname)
        //console.log(window.location.pathname);
    },[process.browser && window.location.pathname]);   

    return(
        <div className='nav flex-column nav-pills'>
            <Link href="/vlogger" style={{ textDecoration: 'none'}}>
                <span className={`nav-link ${current === '/vlogger' && "active"}`}>Dashboard</span>
            </Link>
            <Link href="/vlogger/course/create" style={{ textDecoration: 'none' }}>
                <span className={`nav-link ${current === '/vlogger/course/create' && "active"}`}>Course Create</span>
            </Link>
            <Link href="/vlogger/revenue" style={{ textDecoration: 'none' }}>
                <span className={`nav-link ${current === '/vlogger/revenue' && "active"}`}>Revenue</span>
            </Link>
        </div>
    )
};

module.exports = VloggerNav;