import Banner from '../../Components/Home/Banner';
import Card from '../../Components/Home/Card';
import BigImage from '../../Components/Home/BigImage';
import Corausel from '../../Components/Home/Corausel';

const Home = () => {
    return (
        <>
            <div>
                <Banner></Banner>
                <Card></Card>
                <BigImage></BigImage>
                <div className='mt-20'><Corausel ></Corausel></div>
            </div>
        </>
    );
};

export default Home;