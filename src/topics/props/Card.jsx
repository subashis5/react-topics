const Card = (props) => {
  console.log(props);
  console.log(props.name.fullname);
  return (
    <div>
      {/* <h1>{props.name.fullname}</h1>
            <h2>{props.name.userName}</h2>
            <h3>{props.name.about}</h3>
            <h4>{props.name.post}</h4>
            <h5>{props.name.following}</h5>
            <h6>{props.name.followers}</h6> */}

      <div className="container">
        <div className="banner"></div>

        <div className="profile-details">
          <div className="picture"></div>
          <div className="user-name">
            <div className="name">
              <h2>{props.name.fullname}</h2>
              <div className="nick">{props.name.userName}</div>
            </div>

            <div className="follow">
              <button>Follow</button>
              <div className="icon-follow">
                <i className="fa-regular fa-comment-dots"></i>
                
              </div>
            </div>


          </div>
                      <div className="about">
                <div className="about-head">
                    About
                </div>
                <div className="about-content">
{props.name.about}
                </div>
            </div>
                    <div className="social-contact">
            <div className="post">
                <div className="number">
                    {props.name.post}
                </div>
                <div className="content">
                    Post
                </div>
            </div>
            <div className="following">
                     <div className="number">
                        {props.name.following}
                     </div>
                <div className="content">
                    Following
                </div>
            </div>
            <div className="followers">
                     <div className="number">
                        {props.name.followers}
                     </div>
                <div className="content">Followers</div>
            </div>
        </div>
        </div>

      </div>
    </div>
  );
};
export default Card;
