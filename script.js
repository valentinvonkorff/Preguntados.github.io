document.addEventListener('DOMContentLoaded', () => {
    // --- PREGUNTAS DEL JUEGO ---
    // Preguntas integradas y formateadas correctamente.
    const preguntas = [
        // --- PREGUNTAS SOBRE LA ISLA DESIERTA (20) ---
        { categoria: "La isla desierta", question: "¿Cómo define Roberto Arlt a 'La isla desierta' en términos de género teatral?", answers: [ { text: "Sainete de protesta", correct: false }, { text: "Drama existencialista", correct: false }, { text: "Burlería en un acto", correct: true }, { text: "Comedia de costumbres", correct: false } ] },
        { categoria: "La isla desierta", question: "¿Qué simbolismo tiene la ubicación de la oficina en un décimo piso con un gran ventanal?", answers: [ { text: "Transparencia financiera", correct: false }, { text: "Vigilancia constante", correct: false }, { text: "La jaula dorada y el anhelo de exterior", correct: true }, { text: "La altura del poder", correct: false } ] },
        { categoria: "La isla desierta", question: "¿Cuál es el problema que introduce El Jefe en la escena inicial?", answers: [ { text: "Un robo de documentos", correct: false }, { text: "La equivocación de Manuel en las planillas", correct: true }, { text: "La falta de luz", correct: false }, { text: "El ruido de los barcos", correct: false } ] },
        { categoria: "La isla desierta", question: "¿Qué objeto utiliza Cipriano para imitar el *tam-tam* ancestral?", answers: [ { text: "Una caja de cartón", correct: false }, { text: "Un cesto de basura metálico", correct: false }, { text: "La tapa de la máquina de escribir", correct: true }, { text: "Un tambor traído de Madagascar", correct: false } ] },
        { categoria: "La isla desierta", question: "¿Quién es Cipriano (El Mulato) en la oficina?", answers: [ { text: "El Tenedor de Libros", correct: false }, { text: "El Director Adjunto", correct: false }, { text: "El Ascensorista", correct: true }, { text: "El Empleado más joven", correct: false } ] },
        { categoria: "La isla desierta", question: "¿Qué lamenta Manuel con un grito de angustia sobre su propia vida?", answers: [ { text: "No haber viajado a Europa", correct: false }, { text: "No haber ascendido", correct: false }, { text: "Haber gastado su vida en esa oficina", correct: true }, { text: "Que María no lo ame", correct: false } ] },
        { categoria: "La isla desierta", question: "¿Por qué El Jefe no tiene un nombre personal en la obra?", answers: [ { text: "Para mantener el anonimato del actor", correct: false }, { text: "Para enfatizar su rol funcional y opresor", correct: true }, { text: "Porque es un personaje menor", correct: false }, { text: "Por un error del autor", correct: false } ] },
        { categoria: "La isla desierta", question: "¿Qué simbolizan los tatuajes que Cipriano muestra a los empleados?", answers: [ { text: "El amor perdido", correct: false }, { text: "La conexión con un mundo libre y salvaje", correct: true }, { text: "Su pasado militar", correct: false }, { text: "Una enfermedad tropical", correct: false } ] },
        { categoria: "La isla desierta", question: "¿Cómo es la vida en la isla desierta que imagina el Mulato?", answers: [ { text: "Una vida de estricta ley y orden", correct: false }, { text: "Una vida sin leyes, desnuda, con collares de flores", correct: true }, { text: "Una colonia inglesa de trabajo forzado", correct: false }, { text: "Una vida de caza y pesca constante", correct: false } ] },
        { categoria: "La isla desierta", question: "¿A qué figura de la literatura universal remite el deseo de ser 'capitán de una isla'?", answers: [ { text: "Don Quijote", correct: false }, { text: "Robinson Crusoe", correct: true }, { text: "El Capitán Ahab", correct: false }, { text: "Simbad el Marino", correct: false } ] },
        { categoria: "La isla desierta", question: "¿Cómo se manifiesta la alienación del ser humano en la oficina?", answers: [ { text: "A través de las peleas constantes", correct: false }, { text: "Mediante la total falta de comunicación", correct: false }, { text: "En la deshumanización y la rutina repetitiva", correct: true }, { text: "En la deshumanización y la rutina repetitiva", correct: true } ] },
        { categoria: "La isla desierta", question: "¿Qué efecto inmediato produce el *tam-tam* de Cipriano en los empleados?", answers: [ { text: "Una pelea por el tambor", correct: false }, { text: "Silencio absoluto y miedo", correct: false }, { text: "Una danza liberadora y simiesca", correct: true }, { text: "Una queja al Director", correct: false } ] },
        { categoria: "La isla desierta", question: "¿Qué simboliza la pérdida de vestimenta (sacarse sacos y corbatas)?", answers: [ { text: "Un acto de rebeldía política", correct: false }, { text: "El despojo de las convenciones sociales", correct: true }, { text: "Un signo de calor", correct: false }, { text: "La preparación para el viaje", correct: false } ] },
        { categoria: "La isla desierta", question: "¿Qué simboliza la entrada brusca de El Jefe y el Director al final de la danza?", answers: [ { text: "La llegada de la policía", correct: false }, { text: "La aprobación de un aumento salarial", correct: false }, { text: "El regreso abrupto a la realidad y la represión", correct: true }, { text: "Una nueva equivocación de Manuel", correct: false } ] },
        { categoria: "La isla desierta", question: "¿Cuál es la orden final que da el Director con respecto a las ventanas?", answers: [ { text: "Instalar cortinas gruesas", correct: false }, { text: "Cerrar las ventanas y poner vidrios opacos", correct: true }, { text: "Abrirlas para que entre más aire", correct: false }, { text: "Poner barrotes de seguridad", correct: false } ] },
        { categoria: "La isla desierta", question: "¿A qué género teatral moderno se asemeja 'La isla desierta' por su irracionalidad?", answers: [ { text: "El drama épico", correct: false }, { text: "El teatro del absurdo", correct: true }, { text: "La comedia musical", correct: false }, { text: "El melodrama romántico", correct: false } ] },
        { categoria: "La isla desierta", question: "¿Qué significa el concepto de 'rajar' (escapar) para los personajes?", answers: [ { text: "Conseguir otro empleo", correct: false }, { text: "Huir de la opresión y la rutina", correct: true }, { text: "Casarse con alguien rico", correct: false }, { text: "Ganar la lotería", correct: false } ] },
        { categoria: "La isla desierta", question: "¿Cuál es la frase que Cipriano canta durante el baile?", answers: [ { text: "La vida es sueño", correct: false }, { text: "La hoja de la bananera...", correct: true }, { text: "El sol se esconde", correct: false }, { text: "Adiós, Buenos Aires", correct: false } ] },
        { categoria: "La isla desierta", question: "¿De dónde era el tatuaje de Cipriano hecho con espina de tiburón?", answers: [ { text: "Islas Canarias", correct: false }, { text: "Madagascar", correct: true }, { text: "Puerto Rico", correct: false }, { text: "Islas Malvinas", correct: false } ] },
        { categoria: "La isla desierta", question: "¿Cómo era la oficina de los empleados antes de estar en el décimo piso?", answers: [ { text: "En un edificio antiguo de piedra", correct: false }, { text: "En un subsuelo oscuro", correct: true }, { text: "En la azotea del edificio", correct: false }, { text: "Nunca se menciona en la obra", correct: false } ] },
        // --- PREGUNTAS SOBRE CUÁNTO VALE UNA HELADERA (15) ---
        { categoria: "Cuánto vale una heladera", question: "¿Cuál es el problema concreto que lleva a la protagonista (Claudia Piñeiro) a hacer el reclamo?", answers: [ { text: "No le llegó la factura", correct: false }, { text: "Se le quema la heladera por una subida de tensión", correct: true }, { text: "Le cortan la luz sin aviso", correct: false }, { text: "El medidor está roto", correct: false } ] },
        { categoria: "Cuánto vale una heladera", question: "¿Qué obstáculo burocrático de 'identidad' le presenta la empleada de la ventanilla?", answers: [ { text: "Su DNI está vencido", correct: false }, { text: "Su firma no coincide", correct: false }, { text: "El sistema no reconoce la 'Ñ' en su apellido", correct: true }, { text: "El apellido de casada no coincide con el de soltera", correct: false } ] },
        { categoria: "Cuánto vale una heladera", question: "¿Qué simboliza que el sistema de facturación no pueda escribir la letra 'Ñ'?", answers: [ { text: "Falta de presupuesto en tecnología", correct: false }, { text: "Problema de programación por falta de tildes", correct: false }, { text: "La deshumanización y el fracaso de la tecnología ante la identidad", correct: true }, { text: "Que la empresa es extranjera", correct: false } ] },
        { categoria: "Cuánto vale una heladera", question: "¿Qué argumento legal utiliza Claudia contra la empresa?", answers: [ { text: "El derecho al consumo", correct: false }, { text: "El artículo 38 sobre el derecho al nombre e identidad", correct: true }, { text: "La ley de protección al consumidor", correct: false }, { text: "Una cláusula de la Constitución Nacional", correct: false } ] },
        { categoria: "Cuánto vale una heladera", question: "¿Quién es el Ingeniero Lobatti, y cuál es su rol?", answers: [ { text: "Jefe de la sucursal", correct: false }, { text: "Ingeniero de sistemas que maneja el software", correct: true }, { text: "Abogado de la empresa", correct: false }, { text: "El perito que evalúa la heladera", correct: false } ] },
        { categoria: "Cuánto vale una heladera", question: "¿Qué le sucede a los caracteres especiales de la 'Ñ' en el sistema, según Lobatti?", answers: [ { text: "Se borran automáticamente", correct: false }, { text: "Se reemplazan por signos como el '&' (y inglesa)", correct: true }, { text: "Se convierten en la letra 'N'", correct: false }, { text: "Se imprimen como un espacio en blanco", correct: false } ] },
        { categoria: "Cuánto vale una heladera", question: "¿Qué dos grandes temas aborda la obra?", answers: [ { text: "El amor y la muerte", correct: false }, { text: "La dictadura y la democracia", correct: false }, { text: "La identidad y la burocracia", correct: true }, { text: "La ecología y el progreso", correct: false } ] },
        { categoria: "Cuánto vale una heladera", question: "¿Qué significa el apellido Piñeiro, según le cuenta la protagonista a Lobatti?", answers: [ { text: "Piedra preciosa", correct: false }, { text: "Pinar o bosque de pinos", correct: true }, { text: "Persona alta", correct: false }, { text: "Río que fluye", correct: false } ] },
        { categoria: "Cuánto vale una heladera", question: "¿Qué personaje tiene un apellido 'fácil de escribir', con quien Claudia considera casarse?", answers: [ { text: "Doctor Loche", correct: false }, { text: "Ingeniero Lobatti", correct: false }, { text: "José Peralta", correct: true }, { text: "El empleado 3º", correct: false } ] },
        { categoria: "Cuánto vale una heladera", question: "¿Cómo se presenta la indefensión del ciudadano común en la obra?", answers: [ { text: "A través de un juicio rápido", correct: false }, { text: "Al no ser reconocido como cliente por el sistema", correct: true }, { text: "Mediante una huelga", correct: false }, { text: "Con la falta de opciones de pago", correct: false } ] },
        { categoria: "Cuánto vale una heladera", question: "¿Qué dice Claudia que sucedería si se eliminara la 'Ñ' del diccionario?", answers: [ { text: "El idioma se simplificaría", correct: false }, { text: "Se perdería parte de la identidad cultural", correct: true }, { text: "Las computadoras funcionarían mejor", correct: false }, { text: "Tendría que cambiar su nombre", correct: false } ] },
        { categoria: "Cuánto vale una heladera", question: "¿Cómo se relaciona el título 'Cuánto vale una heladera' con el concepto de dignidad?", answers: [ { text: "Muestra el precio real de la heladera", correct: false }, { text: "Contrapone el valor de un objeto material con el valor de la dignidad", correct: true }, { text: "Es una pregunta retórica sobre el consumo", correct: false }, { text: "Es un intento de tasar su pérdida", correct: false } ] },
        { categoria: "Cuánto vale una heladera", question: "¿Qué tipo de teatro se considera 'Cuánto vale una heladera'?", answers: [ { text: "Tragedia clásica", correct: false }, { text: "Melodrama romántico", correct: false }, { text: "Comedia satírica/Teatro del absurdo", correct: true }, { text: "Drama histórico", correct: false } ] },
        { categoria: "Cuánto vale una heladera", question: "¿Qué compañía de electricidad se menciona en la obra?", answers: [ { text: "Edesur", correct: false }, { text: "Edenor", correct: false }, { text: "ENERGER", correct: true }, { text: "Luz y Fuerza", correct: false } ] },
        { categoria: "Cuánto vale una heladera", question: "¿Qué elemento de la escenografía es clave para entender el conflicto?", answers: [ { text: "Una bandera argentina", correct: false }, { text: "La heladera quemada", correct: true }, { text: "Un escritorio de lujo", correct: false }, { text: "Un gran mapa", correct: false } ] },
        // --- PREGUNTAS SOBRE MARTÍN FIERRO (15) ---
        { categoria: "Martín Fierro", question: "¿Cuál es el subtítulo del poema 'El Gaucho Martín Fierro' (la primera parte)?", answers: [ { text: "La Vuelta", correct: true }, { text: "Canto del Desarraigo", correct: false }, { text: "El Fin", correct: false }, { text: "Un libro de la vida", correct: false } ] },
        { categoria: "Martín Fierro", question: "¿Quién es el autor de la obra 'El Martín Fierro'?", answers: [ { text: "Domingo Faustino Sarmiento", correct: false }, { text: "Bartolomé Mitre", correct: false }, { text: "Esteban Echeverría", correct: false }, { text: "José Hernández", correct: true } ] },
        { categoria: "Martín Fierro", question: "¿Qué instrumento musical utiliza Fierro para acompañar sus cantos?", answers: [ { text: "El arpa", correct: false }, { text: "La guitarra", correct: true }, { text: "La quena", correct: false }, { text: "El violín", correct: false } ] },
        { categoria: "Martín Fierro", question: "¿A qué se dedica Fierro antes de ser reclutado para la frontera?", answers: [ { text: "Comerciante", correct: false }, { text: "Peón de estancia", correct: false }, { text: "Trabajador libre en el campo", correct: true }, { text: "Soldado del ejército", correct: false } ] },
        { categoria: "Martín Fierro", question: "¿Qué significa el término 'leva' en el contexto de la obra?", answers: [ { text: "La cosecha", correct: false }, { text: "El reclutamiento forzoso", correct: true }, { text: "Una multa por vagancia", correct: false }, { text: "Una fiesta gaucha", correct: false } ] },
        { categoria: "Martín Fierro", question: "¿Quién es el compañero inseparable de Fierro en gran parte de la obra?", answers: [ { text: "Vizcacha", correct: false }, { text: "Picardía", correct: false }, { text: "El sargento Cruz", correct: true }, { text: "El Viejo Vizcacha", correct: false } ] },
        { categoria: "Martín Fierro", question: "¿Por qué Fierro se convierte en 'gaucho matrero' (fugitivo) en la primera parte?", answers: [ { text: "Por robar caballos", correct: false }, { text: "Por matar a un negro en una pulpería", correct: true }, { text: "Por desertar del ejército", correct: false }, { text: "Por negarse a trabajar", correct: false } ] },
        { categoria: "Martín Fierro", question: "¿Qué figura representa la ley injusta y la opresión del gaucho?", answers: [ { text: "El Juez de Paz", correct: true }, { text: "El Comandante de la frontera", correct: false }, { text: "El pulpero", correct: false }, { text: "El gringo", correct: false } ] },
        { categoria: "Martín Fierro", question: "¿Cuál es el nombre de la segunda parte de la obra, publicada en 1879?", answers: [ { text: "La Ida", correct: false }, { text: "La Vuelta de Martín Fierro", correct: true }, { text: "El Retorno del Gaucho", correct: false }, { text: "Martín Fierro: La Paz", correct: false } ] },
        { categoria: "Martín Fierro", question: "¿Qué consejo central da Fierro a sus hijos en la segunda parte?", answers: [ { text: "Busquen la riqueza", correct: false }, { text: "Únanse, porque ésa es la ley primera", correct: true }, { text: "Viajen por el mundo", correct: false }, { text: "Nunca confíen en nadie", correct: false } ] },
        { categoria: "Martín Fierro", question: "¿Cuál es el destino final de Fierro al terminar la obra (la segunda parte)?", answers: [ { text: "Muere en un duelo", correct: false }, { text: "Se queda en la frontera", correct: false }, { text: "Se separa de sus hijos y cambia de nombre", correct: true }, { text: "Vuelve a su rancho original", correct: false } ] },
        { categoria: "Martín Fierro", question: "¿Qué personaje representa la corrupción y la astucia inescrupulosa en la segunda parte?", answers: [ { text: "El Indio", correct: false }, { text: "El Moreno", correct: false }, { text: "Picardía", correct: false }, { text: "El Viejo Vizcacha", correct: true } ] },
        { categoria: "Martín Fierro", question: "¿Qué tipo de estructura estrófica predomina en el Martín Fierro?", answers: [ { text: "Soneto", correct: false }, { text: "Octava Real", correct: false }, { text: "Cuarteta", correct: false }, { text: "Sextina (estrofa de seis versos)", correct: true } ] },
        { categoria: "Martín Fierro", question: "¿Cuál es uno de los temas principales de la obra?", answers: [ { text: "La inmigración europea", correct: false }, { text: "La reivindicación de la figura del gaucho y su crítica social", correct: true }, { text: "El amor imposible", correct: false }, { text: "La guerra civil", correct: false } ] },
        { categoria: "Martín Fierro", question: "¿A qué movimiento literario se adscribe principalmente 'El Martín Fierro'?", answers: [ { text: "El Romanticismo europeo", correct: false }, { text: "El Modernismo", correct: false }, { text: "La Literatura Gauchesca", correct: true }, { text: "El Realismo mágico", correct: false } ] },
    ];

    const categorias = ["La isla desierta", "Cuánto vale una heladera", "Martín Fierro", "Corona"];

    // --- ELEMENTOS DEL DOM ---
    const pantallas = {
        inicio: document.getElementById('pantalla-inicio'),
        juego: document.getElementById('pantalla-juego'),
        final: document.getElementById('pantalla-final'),
    };

    const botones = {
        empezar: document.getElementById('btn-empezar'),
        girarRuleta: document.getElementById('btn-girar-ruleta'),
        jugarOtraVez: document.getElementById('btn-jugar-otra-vez'),
    };

    const elementosJuego = {
        modoJuego: document.getElementById('modo-juego'),
        infoTurno: document.getElementById('info-turno'),
        marcadorJ2: document.getElementById('marcador-j2'),
        puntajeJ1: document.getElementById('puntaje-j1'),
        puntajeJ2: document.getElementById('puntaje-j2'),
        resultadoRuleta: document.getElementById('resultado-ruleta'),
        ruletaImg: document.getElementById('ruleta-img'),
        contenedorRuleta: document.getElementById('contenedor-ruleta'),
        contenedorPregunta: document.getElementById('contenedor-pregunta'),
        categoriaPregunta: document.getElementById('categoria-pregunta'),
        temporizador: document.getElementById('temporizador'),
        textoPregunta: document.getElementById('texto-pregunta'),
        opcionesRespuesta: document.getElementById('opciones-respuesta'),
    };

    const opcionesCorona = document.getElementById('opciones-corona');
    const elementosFinal = {
        mensajeGanador: document.getElementById('mensaje-ganador'),
        puntajeFinal: document.getElementById('puntaje-final'),
        ranking: document.getElementById('ranking-lista'),
    };

    // --- ESTADO DEL JUEGO ---
    let estadoJuego;
    let intervaloTiempo;
    let anguloActual = 0; // Variable para almacenar el ángulo de la ruleta

    // --- FUNCIONES PRINCIPALES ---

    function iniciarJuego() {
        const modo = elementosJuego.modoJuego.value;
        estadoJuego = {
            modo: modo,
            jugadorActual: 1,
            jugadores: {
                1: { nombre: "Jugador 1", puntos: 0 },
                2: { nombre: "Jugador 2", puntos: 0 }
            },
            preguntasRestantes: [...preguntas]
        };

        if (modo === '2') {
            elementosJuego.marcadorJ2.style.display = 'flex'; // Cambiado a flex para que se vea
        } else {
            elementosJuego.marcadorJ2.style.display = 'none';
        }
        
        actualizarMarcador();
        actualizarInfoTurno();
        cambiarPantalla('juego');
        resetearRuleta();
        botones.girarRuleta.disabled = false;
        elementosJuego.contenedorPregunta.classList.add('oculto');
        elementosJuego.contenedorRuleta.classList.remove('oculto');
        elementosJuego.resultadoRuleta.textContent = '';
    }

    function girarRuleta() {
        botones.girarRuleta.disabled = true;
        elementosJuego.resultadoRuleta.textContent = "Girando...";

        const categoriasDisponibles = [...new Set(estadoJuego.preguntasRestantes.map(p => p.categoria))];
        // CORRECCIÓN FINAL: El orden del array AHORA SÍ coincide con el orden visual del CSS (0°, 90°, 180°, 270°).
        // Esto es crucial para que la lógica y lo visual estén sincronizados.
        const categoriasRuleta = ["Cuánto vale una heladera", "Corona", "La isla desierta", "Martín Fierro"];

        
        // Filtra las categorías de la ruleta para que solo se puedan seleccionar las que tienen preguntas
        const categoriasValidas = categoriasRuleta.filter(cat => cat === 'Corona' || categoriasDisponibles.includes(cat));
        
        // Si solo queda 'Corona' y no hay preguntas, el juego termina.
        if (categoriasValidas.length === 0 || (categoriasValidas.length === 1 && categoriasValidas[0] === 'Corona' && categoriasDisponibles.length === 0)) {
            finalizarJuego();
            return;
        }

        const indiceGanador = Math.floor(Math.random() * categoriasValidas.length);
        const categoriaSeleccionada = categoriasValidas[indiceGanador];
        const indiceEnRuletaOriginal = categoriasRuleta.indexOf(categoriaSeleccionada);

        // SOLUCIÓN DEFINITIVA: Array de ángulos que coincide con el orden de 'categoriasRuleta'.
        // Esto asegura que cada sección, incluida "Corona", tenga su ángulo correcto.
        // Los ángulos están calculados para que la sección ganadora quede en la parte SUPERIOR (270°).
        // La fórmula es (270 - angulo_de_la_seccion_en_css).
        // Heladera (0°): 270-0=270. Corona (90°): 270-90=180. Isla (180°): 270-180=90. Fierro (270°): 270-270=0.
        const angulosPorSeccion = [270, 180, 90, 0];

        // Lógica de giro simplificada y corregida
        const vueltasCompletas = 4 * 360; // 4 vueltas completas
        const anguloFinalDeseado = angulosPorSeccion[indiceEnRuletaOriginal];
        const anguloDeGiro = vueltasCompletas + anguloFinalDeseado;
        
        anguloActual += anguloDeGiro; // Acumulamos el giro para que siempre avance

        elementosJuego.ruletaImg.style.transition = 'transform 5s cubic-bezier(0.25, 0.1, 0.25, 1)';
        elementosJuego.ruletaImg.style.transform = `rotate(${anguloActual}deg)`;

        setTimeout(() => resultadoDelGiro(categoriaSeleccionada), 5000); // 5 segundos de animación
    }

    function resetearRuleta() {
        anguloActual = 0;
        elementosJuego.ruletaImg.style.transition = 'none';
        // Se resta la mitad del ángulo de un segmento para alinear el puntero con el centro de la sección visual.
        elementosJuego.ruletaImg.style.transform = 'rotate(0deg)';
    }

    function resultadoDelGiro(categoriaGanadora) {
        let categoriaSeleccionada = categoriaGanadora;
        
        if (categoriaSeleccionada === "Corona") {
            const categoriasDisponibles = [...new Set(estadoJuego.preguntasRestantes.map(p => p.categoria))];
            if (categoriasDisponibles.length === 0) {
                finalizarJuego();
                return;
            }
            elementosJuego.resultadoRuleta.textContent = "¡Corona! Elige una categoría:";
            opcionesCorona.innerHTML = ''; // Limpiar opciones anteriores
            opcionesCorona.classList.remove('oculto');
            
            categoriasDisponibles.forEach(cat => {
                const btnCategoria = document.createElement('button');
                btnCategoria.textContent = cat;
                btnCategoria.onclick = () => {
                    opcionesCorona.classList.add('oculto');
                    opcionesCorona.innerHTML = '';
                    mostrarPregunta(cat);
                };
                opcionesCorona.appendChild(btnCategoria);
            });
            return; // ¡IMPORTANTE! Evita que se ejecute el código de abajo.
        } else {
            elementosJuego.resultadoRuleta.textContent = `Categoría: ${categoriaSeleccionada}`;
            // Esperar un poco antes de mostrar la pregunta para que el jugador lea la categoría
            setTimeout(() => mostrarPregunta(categoriaSeleccionada), 1500);
        }
    }

    function aplicarTema(categoria) {
        // Convertimos el nombre de la categoría a un nombre de clase CSS válido
        const nombreClase = categoria.toLowerCase().replace(/ /g, '-');
        document.body.className = `tema-${nombreClase}`;
    }

    function mostrarPregunta(categoria) {
        elementosJuego.contenedorRuleta.classList.add('oculto'); // Ocultar la ruleta

        const preguntasDeCategoria = estadoJuego.preguntasRestantes.filter(p => p.categoria === categoria);
        
        let pregunta;
        if (preguntasDeCategoria.length > 0) {
            const indicePregunta = Math.floor(Math.random() * preguntasDeCategoria.length);
            pregunta = preguntasDeCategoria[indicePregunta];
            // Eliminar la pregunta para que no se repita, usando la propiedad 'question'
            estadoJuego.preguntasRestantes = estadoJuego.preguntasRestantes.filter(p => p.question !== pregunta.question);
        } else {
            // No hay más preguntas de esa categoría
            document.body.className = ''; // Resetea el tema
            elementosJuego.resultadoRuleta.textContent = `No quedan preguntas de ${categoria}. ¡Pierdes el turno!`;
            setTimeout(cambiarTurno, 2000);
            return;
        }

        elementosJuego.contenedorPregunta.classList.remove('oculto');
        aplicarTema(pregunta.categoria); // Aplicamos el tema
        elementosJuego.categoriaPregunta.textContent = pregunta.categoria;
        elementosJuego.textoPregunta.textContent = pregunta.question; // Usando tu propiedad 'question'
        elementosJuego.opcionesRespuesta.innerHTML = '';

        // Adaptado para funcionar con tu array 'answers'
        pregunta.answers.forEach(answer => {
            const botonOpcion = document.createElement('button');
            botonOpcion.textContent = answer.text;
            botonOpcion.classList.add('btn-opcion');
            // Guardamos la información de si es correcta directamente en el botón
            if (answer.correct) {
                botonOpcion.dataset.correct = "true";
            }
            botonOpcion.onclick = () => verificarRespuesta(botonOpcion);
            elementosJuego.opcionesRespuesta.appendChild(botonOpcion);
        });

        iniciarTemporizador();
    }

    function verificarRespuesta(botonSeleccionado) {
        clearInterval(intervaloTiempo);
        const botonesOpcion = document.querySelectorAll('.btn-opcion');
        botonesOpcion.forEach(b => b.disabled = true);

        if (botonSeleccionado.dataset.correct === "true") {
            botonSeleccionado.classList.add('correcto');
            estadoJuego.jugadores[estadoJuego.jugadorActual].puntos += 10;
            actualizarMarcador();
        } else {
            botonSeleccionado.classList.add('incorrecto');
            // Mostrar cuál era la respuesta correcta
            botonesOpcion.forEach(b => {
                if (b.dataset.correct === "true") {
                    b.classList.add('correcto');
                }
            });
        }

        if (estadoJuego.preguntasRestantes.length === 0) {
            setTimeout(finalizarJuego, 2000);
        } else {
            setTimeout(cambiarTurno, 2000);
        }
    }

    function iniciarTemporizador() {
        let tiempo = 15;
        elementosJuego.temporizador.textContent = tiempo;
        elementosJuego.temporizador.style.color = 'var(--color-secundario)';

        intervaloTiempo = setInterval(() => {
            tiempo--;
            elementosJuego.temporizador.textContent = tiempo;
            if (tiempo <= 5) {
                elementosJuego.temporizador.style.color = 'var(--color-incorrecto)';
            }
            if (tiempo === 0) {
                clearInterval(intervaloTiempo);
                // Se acabó el tiempo, se considera incorrecta
                const botonesOpcion = document.querySelectorAll('.btn-opcion');
                botonesOpcion.forEach(b => b.disabled = true);
                setTimeout(cambiarTurno, 2000);
            }
        }, 1000);
    }

    function cambiarTurno() {
        if (estadoJuego.modo === '2') {
            estadoJuego.jugadorActual = estadoJuego.jugadorActual === 1 ? 2 : 1;
        }
        
        document.body.className = ''; // Resetea el tema al cambiar de turno
        actualizarInfoTurno();
        elementosJuego.contenedorPregunta.classList.add('oculto');
        elementosJuego.contenedorRuleta.classList.remove('oculto');
        botones.girarRuleta.disabled = false;
        elementosJuego.resultadoRuleta.textContent = '';
    }

    function finalizarJuego() {
        let mensajeGanador = "";
        let puntajeFinalTexto = "";

        if (estadoJuego.modo === '1') {
            const puntaje = estadoJuego.jugadores[1].puntos;
            mensajeGanador = `Tu puntaje final es ${puntaje}`;
            guardarRanking("Jugador", puntaje);
        } else {
            const p1 = estadoJuego.jugadores[1];
            const p2 = estadoJuego.jugadores[2];
            puntajeFinalTexto = `${p1.nombre}: ${p1.puntos} puntos | ${p2.nombre}: ${p2.puntos} puntos`;
            if (p1.puntos > p2.puntos) {
                mensajeGanador = `¡Felicidades, ${p1.nombre}! ¡Has ganado!`;
            } else if (p2.puntos > p1.puntos) {
                mensajeGanador = `¡Felicidades, ${p2.nombre}! ¡Has ganado!`;
            } else {
                mensajeGanador = "¡Es un empate!";
            }
            guardarRanking(p1.nombre, p1.puntos);
            guardarRanking(p2.nombre, p2.puntos);
        }

        document.body.className = ''; // Resetea el tema al finalizar
        elementosFinal.mensajeGanador.textContent = mensajeGanador;
        elementosFinal.puntajeFinal.textContent = puntajeFinalTexto;
        mostrarRanking();
        cambiarPantalla('final');
    }

    // --- FUNCIONES AUXILIARES ---

    function cambiarPantalla(nombrePantalla) {
        for (const pantalla in pantallas) {
            pantallas[pantalla].classList.remove('activa');
        }
        pantallas[nombrePantalla].classList.add('activa');
    }

    function actualizarMarcador() {
        elementosJuego.puntajeJ1.textContent = estadoJuego.jugadores[1].puntos;
        elementosJuego.puntajeJ2.textContent = estadoJuego.jugadores[2].puntos;
    }

    function actualizarInfoTurno() {
        elementosJuego.infoTurno.textContent = `Turno de ${estadoJuego.jugadores[estadoJuego.jugadorActual].nombre}`;
    }

    function guardarRanking(nombre, puntaje) {
        const ranking = JSON.parse(localStorage.getItem('rankingTrivia')) || [];
        ranking.push({ nombre, puntaje });
        ranking.sort((a, b) => b.puntaje - a.puntaje);
        const top5 = ranking.slice(0, 5);
        localStorage.setItem('rankingTrivia', JSON.stringify(top5));
    }

    function mostrarRanking() {
        const ranking = JSON.parse(localStorage.getItem('rankingTrivia')) || [];
        elementosFinal.ranking.innerHTML = '';
        if (ranking.length === 0) {
            elementosFinal.ranking.innerHTML = '<li>Aún no hay puntajes guardados.</li>';
        } else {
            ranking.forEach(item => {
                const li = document.createElement('li');
                li.textContent = `${item.nombre} - ${item.puntaje} puntos`;
                elementosFinal.ranking.appendChild(li);
            });
        }
    }

    // --- EVENT LISTENERS ---
    botones.empezar.addEventListener('click', iniciarJuego);
    botones.girarRuleta.addEventListener('click', girarRuleta);
    botones.jugarOtraVez.addEventListener('click', () => {
        // Resetear estado para nueva partida
        elementosJuego.puntajeJ1.textContent = '0';
        elementosJuego.puntajeJ2.textContent = '0';
        cambiarPantalla('inicio');
    });
});
