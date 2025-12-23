const apiKey="f19ab3a220e92c48c8d21333e9fab0a9";

function getWeather(){
    const city=document.getElementById("city").value;
    const result=document.getElementById("result");

    if(city===""){
        result.innerHTML="<p>Please enter a city name</p>";
        return;
    }

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(response=>response.json())
    .then(data=>{
        if(data.cod==="404"){
            result.innerHTML="<p>City not found</p>";
            return;
        }
        result.innerHTML=`
        <h3>${data.name}</h3>
        <p>Temperature: ${data.main.temp} °C </p>
        <p>Weather:${data.weather[0].description}</p>
        <p>Humidity: ${data.main.humidity}%</p>
        `;
    
    })

    .catch(error=>{result.innerHTML="<p>Error fetching data</p>"}
    );

}