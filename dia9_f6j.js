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
          Toca cada frase para escucharla aquí mismo pensando en mí:
        </p>

        <div style="display:flex; flex-direction:column; gap:10px; margin:16px 0;">
          <button id="play-c1" style="width:100%; padding:13px 16px; background:#f2ece1; color:#1a1a1a; border:1px solid #b88b4a; border-radius:6px; font-family:'Montserrat', sans-serif; font-size:0.92rem; font-weight:600; cursor:pointer; transition:all 0.2s;">
            🎵 1. Una viejita pero que obvio me recuerda a ti
          </button>
          <button id="play-c2" style="width:100%; padding:13px 16px; background:#f2ece1; color:#1a1a1a; border:1px solid #b88b4a; border-radius:6px; font-family:'Montserrat', sans-serif; font-size:0.92rem; font-weight:600; cursor:pointer; transition:all 0.2s;">
            🎵 2. Esta con la que siempre te me vienes a la mente
          </button>
          <button id="play-c3" style="width:100%; padding:13px 16px; background:#f2ece1; color:#1a1a1a; border:1px solid #b88b4a; border-radius:6px; font-family:'Montserrat', sans-serif; font-size:0.92rem; font-weight:600; cursor:pointer; transition:all 0.2s;">
            🎵 3. Una muy tú...
          </button>
        </div>

        <div id="reproductor9-box" style="display:none; margin:16px 0; background:#121212; padding:12px; border-radius:8px; border:1px solid #b88b4a;">
          <p id="cancion-sonando-txt" style="color:#e5c158; font-family:'Montserrat', sans-serif; font-size:0.82rem; margin:0 0 8px 0;"></p>
          <audio id="audio-player9" controls style="width:100%; outline:none;"></audio>
        </div>

        <div id="dia9-eleccion" style="margin-top:20px; padding-top:16px; border-top:1px dashed #b88b4a;">
          <p style="font-size:1rem; font-weight:700; color:#1a1a1a; margin-top:0; margin-bottom:12px;">
            Después de escucharlas... ¿Cuál de las tres fue tu favorita? Elige una para desbloquear tu letra:
          </p>
          <div style="display:flex; flex-direction:column; gap:9px;">
            <button id="btn-c1" style="padding:11px 14px; background:#4f7a0f; color:#e5c158; border:1px solid #e5c158; border-radius:6px; font-family:'Montserrat', sans-serif; font-size:0.88rem; font-weight:600; cursor:pointer;">
              💛 La 1: La viejita
            </button>
            <button id="btn-c2" style="padding:11px 14px; background:#4f7a0f; color:#e5c158; border:1px solid #e5c158; border-radius:6px; font-family:'Montserrat', sans-serif; font-size:0.88rem; font-weight:600; cursor:pointer;">
              🍋 La 2: Con la que te me vienes a la mente
            </button>
            <button id="btn-c3" style="padding:11px 14px; background:#4f7a0f; color:#e5c158; border:1px solid #e5c158; border-radius:6px; font-family:'Montserrat', sans-serif; font-size:0.88rem; font-weight:600; cursor:pointer;">
              ✨ La 3: La que es muy tú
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

    const archivos = {
      1: { src: 'Cancion1.m4a', label: 'Reproduciendo canción 1...' },
      2: { src: 'Cancion2.m4a', label: 'Reproduciendo canción 2...' },
      3: { src: 'Cancion3.m4a', label: 'Reproduciendo canción 3...' }
    };

    function reproducir(num) {
      const box = document.getElementById('reproductor9-box');
      const player = document.getElementById('audio-player9');
      const txt = document.getElementById('cancion-sonando-txt');

      box.style.display = 'block';
      txt.innerText = archivos[num].label;
      player.src = archivos[num].src;
      player.play();

      new Array(1, 2, 3).forEach(n => {
        const b = document.getElementById('play-c' + n);
        b.style.background = n === num ? '#e5c158' : '#f2ece1';
        b.style.color = n === num ? '#121212' : '#1a1a1a';
      });
    }

    document.getElementById('play-c1').onclick = () => reproducir(1);
    document.getElementById('play-c2').onclick = () => reproducir(2);
    document.getElementById('play-c3').onclick = () => reproducir(3);

    const mensajes = {
      1: '<strong>¡Excelente elección, mi amor!</strong> "Nuestro Juramento" es un clásico eterno, porque lo que siento por ti va más allá del tiempo y de cualquier distancia.',
      2: '<strong>¡Sabía que te iba a encantar!</strong> "Limón y Sal" describe justo lo que siento: así tal cual eres tú, con tus locuras y tu forma única de ser, es como más te quiero.',
      3: '<strong>¡Tenía que ser esa!</strong> "M.A.I" es muy tú porque desde que llegaste a mi vida, todo cambió para bien y me haces sentir agradecida cada día por tenerte.'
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
