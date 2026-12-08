import "./experiencia.css";
import steenHansenLogo from "../../assets/img/steen-hansen-logo.png";
// import duocLogo from "../../assets/img/duoc-logo.svg";
import duocLogo from "../../assets/img/logo-duocuc.webp";

function Experiencia() {
  return (
    <section id="experiencia" className="w-full mx-auto linea-horizontal">
      <div className="linea-vertical w-full mx-auto max-w-6xl px-5 sd:px-10 md:px-20 py-25">
        <div className="mb-5 mx-auto text-left">
          <span className="font-mono text-primary-text">EXPERIENCIA</span>
          <h2 className="mb-5 font-mono font-bold text-title">
            Experiencia
          </h2>
        </div>

        <div className="experiencia-contenido">
          <div className="experiencia-item">
            <div className="experiencia-linea">
              <span className="experiencia-punto" />
            </div>
            <div className="experiencia-info">
              <p className="font-mono text-label text-primary-text">Octubre de 2026 – actualidad</p>
              <div className="mt-2 flex items-center gap-3">
                <img src={steenHansenLogo} alt="Steen-Hansen" className="experiencia-logo" />
                <h3 className="font-display text-body font-bold">Steen-Hansen Chile</h3>
              </div>
              <p className="text-small text-[var(--text-muted)] mt-2">
                Práctica laboral y profesional en desarrollo de aplicaciones y limpieza de datos.
              </p>
              <p className="text-small text-[var(--text-muted)] mt-2">
                Definiendo descripcion proximamente: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nunc ut aliquam tincidunt, nunc nisl aliquam nisl, eget aliquam nunc nisl eget nunc. Sed euismod, nunc ut aliquam tincidunt, nunc nisl aliquam nisl, eget aliquam nunc nisl eget nunc.

              </p>
            </div>

          </div>
          <div className="experiencia-item">
            <div className="experiencia-linea">
              <span className="experiencia-punto" />
            </div>
            <div className="experiencia-info">
              <p className="font-mono text-label text-primary-text">
                Marzo de 2022 – actualidad
              </p>
              <div className="mt-2 flex items-center gap-3">
                <img src={duocLogo} alt="Duoc UC" className="experiencia-logo" />
                <h3 className="font-display text-body font-bold">
                  Estudiante de Ingeniería en Informática en Duoc UC
                </h3>
              </div>
              <p className="text-small text-[var(--text-muted)] mt-2">
                Definiendo descripcion proximamente: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nunc ut aliquam tincidunt, nunc nisl aliquam nisl, eget aliquam nunc nisl eget nunc. Sed euismod, nunc ut aliquam tincidunt, nunc nisl aliquam nisl, eget aliquam nunc nisl eget nunc.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Experiencia;
