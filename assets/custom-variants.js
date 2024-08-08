document.addEventListener('DOMContentLoaded', function() {
  let selectedFabric = document.querySelector('.custom-option__trigger--fabric.selected')?.dataset.fabric;
  let selectedSize = document.querySelector('.custom-option__trigger--size.selected')?.dataset.size;
  const radios = document.querySelectorAll('input[type="radio"]');
  const atc = document.querySelector('.product__info-wrapper .product-form__submit');
  const variantRadiosElement = document.querySelector('variant-radios');

  function updateRadioSelection() {
    let matchFound = false;

    radios.forEach(function(radio) {
      radio.classList.remove('selected');

      if (radio.dataset.fabric === selectedFabric && radio.dataset.size === selectedSize) {
        radio.checked = true;
        matchFound = true;
        variantRadiosElement?.onVariantChange();
      }
    });

    if (!matchFound) {
      atc.setAttribute('disabled', 'disabled');
    } else {
      atc.removeAttribute('disabled');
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

  handleOptionClick(document.querySelectorAll('.custom-option__trigger--fabric'), 'fabric');
  handleOptionClick(document.querySelectorAll('.custom-option__trigger--size'), 'size');

  updateRadioSelection();
});
