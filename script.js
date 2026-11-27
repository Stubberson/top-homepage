const headShot = document.querySelector('#head')
headShot.src = 'pics/lego/lego_0.png'

const lightDarkBtn = document.querySelector('#light-dark')
const lightDarkImg = document.querySelector('#light-dark > img')

let rotation = 0
headShot.addEventListener('pointerenter', () => {
    rotation += 45
    if (rotation === 360) rotation = 0
    headShot.src = `pics/lego/lego_${rotation}.png`
})

lightDarkBtn.addEventListener('click', () => {
    const header = document.querySelector('header')
    const main = document.querySelector('main')
    const footer = document.querySelector('footer')

    if (header.classList.contains('dark')) {
        header.classList.remove('dark')
        lightDarkImg.classList.remove('dark')
        main.classList.remove('dark')
        footer.classList.remove('dark')
    } else {
        header.classList.add('dark')
        lightDarkImg.classList.add('dark')
        main.classList.add('dark')
        footer.classList.add('dark')
    }
})