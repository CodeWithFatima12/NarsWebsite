// js for hamburger start
function openNav() {
    document.getElementById("mySidenav").style.width = "250px";
    setBorders("hammm", "closee");
  }

  function closeNav() {
    document.getElementById("mySidenav").style.width = "0";
    removeBorders("hammm", "closee");
  }

  function setBorders(hammId, closeId) {
    const hamm = document.getElementById(hammId);
    const close = document.getElementById(closeId);

    // Add white border to the hamburger
    hamm.style.border = '1px dotted white';

    // Add black border to the close button
    close.style.border = '1px dotted black';
  }

  function removeBorders(hammId, closeId) {
    const hamm = document.getElementById(hammId);
    const close = document.getElementById(closeId);

    // Remove both borders
    hamm.style.border = '';
    close.style.border = '';
  }
// add to local storage function
function addToBag(image, name, price) {
    const item = {
        image: image,
        name: name,
        price: price
    };

    let bag = localStorage.getItem('bag');
    if (bag) {
        bag = JSON.parse(bag);
    } else {
        bag = [];
    }
    bag.push(item);

    localStorage.setItem('bag', JSON.stringify(bag));
    alert(name + " has been added to your bag.");
}

// load header code and add to bag page code
document.addEventListener('DOMContentLoaded', function() {
    // Fetch and insert header code
    fetch('header.xml').then(response => response.text()).then(data => {
        const headerElement = document.getElementById('header');
        if (headerElement) {
            headerElement.innerHTML = data;
            updateCounter();
        }
        

        
    });

    // Function to update the counter
    function updateCounter() {
        const counterElements = document.querySelectorAll('.batch.counting');
        const bag = localStorage.getItem('bag');
        let totalItems = 0;

        if (bag) {
            const items = JSON.parse(bag);
            for (let i = 0; i < items.length; i++) {
                totalItems += items[i].quantity || 1;
            }
        }

        for (let i = 0; i < counterElements.length; i++) {
            counterElements[i].textContent = totalItems;
        }
    }

    // Initially update the counter on page load
    updateCounter();

    // Rest of your code to handle the cart items
    const cartContainer = document.getElementById('cart-container');
    const subtotalElement = document.getElementById('subtotal');
    let subtotal = 0;

    const bag = localStorage.getItem('bag');
    if (bag) {
        const items = JSON.parse(bag);
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            const productHTML = `
                <div class="cards">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="card-details">
                        <p class="name">Name: ${item.name}</p>
                        <div class="row">
                            <div class="col-8 price">Price: $${item.price}</div>
                            <div class="col-4"></div>
                        </div>
                        <div class="row">
                            <div class="col-12">
                                <div class="quantity-controls">
                                    <p id="quan">Quantity:</p>
                                    <button onclick="updateQuantity(${i}, -1)">-</button>
                                    <span>${item.quantity || 1}</span>
                                    <button onclick="updateQuantity(${i}, 1)">+</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <button onclick="removeItem(${i})" class="remove-button">Remove</button>
                </div>
            `;
            if (cartContainer) {
                cartContainer.insertAdjacentHTML('beforeend', productHTML);
            }

            subtotal += parseFloat(item.price) * (item.quantity || 1); // Default quantity 1
        }
    }

    if (subtotalElement) {
        subtotalElement.textContent = `Subtotal: $${subtotal.toFixed(2)}`;
    }

    // Function to update the quantity
    window.updateQuantity = function(index, change) {
        const bag = localStorage.getItem('bag');
        if (bag) {
            const items = JSON.parse(bag);
            items[index].quantity = (items[index].quantity || 1) + change;
            if (items[index].quantity < 1) {
                items[index].quantity = 1;
            }
            localStorage.setItem('bag', JSON.stringify(items));
            updateCounter();
            location.reload(); // Refresh to update the displayed quantity, subtotal, and counter
        }
    };

    // Function to remove items
    window.removeItem = function(index) {
        const bag = localStorage.getItem('bag');
        if (bag) {
            const items = JSON.parse(bag);
            items.splice(index, 1);
            localStorage.setItem('bag', JSON.stringify(items));
            updateCounter(); // Update the counter after removing item
            location.reload(); // Refresh to update the displayed items, subtotal, and counter
        }
    };
});

// js for hamburger end
// js for footer start
function toggle(id1, id2, id3) {
    const section = document.getElementById(id1);
    const arr = document.getElementById(id2);
    const bor = document.getElementById(id3);
    if (section.style.display === 'block') {
      section.style.display = 'none';
      arr.textContent = '+';
      bor.style.borderTop = '1px solid white';
      bor.style.borderbottom = '1px solid white';
      bor.style.borderLeft = '0';
      bor.style.borderRight = '0';
    }
    else {
      bor.style.border = '1px dotted white';
      section.style.display = 'block';
      arr.textContent = '-';
    }
  }
  fetch('footer.xml').then(Response=>Response.text()).then(data2=>{
    document.getElementById('footer').innerHTML=data2;
})


// js for footer end

//slider in home page code start
  // Select the row container
//   const row = document.querySelector('.sliderrow');

//   // Select all the dots
//   const dots = document.querySelectorAll('.dot');

//   // Initialize the current index
//   let currentIndex = 0;

//   // Function to update the slider position and active dot
//   function updateSlider(index) {
//     // Move the row container to show the slide at the given index
//     row.style.transform = `translateX(-${index * 100}%)`;

//     // Loop through all dots to update the active state
//     for (let i = 0; i < dots.length; i++) {
//       // Add the 'active' class to the dot at the given index, remove it from others
//       dots[i].classList.toggle('active', i === index);
//     }
//   }

//   // Function to handle dot click and update the slider
//   function showDotSlide(event) {
//     // Get the index of the clicked dot
//     currentIndex = parseInt(event.target.dataset.index);

//     // Update the slider position and active dot
//     updateSlider(currentIndex);
//   }

//   // Attach click event listeners to all dots
//   for (let i = 0; i < dots.length; i++) {
//   dots[i].addEventListener('click', showDotSlide);
// }

// // Automatic slide function
// function showNextSlide() {
//   currentIndex = (currentIndex + 1) % row.children.length;
//   updateSlider(currentIndex);
// }

// // Start the automatic slide interval
//       setInterval(showNextSlide,3000);

//   // Initialize the slider with the first slide
//   updateSlider(currentIndex);

//slider in home page code end