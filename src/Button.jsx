function Button({ label, onClick, type = 'primary', size = 'medium' }) {
  return (
    <button className={`btn btn-${type} btn-${size}`} onClick={onClick}>
      {label}
    </button>
  );
}

export default Button;
