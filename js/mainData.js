const mainData = () => {
    fetch('./db.json')
        .then((response) => {
            return response.json()
        })
        .then((data) => {

        })
        .catch((error) => {
            console.error('Ошибка main data:', error)
        })
}

mainData()