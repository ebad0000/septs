import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const slideshowData = [
  {
    id: "",
    images: ["/memories/pic1-1.jpg", "/memories/pic1-2.jpg", "/memories/pic1-3.jpg", "/memories/pic1-4.jpg","/memories/pic1-5.jpg"],
  },
  {
    id: "",
    images: ["/memories/pic2-1.jpg", "/memories/pic2-2.jpg", "/memories/pic2-3.jpg", "/memories/pic2-4.jpg","/memories/pic2-5.jpg"],
  },
  {
    id: "",
    images: ["/memories/pic3-1.jpg", "/memories/pic3-2.jpg", "/memories/pic3-3.jpg", "/memories/pic3-4.jpg","/memories/pic3-5.jpg"],
  },
  {
    id: "",
    images: ["/memories/pic4-1.jpg", "/memories/pic4-2.jpg", "/memories/pic4-3.jpg", "/memories/pic4-4.jpg","/memories/pic4-5.jpg","/memories/pic4-6.jpg"],
  },
];

const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 600,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 4000,
  arrows: false,
};

const MemoryArchive = () => {
  return (
    <div  className="bg-white shadow-xl p-6 rounded-3xl max-w-6xl text-center mb-10 transform transition-transform duration-300 hover:scale-105">
      <h2 className="text-5xl font-dancing text-center text-red-700 mb-8">
        Memory Archive📸
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-4 sm:grid-cols-4 gap-8 px-4 max-w-6xl mx-auto mb-4 mt-4">
        {slideshowData.map((slideshow) => (
          <div
            key={slideshow.id}
            className="bg-pink-100 rounded-3xl shadow-lg overflow-hidden flex flex-col items-center"
          >
            <div className="w-full h-full aspect-square overflow-hidden">
              <Slider {...sliderSettings}>
                {slideshow.images.map((img, idx) => (
                  <div key={idx}>
                    <img
                      src={img}
                      alt={`${slideshow.id} slide ${idx + 1}`}
                      className="object-cover w-full h-full"
                    />
                  </div>
                ))}
              </Slider>
            </div>
            
          </div>
        ))}
      </div>
    </div>
  );
};

export default MemoryArchive;
