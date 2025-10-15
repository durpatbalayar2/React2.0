const Card = ({logo,name,time,designation,role,price,city}) => {
  return (
    <div>
      <div className="card">
        <div className="top">
          <div className="img-board">
            <img src={logo} alt="logo" />
          </div>
          <button>
            Save <i class="ri-bookmark-line"></i>
          </button>
        </div>

        <div className="center">
          <h3>
            {name} <span>{time}</span>
          </h3>
          <h2>{designation}</h2>
          <div className="tag">
            <h4>{role[0]}</h4>
            <h4>{role[1]}</h4>
          </div>
        </div>

        <div className="bottom">
          <div>
            <h3>${price}</h3>
            <p>{city}</p>
          </div>
          <button>Apply now</button>
        </div>
      </div>
    </div>
  );
};

export default Card;
