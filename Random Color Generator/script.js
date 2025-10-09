const HxBtn = document.querySelector('.hex-btn');
const hexColorValue = document.querySelector('.hex-para-value');
const hexContainer = document.querySelector('.hex-container')
const rgbContainer = document.querySelector('.rgb-container');




// Hex Color Generator
HxBtn.addEventListener('click', ()=> {
    let characterSet = '0123456789ABCDEF';
    let hexColorOutput = "";

    for(let i=0, charSetLength = characterSet.length; i<6; i++) {
        hexColorOutput += characterSet.charAt(
            Math.floor(Math.random()*charSetLength)
        );
    }
    hexColorValue.textContent = `#${hexColorOutput}`

    hexContainer.style.backgroundColor = `#${hexColorOutput}`
    HxBtn.style.color = `#${hexColorOutput}`


})


// RGB Color Generator

const rgbBtn = document.querySelector('#rgb-btn');
const getRedInputRange = document.querySelector('#red');
const getGreenInputRange = document.querySelector('#green'); 
const getBlueInputRange = document.querySelector('#blue'); 

rgbBtn.addEventListener('click', () => {
    let extractRedVal = getRedInputRange.value;
    let extractGreenVal = getGreenInputRange.value;
    let extractBlueVal = getBlueInputRange.value;

    console.log(extractBlueVal, extractGreenVal, extractRedVal); 

    rgbContainer.style.backgroundColor = `rgb(${extractRedVal}, ${extractGreenVal}, ${extractBlueVal})`;
    rgbBtn.style.color = `rgb(${extractRedVal}, ${extractGreenVal}, ${extractBlueVal})`;

});
