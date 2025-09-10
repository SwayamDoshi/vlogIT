const React = require('react');
const {useState,useEffect}= require('react');
const axios=require('axios');
const CourseCard=require('../components/cards/CourseCard');
const {Icon}= require('antd');
// const { Item }= Menu;

const Index = () => {
    const [courses, setCourses] = useState([]);

    const [currentBannerIndex, setCurrentBannerIndex] = useState(0); // State to track current banner index
    const banners = ["/images/home_page.png", "/images/home_page2.png", "/images/home_page3.png"]; // Array of banner image paths

    useEffect(() => {
        const fetchCourses = async () => {
            const { data } = await axios.get("/api/courses");
            setCourses(data);
        };
        fetchCourses();

        const interval = setInterval(() => {
            setCurrentBannerIndex((prevIndex) => (prevIndex + 1) % banners.length);
        }, 3000);

        return () => clearInterval(interval); // Cleanup interval on component unmount
    }, []);

    

    return (
        <>
            {/* banner image */}
            <div style={{ position: 'relative', width: '100%', height: '400px' }}>
                <img
                    src={banners[currentBannerIndex]}
                    alt={`Banner ${currentBannerIndex + 1}`}
                    style={{ objectFit: 'fill', width: '100%', height: '100%' }}
                />
            </div>

            {/* Video and About Us Section */}
            <div className="video-about-container mt-3 p-3" style={{ display: 'flex', width: '100%' }}>
                <div className="video-container" style={{ width: '33%' }}>
                    {/* Your video tag */}
                    <video controls width="100%">
                        <source src="https://vlogit-bucket.s3.eu-north-1.amazonaws.com/introduction.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                </div>

                {/* About us in 2/3 of the page */}
                <div className="about-us-container" style={{ width: '66%' }}>
                    <h2 className="mt-5 text-center text-primary">About Us</h2>
                    <p className="text-center" style={{fontSize:"x-large"}}>
                        Welcome to Vlogit, where passion meets the lens! 
                        We are more than just a platform, we are a vibrant 
                        community of creators, dreamers, and storytellers who 
                        believe in the power of video to express, inspire, and connect.
                    </p>
                    {/* Add more content or styling as needed */}
                </div>
            </div>

            {/* Trending Courses Section */}
            <div className="trending-courses-container">
                <h2 className="mt-5 text-center text-primary">Some Trending Courses</h2>
                <div className="d-flex flex-wrap mt-2">
                    {courses.map((course) => (
                        <div key={course._id} className="col-md-4 mb-3">
                            <CourseCard course={course} />
                        </div>
                    ))}
                </div>
            </div>

            {/* Why Choose Us Section */}
            <div className="why-choose-us-container text-center py-5">
                <h2 className="text-primary">Why Choose Us</h2>
                <div className="row mt-4">
                    <div className="col">
                        <img
                            src="/images/Community.png"
                            alt="Banner"
                            style={{ objectFit: 'fill', width: '200px', height: '200px' }}
                        />
                        <p style={{fontSize:"x-large" ,}}> Build a community of vloggers</p>
                    </div>
                    <div className="col">
                        <img
                            src="/images/persnalised experience.png"
                            alt="Banner"
                            style={{ objectFit: 'fill', width: '200px', height: '200px' }}
                        />
                        <p style={{fontSize:"x-large" ,}}> Personalised Learning Experience </p>
                    </div>
                    <div className="col">
                        <img
                            src="/images/Specific niche.png"
                            alt="Banner"
                            style={{ objectFit: 'fill', width: '200px', height: '200px' }}
                        />
                        <p style={{fontSize:"x-large" ,}}> Focuses on Specific niche</p>
                    </div>
                </div>
            </div>
        </>
    );
};

module.exports = Index;
