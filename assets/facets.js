class FacetFiltersForm extends HTMLElement {
  constructor() {
    super();
    this.onActiveFilterClick = this.onActiveFilterClick.bind(this);

    this.debouncedOnSubmit = debounce((event) => {
      this.onSubmitHandler(event);
      //alert("event");
    }, 500);

    const facetForm = this.querySelector('form');    
    const applyButton = facetForm.querySelectorAll('.apply-button');
    if(applyButton.length === 0) {
      facetForm.addEventListener('input', this.debouncedOnSubmit.bind(this));
    } else {
      applyButton.forEach(button => {
        button.addEventListener('click', (event) => {
          this.onSubmitHandler(event, true);
          setTimeout(() => {
            button.closest('.filter-drawer-details').querySelector('.modal__close').click();
          }, 500);
        });
      });
    }    
    
    if(facetForm.querySelectorAll('.mobile-facets__checkbox')) {
      const cbItems = facetForm.querySelectorAll('.mobile-facets__checkbox');
      cbItems.forEach(cbItem => {
        cbItem.addEventListener('change', (event) => {
          // console.log("cbItems", cbItem);
          this.onSubmitHandler(event, false);
        });
      });
    }

    FacetFiltersForm.updateFacetCta();

    const facetWrapper = this.querySelector('#FacetsWrapperDesktop');
    if (facetWrapper) facetWrapper.addEventListener('keyup', onKeyUpEscape);
  }

  static setListeners() {
    const onHistoryChange = (event) => {
      const searchParams = event.state ? event.state.searchParams : FacetFiltersForm.searchParamsInitial;
      if (searchParams === FacetFiltersForm.searchParamsPrev) return;
      FacetFiltersForm.renderPage(searchParams, null, false);
    };
    window.addEventListener('popstate', onHistoryChange);
  }  

  static toggleActiveFacets(disable = true) {
    document.querySelectorAll('.js-facet-remove').forEach((element) => {
      element.classList.toggle('disabled', disable);
    });
  }

  static collectSelectedFilters() {
    const filterInputs = document.querySelectorAll('input[name="filter.p.tag"]:checked');
    const filtersByType = {};

    filterInputs.forEach((input) => {
      const type = input.dataset.filterType || input.closest('[data-filter-type]')?.dataset.filterType || 'tag';
      const value = (input.value || '').trim();
      if (!value) return;

      const labelSource = input.dataset.filterLabel || input.closest('.facets__label')?.querySelector('.facet-checkbox__text');
      const label = labelSource ? labelSource.textContent.trim() : value;

      if (!filtersByType[type]) {
        filtersByType[type] = [];
      }

      const alreadyAdded = filtersByType[type].some((entry) => entry.value === value);
      if (!alreadyAdded) {
        filtersByType[type].push({ type, value, label });
      }
    });

    return filtersByType;
  }

  static buildConstraint(filtersByType) {
    const types = Object.keys(filtersByType)
      .filter((type) => filtersByType[type].length > 0)
      .sort();
    if (!types.length) return '';

    let combinations = filtersByType[types[0]].map((entry) => [entry.value]);

    for (let index = 1; index < types.length; index += 1) {
      const currentTypeValues = filtersByType[types[index]];
      const nextCombinations = [];

      combinations.forEach((combo) => {
        currentTypeValues.forEach((entry) => {
          nextCombinations.push([...combo, entry.value]);
        });
      });

      combinations = nextCombinations;
    }

    const constraintValues = combinations.map((combo) => combo.join('+'));
    const uniqueConstraintValues = [...new Set(constraintValues)];
    return uniqueConstraintValues.join(',');
  }

  static createActiveFacetElement(selection) {
    const facetRemove = document.createElement('facet-remove');
    facetRemove.className = 'active-facets__button-wrapper';

    const anchor = document.createElement('a');
    anchor.setAttribute('href', '#');
    anchor.className = 'active-facets__button active-facets__button--light';

    const buttonInner = document.createElement('span');
    buttonInner.className = 'active-facets__button-inner button button--tertiary';

    const valueSpan = document.createElement('span');
    valueSpan.className = 'active-facets__value';
    valueSpan.textContent = selection.label;
    valueSpan.dataset.filterType = selection.type;
    valueSpan.dataset.filterValue = selection.value;

    const closeIcon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    closeIcon.setAttribute('width', '11');
    closeIcon.setAttribute('height', '10');
    closeIcon.setAttribute('viewBox', '0 0 11 10');
    closeIcon.setAttribute('fill', 'none');
    closeIcon.setAttribute('xmlns', 'http://www.w3.org/2000/svg');

    const closePath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    closePath.setAttribute('d', 'M1.18164 9.30469C1.0957 9.22266 1.03906 9.125 1.01172 9.01172C0.984375 8.89844 0.984375 8.78516 1.01172 8.67188C1.04297 8.55859 1.09961 8.46289 1.18164 8.38477L4.7793 4.77539L1.18164 1.17188C1.09961 1.09375 1.04492 0.998047 1.01758 0.884766C0.990234 0.771484 0.990234 0.658203 1.01758 0.544922C1.04492 0.431641 1.09961 0.333984 1.18164 0.251953C1.26758 0.166016 1.36719 0.109375 1.48047 0.0820312C1.59375 0.0546875 1.70703 0.0546875 1.82031 0.0820312C1.93359 0.109375 2.03125 0.164062 2.11328 0.246094L5.7168 3.84961L9.31445 0.246094C9.39648 0.160156 9.49414 0.105469 9.60742 0.0820312C9.7207 0.0546875 9.83203 0.0546875 9.94141 0.0820312C10.0547 0.109375 10.1562 0.166016 10.2461 0.251953C10.3281 0.333984 10.3828 0.431641 10.4102 0.544922C10.4414 0.658203 10.4414 0.771484 10.4102 0.884766C10.3828 0.994141 10.3281 1.0918 10.2461 1.17773L6.64844 4.77539L10.2461 8.37891C10.3281 8.46484 10.3828 8.56445 10.4102 8.67773C10.4375 8.78711 10.4375 8.89844 10.4102 9.01172C10.3828 9.125 10.3281 9.22266 10.2461 9.30469C10.1602 9.39062 10.0605 9.44727 9.94727 9.47461C9.83398 9.50195 9.7207 9.50195 9.60742 9.47461C9.49414 9.44727 9.39648 9.39258 9.31445 9.31055L5.7168 5.70703L2.11328 9.31055C2.03125 9.39258 1.93359 9.44727 1.82031 9.47461C1.71094 9.50195 1.59766 9.50195 1.48047 9.47461C1.36719 9.44727 1.26758 9.39062 1.18164 9.30469Z');
    closePath.setAttribute('fill', '#2E5C7C');
    closeIcon.appendChild(closePath);

    const hiddenLabel = document.createElement('span');
    hiddenLabel.className = 'visually-hidden';
    hiddenLabel.textContent = 'Clear filter';

    buttonInner.appendChild(valueSpan);
    buttonInner.appendChild(closeIcon);
    buttonInner.appendChild(hiddenLabel);

    anchor.appendChild(buttonInner);
    facetRemove.appendChild(anchor);

    return facetRemove;
  }

  static updateActiveFacetsFromSelections() {
    const filtersByType = FacetFiltersForm.collectSelectedFilters();
    const selections = [];

    Object.keys(filtersByType).forEach((type) => {
      filtersByType[type].forEach((entry) => {
        selections.push(entry);
      });
    });

    const containers = document.querySelectorAll('.active-facets');

    containers.forEach((container) => {
      const existingButtons = container.querySelectorAll('.active-facets__button-wrapper');
      existingButtons.forEach((button) => {
        if (!button.classList.contains('active-list-js')) {
          button.remove();
        }
      });

      const clearAllElement = container.querySelector('.active-facets__button-wrapper.active-list-js');

      selections.forEach((selection) => {
        const activeFacet = FacetFiltersForm.createActiveFacetElement(selection);
        if (clearAllElement) {
          container.insertBefore(activeFacet, clearAllElement);
        } else {
          container.appendChild(activeFacet);
        }
      });

      if (clearAllElement) {
        clearAllElement.style.display = selections.length ? 'block' : 'none';
      }
    });

    FacetFiltersForm.toggleActiveFacets(false);
  }

  static renderPage(searchParams, event, updateURLHash = true) {
    // Keep only search-related parameters and remove filter-related ones
    const currentParams = new URLSearchParams(window.location.search);
    const combinedParams = new URLSearchParams(searchParams);
    // Preserve only the non-filter params (e.g., `q`, `type`)
    currentParams.forEach((value, key) => {
      const isFilterParam = key.startsWith('filter.') || key.startsWith('sort_by') || key === 'constraint';
      if (!combinedParams.has(key) && !isFilterParam) {
        combinedParams.append(key, value);
      }
    });
  
    const finalParams = combinedParams.toString();
    FacetFiltersForm.searchParamsPrev = finalParams;
  
    const sections = FacetFiltersForm.getSections();
    sections.forEach((section) => {
      const url = `${window.location.pathname}?section_id=${section.section}&${finalParams}`;
      FacetFiltersForm.renderSectionFromFetch(url, event, finalParams);
    });
  
    if (updateURLHash) FacetFiltersForm.updateURLHash(finalParams);
  }

  static renderSectionFromFetch(url, event, searchParams) {
    fetch(url)
      .then((response) => response.text())
      .then((responseText) => {
        const html = responseText;
        FacetFiltersForm.filterData = [...FacetFiltersForm.filterData, { html, url }];
        FacetFiltersForm.renderFilters(html, event, searchParams);
        FacetFiltersForm.renderProductGridContainer(html);
        FacetFiltersForm.renderProductCount(html);
        if (typeof initializeScrollAnimationTrigger === 'function') initializeScrollAnimationTrigger(html.innerHTML);
        
        document.querySelectorAll('.collection .collection-grid-callout').forEach(el => {
          if(searchParams.includes('filter.') || searchParams.includes('constraint=')){
            el.setAttribute('hidden', '');
          } else {
            el.removeAttribute('hidden', '');
          }
        });
      });      
  }

  static renderSectionFromCache(filterDataUrl, event, url, searchParams) {
    const html = FacetFiltersForm.filterData.find(filterDataUrl).html;
    FacetFiltersForm.renderFilters(html, event, searchParams);
    FacetFiltersForm.renderProductGridContainer(html);
    FacetFiltersForm.renderProductCount(html);
    if (typeof initializeScrollAnimationTrigger === 'function') initializeScrollAnimationTrigger(html.innerHTML);

    document.querySelectorAll('.collection .collection-grid-callout').forEach(el => {
      if(url.includes('filter.') || url.includes('constraint=')){
        el.setAttribute('hidden', '');
      } else {
        el.removeAttribute('hidden', '');
      }
    });
  }

  static renderProductGridContainer(html) {
    document.getElementById('ProductGridContainer').innerHTML = new DOMParser()
      .parseFromString(html, 'text/html')
      .getElementById('ProductGridContainer').innerHTML;

    document
      .getElementById('ProductGridContainer')
      .querySelectorAll('.scroll-trigger')
      .forEach((element) => {
        // element.classList.add('scroll-trigger--cancel');
      });    
  }

  static renderProductCount(html) {
    // console.log("html", html);
    const count = new DOMParser().parseFromString(html, 'text/html').getElementById('ProductCount').innerHTML;
    const container = document.getElementById('ProductCount');
    const containerDesktop = document.getElementById('ProductCountDesktop');
    container.innerHTML = count;
    container.classList.remove('loading');
    if (containerDesktop) {
      containerDesktop.innerHTML = count;
      containerDesktop.classList.remove('loading');
    }
    const loadingSpinners = document.querySelectorAll('.facets-container .loading__spinner, facet-filters-form .loading__spinner');
    loadingSpinners.forEach((spinner) => spinner.classList.add('hidden'));

    // console.log("html text", new DOMParser().parseFromString(html, 'text/html').getElementById('ProductGridContainer').getAttribute("data-pro-cnt"));

    // Temp hide
    //const pro_cnt = new DOMParser().parseFromString(html, 'text/html').getElementById('ProductGridContainer').getAttribute("data-pro-cnt");
    //document.querySelector(".mobile-drawer-filter-result-count").innerHTML = "(" + pro_cnt + ")";
  }

  static renderFilters(html, event, searchParams) {
    const parsedHTML = new DOMParser().parseFromString(html, 'text/html');

    const facetDetailsElements = parsedHTML.querySelectorAll(
      '#FacetFiltersForm .js-filter, #FacetFiltersFormMobile .js-filter, #FacetFiltersPillsForm .js-filter, .mobile-facets__main .js-filter'
    );
    const matchesIndex = (element) => {
      const jsFilter = event ? event.target.closest('.js-filter') : undefined;
      return jsFilter ? element.dataset.index === jsFilter.dataset.index : false;
    };
    const facetsToRender = Array.from(facetDetailsElements).filter((element) => !matchesIndex(element));
    const countsToRender = Array.from(facetDetailsElements).find(matchesIndex);

    facetsToRender.forEach((element) => {
      document.querySelector(`.js-filter[data-index="${element.dataset.index}"]`).innerHTML = element.innerHTML;
    });

    FacetFiltersForm.renderActiveFacets(parsedHTML);
    FacetFiltersForm.renderAdditionalElements(parsedHTML);

    FacetFiltersForm.updateActiveFacetsFromSelections();

    if (countsToRender) {
      const closestJSFilterID = event.target.closest('.js-filter').id;

      if (closestJSFilterID) {
        FacetFiltersForm.renderCounts(countsToRender, event.target.closest('.js-filter'));
        FacetFiltersForm.renderMobileCounts(countsToRender, document.getElementById(closestJSFilterID));

        const newElementSelector = document
          .getElementById(closestJSFilterID)
          .classList.contains('mobile-facets__details')
          ? `#${closestJSFilterID} .mobile-facets__close-button`
          : `#${closestJSFilterID} .facets__summary`;
        const newElementToActivate = document.querySelector(newElementSelector);
        if (newElementToActivate) newElementToActivate.focus();
      }
      
      
    }
    // TODO: This is temporary. Force the Clear All button to display if any filters active on the URL
    const clear_filters = document.querySelectorAll('.active-list-js');
    if(searchParams.includes('filter') || searchParams.includes('constraint=')){
      clear_filters.forEach((element) => {
        element.style.display = 'block';
      })
    }
  }

  static renderActiveFacets(html) {
    const activeFacetElementSelectors = ['.active-facets-mobile', '.active-facets-desktop'];

    activeFacetElementSelectors.forEach((selector) => {
      const activeFacetsElement = html.querySelector(selector);
      if (!activeFacetsElement) return;
      document.querySelector(selector).innerHTML = activeFacetsElement.innerHTML;
    });

    FacetFiltersForm.toggleActiveFacets(false);
  }

  static renderAdditionalElements(html) {
    const mobileElementSelectors = ['.mobile-facets__open', '.mobile-facets__count', '.sorting', '.ProductCount', '.js-collection-modal-content .facets-layout-list.mobile-facets__list'];

    mobileElementSelectors.forEach((selector) => {
      if (!html.querySelector(selector)) return;
      document.querySelector(selector).innerHTML = html.querySelector(selector).innerHTML;
    });

    const facetPillsDestination = document.querySelectorAll(`.FacetFiltersPillsForm`);
    const facetPillsSource = html.querySelectorAll(`.FacetFiltersPillsForm`);
    if (facetPillsSource.length > 0 && facetPillsDestination.length > 0 && (facetPillsSource.length === facetPillsDestination.length)) {
      for (let i = 0; i < facetPillsDestination.length; i++) {
        facetPillsDestination[i].innerHTML = facetPillsSource[i].innerHTML;
      }
    }


    html.querySelectorAll('.facets__label').forEach(function (el) {
      if (!el.classList.contains('js-facets__label')) {
        let jsLabel = document.querySelector('.js-collection-modal-content label[for="' + el.getAttribute('for') + '"]');
        
        if(jsLabel){
          if (!el.classList.contains('active')) {
            jsLabel.classList.remove('active');
            jsLabel.querySelector('input').removeAttribute('checked');
          } else {
            jsLabel.classList.add('active');
            jsLabel.querySelector('input').setAttribute('checked', true);                    
          }          
        }        
      }
    });

    if(document.getElementById('FacetFiltersFormMobile')){
      document.getElementById('FacetFiltersFormMobile').closest('menu-drawer')?.bindEvents();
    }    

    FacetFiltersForm.updateFacetCta()
  }

  static renderCounts(source, target) {
    const targetSummary = target.querySelector('.facets__summary');
    const sourceSummary = source.querySelector('.facets__summary');

    if (sourceSummary && targetSummary) {
      targetSummary.outerHTML = sourceSummary.outerHTML;
    }

    const targetHeaderElement = target.querySelector('.facets__header');
    const sourceHeaderElement = source.querySelector('.facets__header');

    if (sourceHeaderElement && targetHeaderElement) {
      targetHeaderElement.outerHTML = sourceHeaderElement.outerHTML;
    }

    const targetWrapElement = target.querySelector('.facets-wrap');
    const sourceWrapElement = source.querySelector('.facets-wrap');

    if (sourceWrapElement && targetWrapElement) {
      const isShowingMore = Boolean(target.querySelector('show-more-button .label-show-more.hidden'));
      if (isShowingMore) {
        sourceWrapElement
          .querySelectorAll('.facets__item.hidden')
          .forEach((hiddenItem) => hiddenItem.classList.replace('hidden', 'show-more-item'));
      }

      targetWrapElement.outerHTML = sourceWrapElement.outerHTML;
    }
  }

  static renderMobileCounts(source, target) {
    const targetFacetsList = target.querySelector('.mobile-facets__list');
    const sourceFacetsList = source.querySelector('.mobile-facets__list');

    if (sourceFacetsList && targetFacetsList) {
      targetFacetsList.outerHTML = sourceFacetsList.outerHTML;
    }
  }

  static updateURLHash(searchParams) {
    const currentParams = new URLSearchParams(window.location.search);
    const newParams = new URLSearchParams(searchParams);

    // Keep non-filter params and merge them with the newParams
    currentParams.forEach((value, key) => {
      if (!newParams.has(key) && !key.startsWith('filter.') && !key.startsWith('sort_by')) {
        newParams.append(key, value);
      }
    });
  
    // Update the URL with only non-filter params and any active filters
    history.pushState({ searchParams: newParams.toString() }, '', `${window.location.pathname}?${newParams.toString()}`);
  }

  static updateFacetCta() {    
    const drawerCTA = document.querySelector('.js-mobile-facets__footer');
    if(new URLSearchParams(window.location.search).toString()){
      drawerCTA.classList.add('active-filters');
    } else {
      drawerCTA.classList.remove('active-filters');
    }
  }

  static getSections() {
    return [
      {
        section: document.getElementById('product-grid').dataset.id,
      },
    ];
  }

  createSearchParams(form) {
    const formData = new FormData(form);
    const params = new URLSearchParams();

    formData.forEach((value, key) => {
      if (key === 'filter.p.tag') return;
      if (key === 'constraint') return;
      if (value === undefined || value === null || value === '') return;
      params.append(key, value);
    });

    const filtersByType = FacetFiltersForm.collectSelectedFilters();
    const constraintValue = FacetFiltersForm.buildConstraint(filtersByType);

    if (constraintValue) {
      params.set('constraint', constraintValue);
    }

    return params.toString();
  }

  onSubmitForm(searchParams, event) {
    FacetFiltersForm.renderPage(searchParams, event);    
  }

  onSubmitHandler(event, flag) {
    event.preventDefault();
    const sortFilterForms = document.querySelectorAll('.facet-filters-form form');    
  
    if (event.srcElement.className === 'mobile-facets__checkbox') {
      const searchParams = this.createSearchParams(event.target.closest('form'));
      var new_url = location.href;
      if(searchParams.indexOf("?") != -1) {
        new_url = location.href.split("?")[0] + searchParams;
      } else {
        new_url = new_url + "?" + searchParams;
      }
      // console.log("searchParams", new_url);
      fetch(new_url)
      .then((response) => response.text())
      .then((responseText) => {
        const html = responseText;
        // console.log("html", html);
        // Temp hide
        //const pro_cnt = new DOMParser().parseFromString(html, 'text/html').getElementById('ProductGridContainer').getAttribute("data-pro-cnt");
        //document.querySelector(".mobile-drawer-filter-result-count").innerHTML = "(" + pro_cnt + ")";
      });     
    } else {
      const aggregatedParams = new URLSearchParams();
      const isMobile = event.target.closest('form').id === 'FacetFiltersFormMobile';

      sortFilterForms.forEach((form) => {
        if (!isMobile) {
          if (form.id === 'FacetSortForm' || form.id === 'FacetFiltersForm' || form.id === 'FacetSortDrawerForm') {
            const noJsElements = document.querySelectorAll('.no-js-list');
            noJsElements.forEach((el) => el.remove());
            const formParams = new URLSearchParams(this.createSearchParams(form));
            formParams.forEach((value, key) => {
              if (key === 'constraint') {
                if (!aggregatedParams.has(key)) {
                  aggregatedParams.set(key, value);
                }
              } else {
                aggregatedParams.append(key, value);
              }
            });
          }
        } else if (form.id === 'FacetFiltersFormMobile') {
          const formParams = new URLSearchParams(this.createSearchParams(form));
          formParams.forEach((value, key) => {
            if (key === 'constraint') {
              if (!aggregatedParams.has(key)) {
                aggregatedParams.set(key, value);
              }
            } else {
              aggregatedParams.append(key, value);
            }
          });
        }
      });

      this.onSubmitForm(aggregatedParams.toString(), event);

      if(document.querySelector('.active-facets-alternate__button-remove')){
        document.querySelector('.active-facets-alternate__button-remove').classList.remove('clear-all--active')
      }
    }
  }

  onActiveFilterClick(event) {
    event.preventDefault();

    const formElement = this.querySelector('form');
    const newSearchParams = new URLSearchParams();

    if (formElement) {
      const createdParams = this.createSearchParams(formElement);
      if (createdParams) {
        const createdSearchParams = new URLSearchParams(createdParams);
        createdSearchParams.forEach((value, key) => {
          newSearchParams.append(key, value);
        });
      }
    }

    const currentParams = new URLSearchParams(window.location.search);
    const currentSort = currentParams.get('sort_by');
    if (currentSort && !newSearchParams.has('sort_by')) {
      newSearchParams.append('sort_by', currentSort);
    }

    FacetFiltersForm.renderPage(newSearchParams.toString(), event);
  }
}

