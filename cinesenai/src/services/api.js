const getAuthHeaders = () => {
    const token = localStorage.getItem("token");

    return token ? {Authorization: `Bearer ${token}`} : {};
};

const request = async (url, option = {}) => {

    const headers = {
   ...(option.body instanceof FormData ? {} : { "Content-Type": "apliccation/json"}),
   ...getAuthHeaders(),
   ...option.headers,
    }; 

    const response = await fetch(url, { ...option, headers });

    if (response.status === 401 || response.status === 403) {
        if (localStorage.getItem('token')) {
            localStorage.removeItem('token');
            localStorage.removeitem('user');

            window.dispatchEvent(new Event('auth-change'));
        }
    }

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));

        throw new Error(
            errorData.mensage || errorData.menssage || `Erro na requisição (Status: ${response.status})`
        )
    }

    const texto = await response.text();
    return texto ? JSON.parse(texto) : null;
};

export const api = {
  auth: {
    login: (email, senha) =>
      request('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, senha }) }),
    cadastro: (nome, email, senha) =>
      request('/api/auth/cadastro', { method: 'POST', body: JSON.stringify({ nome, email, senha }) }),
  },

  filmes: {
   
    listar: () => request ('/api/filmes'),

    buscarPorId:  (id) => request(`/api/filmes/${id}`),

    criar: (filme) => request ("/api/filmes", {metodo: 'POST', body: JSON. stringify(filme)}),

    atualizar: (id, filme) => request(`/api/filmes/${id}`, {method: 'PUT', body: JSON.stringify(filme)}),

    deletar: (id) => request (`api/filmes/${id}`, {metodo: 'DELETE'}),

    uploadImagem:(id, arquivo) => {
        const formData = new FormData();
        formData.append('imagem', arquivo)
        return request(`/api/filmes/${id}/imagem`, {method: "POST", body: formData});
    },
    RemoverImagem: (id) => request(`/api/filmes/${id}/imagem`, {method: "DELETE"}),
  },

  salas: {
    listar: () => request("/api/salas"),
    buscarPorId: (id) => request (`/api/salas/${id}`),
    criar: (sala) => request("/api/salas", {method: "POST", body: JSON. stringify(sala)}),
    deletar: (id) => request(`/api/salas/${id}`, {method: "DELETE"}),
  },

 sessoes: {

 }
};