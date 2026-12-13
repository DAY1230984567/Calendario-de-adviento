contenidoDias[13] = {
  titulo: 'Día 13 · Un "Te Amo" Cada Hora',
  iniciar: function(cuerpo) {
    const ahora = new Date();
    const horaActual = ahora.getHours();

    const frasesPorHora = new Array(
      { h: 5,  horaTxt: '5:00 a.m. — Inglés',    texto: '¡Arriba, mi amor! Qué madrugón tan bravo, pero sé que hoy te va a ir increíble en todo lo que hagas. Empieza el día sabiendo que tienes mi corazón contigo. — <strong>I love you.</strong>' },
      { h: 6,  horaTxt: '6:00 a.m. — Francés',   texto: 'Mientras te alistas y arrancas tu jornada, pasa por aquí mi primer abrazo virtual del día para darte toda la buena energía. — <strong>Je t\'aime.</strong>' },
      { h: 7,  horaTxt: '7:00 a.m. — Italiano',  texto: 'Ojalá te hayas podido tomar un buen cafecito o desayunar rico antes de sumergirte en todo lo que tienes por hacer hoy. — <strong>Ti amo.</strong>' },
      { h: 8,  horaTxt: '8:00 a.m. — Portugués', texto: 'Ya con el día en marcha, solo quería recordarte lo mucho que admiro tu esfuerzo y las ganas que le pones a todo. — <strong>Eu te amo.</strong>' },
      { h: 9,  horaTxt: '9:00 a.m. — Alemán',    texto: 'Aunque estés a mil por hora hoy, no olvides respirar profundo y sonreír un poquito. — <strong>Ich liebe dich.</strong>' },
      { h: 10, horaTxt: '10:00 a.m. — Japonés',  texto: 'Eres mi pensamiento favorito incluso en los días más ocupados. ¡Tú puedes con todo! — <strong>Aishiteru (愛してる).</strong>' },
      { h: 11, horaTxt: '11:00 a.m. — Coreano',  texto: 'Recordatorio rápido de media mañana: toma agüita y cuídate mucho hoy, mi vida. — <strong>Saranghae (사랑해).</strong>' },
      { h: 12, horaTxt: '12:00 p.m. — Ruso',     texto: '¡Llegamos al mediodía! Espero que puedas hacer una pausa para almorzar rico y recargar baterías. — <strong>Ya tebya lyublyu (Я тебя люблю).</strong>' },
      { h: 13, horaTxt: '1:00 p.m. — Griego',    texto: 'Si la tarde se pone pesada, recuerda que siempre tienes mi abrazo esperando por ti al final del día. — <strong>S\'agapó (Σ\'αγαπώ).</strong>' },
      { h: 14, horaTxt: '2:00 p.m. — Árabe',     texto: 'Pasaba por aquí solo para recordarte lo especial que eres para mí y lo feliz que me hace tenerte en mi vida. — <strong>Uhibbuka (أحبك).</strong>' },
      { h: 15, horaTxt: '3:00 p.m. — Hawaiano',  texto: 'Ya pasamos la mitad de la jornada, falta cada vez menos para que por fin puedas descansar. — <strong>Aloha wau iā ʻoe.</strong>' },
      { h: 16, horaTxt: '4:00 p.m. — Neerlandés',texto: 'Contando las horas para poder hablar contigo con calma y que me cuentes cómo te fue hoy. — <strong>Ik hou van jou.</strong>' },
      { h: 17, horaTxt: '5:00 p.m. — Turco',     texto: 'Eres lo mejor que me ha pasado este año, sin duda alguna. ¡Ánimo en esta recta final del día! — <strong>Seni seviyorum.</strong>' },
      { h: 18, horaTxt: '6:00 p.m. — Irlandés',  texto: '¡Ya cayó la tarde! Qué ganas de estar a tu lado ahora mismo para consentirte después de un día tan largo. — <strong>Tá grá agam duit.</strong>' },
      { h: 19, horaTxt: '7:00 p.m. — Noruego',   texto: 'Espero que ya vayas bajando el ritmo y cerrando pendientes. Estoy muy orgullosa de ti. — <strong>Jeg elsker deg.</strong>' },
      { h: 20, horaTxt: '8:00 p.m. — Polaco',    texto: 'Faltan solo dos horas para que se abra la ventana de tu letra secreta... ¡ve preparando la alarma! — <strong>Kocham cię.</strong>' },
      { h: 21, horaTxt: '9:00 p.m. — Latín',     texto: '¡Último aviso! En una hora exacta (a las 10:00 p.m.) se desbloquea tu premio de hoy. ¡No te lo pierdas! — <strong>Te amo.</strong>' }
    );

    const horaEfectiva = horaActual < 5 ? 24 : horaActual;

    let html = `
      <div style="background:#fffdf9; padding:20px; border-left:3px solid #b88b4a; font-family:'Playfair Display', serif; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
        <p style="font-size:1.05rem; color:#1a1a1a; margin-top:0; line-height:1.6;">
          ¡Buenos días, mi vida! Sé que hoy vas a estar súper ocupado y con mil cosas en la cabeza, así que hoy no hay acertijos ni tareas largas. Hoy el reto es simplemente acompañarte a la distancia: <strong>cada hora del día va a aparecer una frase nueva diciéndote lo mucho que te amo en un idioma distinto.</strong>
        </p>
        <div style="background:#f2ece1; padding:12px 14px; border-radius:6px; border:1px solid #d5cbb8; font-family:'Montserrat', sans-serif; font-size:0.88rem; color:#1a1a1a; line-height:1.5;">
          <strong>⚠️ Regla clave de hoy:</strong> Tu letra secreta solo aparecerá disponible durante una hora exacta, de <strong>10:00 p.m. a 11:00 p.m.</strong> ¡Pon una alarma para que no se te pase! Mucho éxito en tu día, aquí voy a estar pensando en ti.
        </div>
      </div>
    `;

    // Ventana de desbloqueo de 10:00 p.m. a 10:59 p.m. (hora 22)
    if (horaEfectiva === 22) {
      html += `
        <div style="margin-top:16px; background:#fffdf9; padding:22px; border-left:3px solid #b88b4a; font-family:'Playfair Display', serif; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
          <span style="display:inline-block; background:#4f7a0f; color:#e5c158; font-family:'Cinzel', serif; font-size:0.8rem; padding:4px 12px; border-radius:20px; margin-bottom:10px; border:1px solid #e5c158;">
            ⏰ 10:00 p.m. a 11:00 p.m. — ESPAÑOL
          </span>
          <p style="font-size:1.08rem; color:#1a1a1a; margin-top:0; line-height:1.6;">
            <strong>¡Llegaste justo a tiempo, mi vida!</strong> Después de un día tan ocupado, por fin podemos cerrar la noche juntos. Aquí tienes tu decimotercera recompensa del calendario en nuestro idioma favorito: <strong>Te amo con todo mi corazón.</strong>
          </p>
          <div style="background:#4f7a0f; color:#e5c158; padding:14px; border-radius:6px; margin:14px 0; border:1px solid #e5c158; font-family:'Cinzel', serif;">
            <span style="font-size:0.95rem; display:block; color:#f2ece1;">Tu letra de hoy es:</span>
            <strong style="font-size:2.4rem; letter-spacing:3px;">L</strong>
          </div>
          <p style="margin-bottom:0; font-style:italic; font-size:1.05rem;">Guárdala muy bien. ¡Nos vemos mañana en el Día 14!</p>
        </div>
      `;
    } else if (horaEfectiva === 23) {
      html += `
        <div style="margin-top:16px; background:#fffdf9; padding:20px; border-left:3px solid #a93226; font-family:'Playfair Display', serif; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
          <span style="display:inline-block; background:#121212; color:#e5c158; font-family:'Cinzel', serif; font-size:0.8rem; padding:4px 12px; border-radius:20px; margin-bottom:10px;">
            11:00 p.m. — Sueco
          </span>
          <p style="font-size:1.05rem; color:#1a1a1a; margin:0; line-height:1.6;">
            <strong>¡Ups!</strong> La ventana de las 10:00 p.m. ya se cerró (escríbeme un <strong>"te amo"</strong> al chat para rescatar tu letra de hoy). — <strong>Jag älskar dig.</strong>
          </p>
        </div>
      `;
    } else if (horaEfectiva >= 24) {
      html += `
        <div style="margin-top:16px; background:#fffdf9; padding:20px; border-left:3px solid #b88b4a; font-family:'Playfair Display', serif; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
          <span style="display:inline-block; background:#121212; color:#e5c158; font-family:'Cinzel', serif; font-size:0.8rem; padding:4px 12px; border-radius:20px; margin-bottom:10px;">
            12:00 a.m. — Cierre del Día 13
          </span>
          <p style="font-size:1.05rem; color:#1a1a1a; margin:0; line-height:1.6;">
            Se acabó este día tan largo, mi amor. Hora de descansar y recargar energías. Que duermas hermoso, mañana nos espera una nueva sorpresa.
          </p>
        </div>
      `;
    } else {
      // Buscar únicamente la frase de la hora exacta (5 a 21)
      const fraseActual = frasesPorHora.find(f => f.h === horaEfectiva);
      if (fraseActual) {
        html += `
          <div style="margin-top:16px; background:#f2ece1; padding:18px; border-radius:6px; border:1px solid #4f7a0f; border-left:4px solid #4f7a0f; text-align:left; box-shadow:0 2px 10px rgba(0,0,0,0.06);">
            <div style="font-family:'Cinzel', serif; font-size:0.85rem; font-weight:700; color:#4f7a0f; margin-bottom:6px;">
              ✨ AHORA · ${fraseActual.horaTxt}
            </div>
            <p style="margin:0; font-family:'Playfair Display', serif; font-size:1.02rem; color:#1a1a1a; line-height:1.55;">
              ${fraseActual.texto}
            </p>
          </div>
        `;
      }
    }

    cuerpo.innerHTML = html;
  }
};
