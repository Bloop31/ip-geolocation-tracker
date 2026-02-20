const ipInput=document.getElementById("ipInput");
const searchBtn=document.getElementById("searchBtn");
const loader=document.getElementById("loader");
const error=document.getElementById("error");
const fields=["ip","city","region","country","org","timezone","latitude","longitude"];
const resultCard = document.getElementById("resultCard");
function displayData(data){
    document.getElementById("ip").innerText=data.ip;
    document.getElementById("city").innerText=data.city;
    document.getElementById("region").innerText=data.region;
    document.getElementById("country").innerText=data.country_name;
    document.getElementById("org").innerText = data.org;
    document.getElementById("timezone").innerText = data.timezone;
    document.getElementById("latitude").innerText = data.latitude;
    document.getElementById("longitude").innerText = data.longitude;
}
function clearFields(){
    fields.forEach(id=>{
        document.getElementById(id).innerText="";
    });
}
async function fetchIPData(url){
    try{
        loader.innerHTML = '<div class="spinner"></div>';
        resultCard.classList.remove("show");
        error.innerText="";
        clearFields();
        const response=await fetch(url);
        const data = await response.json();
        if (data.error) {
            throw new Error(data.reason);
        }
        displayData(data);
        loader.innerHTML = "";
        resultCard.classList.add("show");
    }catch (err) {
        loader.innerHTML = "";
        resultCard.classList.remove("show");
        error.innerText = "Invalid IP or Unable to fetch data";
    }
}
fetchIPData("https://ipapi.co/json/");
searchBtn.addEventListener("click", () => {
    const ipValue = ipInput.value.trim();
    if (ipValue === "") {
        error.innerText = "Please enter an IP address";
        return;
    }
    fetchIPData(`https://ipapi.co/${ipValue}/json/`);
});