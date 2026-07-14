const baseUrl = "https://www.themealdb.com/api/json/v1/1/";

// 🔥 TAMBAHAN: fungsi translate Indo → Inggris
function translateKeyword(keyword) {
  const kamus = {
    "ayam": "chicken",
    "daging": "beef",
    "ikan": "fish",
    "nasi": "rice",
    "goreng": "fried",
    "mie": "noodles",
    "telur": "egg"
  };

  return keyword
    .toLowerCase()
    .split(" ")
    .map(kata => kamus[kata] || kata)
    .join(" ");
}

// fungsi search (ASLI KAMU + sedikit tambahan)
function searchMeal() {
  let keyword = $("#search").val().trim();

  // validasi input
  if (keyword === "") {
    alert("Isi dulu kata kunci!");
    return;
  }

  // 🔥 TAMBAHAN: translate keyword
  keyword = translateKeyword(keyword);

  $.ajax({
    url: baseUrl + "search.php?s=" + keyword,
    method: "GET",
    success: function(res) {

      // kalau data kosong
      if (!res.meals) {
        $("#result").html("<h5 class='text-center'>Resep tidak ditemukan 😢</h5>");
        return;
      }

      let meals = res.meals;

      // filter
meals = meals.filter(meal =>
    meal.strMeal.toLowerCase().includes(keyword.toLowerCase())
);

      let output = "";

      meals.forEach(meal => {
        output += `
          <div class="col-md-4 mb-3">
            <div class="card h-100 shadow-sm">
              <img src="${meal.strMealThumb}" class="card-img-top">
              <div class="card-body">
                <h5 class="card-title">${meal.strMeal}</h5>
                <a href="detail.html?id=${meal.idMeal}" class="btn btn-success">Detail</a>
              </div>
            </div>
          </div>
        `;
      });

      $("#result").html(output);
    },

    error: function() {
      $("#result").html("<h5 class='text-danger text-center'>API error 😭</h5>");
    }
  });
}

// biar bisa tekan ENTER di input
$("#search").on("keyup", function(e) {
  if (e.key === "Enter") {
    searchMeal();
  }
});