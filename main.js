const url = 'https://rickandmortyapi.com/api/character';
const respuesta = fetch(url)
        .then( respuesta => respuesta.json())
        .then(data => { return data.results})
        .catch(error => console.log(error))
        .finally(() => console.log('Proceso Terminando'));

    console.log(respuesta);
    

    // Obtener personajes

    const obtenerPersonajes = async () => {
        respuesta.map(
            (personajes) => {
                return {
                    id: personajes.id,
                    name: personajes.name,
                    status: personajes.status,
                    species: personajes.species,
                    sex: personajes.gender,
                    image: personajes.image
                }
            }
        )
    }

    async function mostrarPersonajes() {
        const personajes = await respuesta;
        const section = document.getElementById('contenedor');
        let html = '';
        personajes.forEach(personajes => {
            html += `
                <div class="card" id=${personajes.id}>
                <img src=${personajes.image} alt=${personajes.name}>
                <h2> ${personajes.name}</h2>
                <p>Estatus: ${personajes.status}</p>
                <p>Estatus: ${personajes.species}</p>
                <p>Estatus: ${personajes.gender}</p>
                </div>
            `
        })
        console.log(personajes)
        section.innerHTML = html;
    }
    mostrarPersonajes();
