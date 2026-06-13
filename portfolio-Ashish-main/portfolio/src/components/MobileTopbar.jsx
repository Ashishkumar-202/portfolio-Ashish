export default function MobileTopbar({ Day, setDay, onNavbar }) {
  return (
    <div className='small-nav d-block d-md-none'>
      <div className={Day ? 'mt-3 rounded-4 row text-col' : 'mt-3 rounded-4 row text-col1'}>
        <div className={Day ? 'col-sm-8 col-8 text-col rounded-4' : 'col-sm-8 col-8 text-col1 rounded-4'} />
        <div className={Day ? 'col-sm-2 col-2 text-col' : 'col-sm-2 col-2'}>
          <div className={Day ? 'sm-nav-icon' : 'dark-sm-nav-icon'}>
            <img
              className='icon-img'
              onClick={() => setDay(!Day)}
              src={Day ? './images/sun (1).png' : './images/moon.png'}
              alt='Theme toggle'
            />
          </div>
        </div>
        <div className={Day ? 'col-md-2 col-2 text-col rounded-4' : 'col-md-2 col-2 rounded-4'}>
          <div className={Day ? 'sm-nav-icon' : 'dark-sm-nav-icon'}>
            <img className='icon-img' onClick={onNavbar} src='./images/menu.png' alt='Menu' />
          </div>
        </div>
      </div>
    </div>
  );
}
