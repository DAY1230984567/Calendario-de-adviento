contenidoDias[4] = {
  titulo: 'Día 4 · Adivina la Canción Oculta',
  iniciar: function(cuerpo) {
    cuerpo.innerHTML = `
      <div style="background:#fffdf9; padding:22px; border-left:3px solid #b88b4a; font-family:'Playfair Display', serif; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
        <p style="font-size:1.05rem; color:#1a1a1a; margin-top:0; line-height:1.6;">
          Hoy el reto es musical, mi vida. Hay una canción que conoces muy bien y que sé que te gusta y a mí igual. Para ganar tu letra de hoy, tienes que adivinar cuál es usando esta pista:
        </p>
        <div style="background:#f2ece1; padding:16px; border-radius:8px; margin:16px 0; border:1px solid #d5cbb8;">
          <span style="display:block; font-family:'Cinzel', serif; font-size:0.85rem; color:#4f7a0f; margin-bottom:6px; letter-spacing:1px;">Pista (Emojis)</span>
          <span style="font-size:2.2rem; letter-spacing:6px;">🦋💛📖✍️☕</span>
        </div>
        <p style="font-size:1rem; font-weight:600; color:#1a1a1a; margin-bottom:12px;">
          ¿Ya sabes cuál es? ¡Dime el nombre de la canción para desbloquear tu premio!
        </p>
        <div id="cancion4-form" style="display:flex; flex-direction:column; gap:10px; max-width:340px; margin:0 auto;">
          <input type="text" id="cancion4-input" placeholder="Escribe el nombre de la canción..." style="padding:12px 14px; border:1px solid #b88b4a; border-radius:6px; font-family:'Montserrat', sans-serif; font-size:0.95rem; text-align:center; outline:none; background:#fff;">
          <button id="cancion4-btn" style="padding:12px 20px; background:#4f7a0f; color:#e5c158; border:1px solid #e5c158; border-radius:6px; font-family:'Cinzel', serif; font-size:0.95rem; cursor:pointer; letter-spacing:1px;">
            Adivinar canción
          </button>
        </div>
        <p id="cancion4-error" style="display:none; color:#a93226; font-size:0.95rem; margin-top:12px; font-weight:600;">
          ¡Casi, mi vida! Mira bien los emojis e inténtalo de nuevo 🦋
        </p>
      </div>

      <div id="cancion4-exito" style="display:none; margin-top:18px; background:#fffdf9; padding:22px; border-left:3px solid #b88b4a; font-family:'Playfair Display', serif; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
        <p style="font-size:1.1rem; color:#1a1a1a; margin-top:0; line-height:1.6;">
          <strong>¡Exacto, mi vida! Es 'Mariposas Amarillas'.</strong> Porque contigo la soledad ya se fue y el mundo se nos queda corto para todo lo que quiero vivir a tu lado.
        </p>
        <p style="font-size:1rem; color:#1a1a1a; margin-bottom:12px;">
          Aquí tienes la canción para que la escuches hoy pensando en mí:
        </p>
        <a href="https://youtube.com" target="_blank" style="display:inline-block; padding:11px 18px; background:#121212; color:#e5c158; text-decoration:none; border-radius:6px; border:1px solid #b88b4a; font-family:'Montserrat', sans-serif; font-size:0.9rem; font-weight:600; margin-bottom:16px;">
          ▶ Escúchala en YouTube (Nasa Histoires y Maca & Gero)
        </a>
        <p style="font-size:1rem; color:#1a1a1a; margin-top:0;">
          Y por haber adivinado tan rápido, aquí tienes tu cuarta pieza del rompecabezas final:
        </p>
        <div style="background:#4f7a0f; color:#e5c158; padding:14px; border-radius:6px; margin:14px 0; border:1px solid #e5c158; font-family:'Cinzel', serif;">
          <span style="font-size:0.95rem; display:block; color:#f2ece1;">Tu letra de hoy es:</span>
          <strong style="font-size:2.4rem; letter-spacing:3px;">A</strong>
        </div>
        <p style="margin-bottom:0; font-style:italic; font-size:1.05rem;">¡Te amo! Nos vemos mañana en el Día 5.</p>
      </div>
    `;

    const input = document.getElementById('cancion4-input');
    const btn = document.getElementById('cancion4-btn');
    const errorMsg = document.getElementById('cancion4-error');
    const exitoBox = document.getElementById('cancion4-exito');
    const formBox = document.getElementById('cancion4-form');

    function comprobar() {
      const respuesta = input.value.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      if (respuesta === 'mariposas amarillas') {
        errorMsg.style.display = 'none';
        formBox.style.display = 'none';
        exitoBox.style.display = 'block';
        exitoBox.scrollIntoView({ behavior: 'smooth' });
      } else {
        errorMsg.style.display = 'block';
      }
    }

    btn.onclick = comprobar;
    input.onkeypress = (e) => { if (e.key === 'Enter') comprobar(); };
  }
};
