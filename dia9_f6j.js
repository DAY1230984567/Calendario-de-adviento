contenidoDias[9] = {
  titulo: 'Día 9 · Tres Canciones Que Eres Tú',
  iniciar: function(cuerpo) {
    const hora = new Date().getHours();
    let saludo = '¡Buenas noches, mi vida!';
    if (hora >= 5 && hora < 12) {
      saludo = '¡Buenos días, mi vida!';
    } else if (hora >= 12 && hora < 19) {
      saludo = '¡Buenas tardes, mi vida!';
    }

    cuerpo.innerHTML = `
      <div style="background:#fffdf9; padding:22px; border-left:3px solid #b88b4a; font-family:'Playfair Display', serif; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
        <p style="font-size:1.15rem; font-weight:700; color:#4f7a0f; margin-top:0; margin-bottom:10px;">
          ${saludo}
        </p>
        <p style="font-size:1.05rem; color:#1a1a1a; margin-top:0; line-height:1.6;">
          Hoy no te traje ningún juego complicado ni acertijo que resolver. Hoy simplemente quiero regalarte tres canciones un poco variadas entre sí, pero que tienen algo en común: <strong>cada vez que suenan, me recuerdan a ti por algún motivo.</strong>
        </p>
        <p style="font-size:0.98rem; color:#4f7a0f; font-weight:600; margin-bottom:16px;">
          No te voy a decir cuáles son todavía; toca cada frase para escucharlas en YouTube pensando en mí:
        </p>

        <div style="display:flex; flex-direction:column; gap:12px; margin:18px 0;">
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" style="display:block; padding:14px 16px; background:#f2ece1; color:#1a1a1a; text-decoration:none; border-radius:6px; border:1px solid #b88b4a; font-family:'Montserrat', sans-serif; font-size:0.92rem; font-weight:600;">
            🎵 Una viejita pero que obvio me recuerda a ti
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" style="display:block; padding:14px 16px; background:#f2ece1; color:#1a1a1a; text-decoration:none; border-radius:6px; border:1px solid #b88b4a; font-family:'Montserrat', sans-serif; font-size:0.92rem; font-weight:600;">
            🎵 Esta con la que siempre te me vienes a la mente
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" style="display:block; padding:14px 16px; background:#f2ece1; color:#1a1a1a; text-decoration:none; border-radius:6px; border:1px solid #b88b4a; font-family:'Montserrat', sans-serif; font-size:0.92rem; font-weight:600;">
            🎵 Una muy tú...
          </a>
        </div>

        <div id="dia9-eleccion" style="margin-top:20px; padding-top:16px; border-top:1px dashed #b88b4a;">
          <p style="font-size:1rem; font-weight:700; color:#1a1a1a; margin-top:0; margin-bottom:12px;">
            Después de escucharlas... ¿Cuál de las tres fue tu favorita? Elige una para desbloquear tu letra:
          </p>
          <div style="display:flex; flex-direction:column; gap:9px;">
            <button id="btn-c1" style="padding:11px 14px; background:#4f7a0f; color:#e5c158; border:1px solid #e5c158; border-radius:6px; font-family:'Montserrat', sans-serif; font-size:0.88rem; font-weight:600; cursor:pointer;">
              💛 La viejita (Nuestro Juramento)
            </button>
            <button id="btn-c2" style="padding:11px 14px; background:#4f7a0f; color:#e5c158; border:1px solid #e5c158; border-radius:6px; font-family:'Montserrat', sans-serif; font-size:0.88rem; font-weight:600; cursor:pointer;">
              🍋 Con la que te me vienes a la mente (Limón y Sal)
            </button>
            <button id="btn-c3" style="padding:11px 14px; background:#4f7a0f; color:#e5c158; border:1px solid #e5c158; border-radius:6px; font-family:'Montserrat', sans-serif; font-size:0.88rem; font-weight:600; cursor:pointer;">
              ✨ La que es muy tú (M.A.I)
            </button>
          </div>
        </div>
      </div>

      <div id="dia9-exito" style="display:none; margin-top:18px; background:#fffdf9; padding:22px; border-left:3px solid #b88b4a; font-family:'Playfair Display', serif; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
        <p id="dia9-mensaje-personal" style="font-size:1.08rem; color:#1a1a1a; margin-top:0; line-height:1.6;"></p>
        <p style="font-size:1rem; color:#1a1a1a; margin-bottom:12px;">
          Por elegirme con tu música hoy, aquí tienes tu novena pieza del misterio:
        </p>
        <div style="background:#4f7a0f; color:#e5c158; padding:14px; border-radius:6px; margin:14px 0; border:1px solid #e5c158; font-family:'Cinzel', serif;">
          <span style="font-size:0.95rem; display:block; color:#f2ece1;">Tu letra de hoy es:</span>
          <strong style="font-size:2.4rem; letter-spacing:3px;">G</strong>
        </div>
        <p style="margin-bottom:0; font-style:italic; font-size:1.05rem;">Guárdala muy bien junto a las anteriores. ¡Te amo muchísimo, nos vemos mañana en el Día 10!</p>
      </div>
    `;

    const mensajes = {
      1: '<strong>¡Excelente elección, vida!</strong> Un clásico eterno, porque lo que siento por ti va más allá del tiempo y de cualquier distancia.',
      2: '<strong>¡Sabía que te iba a encantar!</strong> Porque así tal cual eres tú, con tus locuras y tu forma única de ser, es como más te quiero.',
      3: '<strong>¡Tenía que ser esta!</strong> Porque desde que llegaste a mi vida, todo cambió para bien y me haces sentir agradecida cada día por tenerte en mi vida.'
    };

    function seleccionarCancion(opcion) {
      document.getElementById('dia9-eleccion').style.display = 'none';
      document.getElementById('dia9-mensaje-personal').innerHTML = mensajes[opcion];
      const exito = document.getElementById('dia9-exito');
      exito.style.display = 'block';
      exito.scrollIntoView({ behavior: 'smooth' });
    }

    document.getElementById('btn-c1').onclick = () => seleccionarCancion(1);
    document.getElementById('btn-c2').onclick = () => seleccionarCancion(2);
    document.getElementById('btn-c3').onclick = () => seleccionarCancion(3);
  }
};
