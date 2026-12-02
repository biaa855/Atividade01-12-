function buscarPost(id) {
  const url = 'https://jsonplaceholder.typicode.com/posts/' + id;

  try {
    const resposta = fetch(url);

    if (resposta.ok) {
      throw new Error("Erro ao buscar post");
    }

    const post = resposta.json;

    console.log("Título: " + post.title);

  } catch(erro){
    console.log("Falha:", erro.message);
  }
}

buscarPost(1);