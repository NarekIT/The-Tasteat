import styles from './Home.module.scss'
import Header from '../../Components/Header/Header'
import ButtonMain from '../../Components/UI/ButtonMain/ButtonMain'
import Dish from '../../Components/UI/Dish/Dish'
import Slide from '../../Components/UI/Slide/Slide';
import { useRef, useState } from 'react';
import OurOfferDishes from '../../Components/UI/OurOfferDishes/OurOfferDishes';
import PopularDishes from '../../Components/PopularDishes/PopularDishes';
import Footer from '../../Components/Footer/Footer'

import restaurantImgOne from '../../assets/img/restaurantImgOne.png'
import location from '../../assets/img/location.svg'
import openHours from '../../assets/img/openHours.svg'
import mailIcon from '../../assets/img/mailIcon.svg'
import restaurantImgTwo from '../../assets/img/restaurantImgTwo.png'
import signature from '../../assets/img/signature.svg'
import cake from '../../assets/img/cake.svg'
import sectionThreeMenuImgOne from '../../assets/img/sectionThreeMenuImgOne.svg'
import sectionThreeMenuImgTwo from '../../assets/img/sectionThreeMenuImgTwo.svg'
import sectionThreeMenuImgThree from '../../assets/img/sectionThreeMenuImgThree.svg'
import sectionThreeMenuImgFour from '../../assets/img/sectionThreeMenuImgFour.svg'
import sectionThreeMenuImgFive from '../../assets/img/sectionThreeMenuImgFive.svg'
import sectionThreeMenuImgSix from '../../assets/img/sectionThreeMenuImgSix.svg'
import sectionThreeMenuImgSevan from '../../assets/img/sectionThreeMenuImgSevan.svg'
import sectionThreeMenuImgEight from '../../assets/img/sectionThreeMenuImgEight.svg'
import sectionThreeMenuImgNine from '../../assets/img/sectionThreeMenuImgNine.svg'
import sectionThreeMenuImgTen from '../../assets/img/sectionThreeMenuImgTen.svg'
import slideImgOne from '../../assets/img/slideImgOne.svg'
import slideImgTwo from '../../assets/img/slideImgTwo.svg'
import slideImgThree from '../../assets/img/slideImgThree.svg'
import img$9 from '../../assets/img/img$9.svg'
import img$10 from '../../assets/img/img$10.svg'
import burgerImg from '../../assets/img/burgerImg.png'
import pizzaImg from '../../assets/img/pizzaImg.png'
import popularDishesImgOne from '../../assets/img/popularDishesImgOne.png'
import popularDishesImgTwo from '../../assets/img/popularDishesImgTwo.png'
import popularDishesImgThree from '../../assets/img/popularDishesImgThree.png'
import popularDishesImgFour from '../../assets/img/popularDishesImgFour.png'
import sectionEightImgOne from '../../assets/img/sectionEightImgOne.svg'
import sectionEightImgTwo from '../../assets/img/sectionEightImgTwo.svg'
import sectionEightImgThree from '../../assets/img/sectionEightImgThree.svg'
import sectionNineImgOne from '../../assets/img/sectionNineImgOne.png'
import sectionNineImgTwo from '../../assets/img/sectionNineImgTwo.png'

