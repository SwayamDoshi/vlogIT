const React = require("react");
const { useState, useEffect, useContext } = require("react");
const { Menu } = require("antd");
const Link = require("next/link");
const {
  CoffeeOutlined,
  LoginOutlined,
  UserAddOutlined,
  CarryOutOutlined,
  TeamOutlined,
  SearchOutlined,
} = require("@ant-design/icons");
const { Context } = require('../context');
const axios = require("axios");
const { toast } = require("react-toastify");
const { useRouter } = require("next/router");
const { Input } = require("antd");


const { Item,SubMenu,ItemGroup } = Menu; //menu.item

const TopNav = () =>{
    const [current, setcurrent]= useState("");

    //logout methods
    const { state,dispatch } =useContext(Context);
    const { user } = state;
  

    const router =useRouter();
    const logout =async ()=>{
        dispatch({type:"LOGOUT"});
        window.localStorage.removeItem("user");
        const { data }= await axios.get("/api/logout");
        toast(data.message);
        router.push("/login");
    }

    useEffect(()=>{
        process.browser && setcurrent(window.location.pathname)
        //console.log(window.location.pathname);

    },[process.browser && window.location.pathname]);   

   //console.log(user.data.role);
    
    return(
        <Menu mode="horizontal" selectedKeys={[current]} style={{ display: 'block',fontSize:"medium" }} className="mb-2" >
            <Item key="/" onClick={(e)=>setcurrent(e.key)} style={{fontsize:"bold"}}>
            <Link href="/" style={{ textDecoration: 'none', display: 'inline-block' }}>
                <span className="gradient-text">VlogIT</span>
            </Link>

            </Item>

            {/* Category Section */}
            <SubMenu title="Category">
                    <ItemGroup>
                        <Item key="/category/lifestyle" onClick={(e) => setcurrent(e.key)} style={{ fontsize: "bold" }}>
                            <Link href="/category/lifestyle" style={{ textDecoration: 'none' }}>
                                <span className="">LifeStyle</span>
                            </Link>
                        </Item>
                        <Item key="/category/food" onClick={(e)=>setcurrent(e.key)} style={{fontSize: "bold"}}>
                            <Link href="/category/food" style={{textDecoration:"none"}}>
                                <span>Food</span>
                            </Link>
                        </Item>
                        <Item key="/category/travel" onClick={(e)=>setcurrent(e.key)} style={{fontSize: "bold"}}>
                            <Link href="/category/travel" style={{textDecoration:"none"}}>
                                <span>Travel</span>
                            </Link>
                        </Item>
                        <Item key="/category/tech" onClick={(e)=>setcurrent(e.key)} style={{fontSize: "bold"}}>
                            <Link href="/category/tech" style={{textDecoration:"none"}}>
                                <span>Tech</span>
                            </Link>
                        </Item> 
                        <Item key="/category/comedy" onClick={(e)=>setcurrent(e.key)} style={{fontSize: "bold"}}>
                            <Link href="/category/comedy" style={{textDecoration:"none"}}>
                                <span>Comedy</span>
                            </Link>
                        </Item>
                        <Item key="/category/beauty" onClick={(e)=>setcurrent(e.key)} style={{fontSize: "bold"}}>
                            <Link href="/category/beauty" style={{textDecoration:"none"}}>
                                <span>Beauty & Fashion</span>
                            </Link>
                        </Item>
                        <Item key="/category/motivational" onClick={(e)=>setcurrent(e.key)} style={{fontSize: "bold"}}>
                            <Link href="/category/motivational" style={{textDecoration:"none"}}>
                                <span>Motivational</span>
                            </Link>
                        </Item>
                        <Item key="/category/gaming" onClick={(e)=>setcurrent(e.key)} style={{fontSize: "bold"}}>
                            <Link href="/category/gaming" style={{textDecoration:"none"}}>
                                <span>Gaming</span>
                            </Link>
                        </Item>
                        <Item key="/category/currentAffairs" onClick={(e)=>setcurrent(e.key)} style={{fontSize: "bold"}}>
                            <Link href="/category/currentAffairs" style={{textDecoration:"none"}}>
                                <span>News & Current Affairs</span>
                            </Link>
                        </Item>
                    </ItemGroup>
               </SubMenu>
            

            {user && user.data.role && user.data.role.includes("Vlogger") ? (
                <Item key="/vlogger/course/create" onClick={(e)=>setcurrent(e.key)} icon={<CarryOutOutlined />} >
                    <Link href="/vlogger/course/create" style={{ textDecoration: 'none' }}>
                        <span className="">Create Course</span>
                    </Link>
                </Item>
            ):(
                <Item key="/user/become-vlogger" onClick={(e)=>setcurrent(e.key)} icon={<TeamOutlined />} >
                    <Link href="/user/become-vlogger" style={{ textDecoration: 'none' }}>
                        <span className="">Become Vlogger</span>
                    </Link>
                </Item>
            )}            
            
            {user === null && (
                <>
                <Item key="/login" onClick={(e)=>setcurrent(e.key)} icon={<LoginOutlined />} >
                    <Link href="/login" style={{ textDecoration: 'none' }}>
                        <span className="">Login</span>
                    </Link>
                </Item>

                <Item key="/register" onClick={(e)=>setcurrent(e.key)} icon={<UserAddOutlined />} >
                    <Link href="/register" style={{ textDecoration: 'none' }}>
                        <span className="">Register</span>
                    </Link>
                </Item>
                </>
            )}

             {/* Search Bar */}
        <Item key="/search" style={{ fontSize: "bold", marginRight: "10px",textDecoration: 'none'  }}>
            <Input
            placeholder="Search..."
            bordered={false}
            style={{ width: "200px", borderRadius: "20px", padding: "5px 15px", background: "#f0f2f5" }}
            prefix={<SearchOutlined style={{ color: "#8c8c8c" }} />}
            />
        </Item>


            {user !==null &&(
               <SubMenu icon={<CoffeeOutlined />} title={user.data.name} style={{float: 'right'}}>
                    <ItemGroup>
                        <Item key="/user">
                            <Link href="/user" style={{ textDecoration: 'none' }}>DashBoard</Link>
                        </Item>
                        <Item onClick={logout} >
                            Logout
                        </Item>
                    </ItemGroup>
               </SubMenu>
            )}

            {user && user.data.role && user.data.role.includes("Vlogger") && (
                <Item key="/vlogger" onClick={(e)=>setcurrent(e.key)} icon={<TeamOutlined />
                } style={{float: 'right'}} >
                    <Link href="/vlogger" style={{ textDecoration: 'none' }}>
                        <span className=""> Vlogger </span>
                    </Link>
                </Item>
            )}

        </Menu>
    )
};

module.exports=TopNav;