import { test, expect } from '../../fixtures/auth.fixture';

import UsuariosApi from '../../services/usuarios.api';
import { gerarUsuario } from '../../utils/faker';

test.describe.serial('CRUD Usuários API', () => {
  let usuariosApi;
  let userId;

  const payload = gerarUsuario();

  test.beforeEach(async ({ authRequest }) => {
    usuariosApi = new UsuariosApi(authRequest);
  
  });

  test('METODO POST', async () => {
    const res = await usuariosApi.criarUsuario(payload);
    const body = await res.json();

    console.log('Resposta POST:', body);

    expect(res.status()).toBe(201);
    expect(body).toHaveProperty('_id');

    userId = body._id;

    console.log('POST:', userId);
  });

  test('GET', async () => {
   console.log('GET:', userId);

    const res = await usuariosApi.buscarUsuarioPorId(userId);
    const body = await res.json();

    console.log('Resposta GET:', body);

    expect(res.status()).toBe(200);
    expect(body._id).toBe(userId);
  });

  test('DELETE', async () => {
    console.log('DELETE:', userId);

    const res = await usuariosApi.deleteUsers(userId);
    const body = await res.json();

    console.log('Resposta DELETE:', body);

    expect(res.status()).toBe(200);
  });
});