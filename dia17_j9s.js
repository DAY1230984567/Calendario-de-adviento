contenidoDias[17] = {
  titulo: 'Día 17 · Arquitectos en Minecraft (Nuestra Casa)',
  iniciar: function(cuerpo) {
    const hora = new Date().getHours();
    let saludo = '¡Buenas noches, mi vida!';
    if (hora >= 5 && hora < 12) {
      saludo = '¡Buenos días, mi vida!';
    } else if (hora >= 12 && hora < 19) {
      saludo = '¡Buenas tardes, mi vida!';
    }

    const claveSecreta = 'MINECRAFT';

    cuerpo.innerHTML = `
      <div style="background:#fffdf9; padding:22px; border-left:3px solid #b88b4a; font-family:'Playfair Display', serif; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
        <p style="font-size:1.15rem; font-weight:700; color:#4f7a0f; margin-top:0; margin-bottom:10px;">
          ${saludo}
        </p>
        <p style="font-size:1.05rem; color:#1a1a1a; margin-top:0; line-height:1.6;">
          Hoy dejamos los acertijos de papel y nos vamos directo a <strong>Minecraft</strong> porque te tengo una misión de construcción.
        </p>
        
        <div style="background:#f2ece1; padding:16px; border-radius:8px; margin:16px 0; border:1px solid #d5cbb8; text-align:left; line-height:1.6;">
          <p style="margin:0 0 8px 0; font-family:'Cinzel', serif; font-size:0.88rem; color:#4f7a0f; font-weight:700; letter-spacing:1px;">
            ⛏️ Tu reto de hoy:
          </p>
          <p style="margin:0 0 10px 0;">
            Tienes que construir <strong>nuestra casa perfecta en el juego</strong>, esa casita donde te gustaría que viviéramos juntos (puedes hacerlo en modo Creativo o Supervivencia, tú eliges).
          </p>
          <p style="margin:0 0 6px 0; font-weight:700; color:#1a1a1a; font-size:0.95rem;">Requisitos obligatorios de la casa:</p>
          <ol style="margin:0; padding-left:20px; font-size:0.95rem;">
            <li style="margin-bottom:5px;">Tiene que tener espacio para los dos (camas juntas o cuarto compartido, obvio).</li>
            <li style="margin-bottom:5px;">Incluye algún detalle en <strong>color cian y color café</strong> (para que tenga mi toque).</li>
            <li>Ponle algún detalle especial pensado para mí (un jardín con flores, una mascota, un cofre con regalos, un cartel con nuestros nombres o un mirador).</li>
          </ol>
        </div>

        <p style="font-size:1rem; font-weight:600; color:#1a1a1a; margin-bottom:14px;">
          Cuando termines la obra, mándame fotos o un mini video haciéndome el <em>'house tour'</em>. En cuanto me muestres nuestro nuevo hogar, te daré la clave para desbloquear tu letra de hoy. ¡A construir!
        </p>

        <div id="mision17-form" style="display:flex; flex-direction:column; gap:10px; max-width:320px; margin:0 auto;">
          <input type="text" id="mision17-input" placeholder="Ingresa la contraseña secreta..." style="padding:12px 14px; border:1px solid #b88b4a; border-radius:6px; font-family:'Montserrat', sans-serif; font-size:0.95rem; text-align:center; text-transform:uppercase; outline:none; background:#fff;">
          <button id="mision17-btn" style="padding:12px 20px; background:#4f7a0f; color:#e5c158; border:1px solid #e5c158; border-radius:6px; font-family:'Cinzel', serif; font-size:0.95rem; cursor:pointer; letter-spacing:1px;">
            Desbloquear recompensa
          </button>
        </div>

        <p id="mision17-error" style="display:none; color:#a93226; font-size:0.92rem; margin-top:12px; font-weight:600;">
          ¡Primero mándame las fotos o el video del house tour para darte la contraseña! 🏡💚
        </p>
      </div>

      <div id="mision17-exito" style="display:none; margin-top:18px; background:#fffdf9; padding:22px; border-left:3px solid #b88b4a; font-family:'Playfair Display', serif; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
        <p style="font-size:1.1rem; color:#1a1a1a; margin-top:0; line-height:1.6;">
          <strong>¡Me encantó nuestra casa, mi amor!</strong> Quedó demasiado linda (y me fijé en todos los detallitos que pusiste pensando en mí). Ya quiero que llegue el día en que entremos a jugar juntos y me des el tour en vivo.
        </p>
        <p style="font-size:1rem; color:#1a1a1a; margin-bottom:12px;">
          Misión de arquitectura más que aprobada. Aquí tienes tu decimoséptima pieza del misterio:
        </p>
        <div style="background:#4f7a0f; color:#e5c158; padding:14px; border-radius:6px; margin:14px 0; border:1px solid #e5c158; font-family:'Cinzel', serif;">
          <span style="font-size:0.95rem; display:block; color:#f2ece1;">Tu letra de hoy es:</span>
          <strong style="font-size:2.4rem; letter-spacing:3px;">Q</strong>
        </div>
        <p style="margin-bottom:0; font-style:italic; font-size:1.05rem;">Guárdala muy bien junto a las otras dieciséis. ¡Te amo muchísimo, nos vemos mañana en el Día 18!</p>
      </div>
    `;

    const input = document.getElementById('mision17-input');
    const btn = document.getElementById('mision17-btn');
    const errorMsg = document.getElementById('mision17-error');
    const exitoBox = document.getElementById('mision17-exito');
    const formBox = document.getElementById('mision17-form');

    function validar() {
      if (input.value.trim().toUpperCase() === claveSecreta) {
        errorMsg.style.display = 'none';
        formBox.style.display = 'none';
        exitoBox.style.display = 'block';
        exitoBox.scrollIntoView({ behavior: 'smooth' });
      } else {
        errorMsg.style.display = 'block';
      }
    }

    btn.onclick = validar;
    input.onkeypress = (e) => { if (e.key === 'Enter') validar(); };
  }
};
