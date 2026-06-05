let productsOutput = document.getElementById("productsOutput");
let allProducts = [];

async function fetchProducts() {
    try {
        let response = await fetch("products.json");

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        allProducts = await response.json();
        console.log("Bottles loaded:", allProducts);

        displayProducts(allProducts);

    } catch (error) {
        console.error("Error fetching products:", error);
        productsOutput.innerHTML = `<p class="text-danger text-center">Failed to load products. Please try again later.</p>`;
    }
}

function displayProducts(products) {
    let output = "";

    for (let product of products) {
        output += `
        <div class="col-12 col-sm-6 col-md-3 col-lg-3">
            <div class="product-card h-100">
                <img src="${product.image}" alt="${product.productName}" class="bottles card-img-top">
                <div class="card-body">
                    <h5 class="card-title">${product.productName}</h5>
                    <div class="info-row text-secondary mb-2 d-flex justify-content-between">
                        <span>Capacity:</span>
                        <span class="value text-dark fw-bold">${product.capacity}</span>
                    </div>
                    <div class="info-row text-secondary mb-2 d-flex justify-content-between">
                        <span>Material:</span>
                        <span class="value text-dark fw-bold">${product.material}</span>
                    </div>
                    <div class="info-row text-secondary mb-2 d-flex justify-content-between">
                        <span>Price:</span>
                        <span class="value text-dark fw-bold">${product.price}</span>
                    </div>
                    <div class="info-row text-secondary mb-2 d-flex justify-content-between">
                        <span>Min Order:</span>
                        <span class="value text-dark fw-bold">${product.minOrder}</span>
                    </div>
                    <hr class="divider">
                    <h6 class="spec-heading">Specifications:</h6>
                    <p class="spec-text">${product.specifications}</p>
                    <button class="btn custom-btn btn-outline-primary w-100 mt-auto" 
                            onclick='openQuoteModal(${JSON.stringify(product).replace(/'/g, "&#39;")})'>
                        Request Quote
                    </button>
                </div>
            </div>
        </div>`;
    }

    productsOutput.innerHTML = output;
}

function filterProducts(category) {
    let filtered = allProducts.filter(product => product.category === category);
    displayProducts(filtered);
}

function openQuoteModal(product) {
    let modal = document.getElementById('quoteModal');
    if (!modal) {
        createQuoteModal();
        modal = document.getElementById('quoteModal');
    }

    document.getElementById('modalTitle').textContent = product.productName;
    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalImage').alt = product.productName;
    document.getElementById('modalCategory').textContent = product.category || '-';
    document.getElementById('modalMaterial').textContent = product.material || 'PET';
    document.getElementById('modalCapacity').textContent = product.capacity || '-';
    document.getElementById('modalPrice').textContent = product.price || '-';
    document.getElementById('modalMinOrder').textContent = product.minOrder || '-';
    document.getElementById('modalSpecs').textContent = product.specifications || '-';

    let bsModal = new bootstrap.Modal(modal);
    bsModal.show();
}

function createQuoteModal() {
    let modalHTML = `
    <div class="modal fade" id="quoteModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-lg modal-dialog-centered">
            <div class="modal-content" style="border-radius: 12px;">
                <div class="modal-header" style="border-bottom: 1px solid #eee; padding: 1.5rem;">
                    <h5 class="modal-title fw-bold" id="modalTitle">Product Name</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body" style="padding: 1.5rem;">
                    <div class="row">
                        <div class="col-md-5">
                            <img src="" id="modalImage" class="img-fluid" alt="" 
                                 style="width: 100%; height: 250px; object-fit: contain; background: #f8f9fa; border-radius: 8px; padding: 1rem;">
                        </div>
                        <div class="col-md-7">
                            <div class="mb-2">
                                <span style="font-weight: 600; color: rgb(51, 51, 51);">Category:</span>
                                <span style="color: #666;" id="modalCategory">-</span>
                            </div>
                            <div class="mb-2">
                                <span style="font-weight: 600; color: #333;">Material:</span>
                                <span style="color: #666;" id="modalMaterial">PET</span>
                            </div>
                            <div class="mb-2">
                                <span style="font-weight: 600; color: #333;">Capacity:</span>
                                <span style="color: #666;" id="modalCapacity">-</span>
                            </div>
                            <div class="mb-2">
                                <span style="font-weight: 600; color: #333;">Price:</span>
                                <span style="color: #666;" id="modalPrice">-</span>
                            </div>
                            <div class="mb-2">
                                <span style="font-weight: 600; color: #333;">Min Order:</span>
                                <span style="color: #666;" id="modalMinOrder">-</span>
                            </div>
                            <div class="mb-2">
                                <span style="font-weight: 600; color: #333;">Specifications:</span>
                                <span style="color: #666;" id="modalSpecs">-</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer" style="border-top: 1px solid #78787c; padding: 1.5rem;">
                    <button type="button" class="btn custom-btn" data-bs-dismiss="modal">Close</button>
                    <button type="button" class="btn custom-btn btn-outline-primary" onclick="downloadSpecs()">
                        <i class="bi bi-download me-2"></i>Download Specs
                    </button>
                </div>
            </div>
        </div>
    </div>`;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function downloadSpecs() {
    let name = document.getElementById('modalTitle').textContent;
    let category = document.getElementById('modalCategory').textContent;
    let material = document.getElementById('modalMaterial').textContent;
    let capacity = document.getElementById('modalCapacity').textContent;
    let price = document.getElementById('modalPrice').textContent;
    let minOrder = document.getElementById('modalMinOrder').textContent;
    let specs = document.getElementById('modalSpecs').textContent;

    let specsText = `PRODUCT SPECIFICATIONS
========================
Product: ${name}
Category: ${category}
Material: ${material}
Capacity: ${capacity}
Price: ${price}
Minimum Order: ${minOrder}
Specifications: ${specs}

Generated by PETBot Manufacturing
Date: ${new Date().toLocaleDateString()}`;

    let blob = new Blob([specsText], { type: 'text/plain' });
    let url = window.URL.createObjectURL(blob);
    let a = document.createElement('a');
    a.href = url;
    a.download = `${name.replace(/\s+/g, '_')}_specs.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

fetchProducts();