FacetFiltersForm.filterData = [];
FacetFiltersForm.searchParamsInitial = window.location.search.slice(1);
FacetFiltersForm.searchParamsPrev = window.location.search.slice(1);
customElements.define('facet-filters-form', FacetFiltersForm);
FacetFiltersForm.setListeners();

class PriceRange extends HTMLElement {
  constructor() {
    super();
    this.querySelectorAll('input').forEach((element) =>
      element.addEventListener('change', this.onRangeChange.bind(this))
    );
    this.setMinAndMaxValues();
  }

  onRangeChange(event) {
    this.adjustToValidValues(event.currentTarget);
    this.setMinAndMaxValues();
  }

  setMinAndMaxValues() {
    const inputs = this.querySelectorAll('input');
    const minInput = inputs[0];
    const maxInput = inputs[1];
    if (maxInput.value) minInput.setAttribute('max', maxInput.value);
    if (minInput.value) maxInput.setAttribute('min', minInput.value);
    if (minInput.value === '') maxInput.setAttribute('min', 0);
    if (maxInput.value === '') minInput.setAttribute('max', maxInput.getAttribute('max'));
  }

  adjustToValidValues(input) {
    const value = Number(input.value);
    const min = Number(input.getAttribute('min'));
    const max = Number(input.getAttribute('max'));

    if (value < min) input.value = min;
    if (value > max) input.value = max;
  }
}

