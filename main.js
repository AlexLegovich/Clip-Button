//Config

let backgroundPrimary = '#B45A4A'
let backgroundSecondary = '#4a55b4ff'
let transitionTime = 0.7
let transitionCurve = 'cubic-bezier(0.25, 0.1, 0.25, 1)'

document.addEventListener('DOMContentLoaded', () => {
  const clipBtnsPrimary = document.querySelectorAll('.clip-btn-primary')
  const clipBtnsSecondary = document.querySelectorAll('.clip-btn-secondary')

  const clipBtnsPrimaryContent = document.querySelectorAll(
    '.clip-btn-primary .tn-atom__button-content'
  )
  clipBtnsPrimaryContent.forEach((content) => {
    content.style.position = 'relative'
    content.style.zIndex = '20'
  })
  const clipBtnsSecondaryContent = document.querySelectorAll(
    '.clip-btn-secondary .tn-atom__button-content'
  )
  clipBtnsSecondaryContent.forEach((content) => {
    content.style.position = 'relative'
    content.style.zIndex = '20'
  })

  clipBtnsPrimary.forEach((btn) => {
    // Create a new overlay for each primary  button
    const clipElement = document.createElement('span')
    clipElement.classList.add('clip-overlay')

    // Append overlay and set button styles
    btn.appendChild(clipElement)
    btn.style.position = 'relative'

    // Overlay styles
    const clipElementStylesPrimary = {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      background: backgroundPrimary,
      clipPath: 'circle(0% at 50% 50%)',
      transition: `clip-path ${transitionTime}s ${transitionCurve}`,
      zIndex: 10,
      borderRadius: getComputedStyle(btn).borderRadius,
    }
    Object.assign(clipElement.style, clipElementStylesPrimary)

    // Helper functions
    function getTopPercent(e) {
      const rect = btn.getBoundingClientRect() // use this button
      return ((e.clientY - rect.top) / rect.height) * 100
    }

    function getLeftPercent(e) {
      const rect = btn.getBoundingClientRect()
      return ((e.clientX - rect.left) / rect.width) * 100
    }

    // Mouse events
    btn.addEventListener('mouseenter', (e) => {
      const top = getTopPercent(e)
      const left = getLeftPercent(e)
      clipElement.style.clipPath = `circle(145% at ${left}% ${top}%)`
    })

    btn.addEventListener('mouseleave', (e) => {
      const top = getTopPercent(e)
      const left = getLeftPercent(e)
      clipElement.style.clipPath = `circle(0% at ${left}% ${top}%)`
    })
  })

  clipBtnsSecondary.forEach((btn) => {
    // Create a new overlay for each secondary  button
    const clipElement = document.createElement('span')
    clipElement.classList.add('clip-overlay')

    // Append overlay and set button styles
    btn.appendChild(clipElement)
    btn.style.position = 'relative'

    // Overlay styles
    const clipElementStylesSecondary = {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      background: backgroundSecondary,
      clipPath: 'circle(0% at 50% 50%)',
      transition: `clip-path ${transitionTime}s ${transitionCurve}`,
      zIndex: 10,
      borderRadius: getComputedStyle(btn).borderRadius,
    }
    Object.assign(clipElement.style, clipElementStylesSecondary)

    // Helper functions
    function getTopPercent(e) {
      const rect = btn.getBoundingClientRect() // use this button
      return ((e.clientY - rect.top) / rect.height) * 100
    }

    function getLeftPercent(e) {
      const rect = btn.getBoundingClientRect()
      return ((e.clientX - rect.left) / rect.width) * 100
    }

    // Mouse events
    btn.addEventListener('mouseenter', (e) => {
      const top = getTopPercent(e)
      const left = getLeftPercent(e)
      clipElement.style.clipPath = `circle(145% at ${left}% ${top}%)`
    })

    btn.addEventListener('mouseleave', (e) => {
      const top = getTopPercent(e)
      const left = getLeftPercent(e)
      clipElement.style.clipPath = `circle(0% at ${left}% ${top}%)`
    })
  })
})
