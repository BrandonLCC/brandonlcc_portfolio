import "./colaboracion.css";

function Colaboracion() {
  return (
    <section id="colaboracion" className="w-full mx-auto linea-horizontal">
      <div className="linea-vertical w-full mx-auto max-w-6xl px-5 sd:px-10 md:px-20 py-25">
        <div className="mb-5 mx-auto text-center">
          {/* <span className="font-mono text-primary-text">Mi metodología</span> */}
          <span className="font-mono text-primary-text">Proximamente</span>
          <h2 className="mb-5 font-mono font-bold text-title">Cómo trabajo</h2>
          <p className="font-display text-body text-[var(--text-muted)] max-w-2xl mx-auto">
            Creare una sección interactiva con botones de preguntas: «¿Cómo trabajo en equipo?», «¿Cómo abordaría tu proyecto?» y «¿Cómo resuelvo un problema?». Al seleccionar una pregunta, mostrar un flujo de etapas con una breve explicación de mis acciones en cada paso.   </p>
            o respondiendo a las pregutas mas frecuentes de los clientes
        </div>
      </div>
    </section>
  );
}

export default Colaboracion;
