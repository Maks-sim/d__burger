const products = {
    crazy: {
        name: 'Crazy',
        price: 31000,
        amount: 0,
        img: 'images/products/burger-1.png',
        get totalSumm() {
            return this.amount * this.price;
        }
    },
    light: {
        name: 'Light',
        price: 26000,
        amount: 0,
        img: 'images/products/burger-2.png',
        get totalSumm() {
            return this.amount * this.price;
        }
    },
    cheeseburger: {
        name: 'CheeseBurger',
        price: 29000,
        amount: 0,
        img: 'images/products/burger-3.png',
        get totalSumm() {
            return this.amount * this.price;
        }
    },
    dburger: {
        name: 'dBurger',
        price: 24000,
        amount: 0,
        img: 'images/products/burger-4.png',
        get totalSumm() {
            return this.amount * this.price;
        }
    }
}




const wrapperNavBarBtn = document.querySelector('.wrapper__navbar-btn'),
    wrapperNavBarBasket = document.querySelector('.wrapper__navbar-basket'),
    wrapperNavBarClose = document.querySelector('.wrapper__navbar-close'),
    wrapperNavBarCount = document.querySelector('.warapper__navbar-count'),
    wrapperNavBarTotalPrice = document.querySelector('.wrapper__navbar-totalprice'),
    wrapperNavBarCheklist = document.querySelector('.wrapper__navbar-checklist');


wrapperNavBarBtn.addEventListener('click', () => {
    wrapperNavBarBasket.classList.toggle('active');
});
wrapperNavBarClose.addEventListener('click', () => {
    wrapperNavBarBasket.classList.remove('active');
})


const wrapperListBtns = document.querySelectorAll('.wrapper__list-btn');
wrapperListBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const parent = btn.closest('.wrapper__list-card'),
            parentId = parent.getAttribute('id');
        products[parentId].amount++;
        basket();
    });
});
function basket() {
    const productsArr = [];
    let totalCount = 0; 
    for (const key in products) {
        const pr = products[key];

        const productCard = document.querySelector(`#${key}`),
            productCardIndicator = productCard.querySelector('.wrapper__list-count')


        if (pr.amount) {
            productsArr.push(pr);
            productCardIndicator.classList.add('active');
            wrapperNavBarCount.classList.add('active');
            totalCount += pr.amount;
            productCardIndicator.innerHTML = pr.amount;
        } else {
            productCardIndicator.classList.remove('active');
            productCardIndicator.innerHTML = 0;
            // wrapperNavBarCount.classList.remove('active');

        }


        wrapperNavBarCount.innerHTML = getTotalCount();
        wrapperNavBarTotalPrice.innerHTML = getTotalSumm();
        wrapperNavBarCheklist.innerHTML = '';
        for (let i = 0; i < productsArr.length; i++) {
            wrapperNavBarCheklist.innerHTML += generateBurgerItem(productsArr[i]);

        }
        if (getTotalCount()) {
            wrapperNavBarCount.classList.add('active');
        } else {
            wrapperNavBarCount.classList.remove('active');
        }
    }

}
function generateBurgerItem(product) {
    return `
    <div class="wrapper__navbar-product">
    <div class="wrapper__navbar-info">
    <img class="wrapper__navbar-productImage" src="${product.img}">
    <div class="wrapper__navbar-infoSub">
    <p class="wrapper__navbar-infoName">
    ${product.name}
    </p>
    <p class="wrapper__navbar-infoPrice">
    ${product.price}
    </p>
    </div>
    </div>
    <div class="wrapper__navbar-option" id="${product.name.toLowerCase()}_card">
    <button class="wrapper__navbar-symbol fa-minus" data-symbol="-">-</button>
    <output class="wrapper__navbar-count">${product.amount}</output>
    <button class="wrapper__navbar-symbol fa-plus" data-symbol="+">+</button>
    </div>
    </div>
    `;
}

// const plus = window.querySelector(".wrapper__navbar-symbol fa-minus")
// const minus = document.querySelector(".wrapper__navbar-symbol fa-plus")
// plus.addEventListener('click', () => {
//     console.log(123);

// })
// minus.addEventListener('click', () => {

// })

window.addEventListener('click', (e) => {
    const btn = e.target;
    if (btn.classList.contains('wrapper__navbar-symbol')) {
        const attr = btn.getAttribute('data-symbol')
        const parent = btn.closest('.wrapper__navbar-option')
        if (parent) {
            const productId = parent.getAttribute('id').split('_')[0];
            if (attr == '-') {
                products[productId].amount--;
            } else {
                products[productId].amount++;
            }
            basket();
        }
    }
});
function getTotalCount() {
    let total = 0;
    for (const key in products) {
        total += products[key].amount;
    }
    return total;
}
function getTotalSumm() {
    let total = 0;
    for (const key in products) {
        total += products[key].totalSumm;
    }
    return total;
}
const order = document.querySelector('.wrapper__navbar-bottom');
order.addEventListener('click', () => {
    print()
})

