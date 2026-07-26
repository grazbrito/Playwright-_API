// @ts-check
// @ts-check
import { test, expect } from '@playwright/test';
import UsuariosApi from '../../services/usuarios.api';
import { gerarUsuario } from '../../utils/faker';



test.only('METODO GET', async ({ request }) => {
  const usuariosApi = new UsuariosApi(request);

  const response = await usuariosApi.listarUsuarios();
  const body =await response.json();

  const usuario = body.usuarios[0];

  expect(response.status()).toBe(200);
  expect(usuario).toHaveProperty('_id');
  expect(usuario).toHaveProperty('nome');
  expect(usuario).toHaveProperty('email');
  expect(usuario).toHaveProperty('password');
  expect(usuario).toHaveProperty('administrador');

  expect(usuario.email).toBe('fulano@qa.com')
  expect(usuario.nome).toBe('Fulano da Silva')
  expect(usuario.password).toBe('teste')
  expect(usuario.administrador).toBe('true')




});

test('METODO POST', async ({ request }) => {

  const usuariosApi = new UsuariosApi(request);
  const payload = gerarUsuario();

  const response = await usuariosApi.criarUsuario(payload);
  const body =await response.json();

   expect(response.status()).toBe(201);
   expect(body.message).toBe("Cadastro realizado com sucesso");


  // Disparo da API (POST)
//   const response = await request.post(
//     'https://serverest.dev/usuarios',
//     {
//       headers: {
//         Accept: 'application/json',
//         'Content-Type': 'application/json'
//       },
//       data: payload
//     }
//   );

//   // Converter resposta para JSON
//   const body = await response.json();

//   console.log('Status:', response.status());
//   console.log('Resposta:', body);
//   console.log(JSON.stringify(body,null,2))

//   // Validações
//   expect(response.status()).toBe(201);
//   expect(body).toHaveProperty('_id');
//   expect(body.message).toBe('Cadastro realizado com sucesso');
});

