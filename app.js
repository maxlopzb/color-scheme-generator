const colorSchemeContainer = document.getElementById('color-scheme-container') 
const colorScheme = document.querySelectorAll(".color-container")
const colorSchemeForm = document.getElementById('color-scheme-form')


  colorSchemeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let selectedColor = document.getElementById('color-picker').value;
    const modeSelector = document.getElementById('mode-selector').value;
    selectedColor = selectedColor.replace('#', '');
    fetch(`https://www.thecolorapi.com/scheme?hex=${selectedColor}&mode=${modeSelector}`)
    .then(response => response.json())
    .then(data => 
      {
        renderColors(data);  
      }
    )
  })
  
  function renderColors(data) {
     const colorsArr = data.colors;
     let schemeHtml = ``;
     for (color of colorsArr) {
         schemeHtml += `
         <div>
           <div class="color-container" style="background-color: ${color.hex.value}">
           </div>
           <p>${color.hex.value}</p>
        </div>
         ` 
       }
       colorSchemeContainer.innerHTML = schemeHtml;
   }
 

