const MODEL_URL = "https://teachablemachine.withgoogle.com/models/8MhPXbp6U/";

let model;

async function init() {

const modelURL = MODEL_URL + "model.json";
const metadataURL = MODEL_URL + "metadata.json";

model = await tmImage.load(modelURL, metadataURL);

console.log("Modelo cargado correctamente");

}

init();

document.getElementById("imageUpload")
.addEventListener("change", async function(event){

if(!model){
alert("El modelo aún se está cargando");
return;
}

const file = event.target.files[0];

const img = new Image();
img.src = window.URL.createObjectURL(file);

img.onload = async function(){

const prediction = await model.predict(img);

let best = prediction[0];

for(let p of prediction){

if(p.probability > best.probability){
best = p;
}

}

document.getElementById("result").innerHTML =
"Diagnóstico: " + best.className +
" (" + (best.probability*100).toFixed(2) + "%)";

}

});
