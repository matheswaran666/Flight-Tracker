
let key = "db9eb9409c7380a9806cdcfd2a3de6b9"
let searchInput = ""
"db9eb9409c7380a9806cdcfd2a3de6b9"

let details = document.querySelector(".details")
let inputBox = document.querySelector("input")
let mainDiv = document.querySelector("body>div")


let getFlights = document.querySelector(".getFlights")
let allFlights = document.querySelector(".allFlights")


let temp = "+++"
getFlights.addEventListener("click", () => {
    searchInput = inputBox.value
    if (temp!=searchInput){
        run()
        temp = searchInput
    }
})


allFlights.addEventListener("click", () => {
    searchInput = ""
    if (temp!=searchInput){
        run()
        temp = searchInput
    }
})



function run() {

    details.innerHTML = ` <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="200" height="200">
    <defs>
    <radialGradient id="coreGradient">
    <stop offset="0%" style="stop-color:#4361ee;stop-opacity:1" />
    <stop offset="50%" style="stop-color:#3f37c9;stop-opacity:0.8" />
    <stop offset="100%" style="stop-color:#3a0ca3;stop-opacity:0.3" />
    </radialGradient>
    <radialGradient id="orbitGradient">
    <stop offset="0%" style="stop-color:#4cc9f0;stop-opacity:0.9" />
    <stop offset="100%" style="stop-color:#4361ee;stop-opacity:0.3" />
    </radialGradient>
    <filter id="glow">
    <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
    <feMerge>
    <feMergeNode in="coloredBlur"/>
    <feMergeNode in="SourceGraphic"/>
    </feMerge>
    </filter>
    </defs>
    
    <!-- Outer orbit ring -->
    <circle cx="100" cy="100" r="80" fill="none" stroke="url(#orbitGradient)" stroke-width="2" opacity="0.8">
    <animateTransform
    attributeName="transform"
    type="rotate"
    from="0 100 100"
    to="360 100 100"
    dur="20s"
    repeatCount="indefinite"/>
    </circle>
    
    <!-- Middle orbit ring -->
    <circle cx="100" cy="100" r="60" fill="none" stroke="url(#orbitGradient)" stroke-width="2.5" opacity="0.8">
    <animateTransform
    attributeName="transform"
    type="rotate"
    from="360 100 100"
    to="0 100 100"
    dur="15s"
    repeatCount="indefinite"/>
    </circle>
    
    <!-- Inner orbit ring -->
    <circle cx="100" cy="100" r="40" fill="none" stroke="url(#orbitGradient)" stroke-width="2" opacity="0.9">
    <animateTransform
    attributeName="transform"
    type="rotate"
    from="0 100 100"
    to="360 100 100"
    dur="10s"
    repeatCount="indefinite"/>
    </circle>
    
    <!-- Orbiting particles -->
    <g filter="url(#glow)">
    <animateTransform
    attributeName="transform"
    type="rotate"
    from="0 100 100"
    to="360 100 100"
    dur="8s"
    repeatCount="indefinite"/>
    <circle cx="180" cy="100" r="5" fill="#7209b7">
    <animate attributeName="r" values="5;7;5" dur="2s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0.9;1;0.9" dur="2s" repeatCount="indefinite"/>
    </circle>
    </g>
    
    <g filter="url(#glow)">
    <animateTransform
    attributeName="transform"
    type="rotate"
    from="120 100 100"
    to="480 100 100"
    dur="6s"
    repeatCount="indefinite"/>
    <circle cx="160" cy="100" r="4" fill="#560bad">
    <animate attributeName="r" values="4;6;4" dur="1.5s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0.8;1;0.8" dur="1.5s" repeatCount="indefinite"/>
    </circle>
    </g>
    
    <g filter="url(#glow)">
    <animateTransform
    attributeName="transform"
    type="rotate"
    from="240 100 100"
    to="600 100 100"
    dur="10s"
    repeatCount="indefinite"/>
    <circle cx="140" cy="100" r="4.5" fill="#480ca8">
    <animate attributeName="r" values="4.5;6.5;4.5" dur="2.5s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0.9;1;0.9" dur="2.5s" repeatCount="indefinite"/>
    </circle>
    </g>
    
    <!-- Central core with pulsing effect -->
    <g transform="translate(100,100)" filter="url(#glow)">
    <!-- Outer glow -->
    <circle r="25" fill="url(#coreGradient)" opacity="0.5">
    <animate attributeName="r" values="25;35;25" dur="3s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0.5;0.2;0.5" dur="3s" repeatCount="indefinite"/>
    </circle>
    
    <!-- Middle layer -->
    <circle r="18" fill="url(#coreGradient)" opacity="0.7">
    <animate attributeName="r" values="18;22;18" dur="2s" repeatCount="indefinite"/>
    </circle>
    
    <!-- Inner core -->
    <circle r="10" fill="#4361ee">
    <animate attributeName="r" values="10;12;10" dur="1s" repeatCount="indefinite"/>
    <animate attributeName="fill" values="#4361ee;#3f37c9;#4361ee" dur="1s" repeatCount="indefinite"/>
    </circle>
    
    <!-- Bright center -->
    <circle r="4" fill="#b5179e">
    <animate attributeName="opacity" values="1;0.7;1" dur="0.8s" repeatCount="indefinite"/>
    </circle> </g>
    
    <!-- Floating particles -->
    <circle cx="30" cy="30" r="2.5" fill="#f72585" opacity="0.8">
    <animate attributeName="cy" values="30;25;30" dur="4s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0.8;0.4;0.8" dur="4s" repeatCount="indefinite"/>
    </circle>
    
    <circle cx="170" cy="170" r="3" fill="#3a0ca3" opacity="0.7">
    <animate attributeName="cy" values="170;165;170" dur="3.5s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0.7;0.3;0.7" dur="3.5s" repeatCount="indefinite"/>
    </circle>
    
    <circle cx="170" cy="30" r="2" fill="#4361ee" opacity="0.8">
    <animate attributeName="cy" values="30;35;30" dur="3s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0.8;0.4;0.8" dur="3s" repeatCount="indefinite"/>
    </circle>
    </svg>
    
    
    
    `

    details.classList.add("loading");

    const response = fetch(
        `https://api.aviationstack.com/v1/flights?access_key=${key}&flight_iata=${searchInput.trim().toUpperCase()}`
    );
    response.then((data) => {
        return data.json();
    }).then((val) => {
        console.log(val)
        if(!val.error && val.data.length>0){
            flights(val)
        }
        else{
            inputError();
        }
    }).catch((err) => {
        console.log(err)
        apiError();
    })
    

}





