import { NavLink } from 'react-router-dom';
import { FaFileDownload } from 'react-icons/fa';

const resumeLink = 'https://drive.google.com/file/d/12wE5XtL4j78K1jQXfqXDSEHTM_Tubz_k/view?usp=drivesdk';

const navItems = [
  { path: '/', icon: './images/home-icon-silhouette.png', label: 'Home', end: true },
  { path: '/services', icon: './images/solution.png', label: 'Service' },
  { path: '/education', icon: './images/open-book.png', label: 'Education' },
  { path: '/work', icon: './images/suitcase.png', label: 'Experience' },
  { path: '/portfolio', icon: './images/edit-button.png', label: 'Portfolio' },
  { path: '/contact', icon: './images/email.png', label: 'Contact' },
];

export default function Navigation({ Day, setDay, mobile = false, onClose }) {
  const getButtonClass = (isActive = false) => {
    if (Day) return isActive ? 'nav-sty1 nav-button' : 'nav-sty nav-button';
    return isActive ? 'dark-nav-sty1 nav-button' : 'dark-nav-sty nav-button';
  };

  return (
    <nav className={mobile ? (Day ? 'nav-siz1 text-col' : 'nav-siz1 text-col1') : Day ? 'nav-siz text-col' : 'nav-siz text-col1'}>
      <div className={Day ? 'nav-panel text-col' : 'nav-panel text-col1'}>
        {mobile && (
          <button className={getButtonClass()} type='button' onClick={onClose} aria-label='Close menu'>
            <img className='icon-img' src='./images/close.png' alt='' />
          </button>
        )}

        {!mobile && (
          <button className={getButtonClass()} type='button' onClick={() => setDay(!Day)} aria-label='Theme toggle'>
            <img className='icon-img' src={Day ? './images/sun (1).png' : './images/moon.png'} alt='' />
          </button>
        )}

        {navItems.map((item) => (
          <NavLink key={item.path} to={item.path} end={item.end} className='text-decoration-none' onClick={onClose} title={item.label}>
            {({ isActive }) => (
              <div className={getButtonClass(isActive)}>
                <img className='icon-img' src={item.icon} alt={item.label} />
              </div>
            )}
          </NavLink>
        ))}

        <a className='text-decoration-none' href={resumeLink} target='_blank' rel='noreferrer' title='Download Resume'>
          <div className={getButtonClass(false)}>
            <FaFileDownload className='resume-download-icon' aria-label='Download Resume' />
          </div>
        </a>
      </div>
    </nav>
  );
}
