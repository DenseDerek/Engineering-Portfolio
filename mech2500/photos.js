(() => {
  const dialog = document.querySelector('dialog')
  if (!dialog.showModal) return
  for (const link of document.querySelectorAll('.photo a')) {
    link.setAttribute('aria-haspopup','dialog')
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      const image = dialog.querySelector('img')
      image.src = link.href
      image.alt = link.querySelector('img').alt
      dialog.querySelector('p').textContent = link.dataset.caption
      dialog.showModal()
    })
  }
})()