function apiError() {
    details.innerHTML = `<div class="error">
<h3>
    Something went wrong....
</h3>
<p>
   Please  try again 
</p>
</div>`
}


function inputError(){
    details.innerHTML = `<div class="error">
    <h3>
        Something went wrong....
    </h3>
    <p>
         Check the input
    </p>
    </div>`
}






let flightDate, flightStatus, departureTime, departureAirport, arrivalTime, arrivalAirport, airline, flightNumber;






function flights(val) {
    details.classList.remove("loading")

    details.innerHTML = "";
    for (let i = 0; i < val["data"].length; i++) {
        flightDate = val["data"][i]["flight_date"] || "NoN"
        flightStatus = val["data"][i]["flight_status"] || "NoN"

        departureTime = val["data"][i]["departure"]["scheduled"] || "NoN"
        departureAirport = val["data"][i]["departure"]["iata"] || "NoN"

        arrivalTime = val["data"][i]["arrival"]["scheduled"] || "NoN"
        arrivalAirport = val["data"][i]["arrival"]["iata"] || "NoN"


        airline = val["data"][i]["airline"]["name"] || "NoN"
        flightNumber = val["data"][i]["flight"]["iata"] || "NoN"



        details.insertAdjacentHTML("beforeend", `
        
        <div>
        <div class="planeDetails">
            
                <div class="airlineName">
                    
                    <div>
                    ${flightNumber.slice(0, 2)}
                    </div>
                    <div>
                        <h1>
                            ${airline}(${flightNumber})
                        </h1>
                    </div>

                </div>
                <div class="status">
                    <h1>${flightStatus}</h1>
                </div>
            
        </div>
        <div>
            <div>
                <div>
                   <h1>
                    ${departureAirport}
                   </h1>
                </div>
                <div>

                </div>
            </div>
            <div class="line">
                <div class="flightLogo">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M552 264C582.9 264 608 289.1 608 320C608 350.9 582.9 376 552 376L424.7 376L265.5 549.6C259.4 556.2 250.9 560 241.9 560L198.2 560C187.3 560 179.6 549.3 183 538.9L237.3 376L137.6 376L84.8 442C81.8 445.8 77.2 448 72.3 448L52.5 448C42.1 448 34.5 438.2 37 428.1L64 320L37 211.9C34.4 201.8 42.1 192 52.5 192L72.3 192C77.2 192 81.8 194.2 84.8 198L137.6 264L237.3 264L183 101.1C179.6 90.7 187.3 80 198.2 80L241.9 80C250.9 80 259.4 83.8 265.5 90.4L424.7 264L552 264z"/></svg>
                </div>
            </div>
            <div>
                <div>
                    <h1>
                        ${arrivalAirport}
                    </h1>
                </div>
                <div>

                </div>
            </div>
        </div>
        <div>
            <div class="det">
                <div>
                    <p>
                        DEPARTURE
                    </p>
                </div>
                <div>
                    ${departureTime.slice(0, departureTime.indexOf("T"))}
                </div>
            </div>
            <div class="det"> 
                <div>
                    <p>
                        ARRIVAL
                    </p>
                </div>
                <div>
                    ${arrivalTime.slice(0, arrivalTime.indexOf("T"))}
                </div>
            </div>
        </div>
    </div>
        
        `)
    }




}





function loading() {

}








