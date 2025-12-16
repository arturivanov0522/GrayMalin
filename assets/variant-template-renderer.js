(function () {
  function renderVariantTemplate(picker) {
    if (!picker) return;

    const target = picker.querySelector('[data-variant-render-target]');
    const template = picker.querySelector('script[type="text/x-variant-template"]');
    if (!target || !template) return;

    const templateContent = template.textContent.trim();
    if (!templateContent) return;

    target.innerHTML = templateContent;

    // Re-run Shopify variant logic after dynamic render
    if (typeof picker.updateVariantDisplayProperty === 'function') {
      picker.updateVariantDisplayProperty();
    }
    if (typeof picker.onVariantChange === 'function') {
      picker.onVariantChange();
    }
  }

  function initVariantTemplates() {
    const pickers = document.querySelectorAll('variant-radios, variant-selects');
    pickers.forEach(renderVariantTemplate);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initVariantTemplates);
  } else {
    initVariantTemplates();
  }
})();
