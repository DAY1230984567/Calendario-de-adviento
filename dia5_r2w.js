contenidoDias[5] = {
  titulo: 'Día 5 · Puzle de Nuestro Recuerdo',
  iniciar: function(cuerpo) {
    const urlImagen = 'foto5.jpeg';
    const tamano = 94;
    let estado = new Array(8, 0, 2, 3, 1, 5, 6, 4, 7);
    let resuelto = false;

    cuerpo.innerHTML = `
      <div style="background:#fffdf9; padding:20px; border-left:3px solid #b88b4a; font-family:'Playfair Display', serif; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
        <p style="font-size:1.05rem; color:#1a1a1a; margin-top:0; line-height:1.6;">
          ¡Buenas noches, mi vida! Hoy te traje un reto visual para calentar un poco la mente. Desliza las piezas hasta ordenar por completo la imagen escondida (formato 3x3).
        </p>
        <p style="font-size:0.98rem; color:#4f7a0f; font-weight:600; margin-bottom:14px;">
          Tómate tu tiempo, ten paciencia y cuando logres armarla, desbloquearás tu siguiente pieza del misterio. ¡Mucho éxito!
        </p>
        <div id="puzzle5-tablero" style="display:grid; grid-template-columns:repeat(3, ${tamano}px); grid-template-rows:repeat(3, ${tamano}px); gap:3px; width:fit-content; margin:0 auto; background:#121212; padding:5px; border-radius:6px; border:1px solid #b88b4a; user-select:none;"></div>
        <p style="font-size:0.8rem; color:#666; margin-top:8px; margin-bottom:0;">Toca una pieza junto al cuadro oscuro para deslizarla</p>
      </div>

      <div id="puzzle5-exito" style="display:none; margin-top:18px; background:#fffdf9; padding:22px; border-left:3px solid #b88b4a; font-family:'Playfair Display', serif; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
        <p style="font-size:1.1rem; color:#1a1a1a; margin-top:0; line-height:1.6;">
          <strong>Perdón por los errores, pero ya ahora sí pudiste unir las piezas... ¡Lo lograste!</strong> Sabía que ningún desorden te iba a ganar.
        </p>
        <p style="font-size:1rem; color:#1a1a1a; margin-bottom:12px;">
          Aquí tienes tu quinta recompensa del calendario:
        </p>
        <div style="background:#4f7a0f; color:#e5c158; padding:14px; border-radius:6px; margin:14px 0; border:1px solid #e5c158; font-family:'Cinzel', serif;">
          <span style="font-size:0.95rem; display:block; color:#f2ece1;">Tu letra de hoy es:</span>
          <strong style="font-size:2.4rem; letter-spacing:3px;">E</strong>
        </div>
        <p style="margin-bottom:0; font-style:italic; font-size:1.05rem;">Guárdala muy bien junto a las anteriores. ¡Te amo muchísimo, nos vemos mañana en el Día 6!</p>
      </div>
    `;

    const tablero = document.getElementById('puzzle5-tablero');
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
      estado.forEach((pieza, idx) => {
        const celda = document.createElement('div');
        celda.style.width = tamano + 'px';
        celda.style.height = tamano + 'px';
        celda.style.borderRadius = '3px';
        if (pieza === 8 && !resuelto) {
          celda.style.backgroundColor = '#1c1c1c';
        } else {
          const fila = Math.floor(pieza / 3);
          const col = pieza % 3;
          celda.style.backgroundImage = `url('${imagenFinal}')`;
          celda.style.backgroundSize = `${tamano * 3}px ${tamano * 3}px`;
          celda.style.backgroundPosition = `-${col * tamano}px -${fila * tamano}px`;
          celda.style.cursor = resuelto ? 'default' : 'pointer';
          if (!resuelto) {
            celda.onclick = () => {
              const vacioIdx = estado.indexOf(8);
              if ((Math.floor(idx / 3) === Math.floor(vacioIdx / 3) && Math.abs(idx - vacioIdx) === 1) || Math.abs(idx - vacioIdx) === 3) {
                const temp = estado[idx];
                estado[idx] = estado[vacioIdx];
                estado[vacioIdx] = temp;
                if (estado.every((val, i) => val === i)) {
                  resuelto = true;
                  dibujar();
                  const ex = document.getElementById('puzzle5-exito');
                  ex.style.display = 'block';
                  ex.scrollIntoView({ behavior: 'smooth' });
                } else {
                  dibujar();
                }
              }
            };
          }
        }
        tablero.appendChild(celda);
      });
    }
  }
};
