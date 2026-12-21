const panel = document.querySelector('.panel');
const groups = document.querySelectorAll('.field-group');
const listTitle = document.querySelector('.list-title');
const itemList = document.querySelector('.item-list');
const addBtn = document.querySelector('.add-btn');

function fillFields() {
    for (const group of groups) {
        const data = state[group.dataset.template];
        for (const input of group.querySelectorAll('[data-key]')) {
            input.value = data[input.dataset.key];
        }
    }
}

function getItems() {
    return state[state.template][LISTS[state.template].key];
}

function renderInput(item, i, field, placeholder, required) {
    if (field === 'type') {
        let options = '';
        for (const type in TYPES) {
            const selected = item.type === type ? 'selected' : '';
            options += `<option value="${type}" ${selected}>${TYPES[type]}</option>`;
        }
        return `<select class="input" data-index="${i}" data-field="type">${options}</select>`;
    }

    return `<input class="input" type="text" placeholder="${placeholder}" maxlength="100"
            ${required} value="${esc(item[field])}" data-index="${i}" data-field="${field}">`;
}

function renderList() {
    const list = LISTS[state.template];
    const items = getItems();
    listTitle.textContent = list.title;
    addBtn.textContent = list.add;
    let html = '';

    for (let i = 0; i < items.length; i++) {
        const first = i === 0 ? 'disabled' : '';
        const last = i === items.length - 1 ? 'disabled' : '';
        const del = items.length <= list.min ? 'disabled' : '';

        html += 
`<div class="list-item">
    <span class="list-text">
        ${renderInput(items[i], i, list.fields[0], list.placeholders[0], 'required')}
        ${renderInput(items[i], i, list.fields[1], list.placeholders[1], '')}
    </span>
    <button class="icon-btn" type="button" aria-label="Выше" data-index="${i}" data-action="up" ${first}>↑</button>
    <button class="icon-btn" type="button" aria-label="Ниже" data-index="${i}" data-action="down" ${last}>↓</button>
    <button class="icon-btn" type="button" aria-label="Удалить" data-index="${i}" data-action="delete" ${del}>✕</button>
</div>
`;
    }

    itemList.innerHTML = html;
    addBtn.disabled = items.length >= list.max;
}

function validate() {
    let valid = true;
    const inputs = panel.querySelectorAll('.field-group.is-active [required], .item-list [required]');

    for (const input of inputs) {
        const empty = input.value.trim() === '';
        input.classList.toggle('has-error', empty);
        const error = input.parentElement.querySelector('.error-text');

        if (error !== null) error.hidden = !empty;
        if (empty) valid = false;
    }
    return valid;
}

panel.addEventListener('input', function(event) {
    const input = event.target;
    if (input.dataset.key) {
        state[state.template][input.dataset.key] = input.value;
    } else {
        getItems()[input.dataset.index][input.dataset.field] = input.value;
    }
    update();
});

itemList.addEventListener('click', function(event) {
    const action = event.target.dataset.action;
    if (action === undefined) return;

    const items = getItems();
    const i = Number(event.target.dataset.index);

    if (action == "delete") {
        items.splice(i, 1);
    } else {
        const j = action === 'up' ? i-1 : i+1;
        const temp = items[i];
        items[i] = items[j];
        items[j] = temp;
    }

    renderList();
    update();
});

addBtn.addEventListener('click', function() {
    getItems().push({...LISTS[state.template].item});
    renderList();
    update();
});
