import "../../public/assets/css/accueil/articleDispo.scss"
import DownIcone from "../assets/icon/downIcone";
import CardArticle from "../product/cardArticles";
import { Swiper, SwiperRef, SwiperSlide  } from "swiper/react"
import "swiper/css"
import { useRef } from "react";

type dataType = {
    listeArticles: Articles[]
}

const ArticleDispo = ({ listeArticles }: dataType) => {

    const swiperRef = useRef<SwiperRef>(null)

    const nextSlide = () => {
        if(swiperRef.current){
            swiperRef.current.swiper.slideNext()
        }
    };
    
    const prevSlide = () => {
        if(swiperRef.current){
            swiperRef.current.swiper.slidePrev()
        }
    };

    return (
        <>
            <div id="container">
                {
                    listeArticles.length > 3 ? (
                    <>
                            <button className="btnSlide prev" onClick={() => prevSlide()}>
                                <div id="contentIcone">
                                    <DownIcone id="iconePrev" width={80} height={20} />
                                </div>
                            </button>
                            <button className="btnSlide next" onClick={() => nextSlide()}>
                                <div id="contentIcone">
                                    <DownIcone id="iconePrev" width={80} height={20} />
                                </div>
                            </button>
                    </>

                    ):null
                }
                <Swiper
                ref={swiperRef}
                spaceBetween={10}
                slidesPerView={3}
                loop={true}
                className="liste-article"
                >
                    {
                        listeArticles.length ? (
                            listeArticles.map(liste => 
                                <SwiperSlide key={liste.id}>
                                    <CardArticle articles={liste} />
                                </SwiperSlide>
                            )
                        ):
                        <div className="aucune">
                            <p>Aucune articles</p>
                        </div>
                    }
                </Swiper>
            </div>
        </>
    )
}

//npm install swiper

export default ArticleDispo