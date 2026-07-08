
// this section only take the p tag for display the output through html

const latitude = document.getElementById("lato")

const  longitude = document.getElementById("lono")

var tempreture = document.getElementById("temp")

var wind_speed = document.getElementById("wind")

var humidity = document.getElementById("hum")

var area = document.getElementById("ar")

//global access for the latitude and longitude 

let lati ;

let longi ;

// getting the user's location

navigator.geolocation.getCurrentPosition(success, error)

function success (location){

    console.log(location)
    
    lati = location.coords.latitude;

   longi = location.coords.longitude;

    console.log(lati)

    console.log(longi)

    console.log("function is running")

}



function error(error){

    console.log("error found ")
}

// added a buttun to perform this action 

let button = document.getElementById("btn")



function Input(){

    // getting the data from the openWmap

   fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lati}&lon=${longi}&appid=91d8dedfed8ad87d17111fb4595d0150`)

   // changing the data of the openWmap to human readable form 
    .then((res) =>{
        return res.json()})

        //extracting and displaying the info.. from the data of openWmap

    .then(function(data){

        tempreture.innerText = Math.floor(data.main.temp - 273.15) + " °c";
        humidity.innerText = "Humidity  "+ data.main.humidity;
       
        wind_speed.innerText = "Wind-Speed  "+ data.wind.speed;
        
        console.log(data)
        
        area.innerHTML = `${data.name} , ${data.sys.country}`

    })
    .catch(function(err){

        console.log("error detected",err)
    })




}




button.addEventListener("click",Input)