customElements.define('price-range', PriceRange);

class FacetRemove extends HTMLElement {
  constructor() {
    super();
    const facetLink = this.querySelector('a');
    facetLink.setAttribute('role', 'button');
    facetLink.addEventListener('click', this.closeFilter.bind(this));
    facetLink.addEventListener('keyup', (event) => {
      event.preventDefault();
      if (event.code.toUpperCase() === 'SPACE') this.closeFilter(event);
    });
  }
  
  closeFilter(event) {
    event.preventDefault();
    const activeCheckboxes = document.querySelectorAll('.facet-checkbox__text')

    event.target.querySelectorAll('.active-facets__value').forEach((activeFacet) => {
      activeCheckboxes.forEach((el) => {
        const inputElement = el.closest('.js-facets__label')?.querySelector('input');
        if (!inputElement) return;

        const facetValue = activeFacet.dataset.filterValue || activeFacet.textContent.trim();
        const facetType = activeFacet.dataset.filterType;
        const inputType = inputElement.dataset.filterType || inputElement.closest('[data-filter-type]')?.dataset.filterType;
        const matchesValue = facetValue && inputElement.value === facetValue;
        const matchesType = !facetType || (inputType === facetType);
        const matchesLabel = el.textContent.toLowerCase().trim() === activeFacet.textContent.toLowerCase().trim();

        if ((matchesValue && matchesType) || matchesLabel) {
          inputElement.checked = false;
        }
      });
    });

    if(this.classList.contains('clear-all-filters')){      
      document.querySelectorAll('.mobile-facets__checkbox').forEach((el) => {        
        el.checked = false;
        if(el.closest('label')) {
          el.closest('label').classList.remove('active');
        }
      });
    }
    
    const form = this.closest('facet-filters-form') || document.querySelector('facet-filters-form');
    form.onActiveFilterClick(event);    

    if(this.querySelector('.active-facets-alternate__button-remove')){
      this.querySelector('.active-facets-alternate__button-remove').classList.add('clear-all--active')
      this.closest('.facets__list').querySelectorAll('input').forEach(el => el.checked = false)
    }           
  }
}

customElements.define('facet-remove', FacetRemove);

document.addEventListener('DOMContentLoaded', () => {
  FacetFiltersForm.updateActiveFacetsFromSelections();
});
