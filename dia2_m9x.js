contenidoDias[2] = {
  titulo: 'Día 2 · Sopa de Letras',
  iniciar: function(cuerpo) {
    const matriz = new Array(
      new Array('C','A','M','A','C','H','O','P','L','M','Q','W'),
      new Array('V','E','L','A','S','C','O','R','E','N','I','S'),
      new Array('M','N','T','Y','B','L','O','I','P','R','K','A'),
      new Array('D','F','G','H','J','K','L','N','Z','X','C','N'),
      new Array('V','B','N','M','Q','W','E','S','R','T','Y','C'),
      new Array('D','A','Y','A','N','A','U','I','O','P','A','H'),
      new Array('S','D','F','G','H','J','K','L','Z','X','C','E'),
      new Array('V','B','G','O','M','E','Z','N','M','Q','W','Z'),
      new Array('E','R','T','Y','U','I','O','P','E','P','E','A'),
      new Array('S','D','F','Y','O','H','A','N','G','H','J','K'),
      new Array('L','Z','X','C','V','B','N','M','Q','W','E','R'),
      new Array('T','Y','U','I','O','P','D','A','V','I','D','A')
    );

    const soluciones = {
      'CAMACHO': new Array('0-0','0-1','0-2','0-3','0-4','0-5','0-6'),
      'VELASCO': new Array('1-0','1-1','1-2','1-3','1-4','1-5','1-6'),
      'ENIS':    new Array('1-8','1-9','1-10','1-11'),
      'PRINS':   new Array('0-7','1-7','2-7','3-7','4-7'),
      'SANCHEZ': new Array('1-11','2-11','3-11','4-11','5-11','6-11','7-11'),
      'DAYANA':  new Array('5-0','5-1','5-2','5-3','5-4','5-5'),
      'GOMEZ':   new Array('7-2','7-3','7-4','7-5','7-6'),
      'PEPE':    new Array('8-7','8-8','8-9','8-10'),
      'YOHAN':   new Array('9-3','9-4','9-5','9-6','9-7'),
      'DAVID':   new Array('11-6','11-7','11-8','11-9','11-10')
    };

    let encontradas = new Set();
    let seleccion = new Array();

    cuerpo.innerHTML = `
      <p style="font-family:'Playfair Display', serif; font-size:1.05rem; color:#1a1a1a; margin-top:0;">
        Hoy toca buscar lo más importante de este calendario: <strong>nosotros</strong>. Encuentra nuestros nombres, apellidos y apodos escondidos en el tablero para desbloquear tu segunda letra.
      </p>
      <div style="display:inline-block; background:#4f7a0f; color:#e5c158; padding:6px 16px; border-radius:20px; font-family:'Cinzel', serif; font-size:0.9rem; margin-bottom:14px; border:1px solid #b88b4a;">
        Palabras encontradas: <span id="sopa2-contador">0</span> / 10
      </div>
      <div id="sopa2-grid" style="display:grid; grid-template-columns:repeat(12, 1fr); gap:3px; max-width:420px; margin:0 auto; background:#121212; padding:6px; border-radius:6px; user-select:none;"></div>
      <p style="font-size:0.8rem; color:#666; margin-top:8px;">Toca todas las letras de una palabra para marcarla</p>
      <div id="sopa2-exito" style="display:none; margin-top:18px; background:#fffdf9; padding:18px; border-left:3px solid #b88b4a; font-family:'Playfair Display', serif;">
        <p style="font-size:1.1rem; color:#1a1a1a; margin-top:0;"><strong>¡Reto superado, mi vida!</strong> Encontraste todas las piezas que forman quienes somos. Guarda muy bien tu recompensa de hoy:</p>
        <div style="background:#4f7a0f; color:#e5c158; padding:14px; border-radius:6px; margin:14px 0; border:1px solid #e5c158; font-family:'Cinzel', serif;">
          <span style="font-size:0.95rem; display:block; color:#f2ece1;">Tu letra de hoy es:</span>
          <strong style="font-size:2.4rem; letter-spacing:3px;">O</strong>
        </div>
        <p style="margin-bottom:0; font-style:italic; font-size:1.05rem;">¡Te amo! Nos vemos mañana en el Día 3.</p>
      </div>
    `;

    const gridEl = document.getElementById('sopa2-grid');

    matriz.forEach((fila, r) => {
      fila.forEach((letra, c) => {
        const btn = document.createElement('div');
        btn.innerText = letra;
        btn.dataset.pos = r + '-' + c;
        btn.style.cssText = 'aspect-ratio:1/1; background:#f2ece1; color:#1a1a1a; font-family:Montserrat,sans-serif; font-weight:600; font-size:0.9rem; display:flex; align-items:center; justify-content:center; border-radius:3px; cursor:pointer; transition:all 0.15s;';
        
        btn.onclick = () => {
          const idx = seleccion.indexOf(btn);
          if (idx > -1) {
            seleccion.splice(idx, 1);
            btn.style.background = btn.dataset.fija === 'true' ? '#4f7a0f' : '#f2ece1';
            btn.style.color = btn.dataset.fija === 'true' ? '#e5c158' : '#1a1a1a';
          } else {
            seleccion.push(btn);
            btn.style.background = '#e5c158';
            btn.style.color = '#121212';
          }

          const coordsSel = seleccion.map(b => b.dataset.pos).sort().join(',');
          for (const [palabra, coords] of Object.entries(soluciones)) {
            if (!encontradas.has(palabra) && coordsSel === coords.slice().sort().join(',')) {
              encontradas.add(palabra);
              seleccion.forEach(b => {
                b.dataset.fija = 'true';
                b.style.background = '#4f7a0f';
                b.style.color = '#e5c158';
                b.style.boxShadow = 'inset 0 0 0 1px #e5c158';
              });
              seleccion = new Array();
              document.getElementById('sopa2-contador').innerText = encontradas.size;

              if (encontradas.size === 10) {
                const exito = document.getElementById('sopa2-exito');
                exito.style.display = 'block';
                exito.scrollIntoView({ behavior: 'smooth' });
              }
              break;
            }
          }
        };
        gridEl.appendChild(btn);
      });
    });
  }
};
