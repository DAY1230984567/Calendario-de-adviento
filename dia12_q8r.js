contenidoDias[12] = {
  titulo: 'Día 12 · Misión Artística',
  iniciar: function(cuerpo) {
    const hora = new Date().getHours();
    let saludo = '¡Buenas noches, mi vida!';
    if (hora >= 5 && hora < 12) {
      saludo = '¡Buenos días, mi vida!';
    } else if (hora >= 12 && hora < 19) {
      saludo = '¡Buenas tardes, mi vida!';
    }

    const claveSecreta = 'PICASSO';

    cuerpo.innerHTML = `
      <div style="background:#fffdf9; padding:22px; border-left:3px solid #b88b4a; font-family:'Playfair Display', serif; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
        <p style="font-size:1.15rem; font-weight:700; color:#4f7a0f; margin-top:0; margin-bottom:10px;">
          ${saludo}
        </p>
        <p style="font-size:1.05rem; color:#1a1a1a; margin-top:0; line-height:1.6;">
          ¡Llegamos a la mitad del calendario, mi vida! Hoy dejamos a un lado los acertijos de pantalla porque te toca sacar tu lado más artístico y creativo (y para aprovechar que has estado un poco aburrido servirá para distraerte un poco).
        </p>
        
        <div style="background:#f2ece1; padding:16px; border-radius:8px; margin:16px 0; border:1px solid #d5cbb8; text-align:left; line-height:1.6;">
          <p style="margin:0 0 8px 0; font-family:'Cinzel', serif; font-size:0.88rem; color:#4f7a0f; font-weight:700; letter-spacing:1px;">
            🎨 Tu misión de hoy:
          </p>
          <p style="margin:0 0 10px 0;">
            Tienes que <strong>pintar o dibujar a mano algo que te recuerde a nosotros</strong> (un momento, un lugar o lo que sientas cuando piensas en mí).
          </p>
          <p style="margin:0 0 6px 0; font-weight:700; color:#1a1a1a; font-size:0.95rem;">Reglas de la obra:</p>
          <ol style="margin:0; padding-left:20px; font-size:0.95rem;">
            <li style="margin-bottom:4px;">Debe ser hecho completamente a mano.</li>
            <li style="margin-bottom:4px;">Tiene que llevar color (¡prohibido hacerlo solo a lápiz o en blanco y negro!).</li>
            <li>Ponle toda tu creatividad y cariño.</li>
          </ol>
        </div>

        <p style="font-size:1rem; font-weight:600; color:#1a1a1a; margin-bottom:14px;">
          Cuando termines, mándame la foto de tu obra de arte. Según qué tan bien te quede, te enviaré la contraseña secreta para desbloquear tu letra de hoy. ¡A pintar!
        </p>

        <div id="mision12-form" style="display:flex; flex-direction:column; gap:10px; max-width:320px; margin:0 auto;">
          <input type="text" id="mision12-input" placeholder="Ingresa la contraseña secreta..." style="padding:12px 14px; border:1px solid #b88b4a; border-radius:6px; font-family:'Montserrat', sans-serif; font-size:0.95rem; text-align:center; text-transform:uppercase; outline:none; background:#fff;">
          <button id="mision12-btn" style="padding:12px 20px; background:#4f7a0f; color:#e5c158; border:1px solid #e5c158; border-radius:6px; font-family:'Cinzel', serif; font-size:0.95rem; cursor:pointer; letter-spacing:1px;">
            Desbloquear recompensa
          </button>
        </div>

        <p id="mision12-error" style="display:none; color:#a93226; font-size:0.92rem; margin-top:12px; font-weight:600;">
          ¡Primero mándame la foto de tu dibujo a color para darte la contraseña! 🎨💛
        </p>
      </div>

      <div id="mision12-exito" style="display:none; margin-top:18px; background:#fffdf9; padding:22px; border-left:3px solid #b88b4a; font-family:'Playfair Display', serif; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
        <p style="font-size:1.1rem; color:#1a1a1a; margin-top:0; line-height:1.6;">
          <strong>¡Felicidades, Picasso!</strong> Con este reto superado ya llegamos exactamente a la mitad de nuestro calendario.
        </p>
        <p style="font-size:1rem; color:#1a1a1a; margin-bottom:12px;">
          Aquí tienes tu duodécima recompensa:
        </p>
        <div style="background:#4f7a0f; color:#e5c158; padding:14px; border-radius:6px; margin:14px 0; border:1px solid #e5c158; font-family:'Cinzel', serif;">
          <span style="font-size:0.95rem; display:block; color:#f2ece1;">Tu letra de hoy es:</span>
          <strong style="font-size:2.4rem; letter-spacing:3px;">M</strong>
        </div>
        <p style="margin-bottom:0; font-style:italic; font-size:1.05rem;">Guárdala muy bien junto a las otras once. ¡Te amo muchísimo, nos vemos mañana en el Día 13!</p>
      </div>
    `;

    const input = document.getElementById('mision12-input');
    const btn = document.getElementById('mision12-btn');
    const errorMsg = document.getElementById('mision12-error');
    const exitoBox = document.getElementById('mision12-exito');
    const formBox = document.getElementById('mision12-form');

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
