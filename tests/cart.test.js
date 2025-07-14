const { JSDOM } = require('jsdom');

function serialize(form) {
  const arr = [];
  Array.prototype.slice.call(form.elements).forEach(field => {
    if (!field.name || field.disabled || ['file','reset','submit','button'].includes(field.type)) return;
    if (['checkbox','radio'].includes(field.type) && !field.checked) return;
    arr.push(encodeURIComponent(field.name) + '=' + encodeURIComponent(field.value));
  });
  return arr.join('&');
}

function getVariantFromOptions(variants, selectedValues) {
  return variants.find(v =>
    selectedValues.every(val => v[val.index] === val.value)
  );
}

async function addItemToCart(form) {
  return fetch('/cart/add.js', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'X-Requested-With': 'XMLHttpRequest'
    },
    body: serialize(form)
  });
}

describe('Shopify cart variant handling', () => {
  let dom, document, form, product;

  beforeEach(() => {
    dom = new JSDOM(`<!DOCTYPE html><form id="product-form">
      <input type="radio" name="option1" value="Red" data-index="option1">
      <input type="radio" name="option1" value="Blue" data-index="option1">
      <input type="radio" name="option2" value="Small" data-index="option2">
      <input type="radio" name="option2" value="Large" data-index="option2">
      <input type="hidden" name="id" value="">
    </form>`);
    document = dom.window.document;

    product = {
      variants: [
        { id: 1, option1: 'Red', option2: 'Small' },
        { id: 2, option1: 'Red', option2: 'Large' },
        { id: 3, option1: 'Blue', option2: 'Small' },
        { id: 4, option1: 'Blue', option2: 'Large' }
      ]
    };

    form = document.getElementById('product-form');
  });

  function updateVariant() {
    const selected = Array.from(form.querySelectorAll('input[type=radio]'))
      .filter(el => el.checked)
      .map(el => ({ index: el.dataset.index, value: el.value }));
    const variant = getVariantFromOptions(product.variants, selected);
    if (variant) {
      form.querySelector('input[name="id"]').value = String(variant.id);
    }
  }

  test('correct variant id submitted based on selected options', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({}) });

    form.querySelector('input[value="Blue"]').checked = true;
    form.querySelector('input[value="Large"]').checked = true;

    updateVariant();

    expect(form.querySelector('input[name="id"]').value).toBe('4');

    await addItemToCart(form);

    expect(fetch).toHaveBeenCalledTimes(1);
    const body = fetch.mock.calls[0][1].body;
    expect(body).toContain('id=4');
  });
});
