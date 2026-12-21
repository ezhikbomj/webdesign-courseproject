function esc(text) {
    return text
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
}

function renderHero(hero) {
    let kicker = '';
    if (hero.kicker.trim() !== '') {
        kicker = `    <p class="block-kicker">${esc(hero.kicker)}</p>\n`;
    }

    let text = '';
    if (hero.text.trim() !== '') {
        text = `      <p class="block-text">${esc(hero.text)}</p>\n`;
    }

    let buttons = '';
    for (let i = 0; i < hero.buttons.length; i++) {
        const button = hero.buttons[i];
        let classes = `block-btn`;
        if (i > 0) {classes += ` block-btn--ghost`;}
        buttons += `        <a class="${classes}" href="${esc(button.link)}">${esc(button.text)}</a>\n`;
    }

    return `  <div class="block-inner">
${kicker}    <h1 class="block-title">${esc(hero.title)}</h1>
    <div class="block-body">
${text}      <div class="block-actions">
${buttons}      </div>
    </div>
  </div>
`;
}

function renderCards(data) {
    let kicker = '';
    if (data.kicker.trim() !== '') {
        kicker = `    <p class="block-kicker">${esc(data.kicker)}</p>\n`;
    }

    let cards = '';
    for (const card of data.cards) {
        cards += `      <article class="block-card">
        <h3 class="block-card-title">${esc(card.title)}</h3>
        <p class="block-card-text">${esc(card.text)}</p>
      </article>\n`;
    }

    return `  <div class="block-inner">
${kicker}    <h2 class="block-title">${esc(data.title)}</h2>
    <div class="block-cards">
${cards}    </div>
  </div>
`;
}

function renderForm(data) {
    let text = '';
    if (data.text.trim() !== '') {
        text = `    <p class="block-text">${esc(data.text)}</p>\n`;
    }

    let fields = '';
    for (let i = 0; i < data.inputs.length; i++) {
        const input = data.inputs[i];
        const name = `field-${i + 1}`;
        let control = `<input class="block-input" type="${input.type}" name="${name}">`;
        if (input.type === 'textarea') {
            control = `<textarea class="block-input" name="${name}" rows="2"></textarea>`;
        }
        fields += `      <label class="block-field">${esc(input.label)}
        ${control}
      </label>\n`;
    }

    return `  <div class="block-inner">
    <div class="block-head">
      <h2 class="block-title">${esc(data.title)}</h2>
${text}    </div>
    <form class="block-form">
${fields}      <button class="block-btn" type="submit">${esc(data.button)}</button>
    </form>
  </div>
`;
}

function renderHeader(data) {
    let links = '';
    for (const link of data.links) {
        links += `      <a class="block-link" href="${esc(link.link)}">${esc(link.text)}</a>\n`;
    }

    let nav = '';
    if (links !== '') {
        nav = `    <nav class="block-nav">\n${links}    </nav>\n`;
    }

    let button = '';
    if (data.button.trim() !== '') {
        button = `    <a class="block-btn" href="${esc(data.link)}">${esc(data.button)}</a>\n`;
    }

    return `  <div class="block-inner">
    <a class="block-logo" href="#">${esc(data.logo)}</a>
${nav}${button}  </div>
`;
}

function renderBlock() {
    let inner = '';
    if (state.template === 'hero') inner = renderHero(state.hero);
    if (state.template === 'cards') inner = renderCards(state.cards);
    if (state.template === 'form') inner = renderForm(state.form);
    if (state.template === 'header') inner = renderHeader(state.header);

    const tag = state.template === 'header' ? 'header' : 'section';
    return `<${tag} class="block block--${state.template} style-${state.style}">
${inner}</${tag}>`;
}
