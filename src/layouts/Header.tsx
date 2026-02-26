import { NavLink } from "react-router";

export const Header = () => {

  return (
    <header className={`header`}>
      <div className='logo'>
        <NavLink to='/'>
          <span className='logo__icon'></span>
          <span className='logo__title'>Все высшие точки</span>
        </NavLink>
      </div>
    </header>
  );
};
