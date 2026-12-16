
import { api } from './api-fake.js';

// Atalho para selecionar elementos pelo ID.
const $ = id => document.getElementById(id);

// Evita a interpretação de dados do usuário como HTML.
const esc = texto =>
    String(texto).replace(
        /[&<>"']/g,
        c => `&#${c.charCodeAt(0)};`
    );

// Formata o CPF para exibição na tabela.
const formatarCpf = cpf =>
    cpf.replace(
        /(\d{3})(\d{3})(\d{3})(\d{2})/,
        '$1.$2.$3-$4'
    );

let clientes = [];
let editando = null;
let ocupado = false;

// Exibe mensagens de informação, sucesso ou erro.
function avisar(tipo, texto) {

    const classes = {
        info: 'info',
        sucesso: 'success',
        erro: 'danger'
    };

    const prefixos = {
        info: '',
        sucesso: 'Pronto: ',
        erro: 'Erro: '
    };

    $('status').className =
        `alert alert-${classes[tipo]}`;

    $('status').textContent =
        prefixos[tipo] + texto;
}

// Bloqueia os botões durante uma operação.
function bloquear(valor) {

    ocupado = valor;

    const botoes = document.querySelectorAll(
        '#form-cliente button, #lista button'
    );

    for (const botao of botoes) {
        botao.disabled = valor;
    }
}

// Busca e apresenta os clientes cadastrados.
async function carregar() {

    clientes = await api.listar();

    if (clientes.length === 0) {

        $('lista').innerHTML = `
            <tr>
                <td colspan="4">
                    Nenhum cliente cadastrado ainda.
                    Use o formulário ao lado.
                </td>
            </tr>
        `;

    } else {

        $('lista').innerHTML = clientes.map(c => `

            <tr>

                <td>${esc(c.nome)}</td>

                <td>${formatarCpf(c.cpf)}</td>

                <td>${esc(c.email)}</td>

                <td>

                    <button
                        type="button"
                        class="btn btn-sm btn-outline-primary"
                        data-editar="${c.id}"
                        aria-label="Editar ${esc(c.nome)}">

                        Editar

                    </button>

                    <button
                        type="button"
                        class="btn btn-sm btn-outline-danger"
                        data-remover="${c.id}"
                        aria-label="Remover ${esc(c.nome)}">

                        Remover

                    </button>

                </td>

            </tr>

        `).join('');
    }

    bloquear(ocupado);
}

// Restaura o formulário para o modo de cadastro.
function sairDaEdicao() {

    editando = null;

    $('form-cliente').reset();

    $('titulo-form').textContent =
        'Novo cliente';

    $('salvar').textContent =
        'Salvar cliente';

    $('cancelar').classList.add('d-none');
}

// Cadastro e atualização de clientes.
$('form-cliente').addEventListener(
    'submit',
    async evento => {

        evento.preventDefault();

        if (ocupado) return;

        const dados = {

            nome: $('nome').value.trim(),

            cpf: $('cpf').value,

            email: $('email').value.trim()
        };

        bloquear(true);

        avisar('info', 'Salvando...');

        try {

            if (editando !== null) {

                await api.atualizar(editando, dados);

            } else {

                await api.criar(dados);
            }

            sairDaEdicao();

            await carregar();

            avisar(
                'sucesso',
                `Cliente ${dados.nome} salvo.`
            );

        } catch (erro) {

            avisar(
                'erro',
                erro.erro ??
                'Não foi possível salvar. Tente de novo.'
            );

        } finally {

            bloquear(false);

            $('nome').focus();
        }
    }
);

// Cancela a edição.
$('cancelar').addEventListener('click', () => {

    sairDaEdicao();

    avisar('info', 'Edição cancelada.');

    $('nome').focus();
});

// Gerencia as ações da tabela.
$('lista').addEventListener(
    'click',
    async evento => {

        const botao = evento.target.closest('button');

        if (!botao || ocupado) return;

        const { editar, remover } = botao.dataset;

        const cliente = clientes.find(
            item => item.id === Number(editar || remover)
        );

        if (!cliente) return;

        // Editar cliente.
        if (editar) {

            editando = cliente.id;

            $('nome').value = cliente.nome;

            $('cpf').value = cliente.cpf;

            $('email').value = cliente.email;

            $('titulo-form').textContent =
                `Editando: ${cliente.nome}`;

            $('salvar').textContent =
                'Salvar alterações';

            $('cancelar').classList.remove('d-none');

            $('nome').focus();
        }

        // Remover cliente.
        if (remover) {

            const confirmou = confirm(
                `Remover ${cliente.nome}? ` +
                'Esta ação não pode ser desfeita.'
            );

            if (!confirmou) return;

            bloquear(true);

            avisar(
                'info',
                `Removendo ${cliente.nome}...`
            );

            try {

                await api.remover(cliente.id);

                if (editando === cliente.id) {
                    sairDaEdicao();
                }

                await carregar();

                avisar(
                    'sucesso',
                    `Cliente ${cliente.nome} removido.`
                );

                $('titulo-lista').focus();

            } catch (erro) {

                avisar(
                    'erro',
                    erro.erro ??
                    'Não foi possível remover. Tente de novo.'
                );

            } finally {

                bloquear(false);
            }
        }
    }
);

// Inicializa a aplicação.
async function iniciar() {

    bloquear(true);

    avisar('info', 'Carregando clientes...');

    try {

        await carregar();

        avisar(
            'info',
            `${clientes.length} cliente(s) na lista.`
        );

    } catch (erro) {

        avisar(
            'erro',
            erro.erro ??
            'Não foi possível carregar os clientes.'
        );

    } finally {

        bloquear(false);
    }
}

iniciar();
