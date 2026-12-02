contenidoDias[7] = {
  titulo: 'Día 7 · Rompecabezas Especial',
  iniciar: function(cuerpo) {
    const urlImagen = 'foto7.jpeg';
    const cols = 3;
    const filas = 4;
    const anchoPieza = 92;
    const altoPieza = 82;

    let orden = new Array(5, 10, 2, 8, 0, 11, 4, 7, 1, 9, 3, 6);
    let seleccionada = -1;
    let resuelto = false;

    cuerpo.innerHTML = `
      <div style="background:#fffdf9; padding:20px; border-left:3px solid #b88b4a; font-family:'Playfair Display', serif; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
        <p style="font-size:1.05rem; color:#1a1a1a; margin-top:0; line-height:1.6;">
          ¡Cumplimos nuestra primera semana juntos en este calendario, mi vida! Hoy te traje un rompecabezas de una imagen muy especial que me saca una sonrisa cada vez que la veo.
        </p>
        <p style="font-size:0.98rem; color:#4f7a0f; font-weight:600; margin-bottom:14px;">
          Une todas las piezas con calma (sin hacer trampa) y cuando la imagen esté completa, desbloquearás tu séptima letra. ¡A armar!
        </p>

        <div id="puzzle7-tablero" style="display:grid; grid-template-columns:repeat(${cols}, ${anchoPieza}px); grid-template-rows:repeat(${filas}, ${altoPieza}px); gap:3px; width:fit-content; margin:0 auto; background:#121212; padding:5px; border-radius:6px; border:1px solid #b88b4a; user-select:none;"></div>
        <p style="font-size:0.8rem; color:#666; margin-top:8px; margin-bottom:0;">Toca una pieza y luego otra para intercambiarlas de lugar</p>
      </div>

      <div id="puzzle7-exito" style="display:none; margin-top:18px; background:#fffdf9; padding:22px; border-left:3px solid #b88b4a; font-family:'Playfair Display', serif; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
        <p style="font-size:1.1rem; color:#1a1a1a; margin-top:0; line-height:1.6;">
          <strong>¡Lo armaste perfecto!</strong> Así como encaja cada pieza de esa foto, así encajas tú en mi vida y en mis días.
        </p>
        <p style="font-size:1rem; color:#1a1a1a; margin-bottom:12px;">
          Aquí tienes tu séptima recompensa del calendario:
        </p>
        <div style="background:#4f7a0f; color:#e5c158; padding:14px; border-radius:6px; margin:14px 0; border:1px solid #e5c158; font-family:'Cinzel', serif;">
          <span style="font-size:0.95rem; display:block; color:#f2ece1;">Tu letra de hoy es:</span>
          <strong style="font-size:2.4rem; letter-spacing:3px;">I</strong>
        </div>
        <p style="margin-bottom:0; font-style:italic; font-size:1.05rem;">Anótala bien junto a las otras seis. ¡Te amo muchísimo, nos vemos mañana en el Día 8!</p>
      </div>
    `;

    const tablero = document.getElementById('puzzle7-tablero');
    const imgTest = new Image();
    let imagenFinal = urlImagen;
    imgTest.onerror = () => {
      imagenFinal = 'https://unsplash.com';
      dibujar();
    };
    imgTest.onload = () => dibujar();
    imgTest.src = urlImagen;

    function dibujar() {
      tablero.innerHTML = '';
      orden.forEach((piezaReal, idxActual) => {
        const celda = document.createElement('div');
        const fila = Math.floor(piezaReal / cols);
        const col = piezaReal % cols;

        celda.style.width = anchoPieza + 'px';
        celda.style.height = altoPieza + 'px';
        celda.style.backgroundImage = `url('${imagenFinal}')`;
        celda.style.backgroundSize = `${anchoPieza * cols}px ${altoPieza * filas}px`;
        celda.style.backgroundPosition = `-${col * anchoPieza}px -${fila * altoPieza}px`;
        celda.style.borderRadius = '2px';
        celda.style.cursor = resuelto ? 'default' : 'pointer';
        celda.style.transition = 'transform 0.15s, box-shadow 0.15s';

        if (seleccionada === idxActual && !resuelto) {
          celda.style.boxShadow = 'inset 0 0 0 3px #e5c158';
          celda.style.transform = 'scale(0.95)';
        }

        if (!resuelto) {
          celda.onclick = () => tocarPieza(idxActual);
        }
        tablero.appendChild(celda);
      });
    }

    function tocarPieza(idx) {
      if (seleccionada === -1) {
        seleccionada = idx;
        dibujar();
      } else if (seleccionada === idx) {
        seleccionada = -1;
        dibujar();
      } else {
        const temp = orden[seleccionada];
        orden[seleccionada] = orden[idx];
        orden[idx] = temp;
        seleccionada = -1;

        if (orden.every((val, i) => val === i)) {
          resuelto = true;
          dibujar();
          const exito = document.getElementById('puzzle7-exito');
          exito.style.display = 'block';
          exito.scrollIntoView({ behavior: 'smooth' });
        } else {
          dibujar();
        }
      }
    }
  }
};
