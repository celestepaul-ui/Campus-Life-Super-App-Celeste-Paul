const API_KEY = '58213696-9cf5edc2b61fe2008f50129f0';
const query = encodeURIComponent('chicken tenders and fries');
const url = `https://pixabay.com/api/?key=${API_KEY}&q=${query}&image_type=photo&per_page=3`;

fetch(url)
    .then(response => response.json())
    .then(data => {
        if (data.hits && data.hits.length > 0) {
            // Grabs only the very first image object from the results array
            const singleImage = data.hits[0];
            document.getElementById("dining-image").src = singleImage.webformatURL;
        } else {
            console.log("No images found.");
        }
    })
    .catch(error => console.error("Error fetching data:", error));

fetch(url);

const menuButton = document.getElementById("menu-button");
const diningMenu = document.querySelector(".dining-menu");

const menuHTML = `
  <div class="table-responsive pt-3">
    <table class="table table-striped table-bordered table-hover align-middle">
      <thead class="table-dark">
        <tr>
          <th scope="col">Dish</th>
          <th scope="col">Description</th>
          <th scope="col">Price</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Grilled Salmon</td>
          <td>Served with roasted asparagus and lemon butter</td>
          <td>$12.00</td>
        </tr>
        <tr>
          <td>Margherita Flatbread</td>
          <td>Fresh mozzarella, basil, and San Marzano tomatoes</td>
          <td>$8.50</td>
        </tr>
        <tr>
          <td>Caesar Salad</td>
          <td>Crisp romaine, parmesan, croutons, house dressing</td>
          <td>$9.00</td>
        </tr>
      </tbody>
    </table>
  </div>
`;

menuButton.addEventListener("click", function (event) {
    // menuButton.classList.toggle("selected");

    // Populate the table if it hasn't been added yet
    if (diningMenu.innerHTML.trim() === "") {
        diningMenu.innerHTML = menuHTML;
    }

    // Show or hide the menu container
    diningMenu.classList.toggle("d-none");
});

const options = { year: 'numeric', month: 'long', day: 'numeric' };
document.getElementById('current-date').textContent = new Date().toLocaleDateString('en-US', options);