(function () {
    'use strict';

    function createModal() {
        if (document.getElementById('productModal')) return;

        var html =
            '<div class="modal fade" id="productModal" tabindex="-1" aria-hidden="true">' +
            '<div class="modal-dialog modal-dialog-centered modal-lg">' +
            '<div class="modal-content">' +

            '<div class="modal-header">' +
            '<h5 class="modal-title fw-bold" id="modalTitle">Product</h5>' +
            '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>' +
            '</div>' +

            '<div class="modal-body">' +
            '<div class="row">' +

            '<div class="col-md-5 text-center mb-3">' +
            '<img id="modalImage" src="" alt="" class="img-fluid rounded border" style="max-height:280px;object-fit:contain;width:100%;">' +
            '</div>' +

            '<div class="col-md-7">' +
            '<p class="mb-2"><strong>Category:</strong> <span id="modalCategory"></span></p>' +
            '<p class="mb-2"><strong>Material:</strong> <span id="modalMaterial"></span></p>' +
            '<p class="mb-2"><strong>Capacity:</strong> <span id="modalCapacity"></span></p>' +
            '<p class="mb-2"><strong>Price:</strong> <span id="modalPrice"></span></p>' +
            '<p class="mb-2"><strong>Min Order:</strong> <span id="modalMinOrder"></span></p>' +
            '<p class="mb-2"><strong>Specifications:</strong> <span id="modalSpecs"></span></p>' +
            '</div>' +

            '</div>' +
            '</div>' +

            '<div class="modal-footer">' +
            '<button type="button" class="btn btn-outline-secondary rounded-pill px-4" data-bs-dismiss="modal">Close</button>' +
            '<button type="button" class="btn btn-outline-primary rounded-pill px-4" id="downloadSpecsBtn">' +
            '<i class="bi bi-download me-1"></i>Download Specs' +
            '</button>' +
            '</div>' +

            '</div>' +
            '</div>' +
            '</div>';

        var div = document.createElement('div');
        div.innerHTML = html;
        document.body.appendChild(div.firstElementChild);
        document.getElementById('downloadSpecsBtn').addEventListener('click', downloadSpecs);
    }

    function getCategory(card) {
        var parent = card.closest('[class*="col-"]');
        if (!parent) return 'All Products';
        var siblings = Array.from(parent.parentElement.children);
        var myIndex = siblings.indexOf(parent);
        for (var i = myIndex - 1; i >= 0; i--) {
            if (siblings[i].tagName === 'H3') {
                return siblings[i].textContent.trim();
            }
        }
        return 'All Products';
    }

    function showModal(card) {
        var img = card.querySelector('img');
        var titleEl = card.querySelector('.card-title');
        var specEl = card.querySelector('.spec-text');

        var rows = card.querySelectorAll('.info-row');
        var data = {};
        rows.forEach(function (row) {
            var spans = row.querySelectorAll('span');
            if (spans.length >= 2) {
                var key = spans[0].textContent.replace(':', '').trim();
                var val = spans[spans.length - 1].textContent.trim();
                data[key] = val;
            }
        });

        var title = titleEl ? titleEl.textContent.trim() : 'Product';
        document.getElementById('modalTitle').textContent = title;
        document.getElementById('modalImage').src = img ? img.getAttribute('src') : '';
        document.getElementById('modalImage').alt = title;
        document.getElementById('modalCategory').textContent = getCategory(card);
        document.getElementById('modalMaterial').textContent = data['Material'] || 'N/A';
        document.getElementById('modalCapacity').textContent = data['Capacity'] || 'N/A';
        document.getElementById('modalPrice').textContent = data['Price'] || 'N/A';
        document.getElementById('modalMinOrder').textContent = data['Min Order'] || 'N/A';
        document.getElementById('modalSpecs').textContent = specEl ? specEl.textContent.trim() : 'N/A';

        var modalEl = document.getElementById('productModal');
        var modal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
        modal.show();
    }

    function downloadSpecs() {
        var title = document.getElementById('modalTitle').textContent;
        var content =
            'Product: ' + title + '\n' +
            'Category: ' + document.getElementById('modalCategory').textContent + '\n' +
            'Material: ' + document.getElementById('modalMaterial').textContent + '\n' +
            'Capacity: ' + document.getElementById('modalCapacity').textContent + '\n' +
            'Price: ' + document.getElementById('modalPrice').textContent + '\n' +
            'Min Order: ' + document.getElementById('modalMinOrder').textContent + '\n' +
            'Specifications: ' + document.getElementById('modalSpecs').textContent;

        var blob = new Blob([content], { type: 'text/plain' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = title.replace(/\s+/g, '_') + '_specs.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    function init() {
        createModal();

        var cards = document.querySelectorAll('.product-card, .card.h-100');
        cards.forEach(function (card) {
            var hasTitle = card.querySelector('.card-title');
            var hasInfo = card.querySelector('.info-row');
            if (!hasTitle || !hasInfo) return;

            var quoteBtn = card.querySelector('a.btn, a.custom-btn');
            if (quoteBtn) {
                quoteBtn.style.cursor = 'pointer';
                quoteBtn.addEventListener('click', function (e) {
                    e.preventDefault();
                    e.stopPropagation();
                    showModal(card);
                });
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();