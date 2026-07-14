// Tableau principal des produits gérés par l'administrateur
const adminProducts = [
    {
        id: 1,
        name: 'Laptop Pro 15"',
        price: 999,
        category: 'laptop',
        description: 'Processeur Intel i7, 16 Go RAM, SSD 512 Go',
        image: 'images/laptop.webp',
        stock: 5
    },
    {
        id: 2,
        name: 'SmartPhone Pro',
        price: 799,
        category: 'telephone',
        description: 'Écran AMOLED, caméra 48 MP, 5G',
        image: 'images/telephone.webp',
        stock: 8
    },
    {
        id: 3,
        name: 'UltraBook Slim',
        price: 1299,
        category: 'laptop',
        description: 'Léger et performant, parfait pour les nomades',
        image: 'images/laptop.webp',
        stock: 4
    },
    {
        id: 4,
        name: 'MobileMax',
        price: 699,
        category: 'telephone',
        description: 'Grand écran 6.7", batterie 5000 mAh',
        image: 'images/telephone.webp',
        stock: 6
    },
    {
        id: 5,
        name: 'Casque Wireless Pro',
        price: 299,
        category: 'accessoire',
        description: 'Bluetooth 5.3, réduction de bruit, 30 h',
        image: 'images/casque.webp',
        stock: 10
    },
    {
        id: 6,
        name: 'SmartWatch Elite',
        price: 399,
        category: 'accessoire',
        description: 'Écran AMOLED, suivi santé et notifications',
        image: 'images/montre.webp',
        stock: 7
    }
];

