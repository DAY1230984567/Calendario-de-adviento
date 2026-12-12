contenidoDias[11] = {
  titulo: 'Día 11 · El Camino Hacia Ti',
  iniciar: function(cuerpo) {
    const hora = new Date().getHours();
    let saludo = '¡Buenas noches, mi vida!';
    if (hora >= 5 && hora < 12) {
      saludo = '¡Buenos días, mi vida!';
    } else if (hora >= 12 && hora < 19) {
      saludo = '¡Buenas tardes, mi vida!';
    }

    const mapa = new Array(
      new Array(0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0),
      new Array(1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0),
      new Array(0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0),
      new Array(0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1),
      new Array(0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0),
      new Array(0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0),
      new Array(0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0),
      new Array(1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0),
      new Array(0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1),
      new Array(0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1),
      new Array(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2)
    );

    let posR = 0;
    let posC = 0;
    let rastro = new Set(['0-0']);
    let ganado = false;

    cuerpo.innerHTML = `
      <div style="background:#fffdf9; padding:20px; border-left:3px solid #b88b4a; font-family:'Playfair Display', serif; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
        <p style="font-size:1.15rem; font-weight:700; color:#4f7a0f; margin-top:0; margin-bottom:10px;">
          ${saludo}
        </p>
        <p style="font-size:1.05rem; color:#1a1a1a; margin-top:0; line-height:1.6;">
          Ya pasamos los primeros 10 días del calendario y hoy quiero proponerte un reto diferente.
        </p>
        <p style="font-size:0.98rem; color:#4f7a0f; font-weight:600; margin-bottom:14px;">
          Dicen que todos los caminos llevan a donde queremos estar, pero hoy vas a tener que encontrar el correcto. Guía el camino desde donde estás (<strong>YO</strong>) hasta llegar a mí (<strong>TÚ</strong>) sin chocar con ningún muro.
        </p>

        <div id="lab11-grid" style="display:grid; grid-template-columns:repeat(11, 1fr); gap:2px; max-width:350px; margin:0 auto; background:#121212; padding:6px; border-radius:6px; border:1px solid #b88b4a; user-select:none;"></div>

        <div style="display:grid; grid-template-columns:repeat(3, 56px); gap:8px; justify-content:center; margin-top:16px;">
          <div></div>
          <button type="button" id="btn-up11" style="height:48px; background:#4f7a0f; color:#e5c158; border:1px solid #e5c158; border-radius:8px; font-size:1.25rem; cursor:pointer;">▲</button>
          <div></div>
          <button type="button" id="btn-left11" style="height:48px; background:#4f7a0f; color:#e5c158; border:1px solid #e5c158; border-radius:8px; font-size:1.25rem; cursor:pointer;">◀</button>
          <button type="button" id="btn-down11" style="height:48px; background:#4f7a0f; color:#e5c158; border:1px solid #e5c158; border-radius:8px; font-size:1.25rem; cursor:pointer;">▼</button>
          <button type="button" id="btn-right11" style="height:48px; background:#4f7a0f; color:#e5c158; border:1px solid #e5c158; border-radius:8px; font-size:1.25rem; cursor:pointer;">▶</button>
        </div>
        <p style="font-size:0.8rem; color:#666; margin-top:8px; margin-bottom:0;">Usa las flechas para avanzar hasta llegar a <strong>TÚ</strong></p>
      </div>

      <div id="lab11-exito" style="display:none; margin-top:18px; background:#fffdf9; padding:22px; border-left:3px solid #b88b4a; font-family:'Playfair Display', serif; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
        <p style="font-size:1.1rem; color:#1a1a1a; margin-top:0; line-height:1.6;">
          <strong>¡Llegaste!</strong> Sabía que no importa qué tan enredado esté el camino o qué tan lejos estemos, siempre vas a encontrar la forma de llegar hasta mí.
        </p>
        <p style="font-size:1rem; color:#1a1a1a; margin-bottom:12px;">
          Aquí tienes tu undécima pieza del misterio:
        </p>
        <div style="background:#4f7a0f; color:#e5c158; padding:14px; border-radius:6px; margin:14px 0; border:1px solid #e5c158; font-family:'Cinzel', serif;">
          <span style="font-size:0.95rem; display:block; color:#f2ece1;">Tu letra de hoy es:</span>
          <strong style="font-size:2.4rem; letter-spacing:3px;">N</strong>
        </div>
        <p style="margin-bottom:0; font-style:italic; font-size:1.05rem;">Guárdala muy bien junto a las otras diez. ¡Te amo muchísimo, nos vemos mañana en el Día 12!</p>
      </div>
    `;

    const gridEl = document.getElementById('lab11-grid');

    function dibujar() {
      gridEl.innerHTML = '';
      for (let r = 0; r < 11; r++) {
        for (let c = 0; c < 11; c++) {
          const celda = document.createElement('div');
          celda.style.cssText = 'aspect-ratio:1/1; border-radius:2px; display:flex; align-items:center; justify-content:center; font-family:Montserrat,sans-serif; font-weight:700; font-size:0.65rem;';

          const tipo = mapa[r][c];
          if (r === posR && c === posC) {
            celda.style.background = '#4f7a0f';
            celda.style.color = '#e5c158';
            celda.style.boxShadow = 'inset 0 0 0 1px #e5c158';
            celda.innerText = 'YO';
          } else if (tipo === 2) {
            celda.style.background = '#e5c158';
            celda.style.color = '#121212';
            celda.innerText = 'TÚ';
          } else if (tipo === 1) {
            celda.style.background = '#1c1c1c';
          } else {
            celda.style.background = rastro.has(r + '-' + c) ? '#e6d8b8' : '#f2ece1';
          }
          gridEl.appendChild(celda);
        }
      }
    }

    function mover(dr, dc) {
      if (ganado) return;
      const nr = posR + dr;
      const nc = posC + dc;
      if (nr >= 0 && nr < 11 && nc >= 0 && nc < 11 && mapa[nr][nc] !== 1) {
        posR = nr;
        posC = nc;
        rastro.add(posR + '-' + posC);
        dibujar();

        if (mapa[posR][posC] === 2) {
          ganado = true;
          const exito = document.getElementById('lab11-exito');
          exito.style.display = 'block';
          exito.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }

    document.getElementById('btn-up11').onclick = () => mover(-1, 0);
    document.getElementById('btn-down11').onclick = () => mover(1, 0);
    document.getElementById('btn-left11').onclick = () => mover(0, -1);
    document.getElementById('btn-right11').onclick = () => mover(0, 1);

    dibujar();
  }
};