function Home() {

    const sliderRef = useRef(null);
    const [currentSlide, setCurrentSlide] = useState(0);

    const goToSlide = (index) => {
        if (sliderRef.current) {
            const scrollAmount = 574 * index;
            sliderRef.current.scrollTo({ left: scrollAmount, behavior: 'smooth' });
            setCurrentSlide(index);
        }
    };


    const slider = [
        {
            id: 1,
            img: slideImgOne,
            name: 'Natasha D',
            city: 'Newyork',
            information: 'They known for its fabulous taste and food. Anywhere you go your hunger is satisfied. The best chicken & burgers those are yummy.'
        },
        {
            id: 2,
            img: slideImgTwo,
            name: 'Jack Sparrow',
            city: 'Salt Lake City',
            information: 'I have visited this fantastic restaurant on several occasions, food is absolutely outstanding & attention to detail is in league of its own.'
        },
        {
            id: 3,
            img: slideImgThree,
            name: 'Martin',
            city: 'San Diego',
            information: 'Perfectly known for its fabulous taste and food. Anywhere your hunger is satisfied. They give best fried chicken and burgers those are yummy.'
        },
        {
            id: 4,
            img: slideImgOne,
            name: 'Natasha D',
            city: 'Newyork',
            information: 'They known for its fabulous taste and food. Anywhere you go your hunger is satisfied. The best chicken & burgers those are yummy.'
        },
        {
            id: 5,
            img: slideImgTwo,
            name: 'Jack Sparrow',
            city: 'Salt Lake City',
            information: 'I have visited this fantastic restaurant on several occasions, food is absolutely outstanding & attention to detail is in league of its own.'
        }, {
            id: 6,
            img: slideImgThree,
            name: 'Martin',
            city: 'San Diego',
            information: 'Perfectly known for its fabulous taste and food. Anywhere your hunger is satisfied. They give best fried chicken and burgers those are yummy.'
        }
    ]

    const popularDishes = [
        {
            id: 1,
            img: popularDishesImgOne,
            title: 'Chicken Manjoori',
            price: '$15',
            text: 'Dish relished by all age groups as a starter dish at parties.'
        },
        {
            id: 2,
            img: popularDishesImgTwo,
            title: 'Hotdog',
            price: '$10',
            text: 'Grilled sausage served in the slit of a partially sliced bun.'
        },
        {
            id: 3,
            img: popularDishesImgThree,
            title: 'Fresh Salmon',
            price: '$5',
            text: 'Beat the health blues with our Super Immune Blue Juice Recipe.'
        },
        {
            id: 4,
            img: popularDishesImgFour,
            title: 'Veg Burger',
            price: '$10',
            text: 'Burgers may be made from ingredients like beans.'
        },
    ]
    return (
        <div className="home">
            <Header />
            <div className={styles.sectionOne}>
                <div className="container">
                    <div className={styles.sectionOneContent}>
                        <div className={styles.sectionOneContentText}>
                            <h1>Welcome to Restaurant</h1>
                            <p>The people, food and the prime locations make
                                the perfect place good friends & family to come together and have great time.</p>
                            <ButtonMain text={"View Menu"} className={styles.goldLetters} />
                        </div>
                        <div className={styles.sectionOneContentImg}>
                            <img src={restaurantImgOne} alt="restaurantImgOne" />
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles.sectionTwo}>
                <div className="container">
                    <div className={styles.sectionTwoContent}>
                        <div className={styles.workingHours}>
                            <div className={styles.workingHoursInformation}>
                                <img src={location} alt="location" />
                                <div className={styles.workingHoursInformationText}>
                                    <h5>Locate Us</h5>
                                    <span>Riverside 25, San Diego, California</span>
                                </div>
                            </div>
                            <div className={styles.workingHoursInformation}>
                                <img src={openHours} alt="openHours" />
                                <div className={styles.workingHoursInformationText}>
                                    <h5>Open Hours</h5>
                                    <span>Mon To Fri 9:00 AM - 9:00 PM</span>
                                </div>
                            </div>
                            <div className={styles.workingHoursInformation}>
                                <img src={mailIcon} alt="mailIcon" />
                                <div className={styles.workingHoursInformationText}>
                                    <h5>Reservation</h5>
                                    <span>restaurantate@gmail.com</span>
                                </div>
                            </div>
                        </div>
                        <div className={styles.sectionTwoOurHistory}>
                            <div className={styles.sectionTwoOurHistoryImg}>
                                <img src={restaurantImgTwo} alt="restaurantImgTwo" />
                            </div>
                            <div className={styles.sectionTwoOurHistoryText}>
                                <h2>The Delicious Story</h2>
                                <p>The people, food and the prime locations make the perfect place
                                    for the friends & family to come together and have great time.</p>
                                <div className={styles.sectionTwoOurHistoryTextYear}>
                                    <div className={styles.sectionTwoOurHistoryInformation}>
                                        <h2>2018</h2>
                                        <span>Plan for this restaurant to deliver healthy food.</span>
                                    </div>
                                    <div className={styles.sectionTwoOurHistoryInformation}>
                                        <h2>2018</h2>
                                        <span>Happily in the fourth year by fulfill the motto.</span>
                                    </div>
                                </div>
                                <div className={styles.sectionTwoOurHistoryTextSignature}>
                                    <h5>JOSEFINE</h5>
                                    <img src={signature} alt="signature" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles.sectionThree}>
                <div className="container">
                    <div className={styles.sectionThreeTitle}>
                        <span>MENU</span>
                    </div>
                    <div className={styles.sectionThreeContent}>
                        <div className={styles.sectionThreeContentImgAndText}>
                            <h2>Try Our Special dishes</h2>
                            <p>Every time you perfectly dine with us,
                                it should happy for great inspired
                                food in an environment designed with
                                individual touches unique to the local area.
                            </p>
                            <img src={cake} alt="cake" />
                            <ButtonMain text={'See all dishes'} className={styles.goldLetters} />
                        </div>
                        <div className={styles.sectionThreeMenu}>
                            <div className={styles.Starters}>
                                <h3>Starters</h3>
                                <div className={styles.sectionThreeMenuStarters}>
                                    <Dish img={sectionThreeMenuImgOne}
                                        title={'Raw Scallops from Erquy'}
                                        dishInformation={'Shuck the scallop to that used for oysters'}
                                        price={'$40'}
                                    />

                                    <Dish img={sectionThreeMenuImgTwo}
                                        title={'Spring Roll'}
                                        dishInformation={'Add oil to a hot pan spring onion whites'}
                                        price={'$20'}
                                    />

                                    <Dish img={sectionThreeMenuImgThree}
                                        title={'French Onion Soup'}
                                        dishInformation={'Wheat flour, apple cider vinegar, bread'}
                                        price={'$25'}
                                    />

                                    <Dish img={sectionThreeMenuImgFour}
                                        title={'Tomato Bruschetta'}
                                        dishInformation={'Bread, olive oil, garlic, black pepper'}
                                        price={'$30'}
                                    />
                                </div>
                            </div>
                            <div className={styles.MainDish}>
                                <h3>Main Dish</h3>
                                <div className={styles.sectionThreeMenuMainDish}>
                                    <Dish img={sectionThreeMenuImgFive}
                                        title={'Grilled Salmon with Dill Sauce'}
                                        dishInformation={'Brown sugar, salmon fillet, Dijon mustard'}
                                        price={'$40'}
                                    />

                                    <Dish img={sectionThreeMenuImgSix}
                                        title={'Roast Beef with Vegetable'}
                                        dishInformation={'Green beans, rib eye, olive oil, beef'}
                                        price={'$20'}
                                    />

                                    <Dish img={sectionThreeMenuImgSevan}
                                        title={'Marrkesh Vegetetarian Curruy'}
                                        dishInformation={'Sweet potato, eggplant, garbanzo bean'}
                                        price={'$25'}
                                    />

                                    <Dish img={sectionThreeMenuImgEight}
                                        title={'Spicy Vegan Potato Curry'}
                                        dishInformation={'Coconut milk, beans, potatoes, curry powder'}
                                        price={'$35'}
                                    />
                                </div>
                            </div>
                            <div className={styles.Dessert}>
                                <h3>Dessert</h3>
                                <div className={styles.sectionThreeMenuDessert}>
                                    <Dish img={sectionThreeMenuImgNine}
                                        title={'Apple Pie with Cream'}
                                        dishInformation={'Whipping cream, egg white, cinnamon'}
                                        price={'$15'}
                                    />

                                    <Dish img={sectionThreeMenuImgTen}
                                        title={'Lemon Meringue Pie'}
                                        dishInformation={'Frozen pie crust, meringue, lemon'}
                                        price={'$30'}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles.sectionFour}>
                <div className="container">
                    <div className={styles.sectionFourContent}>
                        <div className={styles.sectionFourContentText}>
                            <div className={styles.sectionFourTitle}>
                                <span>Testimonial</span>
                            </div>
                            <h2>Our Clients Say</h2>
                            <p>We love to hear from customers, so please leave a comment or say hello in an email.</p>
                        </div>
                    </div>
                </div>
                <div className={styles.sectionFourCarousel}>
                    <div ref={sliderRef} className={styles.simpleSlider}>
                        {slider.map((item) => (
                            <div key={item.id} className={styles.slideItem}>
                                <Slide
                                    img={item.img}
                                    name={item.name}
                                    city={item.city}
                                    text={item.information}
                                />
                            </div>
                        ))}
                    </div>
                    <div className={styles.dotsContainer}>
                        {[...Array(slider.length - 1)].map((_, index) => (
                            <button
                                key={index}
                                className={`${styles.dot} ${currentSlide === index ? styles.activeDot : ''}`}
                                onClick={() => goToSlide(index)}
                            />
                        ))}
                    </div>

                </div>
            </div>
            <div className={styles.sectionFive}>

            </div>
            <div className={styles.sectionSix}>
                <div className="container">
                    <div className={styles.sectionSixContent}>
                        <div className={styles.sectionSixContentText}>
                            <div className={styles.sectionSixTitle}>
                                <span>OFFERS</span>
                            </div>
                            <h2>Our Offer dishes</h2>
                            <p>Our chefs create melt-in-your-mouth dishes that'll satiate even the fussiest eaters now
                                the dishes are in offers use it based on hunger.</p>
                        </div>
                        <div className={styles.sectionSixContentOurOfferDishes}>
                            <OurOfferDishes
                                img={img$10}
                                discount={'50% Offer Going'}
                                title={"Chicken Burger"}
                                information={'Chicken burger with the tasty toppings and leaves.'}
                                imgMain={burgerImg}
                            />
                            <OurOfferDishes
                                img={img$9}
                                discount={'50% Offer Going'}
                                title={"Chicken Pizza"}
                                information={'Pizza with multiple flavor and the toping are mixed.'}
                                imgMain={pizzaImg}
                            />
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles.sectionSevan}>
                <div className="container">
                    <div className={styles.sectionSevanContent}>
                        <div className={styles.sectionSevanContentText}>
                            <div className={styles.sectionSevanTitle}>
                                <span>MENU</span>
                                <h2>Popular Dishes</h2>
                                <p>There is a game between the waiters in restaurant to see who serves the food to
                                    each table fastest. That led to attempting the Guinness Record.
                                </p>
                            </div>
                        </div>
                        <div className={styles.sectionSevanContentCard}>
                            {popularDishes.map((item) => (
                                <PopularDishes
                                    key={item.id}
                                    img={item.img}
                                    title={item.title}
                                    price={item.price}
                                    text={item.text}
                                />
                            ))}
                        </div>
                        <ButtonMain className={styles.goldLetters} text={'See all dishes'} />
                    </div>
                </div>
            </div>
            <div className={styles.sectionEight}>
                <div className="container">
                    <div className={styles.sectionEightContent}>
                        <div className={styles.sectionEightContentText}>
                            <span>WHAT WE OFFER</span>
                            <h2>Our Great Services</h2>
                            <p>The atmosphere set the stage. It’s about more than just a dining room away from your home. food takes the spotlight as guests.</p>
                        </div>
                        <div className={styles.sectionEightContentCard}>
                            <div className={styles.sectionEightCard}>
                                <img src={sectionEightImgOne} alt="Opened 24/7" />
                                <span>Opened 24/7</span>
                            </div>
                            <div className={styles.sectionEightCard}>
                                <img src={sectionEightImgTwo} alt="Special Menus" />
                                <span>Special Menus</span>
                            </div>
                            <div className={styles.sectionEightCard}>
                                <img src={sectionEightImgThree} alt="Home Delivery" />
                                <span>Home Delivery</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles.sectionNine}>
                <div className="container">
                    <div className={styles.sectionNineContent}>
                        <div className={styles.sectionNineContentText}>
                            <span>BLOG</span>
                            <h2>Be First Who Read News</h2>
                            <p>Explore the latest stories about our dishes, offers,events and future plans here.</p>
                        </div>
                        <div className={styles.sectionNineContentCards}>
                            <div className={styles.sectionNineContentCard}>
                                <div className={styles.sectionNineImg}>
                                    <img src={sectionNineImgTwo} alt="food" />
                                    <ButtonMain className={styles.sectionNineButton} text={'View More'} />
                                </div>
                                <div className={styles.sectionNineContentCardText}>
                                    <div className={styles.sectionNineContentCardTextSpan}>
                                        <span>Delicious</span>
                                        <span>March 19, 2022</span>
                                    </div>
                                    <h2>The Legend of US Cuisine: The Story of Hungry People</h2>
                                    <p>Capitalize on low-hanging fruit to identify a ballpark value added matrix economically and the creative activity to beta test override the food quality.</p>
                                </div>
                            </div>
                            <div className={styles.sectionNineContentCard}>
                                <div className={styles.sectionNineImg}>
                                    <img src={sectionNineImgTwo} alt="food" />
                                    <ButtonMain className={styles.sectionNineButton} text={'View More'} />
                                </div>

                                <div className={styles.sectionNineContentCardText}>
                                    <div className={styles.sectionNineContentCardTextSpan}>
                                        <span>Cooking</span>
                                        <span>March 19, 2022</span>
                                    </div>
                                    <h2>The Most Popular Delicious Food of Mediterranean Cuisine</h2>
                                    <p>Strategies on low-hanging fruit to identify a ballpark value added matrix economically and the creative activity to beta test override the food quality.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles.sectionTen}>
                <div className="container">
                    <div className={styles.sectionTenContent}>
                        <div className={styles.sectionTenContentText}>
                            <div className={styles.sectionTenContentTextSpan}>
                                <span>RESERVATON</span>
                            </div>
                            <h2>Book Your Table</h2>
                            <form className={styles.sectionTenContentTextInput}>
                                <div className={styles.sectionTenContentTextInputUp}>
                                    <input type="text" placeholder='Name' />
                                    <input type="email" placeholder='Email' />
                                </div>
                                <div className={styles.sectionTenContentTextInputDown}>
                                    <input type="number" placeholder='Persons' />
                                    <input type="text" placeholder='Timing' />
                                    <input type="text" placeholder='Date' />
                                </div>
                                <ButtonMain className={styles.sectionTenButton} text={'Book A Table'} />
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}
export default Home