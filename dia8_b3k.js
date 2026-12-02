contenidoDias[8] = {
  titulo: 'Día 8 · Misión Fotográfica del Día',
  iniciar: function(cuerpo) {
    const claveSecreta = 'CORAZON10';

    cuerpo.innerHTML = `
      <div style="background:#fffdf9; padding:22px; border-left:3px solid #b88b4a; font-family:'Playfair Display', serif; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
        <p style="font-size:1.05rem; color:#1a1a1a; margin-top:0; line-height:1.6;">
          ¡Buenos días, mi vida! Hoy dejamos un rato los juegos de pantalla o papel porque te tengo una misión en el mundo real.
        </p>
        
        <div style="background:#f2ece1; padding:16px; border-radius:8px; margin:16px 0; border:1px solid #d5cbb8; text-align:left; line-height:1.6;">
          <span style="display:block; font-family:'Cinzel', serif; font-size:0.88rem; color:#4f7a0f; font-weight:700; margin-bottom:6px; letter-spacing:1px;">Tu reto de hoy:</span>
          Tienes que enviarme una foto de un <strong>corazón hecho de la forma más creativa que puedas</strong> usando únicamente cosas que tengas a la mano en este exacto momento (pueden ser objetos de tu escritorio, comida, cables, ropa, sombras... ¡lo que se te ocurra!).
        </div>

        <p style="font-size:1rem; font-weight:600; color:#1a1a1a; margin-bottom:14px;">
          En cuanto reciba mi foto y le dé el visto bueno a tu creatividad, te daré la clave para desbloquear la octava letra del calendario. ¡Sorpréndeme!
        </p>

        <div id="mision8-form" style="display:flex; flex-direction:column; gap:10px; max-width:320px; margin:0 auto;">
          <input type="text" id="mision8-input" placeholder="Ingresa la clave que te di..." style="padding:12px 14px; border:1px solid #b88b4a; border-radius:6px; font-family:'Montserrat', sans-serif; font-size:0.95rem; text-align:center; text-transform:uppercase; outline:none; background:#fff;">
          <button id="mision8-btn" style="padding:12px 20px; background:#4f7a0f; color:#e5c158; border:1px solid #e5c158; border-radius:6px; font-family:'Cinzel', serif; font-size:0.95rem; cursor:pointer; letter-spacing:1px;">
            Desbloquear recompensa
          </button>
        </div>

        <p id="mision8-error" style="display:none; color:#a93226; font-size:0.92rem; margin-top:12px; font-weight:600;">
          ¡Primero envíame la foto de tu corazón por chat para darte la clave! 📸💛
        </p>
      </div>

      <div id="mision8-exito" style="display:none; margin-top:18px; background:#fffdf9; padding:22px; border-left:3px solid #b88b4a; font-family:'Playfair Display', serif; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
        <p style="font-size:1.1rem; color:#1a1a1a; margin-top:0; line-height:1.6;">
          <strong>¡10/10 en creatividad, mi amor!</strong> Me encantó tu corazón, definitivamente tienes mucho talento (y me acabas de alegrar el día por completo con esa foto).
        </p>
        <p style="font-size:1rem; color:#1a1a1a; margin-bottom:12px;">
          Misión cumplida. Aquí tienes tu recompensa de hoy:
        </p>
        <div style="background:#4f7a0f; color:#e5c158; padding:14px; border-radius:6px; margin:14px 0; border:1px solid #e5c158; font-family:'Cinzel', serif;">
          <span style="font-size:0.95rem; display:block; color:#f2ece1;">Tu letra de hoy es:</span>
          <strong style="font-size:2.4rem; letter-spacing:3px;">D</strong>
        </div>
        <p style="margin-bottom:0; font-style:italic; font-size:1.05rem;">Guárdala muy bien con las demás. ¡Te amo muchísimo, nos vemos mañana en el Día 9!</p>
      </div>
    `;

    const input = document.getElementById('mision8-input');
    const btn = document.getElementById('mision8-btn');
    const errorMsg = document.getElementById('mision8-error');
    const exitoBox = document.getElementById('mision8-exito');
    const formBox = document.getElementById('mision8-form');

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
