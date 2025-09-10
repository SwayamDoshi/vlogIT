const React = require('react');
const Link = require('next/link');
const {Card,Badge}= require('antd');
const {Meta}= Card;
const {currencyFormatter} = require('../../utils/helpers');

const CourseCard = ({course})=>{
    const {name,vlogger,price,image,slug,paid,category}=course;

    if (!image) {
        return null; // or you can render a placeholder or loading state
    }
    //console.log("Image is ==>>>",image);
    return (
        <Link href={`/course/${slug}`} style={{ textDecoration: 'none' }} >
            <div>
                <Card 
                    className='m-2'
                    cover={
                        <img 
                        src={image.Location} 
                        alt={name} 
                        style={{height:"200px",objectFit:"cover"}}
                        className="p-1"></img>
                    }
                >
                    <h2 className='font-weight-bold'>{name}</h2>
                    <p>By {vlogger.name}</p>
                    <Badge count={category} 
                        style={{backgroundColor:"#03a9f4"}}
                        className="pb-2 mr-2"
                    />
                    <h4 className='pt-2'>{paid ? currencyFormatter({
                        amount:price,
                        currency:"inr",
                    }) : "Free"}</h4>
                </Card>
            </div>
        </Link>
    )
};

module.exports= CourseCard;