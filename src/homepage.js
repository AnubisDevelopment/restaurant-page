import restaurantImg from "./download.jpeg"

let homepage = function (){
let bodyDiv = document.querySelector('#content')

let h1 = document.createElement('h1')
h1.classList.add('h1')
h1.textContent = 'Welcome to my restaurant'
bodyDiv.appendChild(h1)


let heroImg = document.createElement('img')
heroImg.classList.add('heroImg')
heroImg.src = restaurantImg
bodyDiv.appendChild(heroImg)

let heroP = document.createElement('p')
heroP.textContent = 'Lorem Ipsum something else...'
bodyDiv.appendChild(heroP)
}
homepage()

let greeting = 'hello there'
export {greeting}
export {homepage}