// Ajoute un lien "Admin" dans la navbar pour accéder à la section d'administration
function addAdminNavLink() {
    const navList = document.querySelector('.navbar-nav');
    if (!navList || document.getElementById('adminNavLink')) return;

    const li = document.createElement('li');
    li.className = 'nav-item';
    li.innerHTML = '<a class="nav-link" href="#admin" id="adminNavLink">Admin</a>';
    navList.appendChild(li);

    const adminLink = document.getElementById('adminNavLink');
    adminLink.addEventListener('click', function (event) {
        event.preventDefault();
        const adminSection = document.getElementById('adminSection');
        if (adminSection) {
            adminSection.classList.remove('d-none');
            adminSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// Affiche la liste des produits ajoutés dans le tableau de gestion
function renderAdminProducts() {
    const list = document.getElementById('adminProductList');
    if (!list) return;

    list.innerHTML = '';

    if (adminProducts.length === 0) {
        list.innerHTML = '<tr><td colspan="5" class="text-center text-muted">Aucun produit ajouté pour le moment.</td></tr>';
        return;
    }

    adminProducts.forEach((product) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.name}</td>
            <td>${product.price}€</td>
            <td>${product.category}</td>
            <td>${product.description}</td>
            <td><button type="button" class="btn btn-sm btn-danger" data-id="${product.id}">Supprimer</button></td>
        `;
        list.appendChild(row);
    });
}

// Crée la section Admin et son formulaire d'ajout de produits
function createAdminSection() {
    const main = document.querySelector('main');
    if (!main || document.getElementById('adminSection')) return;

    const section = document.createElement('section');
    section.id = 'adminSection';
    section.className = 'py-5 d-none';
    section.innerHTML = `
        <div class="container">
            <h2 class="text-center mb-4">Gestion des produits</h2>
            <p class="text-center text-muted mb-4">Ajoutez ici les produits à vendre depuis l’interface d’administration.</p>

            <form id="adminProductForm" class="row g-3 mb-5">
                <div class="col-md-6">
                    <label for="productName" class="form-label">Nom du produit</label>
                    <input type="text" class="form-control" id="productName" required>
                </div>
                <div class="col-md-3">
                    <label for="productPrice" class="form-label">Prix (€)</label>
                    <input type="number" class="form-control" id="productPrice" min="0" required>
                </div>
                <div class="col-md-3">
                    <label for="productCategory" class="form-label">Catégorie</label>
                    <input type="text" class="form-control" id="productCategory" placeholder="laptop, telephone..." required>
                </div>
                <div class="col-md-3">
                    <label for="productStock" class="form-label">Stock</label>
                    <input type="number" class="form-control" id="productStock" min="0" value="1" required>
                </div>
                <div class="col-12">
                    <label for="productDescription" class="form-label">Description</label>
                    <textarea class="form-control" id="productDescription" rows="3" required></textarea>
                </div>
                <div class="col-12">
                    <label for="productImage" class="form-label">Image</label>
                    <input type="text" class="form-control" id="productImage" placeholder="images/nom.webp">
                </div>
                <div class="col-12 text-end">
                    <button type="submit" class="btn btn-primary">Ajouter le produit</button>
                </div>
            </form>

            <div class="table-responsive">
                <table class="table table-striped align-middle">
                    <thead>
                        <tr>
                            <th>Nom</th>
                            <th>Prix</th>
                            <th>Catégorie</th>
                            <th>Description</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody id="adminProductList"></tbody>
                </table>
            </div>
        </div>
    `;

    main.appendChild(section);
    renderAdminProducts();

    // Gère l'ajout d'un nouveau produit depuis le formulaire
    document.getElementById('adminProductForm').addEventListener('submit', function (event) {
        event.preventDefault();

        const product = {
            id: Date.now(),
            name: document.getElementById('productName').value.trim(),
            price: Number(document.getElementById('productPrice').value),
            category: document.getElementById('productCategory').value.trim().toLowerCase(),
            stock: Number(document.getElementById('productStock').value),
            description: document.getElementById('productDescription').value.trim(),
            image: document.getElementById('productImage').value.trim() || 'images/default.webp'
        };

        if (!product.name || !product.price || !product.category || !product.description || product.stock < 1) {
            alert('Veuillez remplir tous les champs obligatoires et vérifier le stock.');
            return;
        }

        adminProducts.push(product);
        this.reset();
        renderAdminProducts();
    });

    // Gère la suppression d'un produit depuis la liste
    document.getElementById('adminProductList').addEventListener('click', function (event) {
        const button = event.target.closest('button[data-id]');
        if (!button) return;

        const productId = Number(button.getAttribute('data-id'));
        const index = adminProducts.findIndex((item) => item.id === productId);
        if (index !== -1) {
            adminProducts.splice(index, 1);
            renderAdminProducts();
        }
    });
}

let panier = JSON.parse(localStorage.getItem('techshop-panier')) || [];

function renderProducts() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;

    grid.innerHTML = '';

    const activeFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'tous';
    const searchInput = document.getElementById('searchInput');
    const searchTerm = (searchInput?.value || '').trim().toLowerCase();
    const priceRange = document.getElementById('priceRange');
    const maxPrice = Number(priceRange?.value || 2000);

    const produitsFiltres = adminProducts.filter((product) => {
        const matchCategory = activeFilter === 'tous' || product.category === activeFilter;
        const matchSearch = !searchTerm || product.name.toLowerCase().includes(searchTerm) || product.description.toLowerCase().includes(searchTerm);
        const matchPrice = product.price <= maxPrice;
        return matchCategory && matchSearch && matchPrice;
    });

    if (produitsFiltres.length === 0) {
        grid.innerHTML = '<div class="col-12 text-center text-muted py-4">Aucun produit ne correspond à votre recherche.</div>';
        return;
    }

    produitsFiltres.forEach((product) => {
        const col = document.createElement('div');
        col.className = 'col-12 col-sm-6 col-lg-3 mb-4 product-item';
        col.setAttribute('data-category', product.category);
        col.innerHTML = `
            <div class="card product-card h-100">
                <div class="product-image"><img src="${product.image}" alt="${product.name}"></div>
                <div class="card-body">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text text-muted">${product.description}</p>
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <span class="h5 mb-0" style="color: #667eea;">${product.price}€</span>
                        <small class="text-secondary">Stock: ${product.stock}</small>
                    </div>
                    <button class="btn btn-buy btn-sm w-100" onclick="ajouterAuPanier(${product.id})">Ajouter au panier</button>
                </div>
            </div>
        `;
        grid.appendChild(col);
    });
}

function sauvegarderEtMettreAJour() {
    localStorage.setItem('techshop-panier', JSON.stringify(panier));
    renderCart();
}

function ajouterAuPanier(id) {
    const produit = adminProducts.find((item) => item.id === id);
    if (!produit) return;

    const produitPanier = panier.find((item) => item.id === id);
    if (produitPanier) {
        if (produitPanier.quantite >= produit.stock) {
            alert('Stock maximum atteint.');
            return;
        }
        produitPanier.quantite += 1;
    } else {
        panier.push({
            id: produit.id,
            name: produit.name,
            price: produit.price,
            image: produit.image,
            quantite: 1
        });
    }

    sauvegarderEtMettreAJour();
}

function retirerDuPanier(id) {
    panier = panier.filter((item) => item.id !== id);
    sauvegarderEtMettreAJour();
}

function changerQuantite(id, nouvelleQte) {
    const produit = adminProducts.find((item) => item.id === id);
    const produitPanier = panier.find((item) => item.id === id);
    if (!produit || !produitPanier) return;

    if (nouvelleQte <= 0) {
        retirerDuPanier(id);
        return;
    }

    if (nouvelleQte > produit.stock) {
        alert('Stock maximum atteint.');
        produitPanier.quantite = produit.stock;
    } else {
        produitPanier.quantite = nouvelleQte;
    }

    sauvegarderEtMettreAJour();
}

function renderCart() {
    const cartBody = document.getElementById('cartBodyOffcanvas');
    const cartBodyModal = document.getElementById('cartBody');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotalOffcanvas');
    const cartTotalModal = document.getElementById('cartTotal');

    if (cartCount) {
        const totalItems = panier.reduce((sum, item) => sum + item.quantite, 0);
        cartCount.textContent = totalItems;
    }

    const total = panier.reduce((sum, item) => sum + item.quantite * item.price, 0);

    if (cartTotal) cartTotal.textContent = `${total.toFixed(2)}€`;
    if (cartTotalModal) cartTotalModal.textContent = `${total.toFixed(2)}€`;

    const renderContent = (target) => {
        if (!target) return;

        if (panier.length === 0) {
            target.innerHTML = '<p class="text-muted">Votre panier est vide pour le moment.</p>';
            return;
        }

        target.innerHTML = `
            <div class="list-group">
                ${panier.map((item) => `
                    <div class="list-group-item d-flex justify-content-between align-items-start gap-2">
                        <div>
                            <strong>${item.name}</strong>
                            <div class="text-muted small">${item.price}€ x ${item.quantite}</div>
                        </div>
                        <div class="d-flex flex-column align-items-end gap-2">
                            <span class="fw-bold">${(item.price * item.quantite).toFixed(2)}€</span>
                            <div class="btn-group btn-group-sm">
                                <button class="btn btn-outline-secondary" onclick="changerQuantite(${item.id}, ${item.quantite - 1})">-</button>
                                <button class="btn btn-outline-secondary" onclick="changerQuantite(${item.id}, ${item.quantite + 1})">+</button>
                            </div>
                            <button class="btn btn-sm btn-danger" onclick="retirerDuPanier(${item.id})">Retirer</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    };

    renderContent(cartBody);
    renderContent(cartBodyModal);
}

function checkout() {
    if (panier.length === 0) {
        alert('Votre panier est vide. Ajoutez un produit avant de passer à la caisse.');
        return;
    }

    panier = [];
    sauvegarderEtMettreAJour();
    alert('Merci pour votre commande ! Votre panier a été vidé.');
}

function initShopFeatures() {
    renderProducts();
    renderCart();

    document.querySelectorAll('.filter-btn').forEach((button) => {
        button.addEventListener('click', function () {
            document.querySelectorAll('.filter-btn').forEach((btn) => btn.classList.remove('active'));
            this.classList.add('active');
            renderProducts();
        });
    });

    const dropdownItems = document.querySelectorAll('#categoriesDropdown .dropdown-item');
    dropdownItems.forEach((item) => {
        item.addEventListener('click', function (event) {
            event.preventDefault();
            const filter = this.dataset.filter;
            document.querySelectorAll('.filter-btn').forEach((btn) => {
                btn.classList.toggle('active', btn.dataset.filter === filter);
            });
            renderProducts();
        });
    });

    const searchInput = document.getElementById('searchInput');
    const priceRange = document.getElementById('priceRange');
    const searchBtn = document.getElementById('searchBtn');

    if (searchInput) searchInput.addEventListener('input', renderProducts);
    if (priceRange) priceRange.addEventListener('input', renderProducts);
    if (searchBtn) searchBtn.addEventListener('click', renderProducts);

    const checkoutBtn = document.getElementById('checkoutBtn');
    const checkoutBtnOffcanvas = document.getElementById('checkoutBtnOffcanvas');
    if (checkoutBtn) checkoutBtn.addEventListener('click', checkout);
    if (checkoutBtnOffcanvas) checkoutBtnOffcanvas.addEventListener('click', checkout);
}

// Initialisation de la page admin au chargement du document
document.addEventListener('DOMContentLoaded', function () {
    addAdminNavLink();
    createAdminSection();
    initShopFeatures();
});
