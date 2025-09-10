const React=require('react');
const axios = require('axios');
const {useState,useEffect,useContext}= require('react');
const {useRouter}= require('next/router');
const SingleCourseJumbotron = require('../../components/cards/SingleCourseJumbotron');
const PreviewModal= require('../../components/modal/PreviewModal')
const SingleCourseLessons = require('../../components/cards/SingleCourseLessons');
const {Context} = require('../../context');
const { toast } = require('react-toastify');
const { loadStripe } =require('@stripe/stripe-js');


const SingleCourse =()=>{
    const router= useRouter();
    const {slug}= router.query;
    const [courses,setCourses]= useState([]);
    const [showModal,setShowModal]= useState(false);
    const [preview,setPreview]=useState("");
    const [loading,setLoading]=useState(false);
    const [enrolled,setEnrolled]=useState({})

    //context
    const{
        state:{user},
    }=useContext(Context);

    const fetchData = async () => {
        try {
            if (slug) {
                const { data } = await axios.get(`/api/course/${slug}`);
                setCourses(data);

                if(user && courses._id) checkEnrollment();
                //console.log(data);
            }
        } catch (error) {
          console.error('Error fetching data:', error);
        }
      }; 

    console.log("courses id ==>>",courses._id);

    useEffect(()=>{
        fetchData();  //courses data
    }, [slug]);

    useEffect(() => {
        if (user && courses._id) {
            checkEnrollment(courses._id);
        }
    }, [user, courses._id]);

    
    const checkEnrollment = async(courseId)=>{ 
            //const id=courses._id;
            const {data} = await axios.get(`/api/check-enrollment/${courseId}`)
            setEnrolled(data);
            console.log("Check enrolment ",data);
    }

    const handlePaidEnrollment =async()=>{
        //console.log("paid Enrollment ");
        try {
            setLoading(true);
            //check if user is enrolled
            if(!user) return router.push('/login');
            
            //check if already enrolled
            if(enrolled.status) return router.push(`/user/course/${enrolled.course.slug}`);

            const {data}= await axios.post(`/api/paid-enrollment/${courses._id}`);

            const stripe= await loadStripe(process.env.NEXT_PUBLIC_STRIPE_KEY);

            stripe.redirectToCheckout({sessionId:data});


        } catch (error) {
            toast("Enrollment Failed try again");
            console.log(error);
            setLoading(false);
        }

    }

    const handleFreeEnrollment =async(e)=>{
        //console.log("Free Enrollment");
        e.preventDefault();
        try{
            //check if user is enrolled
            if(!user) return router.push('/login');
            
            //check if already enrolled
            if(enrolled.status) return router.push(`/user/course/${enrolled.course.slug}`);

            setLoading(true);
            const {data} = await axios.post(`/api/free-enrollment/${courses._id}`);
            toast(data.message);
            setLoading(false);
            router.push(`/user/course/${data.course.slug}`);
        }
        catch(err){
            toast('Enrollment failed, Try again');
            setLoading(false);
            console.log(err);
        }

    }

    return(
        <>
            {/* <pre>{JSON.stringify(courses,null,4)}</pre> */}
            <SingleCourseJumbotron 
                courses={courses}
                showModal={showModal}
                setShowModal={setShowModal}
                preview={setPreview}
                setPreview={setPreview}
                user={user}
                loading={loading}
                handleFreeEnrollment={handleFreeEnrollment}
                handlePaidEnrollment={handlePaidEnrollment}
                setLoading={setLoading}
                enrolled={enrolled}
                setEnrolled={setEnrolled}
            />

            <PreviewModal 
                showModal={showModal} 
                setShowModal={setShowModal} 
                preview={preview}
            />  

            {courses.lessons && (
                <SingleCourseLessons 
                    lessons={courses.lessons}
                    setPreview={setPreview}
                    showModal={showModal}
                    setShowModal={setShowModal}
                />
            )}

        </>
    )
};

// async function getServerSideProps({ query }) {
//     const { data } = await axios.get(`${process.env.API}/course/${query.slug}`);
//     return {
//       props: {
//         course: data,
//       },
//     };
//   }

module.exports=SingleCourse;