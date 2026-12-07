contenidoDias[7] = {
  titulo: 'Día 7 · Crucigrama "Nuestros Códigos"',
  iniciar: function(cuerpo) {
    const hora = new Date().getHours();
    let saludo = '¡Buenas noches, mi vida!';
    if (hora >= 5 && hora < 12) {
      saludo = '¡Buenos días, mi vida!';
    } else if (hora >= 12 && hora < 19) {
      saludo = '¡Buenas tardes, mi vida!';
    }

    const mapa = new Array(
      '000000000A0',
      '000000000G0',
      '000000MORAT',
      '000000000C0',
      '000000000H0',
      '00OBSESION0',
      '00000P00000',
      '000ENERO000',
      '00000E00000'
    );

    const numeros = {
      '5-2': '1',
      '0-9': '2',
      '7-3': '3',
      '5-5': '4',
      '2-6': '5'
    };

    cuerpo.innerHTML = `
      <div style="background:#fffdf9; padding:18px; border-left:3px solid #b88b4a; font-family:'Playfair Display', serif; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
        <p style="font-size:1.15rem; font-weight:700; color:#4f7a0f; margin-top:0; margin-bottom:10px;">
          ${saludo}
        </p>
        <p style="font-size:1.02rem; color:#1a1a1a; margin-top:0; line-height:1.55;">
          ¡Cumplimos nuestra primera semana juntos en este calendario! Hoy toca desempolvar nuestra memoria y nuestros códigos secretos. Completa este mini crucigrama con 5 palabras que solo tú y yo entendemos a la perfección.
        </p>
        <p style="font-size:0.92rem; color:#4f7a0f; font-weight:600; margin-bottom:14px;">
          Cuando todas las casillas se pongan verdes, desbloquearás tu séptima letra.
        </p>

        <div id="cruci7-grid" style="display:grid; grid-template-columns:repeat(11, 1fr); gap:2px; max-width:380px; margin:0 auto 14px auto; background:#121212; padding:5px; border-radius:6px; border:1px solid #b88b4a;"></div>

        <button id="btn-check7" style="margin-bottom:14px; padding:10px 20px; background:#4f7a0f; color:#e5c158; border:1px solid #e5c158; border-radius:6px; font-family:'Cinzel', serif; font-size:0.88rem; cursor:pointer; letter-spacing:1px;">
          Verificar respuestas
        </button>
        <p id="cruci7-aviso" style="display:none; color:#a93226; font-family:'Montserrat', sans-serif; font-size:0.85rem; font-weight:600; margin:0 0 12px 0;">
          Aún hay casillas vacías o letras por corregir (las correctas se ponen verdes).
        </p>

        <div style="text-align:left; font-family:'Montserrat', sans-serif; font-size:0.84rem; background:#f2ece1; padding:14px; border-radius:6px; border:1px solid #d5cbb8; line-height:1.55;">
          <p style="margin:0 0 6px 0; font-weight:700; color:#4f7a0f;">Horizontales:</p>
          <ul style="margin:0 0 10px 0; padding-left:18px;">
            <li><strong>1.</strong> Película que me recomendaste demasiado y que hasta el día de hoy nunca vi. (8 letras)</li>
            <li><strong>3.</strong> El mes en el que me confesaste que yo te gustaba. (5 letras)</li>
            <li><strong>5.</strong> Banda que nos gusta a los dos. (5 letras)</li>
          </ul>
          <p style="margin:0 0 6px 0; font-weight:700; color:#4f7a0f;">Verticales:</p>
          <ul style="margin:0; padding-left:18px;">
            <li><strong>2.</strong> Palabra que usábamos para decir que algo estaba muy abajo o pequeño. (6 letras)</li>
            <li><strong>4.</strong> El nombre que le ponías a casi todo. (4 letras)</li>
          </ul>
        </div>
      </div>

      <div id="cruci7-exito" style="display:none; margin-top:18px; background:#fffdf9; padding:22px; border-left:3px solid #b88b4a; font-family:'Playfair Display', serif; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
        <p style="font-size:1.1rem; color:#1a1a1a; margin-top:0; line-height:1.6;">
          <strong>¡Excelente memoria, mi vida!</strong> Definitivamente nadie más en el mundo podría haber resuelto este crucigrama (y prometo algún día por fin ver 'Obsesión' contigo).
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

    const gridEl = document.getElementById('cruci7-grid');
    const inputs = new Array();

    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 11; c++) {
        const letraCorrecta = mapa[r].charAt(c);
        const celda = document.createElement('div');
        celda.style.cssText = 'position:relative; aspect-ratio:1/1;';

        if (letraCorrecta === '0') {
          celda.style.background = '#1c1c1c';
        } else {
          const num = numeros[r + '-' + c];
          if (num) {
            const tag = document.createElement('span');
            tag.innerText = num;
            tag.style.cssText = 'position:absolute; top:1px; left:2px; font-size:0.55rem; font-weight:700; color:#4f7a0f; pointer-events:none; z-index:2;';
            celda.appendChild(tag);
          }

          const inp = document.createElement('input');
          inp.type = 'text';
          inp.maxLength = 1;
          inp.autocomplete = 'off';
          inp.dataset.sol = letraCorrecta;
          inp.style.cssText = 'width:100%; height:100%; border:none; border-radius:2px; background:#f2ece1; color:#1a1a1a; text-align:center; font-family:Montserrat,sans-serif; font-weight:700; font-size:0.95rem; text-transform:uppercase; padding:0; outline:none;';

          inp.oninput = () => {
            const val = inp.value.trim().toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
            inp.value = val;
            if (val === inp.dataset.sol) {
              inp.style.background = '#4f7a0f';
              inp.style.color = '#e5c158';
            } else {
              inp.style.background = '#f2ece1';
              inp.style.color = '#1a1a1a';
            }
            comprobar();
          };

          celda.appendChild(inp);
          inputs.push(inp);
        }
        gridEl.appendChild(celda);
      }
    }

    function comprobar() {
      if (inputs.every(i => i.value === i.dataset.sol)) {
        document.getElementById('cruci7-aviso').style.display = 'none';
        document.getElementById('btn-check7').style.display = 'none';
        inputs.forEach(i => i.readOnly = true);
        const exito = document.getElementById('cruci7-exito');
        exito.style.display = 'block';
        exito.scrollIntoView({ behavior: 'smooth' });
        return true;
      }
      return false;
    }

    document.getElementById('btn-check7').onclick = () => {
      if (!comprobar()) {
        document.getElementById('cruci7-aviso').style.display = 'block';
      }
    };
  }
};
