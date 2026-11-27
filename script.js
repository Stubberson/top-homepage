const headShot = document.querySelector('#head')
headShot.src = 'pics/lego/lego_0.png'

const lightDarkBtn = document.querySelector('#light-dark')

let rotation = 0
headShot.addEventListener('pointerenter', () => {
    rotation += 45
    if (rotation === 360) rotation = 0
    headShot.src = `pics/lego/lego_${rotation}.png`
})

lightDarkBtn.addEventListener('click', () => {
    btnImage.src = 'pics/dark-mode.svg'
})