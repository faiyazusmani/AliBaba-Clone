const api = "https://fakestoreapi.com/products";
const box = document.getElementById("cont");

const product = async () => {
    const fa = await fetch(api);
    const us = await fa.json();
    console.log(us);

box.innerHTML = "";
for (let i = 0; i < us.length; i++) {

    box.innerHTML += `


<div class="card"> 
<img src="${us[i].image}" alt="">
<h4>${us[i].title}</h4>
<p>${us[i].price}</p>

</div>
`;
}
}
product()
