const React = require('react');
const axios = require("axios");
const AdminRoute = require('../../components/routes/AdminRoute');
const {useState, useEffect}= require('react');
const {Avatar,Tooltip}= require('antd');
const Link=require('next/link');
const {CheckCircleOutlined,CloseCircleOutlined} = require('@ant-design/icons');


// All users page


const AllUsers = () => {
    const [allUsers, setAllUsers] = useState([]);
  
    useEffect(() => {
      loadUsers();
    }, []);
  
    const loadUsers = async () => {
      try {
        const { data } = await axios.get("/api/all-users");
        setAllUsers(data);
      } catch (error) {
        console.error("Error loading users:", error);
      }
    };
  
    return (
      <AdminRoute>
        {/* <pre>{JSON.stringify(allUsers,null,4)}</pre> */}
        <h1 className="jumbotron text-center square">All Users</h1>
        <div className="table-responsive">
          <table className="table table-striped table-bordered">
            <thead className="thead-dark">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Courses Enrolled </th>
              </tr>
            </thead>
            <tbody>
              {allUsers.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>
                    {user.courses.map((course) => (
                      <div key={course._id}>
                        <Link href={`/course/${course.slug}`}>
                          <span>{course.name}</span>
                        </Link>
                      </div>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminRoute>
    );
  };

module.exports= AllUsers;
