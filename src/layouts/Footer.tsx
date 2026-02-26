import { NavLink } from "react-router";

export const Footer = () => {
  return (
    <footer className='footer'>
      <div className='logo'>
        <NavLink to="/">
          <span className='logo__icon'></span>
          <span className='logo__title'>Все высшие точки</span>
        </NavLink>
      </div>

      <div className='enjoy'>
        <span className='enjoy__title'>Присоединяйтесь к нам в: </span>
        <ul className='enjoy__list'>
          <li className='enjoy__item'>
            <a href='https://www.youtube.com/@Allhighpoints' target='_blank'>
              YouTube
            </a>
          </li>
          <li className='enjoy__item'>
            <a
              href='https://dzen.ru/id/5fba53d16400187737358656'
              target='_blank'
            >
              Дзен
            </a>
          </li>
          <li className='enjoy__item'>
            <a href='https://t.me/+K4dU8Tb8N1lkMWMy' target='_blank'>
              Telegram
            </a>
          </li>
        </ul>
      </div>

      <span className='copyright'>© SpaceMutiny 2026</span>
    </footer>
  );
};
