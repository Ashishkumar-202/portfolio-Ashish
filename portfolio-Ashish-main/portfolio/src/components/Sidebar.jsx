import { Link } from 'react-router-dom';

export default function Sidebar({ Day, mobile = false, onClose }) {
  const textClass = Day ? 'text-col' : 'text-col1';

  return (
    <div className={Day ? `container text-col ${mobile ? 'sidebar1' : 'sidebar'}` : `container sidebar ${textClass} ${mobile ? 'sidebar1' : ''}`}>
      {mobile && (
        <div className={Day ? 'row text-col mt-1' : 'row text-col1 mt-1'}>
          <div className={Day ? 'sm-nav-icon text-col mx-auto' : 'dark-sm-nav-icon text-col1 mx-auto'}>
            <img className={Day ? 'icon-img text-col' : 'icon-img text-col1'} src='./images/close.png' onClick={onClose} alt='close' />
          </div>
        </div>
      )}
     <div className={Day ? 'row text-col' : 'row text-col1'}>
  <img
    className={Day ? 'profile-img text-col' : 'profile-img text-col1'}
    src="./images/Ashish.jpeg"
    alt="Ashish Kumar"
  />
</div>
      <div>
        <h5 className={Day ? 'text-center text-col poppins-regular' : 'text-center text-col1 poppins-regular'}>Ashish Kumar</h5>
      </div>
      <div>
        <p className={Day ? 'text-muted text-center text-col sidebar-siz' : 'text-muted text-center dark-text text-col1 sidebar-siz'}>Full-Stack Developer</p>
      </div>
      <div className={Day ? 'side-panel text-col' : 'side-panel text-col1'}>
        <div className={textClass}><Link className={textClass} target='./' to='https://www.instagram.com/ashu._.saini786/?hl=en'><img className={Day ? 'side-img text-col' : 'side-img text-col1'} src='./images/instagram.png' alt='instagram' /></Link></div>
        <div className={textClass}><Link className={textClass} target='./'><img className={Day ? 'side-img text-col' : 'side-img text-col1'} src='./images/facebook.png' alt='facebook' /></Link></div>
        <div className={textClass}><Link className={textClass} target='./' to='https://github.com/Ashishkumar-202'><img className={Day ? 'side-img text-col' : 'side-img text-col1'} src='./images/github.png' alt='github' /></Link></div>
        <div className={textClass}><Link className={textClass} target='./' to='https://www.linkedin.com/in/ashish-k-924779299/'><img className={Day ? 'side-img text-col' : 'side-img text-col1'} src='./images/linkedin.png' alt='linkedin' /></Link></div>
        <div className={textClass}><Link className={textClass} to='/'><img className={Day ? 'side-img text-col' : 'side-img text-col1'} src='./images/web.png' alt='website' /></Link></div>
      </div>
      <div className={Day ? 'br mt-1 text-col' : 'br mt-1 text-col1'} />
      <div className={Day ? 'row text-col' : 'row text-col1'}>
        <div className={mobile ? `${Day ? 'col-sm-6 col-6 text-col' : 'col-sm-6 col-6 text-col1'} mt-2` : `${Day ? 'col-md-6 text-col' : 'col-md-6 text-col1'} mt-3`}>
          <p className={Day ? 'text-col sidebar-siz' : 'text-col1 sidebar-siz'}><span className='side-sp'>Age:</span></p>
          <p className={Day ? 'text-col sidebar-siz' : 'text-col1 sidebar-siz'}><span className='side-sp'>Freelance:</span></p>
          <p className={Day ? 'text-col sidebar-siz' : 'text-col1 sidebar-siz'}><span className='side-sp'>Address:</span></p>
        </div>
        <div className={mobile ? `${Day ? 'col-sm-6 col-6 text-col' : 'col-sm-6 col-6 text-col1'} mt-2` : `${Day ? 'col-md-6 text-col' : 'col-md-6 text-col1'} mt-3`}>
          <p className={Day ? 'text-col  sidebar-siz' : 'text-col1 text-end sidebar-siz'}>22</p>
          <p className={Day ? 'text-col text-success  sidebar-siz' : 'text-col1 text-success text-end sidebar-siz'}>Available</p>
          <p className={Day ? 'text-col  sidebar-siz' : 'text-col1 text-end sidebar-siz'}>Haryana,
            <br/>India</p>
        </div>
      </div>
      <div className='br mt-1' />
      <div className={Day ? 'text-col my-2' : 'text-col1 my-2'}>
        <p className={Day ? 'text-col sidebar-siz poppins-semibold' : 'text-col1 sidebar-siz poppins-semibold'}>Language</p>
        <p className={Day ? 'text-col sidebar-siz poppins-regular' : 'text-col1 sidebar-siz poppins-regular'}>Hindi</p>
        <p className={Day ? 'text-col sidebar-siz poppins-regular' : 'text-col1 sidebar-siz poppins-regular'}>English</p>
        <p className={Day ? 'text-col sidebar-siz poppins-regular' : 'text-col1 sidebar-siz poppins-regular'}>Punjabi</p>
      </div>
      <div className='br mt-1' />
      <div className={Day ? 'text-col my-2' : 'text-col1 my-2'}>
        <p className={Day ? 'text-col sidebar-siz poppins-semibold' : 'text-col1 sidebar-siz poppins-semibold'}>Skills</p>
        <p className={Day ? 'text-col sidebar-siz poppins-regular' : 'text-col1 sidebar-siz poppins-regular'}>React js</p>
                <p className={Day ? 'text-col sidebar-siz poppins-regular' : 'text-col1 sidebar-siz poppins-regular'}>Next.js</p>
        <p className={Day ? 'text-col sidebar-siz poppins-regular' : 'text-col1 sidebar-siz poppins-regular'}>Node js</p>
        <p className={Day ? 'text-col sidebar-siz poppins-regular' : 'text-col1 sidebar-siz poppins-regular'}>Express</p>
        <p className={Day ? 'text-col sidebar-siz poppins-regular' : 'text-col1 sidebar-siz poppins-regular'}>MongoDB</p>
      </div>
      <div className='br mt-1' />
      <div className={Day ? 'text-col my-2' : 'text-col1 my-2'}>
        <p className={Day ? 'text-col sidebar-siz poppins-semibold' : 'text-col1 sidebar-siz poppins-semibold'}>Extra Skills</p>
        <p className={Day ? 'text-col sidebar-siz poppins-regular' : 'text-col1 sidebar-siz poppins-regular'}>Tailwind,Bootstrap</p>
        <p className={Day ? 'text-col sidebar-siz poppins-regular' : 'text-col1 sidebar-siz poppins-regular'}>Git Knowledge</p>
        <p className={Day ? 'text-col sidebar-siz poppins-regular' : 'text-col1 sidebar-siz poppins-regular'}>SQL</p>
      </div>
      <div className={Day ? 'br mt-1 text-col' : 'br mt-1 text-col1'} />
      <div className={Day ? 'cvbtn text-col my-3' : 'cvbtn text-col1 my-3'}>
        <Link to='https://drive.google.com/file/d/12wE5XtL4j78K1jQXfqXDSEHTM_Tubz_k/view?usp=drivesdk' target='./'>
          <button className='py-2 px-3 border-0'>Download CV</button>
        </Link>
      </div>
    </div>
  );
}
