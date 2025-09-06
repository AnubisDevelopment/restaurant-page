


let about = function (){
    
    let bodyDiv = document.querySelector('#content')

    let h1 = document.createElement('h1')
    h1.classList.add('h1')
    h1.textContent = 'About this restaurant'
    bodyDiv.appendChild(h1)
    
    let heroP = document.createElement('p')
    heroP.textContent = 'This is the About Us section'
    bodyDiv.appendChild(heroP)
}

export{about}