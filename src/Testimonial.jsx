function Testimonial({ quote, name, photo }) {
  return (
    <div className="testimonial">
      <p className="testimonial-quote">"{quote}"</p>
      <div className="testimonial-author">
        <img src={photo || 'https://via.placeholder.com/50'} alt={name} className="testimonial-photo" />
        <span className="testimonial-name">{name}</span>
      </div>
    </div>
  );
}

export default Testimonial;
