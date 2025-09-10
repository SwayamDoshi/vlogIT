const React = require('react');
const {useRouter}= require('next/router');
const {useEffect,useState}= require('react');
const axios= require('axios');
const CourseCard= require('../../components/cards/CourseCard');

const CategoryCourses = ()=>{
    const [loading,setLoading]=useState(false);
    const [categoryCourses,setCategoryCourses]=useState([]);
    const [allCourses,setAllCourses] = useState([]);

    const router= useRouter();
    const {slug}= router.query;
    // const categoryName = slug;
    // console.log("category is =>>",slug);

    useEffect(() => {
        const fetchCourses = async () => {
            const { data } = await axios.get("/api/courses");
            setAllCourses(data);
        };
        fetchCourses();
    }, []);

    useEffect(()=>{
        if(slug) getCategoryCourses()
    },[slug]);



    const getCategoryCourses = async()=>{
        const {data}= await axios.get(`/api/course-category/${slug}`);
        console.log(data);
        setCategoryCourses(data);
    };

    return(
        <>
            <div className="trending-courses-container">
    <h2 className="mt-2 text-center text-primary">Category Courses</h2>
    <div className="d-flex flex-wrap mt-2">
        {categoryCourses !== null ? (
            categoryCourses.length > 0 ? (
                categoryCourses.map((course) => (
                    <div key={course._id} className="col-md-4 mb-3">
                        <CourseCard course={course} />
                    </div>
                ))
            ) : (
                <h4>No courses available for this category.</h4>
            )
        ) : (
            <h4>Courses for this category will be Coming Soon...</h4>
        )}
    </div>
</div>

            <div className="trending-courses-container">
                <h2 className="mt-2 text-center text-primary">All Courses</h2>
                <div className="d-flex flex-wrap mt-2">
                    {allCourses.map((course) => (
                        <div key={course._id} className="col-md-4 mb-3">
                            <CourseCard course={course} />
                        </div>
                    ))}
                </div>
            </div>
        </>
    )

};

module.exports=CategoryCourses;