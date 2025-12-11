export default function Lp() {
  return (
    <div>
      <nav className="border-b border-gray-200 py-4 px-4 flex items-center justify-between">
        <img src="/logo.svg" alt="" className="w-[210px]" />

        <ul className="flex items-center gap-3">
          <li className="nav-item active">Inicio</li>
          <li className="nav-item">Acerca</li>
          <li className="nav-item">Cómo funciona</li>
          <li className="nav-item">Recursos</li>
          <li className="nav-item">Testimonios</li>
        </ul>
        <ul className="flex items-center gap-3">
          <button className="btn btn-secondary-outline ">
            <i className="ri-phone-fill"></i> (866) 940-1265
          </button>
          <button className="btn btn-primary ">Aplica hoy</button>
        </ul>
      </nav>

      <section className="relative bg-[url('/hero-bg.jpg')] bg-cover bg-no-repat min-h-[720px] flex">
        <div className="grid grid-cols-2 w-full h-full flex-1">
          <span></span>
          <div className=" w-full h-full pt-[140px] space-y-6">
            <h1>Obtén capital para tu negocio en 72 horas</h1>
            <div className="space-y-4 [&_li]:text-[20px] [&_i]:text-[28px] [&_i]:mr-2">
              <h4>¡Desde $5,000 a $500,000!</h4>
              <ul>
                <li>
                  <i className="ri-checkbox-circle-fill"></i> Precalifica en
                  minutos
                </li>
                <li>
                  <i className="ri-checkbox-circle-fill"></i> Olvídate de
                  papeleo innecesario
                </li>
                <li>
                  <i className="ri-checkbox-circle-fill"></i> Obtén los fondos
                  en menos de 3 días
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="bg-[#002A5A] absolute bottom-0 right-10 rounded-tr-xl rounded-tl-xl p-4">
          <img src="/bbb-logo-white.png" alt="" />
        </div>
      </section>

      <section className="flex flex-col py-[70px] bg-[#002A5A]">
        <h2 className="text-center text-white">Precalifica en minutos</h2>
        <p className="text-center">
          Impulsamos a dueños de negocios a tomar acción para que sus sueños se
          hagan realidad. Incluso si tu crédito no es perfecto, podrías recibir
          una oferta en menos de 72 horas.
        </p>
      </section>
    </div>
  );
}
