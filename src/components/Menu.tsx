import { NavLink } from 'react-router-dom';

const menuItems = [
  { label: 'Главная', to: '/' },
  { label: 'Дрифт-такси', to: '/drift' },
  { label: 'Time Attack', to: '/timeattack' },
  { label: 'Forza Karting', to: '/forza' },
];

export default function Menu() {
  return (
    <nav className="menu">
      {menuItems.map(item => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `menu__item ${isActive ? 'menu__item-active' : ''}`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}