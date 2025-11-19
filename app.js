// your code goes here

console.log("JS is Working")

const garums = document.getElementById("garums")
const svars = document.getElementById("svars")
const pogaA = document.getElementById("apr")
const atbilde = document.getElementById("atbilde")
const history = document.getElementById("history")

pogaA.addEventListener("click", aprekini)

function aprekini () 
{
    const garumsNUM = Number(garums.value)
    const svarsNUM = Number(svars.value)
    let kategorija = []
    let rezult = Math.round(svarsNUM / (garumsNUM * garumsNUM / 10000) * 100) / 100
    if (rezult < 18.5) 
        {
            kategorija = " (Nepietiekama ķermeņa masa). "
        } else if (rezult < 25) 
            {
                 kategorija = " (Normāla ķermeņa masa). "
            } else if (rezult < 30) 
                {
                      kategorija = " (Lieka ķermeņa masa). "
                } else 
                    {
                        kategorija = " (Aptaukošanās). "
                    }
    atbilde.innerHTML = "Jūsu ĶMI ir " + rezult + kategorija
    const li = document.createElement("li")
    li.innerHTML = "Jūsu ĶMI ir " + rezult + kategorija + "Masa: " + svarsNUM + " kg, Augums: " + garumsNUM + " cm."
    history.appendChild(li)
}

