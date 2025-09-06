import './styles.css'
import restaurantImg from "./download.jpeg"
import {homepage} from './homepage.js'
import {menu} from './menu.js'
import {about} from './about.js'
import {greeting} from './homepage.js'
let bodyDiv = document.querySelector('#content')

let homeButton = document.querySelector('.tab1')
let menuButton = document.querySelector('.tab2')
let aboutButton = document.querySelector('.tab3')

menuButton.addEventListener('click', function (){
    bodyDiv.replaceChildren()
    menu()
    
})
homeButton.addEventListener('click', function(){
    bodyDiv.replaceChildren()
    homepage()
})
aboutButton.addEventListener('click', function(){
    bodyDiv.replaceChildren()
    about()
})

/*
Right now everything is getting appended to document
and not hidden by default.
might have to reconfigure when functions are called...
*/

