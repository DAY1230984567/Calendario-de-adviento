contenidoDias[6] = {
  titulo: 'Día 6 · Cupón Especial',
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
          Hoy no hay acertijos ni rompecabezas complicados. Hoy quiero regalarte algo para disfrutar juntos en el mundo real:
        </p>

        <div style="background:linear-gradient(135deg, #4f7a0f 0%, #3a5b0a 100%); color:#f2ece1; padding:22px 18px; border-radius:10px; margin:18px 0; border:2px dashed #e5c158; box-shadow:0 8px 20px rgba(0,0,0,0.18); position:relative;">
          <span style="display:inline-block; background:#e5c158; color:#121212; font-family:'Montserrat', sans-serif; font-weight:700; font-size:0.75rem; padding:4px 12px; border-radius:20px; letter-spacing:1.5px; text-transform:uppercase; margin-bottom:10px;">
            🎟️ Pase Dorado · Válido por una vez
          </span>
          <h3 style="font-family:'Cinzel', serif; color:#e5c158; font-size:1.45rem; margin:6px 0 10px 0; letter-spacing:1px;">
            CUPÓN DE SALIDA SORPRESA
          </h3>
          <p style="font-size:0.98rem; margin:0 0 14px 0; line-height:1.5;">
            Válido por una salida juntos con todos los gastos y planes incluidos. Solo tienes que estar listo y dejarme sorprenderte.
          </p>
          <div style="background:rgba(18, 18, 18, 0.45); border:1px solid #e5c158; border-radius:6px; padding:10px; font-family:'Montserrat', sans-serif; font-size:0.88rem;">
            <strong style="color:#e5c158;">📅 Canjeable únicamente:</strong><br>
            Lunes 7 de diciembre · 10:00 a.m.
          </div>
        </div>

        <p style="font-size:1rem; color:#1a1a1a; margin-bottom:12px;">
          Tómale captura a este cupón para hacerlo válido mañana, y guarda muy bien tu sexta pieza del misterio:
        </p>

        <div style="background:#4f7a0f; color:#e5c158; padding:14px; border-radius:6px; margin:14px 0; border:1px solid #e5c158; font-family:'Cinzel', serif;">
          <span style="font-size:0.95rem; display:block; color:#f2ece1;">Tu letra de hoy es:</span>
          <strong style="font-size:2.4rem; letter-spacing:3px;">S</strong>
        </div>

        <p style="margin-bottom:0; font-style:italic; font-size:1.05rem;">¡Te amo muchísimo! Nos vemos mañana a las 10:00 a.m. y en el Día 7.</p>
      </div>
    `;
  }
};
