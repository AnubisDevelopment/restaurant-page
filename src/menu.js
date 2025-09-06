

let menu = function (){

let bodyDiv = document.querySelector('#content')

let h1 = document.createElement('h1')
h1.classList.add('h1')
h1.textContent = 'Ohaiyo Gozaimasu'
bodyDiv.appendChild(h1)

let heroP = document.createElement('p')
heroP.textContent = 'Badabing badaboom'
bodyDiv.appendChild(heroP)
}

export{menu}