import Link from 'next/link';
import Navbar from '@/components/NavBar/Navbar'

export default function Home() {
  return (
    <main>
      <Navbar />
      <div className="home-container">

        <div className='home-title-container'>
          <h2>Selecciona una modalidad</h2>
        </div>
        <div className="home-card-container">
          <Link href="/exceltoxml">
            <div className="home-card">
              <span>
                <img src="/excel.png" alt="Excel Icon" />
              </span>
              <h2>Desde Excel</h2>
              <p>Puedes generar el archivo de EPG de la manera tradicional</p>
            </div>
          </Link>

          <Link href="/xmlwebgenerator">
            <div className="home-card">
              <span>
                <img src="/web.png" alt="Web Icon" />
              </span>
              <h2>Desde Web</h2>
              <p>Te proporcionamos las herramientas necesarias para construir la grilla sin necesidad de utilizar excel o programas similares</p>
            </div>
          </Link>
        </div>
      </div>
    </main>
  );
}
