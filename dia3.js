contenidoDias[3] = {
  titulo: 'Día 3 · ¿Qué tanto me conoces?',
  iniciar: function(cuerpo) {
    const preguntas = new Array(
      {
        q: '1. Empecemos por lo básico para no fallar... ¿Cuándo es mi cumpleaños?',
        opciones: new Array('a) 10 de abril', 'b) 10 de mayo', 'c) 10 de marzo', 'd) 12 de marzo'),
        correcta: 2
      },
      {
        q: '2. Si tuviera que elegir un color que simplemente me encanta, ¿cuál es mi color favorito?',
        opciones: new Array('a) Azul cielo', 'b) Cian', 'c) Verde menta', 'd) Turquesa'),
        correcta: 1
      },
      {
        q: '3. Ojo, pregunta trampa: una cosa es mi color favorito y otra muy distinta el que más me gusta usar. ¿Cuál es mi color favorito para vestir?',
        opciones: new Array('a) Negro', 'b) Beige', 'c) Azul oscuro', 'd) Café'),
        correcta: 3
      },
      {
        q: '4. Imagina que tengo mucha hambre y puedo pedir lo que sea. ¿Cuál es mi comida favorita?',
        opciones: new Array('a) Bandeja paisa', 'b) Caldo de costilla', 'c) Ajiaco', 'd) Sancocho'),
        correcta: 1
      },
      {
        q: '5. Y para cerrar con algo dulce... ¿Cuál es mi postre favorito?',
        opciones: new Array('a) Torta de chocolate', 'b) Helado de vainilla', 'c) Arroz con leche', 'd) Cualquier cosa que tenga azúcar'),
        correcta: 3
      }
    );

    let actual = 0;

    function mostrarPregunta() {
      const p = preguntas[actual];
      cuerpo.innerHTML = `
        <p style="font-family:'Playfair Display', serif; font-size:1rem; color:#1a1a1a; margin-top:0;">
          Hoy toca poner a prueba tu memoria, mi vida. Responde estas 5 preguntas sobre mí. Si aciertas todas (o si te doy una segunda oportunidad por ser tú), desbloquearás la tercera letra del calendario.
        </p>
        <div style="display:inline-block; background:#4f7a0f; color:#e5c158; padding:5px 15px; border-radius:20px; font-family:'Cinzel', serif; font-size:0.85rem; margin-bottom:16px; border:1px solid #b88b4a;">
          Pregunta ${actual + 1} de 5
        </div>
        <div style="background:#fffdf9; padding:20px; border-left:3px solid #b88b4a; text-align:left; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
          <p style="font-family:'Playfair Display', serif; font-size:1.1rem; font-weight:700; color:#1a1a1a; margin-top:0; margin-bottom:16px;">
            ${p.q}
          </p>
          <div id="trivia3-opciones" style="display:flex; flex-direction:column; gap:10px;"></div>
        </div>
      `;

      const contOpciones = document.getElementById('trivia3-opciones');
      p.opciones.forEach((textoOp, idx) => {
        const btn = document.createElement('button');
        btn.innerText = textoOp;
        btn.style.cssText = 'width:100%; text-align:left; padding:12px 16px; background:#f2ece1; color:#1a1a1a; border:1px solid #b88b4a; border-radius:5px; font-family:Montserrat,sans-serif; font-size:0.95rem; font-weight:500; cursor:pointer; transition:all 0.2s;';
        btn.onclick = () => responder(idx);
        contOpciones.appendChild(btn);
      });
    }

    function responder(indiceElegido) {
      if (indiceElegido === preguntas[actual].correcta) {
        actual++;
        if (actual < preguntas.length) {
          mostrarPregunta();
        } else {
          cuerpo.innerHTML = `
            <div style="background:#fffdf9; padding:22px; border-left:3px solid #b88b4a; font-family:'Playfair Display', serif; text-align:center;">
              <p style="font-size:1.1rem; color:#1a1a1a; margin-top:0; line-height:1.6;">
                <strong>¡Prueba superada!</strong> Me queda claro que sí me prestas atención (o al menos tuviste muy buena puntería hoy). Aquí tienes tu recompensa del día:
              </p>
              <div style="background:#4f7a0f; color:#e5c158; padding:14px; border-radius:6px; margin:16px 0; border:1px solid #e5c158; font-family:'Cinzel', serif;">
                <span style="font-size:0.95rem; display:block; color:#f2ece1;">Tu letra de hoy es:</span>
                <strong style="font-size:2.4rem; letter-spacing:3px;">M</strong>
              </div>
              <p style="margin-bottom:0; font-style:italic; font-size:1.05rem;">¡Guárdala bien! Te amo muchísimo, nos vemos mañana en el Día 4.</p>
            </div>
          `;
        }
      } else {
        cuerpo.innerHTML = `
          <div style="background:#fffdf9; padding:24px; border-left:3px solid #a93226; text-align:center; font-family:'Playfair Display', serif;">
            <p style="font-size:1.25rem; font-weight:700; color:#a93226; margin-top:0;">¡Ups! Esa no era 😅</p>
            <p style="font-size:1.05rem; color:#1a1a1a;">Como eres tú, te doy una segunda oportunidad... pero tienes que volver a empezar desde la primera pregunta.</p>
            <button id="btn-reintentar3" style="margin-top:12px; padding:12px 24px; background:#4f7a0f; color:#e5c158; border:1px solid #e5c158; border-radius:6px; font-family:'Cinzel', serif; font-size:0.95rem; cursor:pointer; letter-spacing:1px;">
              Volver a intentar
            </button>
          </div>
        `;
        document.getElementById('btn-reintentar3').onclick = () => {
          actual = 0;
          mostrarPregunta();
        };
      }
    }

    mostrarPregunta();
  }
};
