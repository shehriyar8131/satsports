import { Carousel } from 'react-bootstrap'
import banner1 from '../../assets/images/banner-1.png'
import banner2 from '../../assets/images/banner-2.png'
import banner3 from '../../assets/images/banner-3.png'
import banner4 from '../../assets/images/banner-4.png'
import './BannerSlider.css'

const BANNERS = [banner1, banner2, banner3, banner4]

function BannerSlider() {
  return (
    <div className="banner-wrap">
      <Carousel fade interval={3500} controls indicators className="banner-carousel">
        {BANNERS.map((src, i) => (
          <Carousel.Item key={i}>
            <img src={src} alt={`Promo Banner ${i + 1}`} className="banner-img" />
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  )
}

export default BannerSlider
