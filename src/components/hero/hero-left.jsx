import "./hero-left.css";
import Enlace from "../enlace/enlace";
import { Download, MoveRight, Circle } from "lucide-react";

function HeroLeft() {
    return (
        <div className="w-full mx-auto py-10 sm:py-12 lg:py-0">
            {/* Cargo */}
            <div className=" flex texto-ing-info mb-5  items-center justify-center">
                <p className="typing font-mono text-label text-primary-text text-center justify-center">
                    &lt;ESTUDIANTE DE INGENIERÍA EN INFORMÁTICA/&gt;
                </p>
            </div>
            {/* Presentación */}
            <p className="text-text-muted mt-5 mb-5 md:mb-3 font-mono text-label text-center">
                ¡Bienvenido! yo soy
            </p>
            {/* Nombre */}
            <div className="text-center ">
                <h1 className="font-display text-display font-bold anim-fade-down">
                    BRANDON
                </h1>
                <h1 className="text-primary-text font-display text-display font-bold anim-fade-down">
                    LUIS
                </h1>
            </div>
            {/* Disponibilidad */}
            <div className="flex items-center justify-center mt-5 mb-3 anim-fade-up">
                <div className="px-4 cursor-default diseño-disponibilidad flex items-center gap-2  py-2 px-3  rounded-xl">
                    <Circle
                        className="shadow-disponibilidad " size={8} fill="currentColor" />
                    {/* <p className="gradient-text  text-center"> */}
                    <p className="text-white text-center ">
                        Sin disponibilidad para prácticas
                    </p>
                </div>
            </div>
            {/* Descripción */}
            {/* <p className="parrafo-presentacion text-body text-center sm:text-center md:text-start max-w-xl mx-auto p-2 md:mx-0">
            Interesado en el desarrollo de
            software y la tecnología. En busqueda de una{" "}
            <strong className="underline primary-text decoration-2 decoration-(--primary-text)/50">práctica profesional</strong> con la cual pueda adaptarme, aplicar mis conocimientos y
            adquirir experiencia en el área informática.
            </p> */}

            <p className="parrafo-presentacion text-body text-center sm:text-center max-w-xl mx-auto p-2">
                Actualmente comprometido con mi práctica profesional,
                fortaleciendo mis habilidades técnicas y blandas
                mediante proyectos reales, colaborando con un equipo de trabajo.
            </p>


            {/* Tag */}
            <div className="tag-tecnologias  font-mono text-label flex flex-wrap justify-center gap-2 mt-5 mb-10">
                {/*flex-wrap: Hacer que las etiquetas pasen a una nueva linea cuando no quede espacio */}
                <span className="rounded-xl ">Python / Django</span>
                <span className="rounded-xl ">React</span>
                <span className="rounded-xl">Tailwind CSS</span>
                <span className="rounded-xl">SQL / PL/SQL</span>
                <span className="rounded-xl">Machine Learning</span>
            </div>
            {/* Botones */}
            <div className="flex flex-col sm:flex-row gap-5 items-center justify-center mt-5">

                <Enlace
                    variant="primary"
                    href={`${import.meta.env.BASE_URL}documents/Brandon-Casas-CV.pdf`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Ver mi CV en una pestaña nueva"
                >
                    <Download className="mr-2" size={17} />
                    <span>
                        DESCARGAR CV
                    </span>
                </Enlace>

                <Enlace
                    variant="secondary" href="#proyectos">
                    <span>
                        VER PROYECTOS
                    </span>

                    <MoveRight className="ml-2" size={17} />
                </Enlace>

            </div>

        </div >
    );
}

export default HeroLeft;
