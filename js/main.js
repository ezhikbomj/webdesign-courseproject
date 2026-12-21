const frame = document.querySelector('.preview-frame');
const codeView = document.querySelector('.code-view code');
const previewName = document.querySelector('.preview .muted');
const credits = document.querySelector('.credits');
const tabs = document.querySelectorAll('.tab');
const copyBtn = document.querySelector('.copy-btn');
const codeImages = document.querySelector('.code-images');
const chips = document.querySelectorAll('.style-chip');
const templateButtons = document.querySelectorAll('.template');

const cssFiles = {};

async function loadCss(name) {
    if (cssFiles[name] === undefined) {
        const response = await fetch(`blocks/${name}.css`);
        cssFiles[name] = await response.text();
    }
    return cssFiles[name];
}

function pickCss(css) {
    const parts = css.split('\n/* ');
    let result = parts[0];
    for (let i = 1; i < parts.length; i++) {
        if (parts[i].startsWith(TEMPLATES[state.template] + ' */')) {
            result += '\n/* ' + parts[i];
        }
    }
    return result;
}

async function exportCss() {
    const style = STYLES[state.style];
    const base = pickCss(await loadCss('base'));
    const own = pickCss(await loadCss(state.style));
    return `/* Шрифты стиля «${style.name}» */
@import url("${style.fonts}");

/* ${style.credits} */

${base}
${own}`;
}

async function update() {
    const html = renderBlock();
    const css = await exportCss();

    frame.srcdoc = `<!DOCTYPE html>
<html lang="ru">
    <head>
        <meta charset="UTF-8">
        <style>
            ${css}
            body { margin: 0; min-height: 100vh; display: grid; }
        </style>
    </head>
    <body>
        ${html}
        <script>
            document.addEventListener('click', function(event) {
                event.preventDefault();
            });
        </script>
    </body>
</html>`;

    codeView.textContent = state.tab === 'html' ? html : css;

    previewName.textContent =
        `${TEMPLATES[state.template]} . ${STYLES[state.style].name}`;
    credits.textContent = STYLES[state.style].credits;

    const images = css.match(/img\/[^")]+/g) || [];
    let links = '';
    for (const image of images) {
        links += ` <a href="${image}" download>${image}</a>`;
    }
    codeImages.innerHTML = images.length > 0
        ? `Картинки для кода (сохрани в папку img рядом с CSS-файлом):${links}`
        : 'Картинки не нужны';

    copyBtn.disabled = !validate();
}

for (const tab of tabs) {
    tab.addEventListener('click', function() {
        state.tab = tab.dataset.tab;
        for (const other of tabs) {
            other.classList.toggle('is-active', other === tab);
        }
        update();
    });
}

for (const chip of chips) {
    chip.addEventListener('click', function() {
        state.style = chip.dataset.style;
        for (const other of chips) {
            other.classList.toggle('is-selected', other === chip);
        }
        update();
    });
}

for (const button of templateButtons) {
    button.addEventListener('click', function() {
        state.template = button.dataset.template;
        for (const other of templateButtons) {
            other.classList.toggle('is-selected', other === button);
        }
        for (const group of groups) {
            group.classList.toggle('is-active', group.dataset.template === state.template);
        }
        renderList();
        update();
    });
}

copyBtn.addEventListener('click', async function() {
    await navigator.clipboard.writeText(codeView.textContent);
    copyBtn.textContent = 'Скопировано';
    setTimeout(function() {
        copyBtn.textContent = 'Скопировать код';
    }, 1500);
});

fillFields();
renderList();
update();
