function Banner({ message, ctaText, onCtaClick, backgroundColor, backgroundImage }) {
  const style = {
    backgroundColor: backgroundColor || '#007bff',
    backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none',
  };

  return (
    <div className="banner" style={style}>
      <div className="banner-content">
        <h2>{message}</h2>
        {ctaText && <button onClick={onCtaClick} className="banner-cta">{ctaText}</button>}
      </div>
    </div>
  );
}

export default Banner;
