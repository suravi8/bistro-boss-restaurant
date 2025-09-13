import Category from "../Category/Category";
import Featured from "../Featured/Featured";
import PopularMenu from "../PopularMenu/PopularMenu";
import Testimonials from "../Testimonials/Testimonials";
import Bannar from "./Bannar/Bannar";
import { Helmet} from 'react-helmet-async';

const Home = () => {
    return(
        <div>
            <Helmet>
                    <title>BOSS | Home</title>
                  </Helmet>
            <Bannar></Bannar>
            <Category></Category>
            <PopularMenu></PopularMenu>
            <Featured></Featured>
            <Testimonials></Testimonials>
        </div>
    );
};

export default Home;