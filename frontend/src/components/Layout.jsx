import { Link } from 'react-router-dom';

const nav = [
  ['/', 'Главная'],
  ['/catalog', 'Каталог'],
  ['/calculator', 'Калькулятор'],
  ['/custom-build', 'Сборка на заказ'],
  ['/repair', 'Ремонт/Апгрейд'],
  ['/about', 'О компании']
];

export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <header className="header">
        <Link to="/" className="logo">BEAR COMP</Link>
        <nav>{nav.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</nav>
      </header>
      <main>{children}</main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} BEAR COMP, Ростов-на-Дону</p>
        <div className="footer-links"><Link to="/policies">Политики</Link><Link to="/admin">Админ</Link></div>
      </footer>
    </div>
  );
}
