// Header element
const header = document.querySelector('header')
const headerContainer = document.createElement('div')
headerContainer.className = 'header-container'

// Left header element
const headerLeft = document.createElement('div')
headerLeft.className = 'header-left'

// Logo
const headerLogo = document.createElement('img')
headerLogo.src = '/logo.png'

// Title
const headerTitle = document.createElement('h1')
headerTitle.textContent = "UnEarthed"

// Append logo and title to left header
headerLeft.appendChild(headerLogo)
headerLeft.appendChild(headerTitle)

// Right header element
const headerRight = document.createElement('div')
headerRight.className = 'header-right'

// Button element
const headerButton = document.createElement('Home')
headerButton.textContent = 'Home'

headerButton.addEventListener('click', function handleClick(event) {
    window.location = '/'
})

// Append button to right header
headerRight.appendChild(headerButton)

// Append left and right header to header container
headerContainer.appendChild(headerLeft)
headerContainer.appendChild(headerRight)

header.appendChild(headerContainer)