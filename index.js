let adatok = [];
let alertTimer = null;

async function init() {
    const response = await fetch('books.json')
    adatok = await response.json();
    renderTable();
}
function renderTable(){
    const tbody = document.getElementById('konyvtar');
    tbody.innerHTML = '';
    

    adatok.forEach((element, index) => {
        const tr = document.createElement('tr')
        
        const titletd = document.createElement('td');
        titletd.textContent = element.title;
        
        const pagestd = document.createElement('td');
        pagestd.textContent = element.pages;
        if(element.pages>400){
            tr.classList.add('gold-row')
        }

        /*readtd.addEventListener('click', () => handle)*/ 


        const readtd = document.createElement('td');
        if(element.read == true){
            readtd.textContent = '✅';
        }else{
            readtd.textContent = '❌';
        }


        
        tr.appendChild(titletd);
        tr.appendChild(pagestd);
        tr.appendChild(readtd);
        tbody.appendChild(tr);
        
    });

    /*function ShowAlert(massege, type = 'info' ){
        const alert = document.getElementById('alert');
        if(alertTimer){
            clearTimeout(alertTimer)
        }

        alertTimer = setTimeout(() =>{
            alertTimer.innerHTML ='', 4000
        })
    }*/
}
init();
console.log('Tartalom letöltve');