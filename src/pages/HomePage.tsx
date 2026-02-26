
import { Footer } from "../layouts/Footer";
import { Header } from "../layouts/Header";

export const HomePage = () => {
  return (
    <>
      <Header />
      <main>
        <section className='search-section' id='russia-section'>
          <h2 className='search-section__title'>Найти маршрут</h2>
        </section>
      </main>
      <Footer />
    </>
  );
};