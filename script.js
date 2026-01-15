const key="DRUNQGWF787D2S8KHLYSTEVGX"

async function getTemp(userLocation){
    const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${userLocation}?unitGroup=metric&key=${key}`)
    if (!response.ok) {
        throw new Error("Request Failed")
    }
    const details=await response.json()
    console.log(details)
    const cur=details.currentConditions
    return cur.temp
    
}

const form=document.getElementById("searchForm")
const output=document.getElementById("output")

form.addEventListener("submit", async (e)=>{
    e.preventDefault()
    const city= document.getElementById("inputLocation").value
    try {
        const temp= await getTemp(city)
        output.textContent=`${temp} °C`
    } catch (error) {
        output.textContent="Invalid Location"
    }
})