var links = document.querySelectorAll('.nav-link');

for (var i = 0  ; i < links.length ; i++){
    links[i].addEventListener('click',function(e){
        getData(e.target.innerHTML)
    })
}
var data = [];
getData("pizza")
function getData(meal){
    var myHtttp = new XMLHttpRequest();
    myHtttp.open('GET' , `https://forkify-api.herokuapp.com/api/search?q=${meal}`);
    myHtttp.send();
    myHtttp.addEventListener('readystatechange',function(){
        if(myHtttp.readyState == 4) {
            data = JSON.parse(myHtttp.response).recipes;
            displayData()
        }
    })
}

function displayData (){
    var cols = ``;

    for (var i = 0; i < data.length; i++) {
        cols += `
         <div class="col-md-4">
          <div class="card h-100">
            <img src="${data[i].image_url}" class="card-img-top" height="250" alt="">
            <div class="card-body text-center">
              <h5>${data[i].title}</h5>
            <a target="_blank" href="${data[i].source_url}" class="btn btn-warning">Source</a>
            </div>
          </div>
         </div>
          `
    }

    document.getElementById('rowData').innerHTML = cols;
}
