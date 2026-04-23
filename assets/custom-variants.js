document.addEventListener('DOMContentLoaded', function() {
  const atc = document.querySelector('.product__info-wrapper .product-form__submit');
  const variantRadiosElement = document.querySelector('variant-radios');
  if (!variantRadiosElement) return;

  const fabricButtons = Array.from(document.querySelectorAll('.custom-option__trigger--fabric'));
  const sizeButtons = Array.from(document.querySelectorAll('.custom-option__trigger--size'));
  const radios = Array.from(variantRadiosElement.querySelectorAll('input[type="radio"]'));

  let selectedFabric = document.querySelector('.custom-option__trigger--fabric.selected')?.dataset.fabric;
  let selectedSize = document.querySelector('.custom-option__trigger--size.selected')?.dataset.size;

  const isRadioPurchasable = (radio) =>
    radio &&
    !radio.classList.contains('disabled') &&
    !radio.disabled &&
    radio.dataset.fabric &&
    radio.dataset.size;

  function getPurchasableRadios() {
    return radios.filter(isRadioPurchasable);
  }

  function getAvailabilityIndex() {
    const index = {
      fabrics: new Set(),
      sizes: new Set(),
      sizesByFabric: new Map(),
      fabricsBySize: new Map(),
    };

    getPurchasableRadios().forEach((radio) => {
      const fabric = radio.dataset.fabric;
      const size = radio.dataset.size;

      index.fabrics.add(fabric);
      index.sizes.add(size);

      if (!index.sizesByFabric.has(fabric)) index.sizesByFabric.set(fabric, new Set());
      index.sizesByFabric.get(fabric).add(size);

      if (!index.fabricsBySize.has(size)) index.fabricsBySize.set(size, new Set());
      index.fabricsBySize.get(size).add(fabric);
    });

    return index;
  }

  function setButtonVisible(button, visible) {
    button.style.display = visible ? '' : 'none';
    button.toggleAttribute('hidden', !visible);
    button.toggleAttribute('disabled', !visible);
  }

  function setSelectedButton(buttons, type, value) {
    buttons.forEach((b) => {
      const matches = type === 'fabric' ? b.dataset.fabric === value : b.dataset.size === value;
      b.classList.toggle('selected', matches);
    });
  }

  function ensureValidSelection() {
    const purchasable = getPurchasableRadios();
    if (!purchasable.length) return false;

    const match = purchasable.find(
      (r) => r.dataset.fabric === selectedFabric && r.dataset.size === selectedSize
    );
    if (match) return true;

    selectedFabric = purchasable[0].dataset.fabric;
    selectedSize = purchasable[0].dataset.size;
    setSelectedButton(fabricButtons, 'fabric', selectedFabric);
    setSelectedButton(sizeButtons, 'size', selectedSize);
    return true;
  }

  function updateOptionButtonAvailability() {
    const idx = getAvailabilityIndex();

    fabricButtons.forEach((b) => setButtonVisible(b, idx.fabrics.has(b.dataset.fabric)));
    sizeButtons.forEach((b) => setButtonVisible(b, idx.sizes.has(b.dataset.size)));

    if (selectedFabric) {
      const allowedSizes = idx.sizesByFabric.get(selectedFabric) || new Set();
      sizeButtons.forEach((b) => {
        const visible = idx.sizes.has(b.dataset.size) && allowedSizes.has(b.dataset.size);
        setButtonVisible(b, visible);
      });
    }

    if (selectedSize) {
      const allowedFabrics = idx.fabricsBySize.get(selectedSize) || new Set();
      fabricButtons.forEach((b) => {
        const visible = idx.fabrics.has(b.dataset.fabric) && allowedFabrics.has(b.dataset.fabric);
        setButtonVisible(b, visible);
      });
    }
  }

  function updateRadioSelection() {
    updateOptionButtonAvailability();
    const hasValidSelection = ensureValidSelection();
    if (!hasValidSelection) {
      if (atc) atc.setAttribute('disabled', 'disabled');
      return;
    }

    let matchFound = false;

    radios.forEach(function(radio) {
      radio.classList.remove('selected');

      if (radio.dataset.fabric === selectedFabric && radio.dataset.size === selectedSize) {
        if (!radio.checked) radio.checked = true;
        matchFound = true;
      }
    });

    if (!matchFound) {
      if (atc) atc.setAttribute('disabled', 'disabled');
    } else {
      if (atc) atc.removeAttribute('disabled');
      if (typeof variantRadiosElement.onVariantChange === 'function') {
        variantRadiosElement.onVariantChange();
      }
    }
  }

  function handleOptionClick(buttons, type) {
    buttons.forEach(function(button) {
      button.addEventListener('click', function() {
        buttons.forEach(b => b.classList.remove('selected'));
        this.classList.add('selected');
        if (type === 'fabric') {
          selectedFabric = this.dataset.fabric;
        } else {
          selectedSize = this.dataset.size;
        }
        updateRadioSelection();
      });
    });
  }

  handleOptionClick(fabricButtons, 'fabric');
  handleOptionClick(sizeButtons, 'size');

  updateRadioSelection();
});
