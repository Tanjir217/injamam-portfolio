import LegacyMarkup from '../components/LegacyMarkup';
import Header from '../components/Header';
import Home from '../pages/Home';

export default function MainLayout({ children }) {
  return (
    <>
      <div id="home">
        <Header />
        <Home />
      </div>
      {children}
    </>
  );
}
