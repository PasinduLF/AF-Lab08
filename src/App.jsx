import NavBar from './NavBar';
import Greeting from './Greeting';
import Footer from './Footer';
import Card from './Card';
import Button from './Button';
import Banner from './Banner';
import Testimonial from './Testimonial';
import './App.css';

function App() {
  const handleCtaClick = () => {
    alert('CTA Clicked!');
  };

  return (
    <div className="App">
      <NavBar />
      
      <Banner 
        message="Special Offer! 50% Off Everything" 
        ctaText="Shop Now" 
        onCtaClick={handleCtaClick}
        backgroundColor="#28a745"
      />

      <main style={{ padding: '20px' }}>
        <Greeting />

        <section className="components-demo">
          <h2>Our Products</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap' }}>
            <Card 
              title="Wireless Headphones" 
              description="High-quality sound with noise cancellation."
              image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300"
            />
            <Card 
              title="Smart Watch" 
              description="Track your fitness and stay connected."
              image="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300"
            />
          </div>

          <h2>Customizable Buttons</h2>
          <div>
            <Button label="Primary Medium" type="primary" size="medium" />
            <Button label="Secondary Small" type="secondary" size="small" />
            <Button label="Danger Large" type="danger" size="large" />
          </div>

          <h2>Customer Reviews</h2>
          <Testimonial 
            quote="This service was amazing! I highly recommend it to everyone."
            name="John Doe"
            photo="https://i.pravatar.cc/100?u=john"
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
